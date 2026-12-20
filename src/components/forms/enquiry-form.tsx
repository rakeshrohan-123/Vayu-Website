"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Loader2,
} from "lucide-react";
import {
  collectFieldErrors,
  enquiryInterests,
  enquirySchema,
  type EnquiryApiResponse,
} from "@/lib/validation/enquiry";
import { cn } from "@/lib/utils";
import { buttonStyles } from "@/components/ui/button-link";

type Status = "idle" | "submitting" | "success" | "error";

const fieldLabels = {
  name: "Name",
  email: "Email",
  company: "Company",
  phone: "Phone",
  interest: "Area of interest",
  message: "Message",
  consent: "Privacy consent",
} as const;

const fieldOrder = [
  "name",
  "email",
  "company",
  "phone",
  "interest",
  "message",
  "consent",
] as const;

function inputClasses(hasError: boolean) {
  return cn(
    "mt-2 block w-full rounded-md border bg-white px-3.5 py-2.5 text-sm text-ink shadow-none transition-colors placeholder:text-muted focus:outline-none focus:ring-2",
    hasError
      ? "border-red-300 focus:border-red-400 focus:ring-red-100"
      : "border-control focus:border-blue focus:ring-blue/15",
  );
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p
      id={`${id}-error`}
      className="mt-1.5 flex items-start gap-1.5 text-xs font-medium text-red-600"
    >
      <AlertCircle
        className="mt-0.5 h-3.5 w-3.5 shrink-0"
        aria-hidden="true"
      />
      {message}
    </p>
  );
}

export function EnquiryForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [formMessage, setFormMessage] = useState("");
  const [reference, setReference] = useState<string | null>(null);
  const reduceMotion = useReducedMotion();
  // Set on the first input event rather than during render, so the page can be
  // prerendered. Used only as a lightweight spam signal.
  const startedAtRef = useRef<number | null>(null);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "submitting") return;

    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = {
      name: String(formData.get("name") ?? ""),
      email: String(formData.get("email") ?? ""),
      company: String(formData.get("company") ?? ""),
      phone: String(formData.get("phone") ?? ""),
      interest: String(formData.get("interest") ?? ""),
      message: String(formData.get("message") ?? ""),
      consent: formData.get("consent") === "on",
      website: String(formData.get("website") ?? ""),
      startedAt: startedAtRef.current ?? undefined,
    };

    const parsed = enquirySchema.safeParse(payload);
    if (!parsed.success) {
      setFieldErrors(collectFieldErrors(parsed.error));
      setFormMessage("Please check the highlighted fields and try again.");
      setStatus("error");
      requestAnimationFrame(() => {
        document.getElementById("enquiry-feedback")?.focus();
      });
      return;
    }

    setStatus("submitting");
    setFieldErrors({});
    setFormMessage("");

    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const data = (await response
        .json()
        .catch(() => null)) as EnquiryApiResponse | null;

      if (response.ok && data?.ok) {
        setReference(data.reference ?? null);
        setStatus("success");
        form.reset();
        requestAnimationFrame(() => {
          document.getElementById("enquiry-feedback")?.focus();
        });
        return;
      }

      if (data && !data.ok) {
        setFieldErrors(data.fieldErrors ?? {});
        setFormMessage(data.message);
      } else {
        setFormMessage("Something went wrong. Please try again.");
      }
      setStatus("error");
      requestAnimationFrame(() => {
        document.getElementById("enquiry-feedback")?.focus();
      });
    } catch {
      setFormMessage(
        "We could not reach the server. Check your connection and try again.",
      );
      setStatus("error");
      requestAnimationFrame(() => {
        document.getElementById("enquiry-feedback")?.focus();
      });
    }
  }

  function resetForm() {
    setStatus("idle");
    setFieldErrors({});
    setFormMessage("");
    setReference(null);
    startedAtRef.current = null;
  }

  if (status === "success") {
    return (
      <motion.div
        id="enquiry-feedback"
        tabIndex={-1}
        role="status"
        initial={reduceMotion ? false : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, ease: [0.21, 0.47, 0.32, 0.98] }}
        className="rounded-lg border border-line bg-white p-7 shadow-card sm:p-8"
      >
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-green-soft text-green-ink">
          <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
        </span>
        <h2 className="mt-5 font-display text-2xl font-extrabold tracking-[-0.03em] text-navy">
          Thank you. Your enquiry is with us.
        </h2>
        <p className="mt-3 text-sm leading-6 text-muted">
          We will review what you shared and get back to you using the details
          you provided.
        </p>
        {reference ? (
          <p className="mt-5 rounded-md border border-line bg-mist px-4 py-3 text-sm text-ink">
            Your reference:{" "}
            <span className="font-mono font-semibold text-navy">
              {reference}
            </span>
          </p>
        ) : null}
        <button
          type="button"
          onClick={resetForm}
          className={buttonStyles({ variant: "secondary", className: "mt-6" })}
        >
          Send another enquiry
        </button>
      </motion.div>
    );
  }

  const companyError = fieldErrors.company;
  const phoneError = fieldErrors.phone;

  return (
    <form
      onSubmit={handleSubmit}
      onInput={() => {
        if (startedAtRef.current === null) startedAtRef.current = Date.now();
      }}
      noValidate
      aria-busy={status === "submitting"}
      className="rounded-lg border border-line bg-white p-6 shadow-card sm:p-8"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="font-display text-xl font-bold tracking-[-0.02em] text-navy">
            Send an enquiry
          </h2>
          <p className="mt-1.5 text-sm text-muted">
            Fields marked with an asterisk are required.
          </p>
        </div>
        <span className="hidden rounded-full bg-blue-soft px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-blue-ink sm:inline">
          Secure form
        </span>
      </div>

      {status === "error" && formMessage ? (
        <motion.div
          id="enquiry-feedback"
          tabIndex={-1}
          role="alert"
          initial={reduceMotion ? false : { opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          className="mt-6 rounded-md border border-red-200 bg-red-50 p-4 text-sm text-red-800"
        >
          <p className="flex items-start gap-2 font-medium">
            <AlertCircle
              className="mt-0.5 h-4 w-4 shrink-0"
              aria-hidden="true"
            />
            {formMessage}
          </p>
          {fieldOrder.some((field) => fieldErrors[field]) ? (
            <ul className="mt-2 list-disc space-y-1 pl-6 text-xs">
              {fieldOrder
                .filter((field) => fieldErrors[field])
                .map((field) => (
                  <li key={field}>
                    <a
                      href={`#enquiry-${field}`}
                      className="underline decoration-red-300 underline-offset-2 hover:text-red-900"
                    >
                      {fieldLabels[field]}: {fieldErrors[field]}
                    </a>
                  </li>
                ))}
            </ul>
          ) : null}
        </motion.div>
      ) : null}

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="enquiry-name"
            className="block text-sm font-medium text-navy"
          >
            Name <span className="text-blue-ink" aria-hidden="true">*</span>
          </label>
          <input
            id="enquiry-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            aria-invalid={Boolean(fieldErrors.name) || undefined}
            aria-describedby={
              fieldErrors.name ? "enquiry-name-error" : undefined
            }
            className={inputClasses(Boolean(fieldErrors.name))}
            placeholder="Your full name"
          />
          <FieldError id="enquiry-name" message={fieldErrors.name} />
        </div>

        <div>
          <label
            htmlFor="enquiry-email"
            className="block text-sm font-medium text-navy"
          >
            Work email <span className="text-blue-ink" aria-hidden="true">*</span>
          </label>
          <input
            id="enquiry-email"
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            required
            aria-invalid={Boolean(fieldErrors.email) || undefined}
            aria-describedby={
              fieldErrors.email ? "enquiry-email-error" : undefined
            }
            className={inputClasses(Boolean(fieldErrors.email))}
            placeholder="you@company.com"
          />
          <FieldError id="enquiry-email" message={fieldErrors.email} />
        </div>

        <div>
          <label
            htmlFor="enquiry-company"
            className="block text-sm font-medium text-navy"
          >
            Company
          </label>
          <input
            id="enquiry-company"
            name="company"
            type="text"
            autoComplete="organization"
            aria-invalid={Boolean(companyError) || undefined}
            aria-describedby={
              companyError ? "enquiry-company-error" : undefined
            }
            className={inputClasses(Boolean(companyError))}
            placeholder="Organisation name"
          />
          <FieldError id="enquiry-company" message={companyError} />
        </div>

        <div>
          <label
            htmlFor="enquiry-phone"
            className="block text-sm font-medium text-navy"
          >
            Phone
          </label>
          <input
            id="enquiry-phone"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            aria-invalid={Boolean(phoneError) || undefined}
            aria-describedby={phoneError ? "enquiry-phone-error" : undefined}
            className={inputClasses(Boolean(phoneError))}
            placeholder="Optional"
          />
          <FieldError id="enquiry-phone" message={phoneError} />
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="enquiry-interest"
            className="block text-sm font-medium text-navy"
          >
            What is this about?{" "}
            <span className="text-blue-ink" aria-hidden="true">*</span>
          </label>
          <select
            id="enquiry-interest"
            name="interest"
            required
            defaultValue=""
            aria-invalid={Boolean(fieldErrors.interest) || undefined}
            aria-describedby={
              fieldErrors.interest ? "enquiry-interest-error" : undefined
            }
            className={inputClasses(Boolean(fieldErrors.interest))}
          >
            <option value="">Select an area</option>
            {enquiryInterests.map((interest) => (
              <option key={interest} value={interest}>
                {interest}
              </option>
            ))}
          </select>
          <FieldError id="enquiry-interest" message={fieldErrors.interest} />
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="enquiry-message"
            className="block text-sm font-medium text-navy"
          >
            Message <span className="text-blue-ink" aria-hidden="true">*</span>
          </label>
          <textarea
            id="enquiry-message"
            name="message"
            rows={5}
            required
            aria-invalid={Boolean(fieldErrors.message) || undefined}
            aria-describedby={
              fieldErrors.message
                ? "enquiry-message-error"
                : "enquiry-message-hint"
            }
            className={inputClasses(Boolean(fieldErrors.message))}
            placeholder="What are you trying to do? Who is it for? What have you tried so far?"
          />
          <p id="enquiry-message-hint" className="mt-1.5 text-xs text-muted">
            A little context helps us route your enquiry to the right person.
          </p>
          <FieldError id="enquiry-message" message={fieldErrors.message} />
        </div>

        <div className="sm:col-span-2">
          <div className="flex items-start gap-3">
            <input
              id="enquiry-consent"
              name="consent"
              type="checkbox"
              aria-invalid={Boolean(fieldErrors.consent) || undefined}
              aria-describedby={
                fieldErrors.consent ? "enquiry-consent-error" : undefined
              }
              className="mt-1 h-4 w-4 shrink-0 rounded border-control accent-blue-ink"
            />
            <label
              htmlFor="enquiry-consent"
              className="text-sm leading-6 text-muted"
            >
              I agree that Vayu Technologies may store and use the details I
              have provided to respond to this enquiry, as described in the{" "}
              <Link
                href="/privacy"
                className="font-medium text-blue-ink underline decoration-blue/30 underline-offset-2 hover:decoration-blue"
              >
                privacy policy
              </Link>
              . <span className="text-blue-ink" aria-hidden="true">*</span>
            </label>
          </div>
          <FieldError id="enquiry-consent" message={fieldErrors.consent} />
        </div>

        <div
          aria-hidden="true"
          className="absolute left-[-9999px] top-auto h-px w-px overflow-hidden"
        >
          <label htmlFor="enquiry-website">Website</label>
          <input
            id="enquiry-website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={status === "submitting"}
        className={buttonStyles({ className: "mt-6 w-full" })}
      >
        {status === "submitting" ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            Sending enquiry…
          </>
        ) : (
          <>
            Send enquiry
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </>
        )}
      </button>
      <p className="mt-3 text-center text-xs leading-5 text-muted">
        Your details are used only to respond to this enquiry.
      </p>
    </form>
  );
}

import { createHash } from "node:crypto";
import { NextResponse } from "next/server";
import { createEnquiry } from "@/lib/enquiries";
import { checkRateLimit } from "@/lib/rate-limit";
import {
  collectFieldErrors,
  enquirySchema,
  type EnquiryApiResponse,
} from "@/lib/validation/enquiry";


const MAX_BODY_BYTES = 16_384;
const MIN_FILL_TIME_MS = 2_500;

function json(
  body: EnquiryApiResponse,
  status = 200,
  extraHeaders?: HeadersInit,
) {
  return NextResponse.json(body, {
    status,
    headers: {
      "Cache-Control": "no-store",
      ...extraHeaders,
    },
  });
}

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  return (
    forwarded?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown"
  );
}

function hashIp(ip: string): string {
  const salt = process.env.IP_HASH_SALT ?? "development-only-salt";
  return createHash("sha256").update(`${salt}:${ip}`).digest("hex");
}

function isSameOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return true; // Non-browser clients carry no Origin header.

  const host =
    request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

export async function POST(request: Request) {
  if (!isSameOrigin(request)) {
    return json({ ok: false, message: "Request rejected." }, 403);
  }

  if (!request.headers.get("content-type")?.includes("application/json")) {
    return json(
      { ok: false, message: "Unsupported content type." },
      415,
    );
  }

  const declaredLength = Number(request.headers.get("content-length") ?? 0);
  if (declaredLength > MAX_BODY_BYTES) {
    return json({ ok: false, message: "Request is too large." }, 413);
  }

  let rawBody: string;
  try {
    rawBody = await request.text();
  } catch {
    return json({ ok: false, message: "Could not read the request." }, 400);
  }

  if (rawBody.length > MAX_BODY_BYTES) {
    return json({ ok: false, message: "Request is too large." }, 413);
  }

  let payload: unknown;
  try {
    payload = JSON.parse(rawBody);
  } catch {
    return json({ ok: false, message: "Invalid request body." }, 400);
  }

  const parsed = enquirySchema.safeParse(payload);
  if (!parsed.success) {
    return json(
      {
        ok: false,
        message: "Please check the highlighted fields and try again.",
        fieldErrors: collectFieldErrors(parsed.error),
      },
      422,
    );
  }

  const data = parsed.data;

  // Honeypot: acknowledge quietly, store nothing.
  if (data.website) {
    return json({ ok: true }, 202);
  }

  // Time trap: ask for a retry instead of silently dropping a fast submission.
  const filledTooQuickly =
    typeof data.startedAt === "number" &&
    Date.now() - data.startedAt < MIN_FILL_TIME_MS;

  if (filledTooQuickly) {
    return json(
      {
        ok: false,
        message:
          "That was quicker than expected. Please review your details and submit again.",
      },
      422,
    );
  }

  const ipHash = hashIp(getClientIp(request));

  try {
    const limit = await checkRateLimit(ipHash);
    if (!limit.allowed) {
      return json(
        {
          ok: false,
          message:
            "Too many enquiries from this connection. Please wait a few minutes and try again.",
        },
        429,
        { "Retry-After": String(limit.retryAfterSeconds) },
      );
    }

    const enquiry = await createEnquiry({
      name: data.name,
      email: data.email,
      company: data.company,
      phone: data.phone,
      interest: data.interest,
      message: data.message,
      ipHash,
      userAgent: request.headers.get("user-agent") ?? undefined,
    });

    return json({ ok: true, reference: enquiry.reference }, 201);
  } catch (error) {
    console.error(
      "Enquiry submission failed:",
      error instanceof Error ? error.message : "unknown error",
    );
    return json(
      {
        ok: false,
        message:
          "We could not submit your enquiry right now. Please try again in a moment.",
      },
      500,
    );
  }
}

import Link from "next/link";
import { LegalPage } from "@/components/pages/legal-page";
import { siteConfig } from "@/config/site";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Privacy policy",
  description:
    "How Vayu Technologies handles information submitted through this website, including the enquiry form.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <LegalPage
      eyebrow="Privacy"
      title="Privacy policy"
      description="How information is handled when you visit this website or send an enquiry through it."
      updated={siteConfig.legalUpdated}
      sections={[
        {
          title: "Who we are",
          body: (
            <>
              <p>
                Vayu Technologies Private Limited (&quot;Vayu&quot;,
                &quot;we&quot;, &quot;us&quot;) operates this website. This
                policy explains how information is handled when you visit it or
                use the enquiry form.
              </p>
              <p>
                It applies to this website. It does not replace any separate
                agreement or privacy notice that may apply to a product,
                service or employment relationship.
              </p>
            </>
          ),
        },
        {
          title: "Information we collect",
          body: (
            <>
              <p>
                When you submit an enquiry, we collect the details you enter:
              </p>
              <ul>
                <li>your name and email address;</li>
                <li>
                  company name and phone number, if you choose to provide them;
                </li>
                <li>the area of interest and the content of your message;</li>
                <li>your agreement to this policy.</li>
              </ul>
              <p>
                We also process limited technical information to protect the
                form: a salted, irreversible hash of your IP address, your
                browser user-agent string, and short-lived counters used for
                rate limiting. The raw IP address is not stored in the enquiry
                database.
              </p>
            </>
          ),
        },
        {
          title: "How we use information",
          body: (
            <>
              <p>We use the information you provide to:</p>
              <ul>
                <li>read and respond to your enquiry;</li>
                <li>route it to the appropriate part of the business;</li>
                <li>keep necessary records of the conversation;</li>
                <li>protect the form and systems from abuse.</li>
              </ul>
              <p>
                We do not sell personal information or use enquiry details for
                unrelated advertising.
              </p>
            </>
          ),
        },
        {
          title: "Legal bases",
          body: (
            <p>
              Where data protection law requires a legal basis, we rely on your
              consent when you submit the form, our legitimate interest in
              responding to enquiries and operating the website securely, and
              compliance with legal obligations that apply to us.
            </p>
          ),
        },
        {
          title: "Cookies and analytics",
          body: (
            <p>
              This website does not set advertising cookies and does not include
              third-party analytics or tracking scripts. Our hosting and
              database infrastructure may keep standard technical logs as part
              of operating the service; those are governed by the provider
              configuration and our agreements with them.
            </p>
          ),
        },
        {
          title: "Sharing",
          body: (
            <p>
              We do not sell personal information. We share it only with service
              providers that help operate the website and communications (such
              as hosting, database and email providers), professional advisers
              where necessary, or authorities when required by law. Providers
              are expected to process information only for the service they
              provide and under appropriate safeguards.
            </p>
          ),
        },
        {
          title: "International processing",
          body: (
            <p>
              Our service providers may process information in countries other
              than yours. Where required, we use appropriate safeguards for
              those transfers.
            </p>
          ),
        },
        {
          title: "Retention",
          body: (
            <p>
              Enquiries are kept for as long as needed to respond, maintain
              relevant business records and meet legal obligations, then deleted
              or anonymised. Rate-limit counters are short-lived and can be
              pruned automatically.
            </p>
          ),
        },
        {
          title: "Security",
          body: (
            <p>
              We use practices appropriate to the risk: access-limited
              databases, server-side validation, hashed IP addresses and
              encrypted transport in production. No system is completely
              secure. If you believe there is a problem, please contact us
              through the{" "}
              <Link href="/contact">contact page</Link>.
            </p>
          ),
        },
        {
          title: "Your rights",
          body: (
            <p>
              Depending on where you live, you may have the right to access,
              correct, delete, restrict or object to the processing of your
              personal information, or to withdraw consent. Use the{" "}
              <Link href="/contact">contact form</Link> to make a request and
              describe what you need; we may need to verify your identity. You
              can also complain to your local data protection authority.
            </p>
          ),
        },
        {
          title: "Children",
          body: (
            <p>
              This website is intended for organisations, professionals and
              learners. It is not directed at children. If you believe a child
              submitted personal information without appropriate involvement
              from a parent or guardian, contact us and we will address it.
            </p>
          ),
        },
        {
          title: "Changes to this policy",
          body: (
            <p>
              We may update this policy as the website or our practices change.
              The revised version will be published here with a new update
              date.
            </p>
          ),
        },
        {
          title: "Contact",
          body: (
            <p>
              Questions about this policy can be sent through the{" "}
              <Link href="/contact">contact page</Link>.
            </p>
          ),
        },
      ]}
    />
  );
}

import Link from "next/link";
import { LegalPage } from "@/components/pages/legal-page";
import { siteConfig } from "@/config/site";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Terms & conditions",
  description:
    "Terms for using the Vayu Technologies website, including content, enquiries and limitations.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Terms & conditions"
      description="The terms that apply when you use this website."
      updated={siteConfig.legalUpdated}
      sections={[
        {
          title: "Acceptance",
          body: (
            <p>
              By accessing or using this website, you agree to these terms. If
              you do not agree, please do not use the site. If you use it on
              behalf of an organisation, you confirm that you are authorised to
              do so.
            </p>
          ),
        },
        {
          title: "About this website",
          body: (
            <p>
              This website is operated by {siteConfig.legalName}. It describes
              Vayu&apos;s business services, technology products and learning
              offerings, and allows you to send an enquiry. Nothing on the site
              is a promise that a particular service or product is available in
              your location or on any specific timeline.
            </p>
          ),
        },
        {
          title: "Permitted use",
          body: (
            <>
              <p>You may use this website for lawful, personal or internal business purposes. You must not:</p>
              <ul>
                <li>attempt to disrupt, overload or gain unauthorised access to the site or its systems;</li>
                <li>scrape or copy content at scale without written permission;</li>
                <li>submit false, misleading or abusive enquiries;</li>
                <li>use the site in a way that infringes the rights of others.</li>
              </ul>
            </>
          ),
        },
        {
          title: "Intellectual property",
          body: (
            <p>
              The content, design, text, graphics, logos and product names on
              this site are owned by or licensed to {siteConfig.legalName} and
              are protected by applicable intellectual property laws. You may
              view and share links to the site for normal purposes. You may not
              reproduce, modify or distribute content without written
              permission, except where the law allows.
            </p>
          ),
        },
        {
          title: "Products and services",
          body: (
            <p>
              Descriptions of products and services are for general information.
              They are not a binding offer. Any engagement or subscription is
              governed by a separate written agreement, statement of work or
              product terms, which prevail over this website if they conflict.
            </p>
          ),
        },
        {
          title: "Enquiries and communications",
          body: (
            <p>
              Sending an enquiry does not create a contract or a confidential
              relationship. Please do not send confidential or sensitive
              information until a confidentiality agreement is in place.
              Information submitted through the form is handled as described in
              our{" "}
              <Link href="/privacy">privacy policy</Link>.
            </p>
          ),
        },
        {
          title: "AI-related information",
          body: (
            <p>
              Content about AI products is explanatory and may simplify
              technical detail. AI systems can produce inaccurate output, and
              our products are designed with human oversight in mind. Any use of
              a product is subject to its own terms, configuration and the
              requirements of your organisation.
            </p>
          ),
        },
        {
          title: "Third-party links",
          body: (
            <p>
              The site may link to third-party websites. We do not control them
              and are not responsible for their content or privacy practices.
              Their terms apply when you visit them.
            </p>
          ),
        },
        {
          title: "Disclaimer",
          body: (
            <p>
              This website is provided on an &quot;as is&quot; and &quot;as
              available&quot; basis. To the extent permitted by law, we make no
              warranties about its accuracy, availability or fitness for a
              particular purpose. Content may be updated or removed without
              notice.
            </p>
          ),
        },
        {
          title: "Limitation of liability",
          body: (
            <p>
              To the extent permitted by law, {siteConfig.legalName} is not
              liable for indirect, incidental or consequential loss arising from
              use of this website. Nothing in these terms excludes liability
              that cannot lawfully be excluded.
            </p>
          ),
        },
        {
          title: "Governing law",
          body: (
            <p>
              These terms are governed by the laws of the jurisdiction in which
              {siteConfig.legalName} is incorporated, without regard to conflict
              of law rules. Courts of competent jurisdiction in that place have
              jurisdiction, subject to any mandatory rights you may have under
              consumer law.
            </p>
          ),
        },
        {
          title: "Changes",
          body: (
            <p>
              We may update these terms from time to time. The current version
              is published on this page with an update date. Continued use after
              a change means you accept the revised terms.
            </p>
          ),
        },
        {
          title: "Contact",
          body: (
            <p>
              Questions about these terms can be sent through the{" "}
              <Link href="/contact">contact page</Link>.
            </p>
          ),
        },
      ]}
    />
  );
}

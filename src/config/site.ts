/**
 * Central site configuration.
 *
 * Contact details are intentionally environment-driven: publish them only
 * when Vayu supplies real values. Nothing here should be invented.
 */
export const siteConfig = {
  name: "Vayu Technologies",
  legalName: "Vayu Technologies Private Limited",
  tagline: "Technology. People. Possibilities.",
  description:
    "Vayu Technologies brings together business services, applied AI products and practical learning for organisations and people building what comes next.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  contact: {
    email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "",
    phone: process.env.NEXT_PUBLIC_CONTACT_PHONE ?? "",
    address: process.env.NEXT_PUBLIC_CONTACT_ADDRESS ?? "",
  },
  social: [] as Array<{ label: string; href: string }>,
  legalUpdated: "20 December 2026",
} as const;

export function hasContactChannel() {
  const { email, phone, address } = siteConfig.contact;
  return Boolean(email || phone || address);
}

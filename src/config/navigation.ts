export type NavLink = {
  label: string;
  href: string;
  summary?: string;
};

export type NavItem = {
  label: string;
  href: string;
  children?: NavLink[];
};

export const mainNavigation: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  {
    label: "Services",
    href: "/services",
    children: [
      {
        label: "Bookkeeping & Accounting Support",
        href: "/services/bookkeeping-accounting-support",
        summary: "Accurate books, timely reporting and dependable back-office support.",
      },
      {
        label: "Telecalling & BPO",
        href: "/services/telecalling-bpo",
        summary: "Customer conversations and business processes, run with care.",
      },
      {
        label: "Technology Training",
        href: "/services/technology-training",
        summary: "Practical programs across software, data, AI and cloud.",
      },
      {
        label: "Corporate Workshops",
        href: "/services/corporate-workshops",
        summary: "Focused learning experiences designed for your teams.",
      },
      {
        label: "Career Mentorship",
        href: "/services/career-mentorship",
        summary: "Guidance for professionals navigating what comes next.",
      },
    ],
  },
  {
    label: "Products",
    href: "/products",
    children: [
      {
        label: "Vayu BFSI Agent Platform",
        href: "/products/vayu-bfsi-agent-platform",
        summary: "Multi-agent AI for banking and financial services.",
      },
      {
        label: "Vayu Voice.ai",
        href: "/products/vayu-voice-ai",
        summary: "AI voice agents with speech and telephony integration.",
      },
      {
        label: "Vayu Learning",
        href: "/products/vayu-learning",
        summary: "A practical learning environment for modern technology skills.",
      },
    ],
  },
  { label: "Contact", href: "/contact" },
];

export const footerNavigation = [
  {
    title: "Services",
    links: [
      { label: "Bookkeeping & Accounting", href: "/services/bookkeeping-accounting-support" },
      { label: "Telecalling & BPO", href: "/services/telecalling-bpo" },
      { label: "Technology Training", href: "/services/technology-training" },
      { label: "Corporate Workshops", href: "/services/corporate-workshops" },
      { label: "Career Mentorship", href: "/services/career-mentorship" },
    ],
  },
  {
    title: "Products",
    links: [
      { label: "Vayu BFSI Agent Platform", href: "/products/vayu-bfsi-agent-platform" },
      { label: "Vayu Voice.ai", href: "/products/vayu-voice-ai" },
      { label: "Vayu Learning", href: "/products/vayu-learning" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About us", href: "/about" },
      { label: "Contact", href: "/contact" },
      { label: "Privacy policy", href: "/privacy" },
      { label: "Terms & conditions", href: "/terms" },
    ],
  },
];

export type Faq = {
  question: string;
  answer: string;
};

export type Capability = {
  title: string;
  description: string;
};

export type Step = {
  title: string;
  description: string;
};

export type Audience = {
  title: string;
  description: string;
};

export type ServiceIcon = "ledger" | "headset" | "code" | "workshop" | "compass";

export type Service = {
  slug: string;
  title: string;
  category: "Business services" | "Learning";
  icon: ServiceIcon;
  summary: string;
  headline: string;
  lede: string;
  overview: string[];
  capabilities: Capability[];
  deliverables: string[];
  audiences: Audience[];
  engagement: Step[];
  process: Step[];
  faqs: Faq[];
  related: string[];
};

export type ProductIcon = "network" | "voice" | "learning";

export type Product = {
  slug: string;
  name: string;
  category: string;
  icon: ProductIcon;
  summary: string;
  headline: string;
  lede: string;
  overview: string[];
  capabilities: Capability[];
  audiences: string[];
  approach: Step[];
  principles: string[];
  faqs: Faq[];
  related: string[];
};

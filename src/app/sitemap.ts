import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

const routes: Array<{
  path: string;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  priority: number;
}> = [
  { path: "/", changeFrequency: "monthly", priority: 1 },
  { path: "/about", changeFrequency: "monthly", priority: 0.8 },
  { path: "/services", changeFrequency: "monthly", priority: 0.9 },
  { path: "/services/bookkeeping-accounting-support", changeFrequency: "monthly", priority: 0.8 },
  { path: "/services/telecalling-bpo", changeFrequency: "monthly", priority: 0.8 },
  { path: "/services/technology-training", changeFrequency: "monthly", priority: 0.8 },
  { path: "/services/corporate-workshops", changeFrequency: "monthly", priority: 0.8 },
  { path: "/services/career-mentorship", changeFrequency: "monthly", priority: 0.8 },
  { path: "/products", changeFrequency: "monthly", priority: 0.9 },
  { path: "/products/vayu-bfsi-agent-platform", changeFrequency: "monthly", priority: 0.8 },
  { path: "/products/vayu-voice-ai", changeFrequency: "monthly", priority: 0.8 },
  { path: "/products/vayu-learning", changeFrequency: "monthly", priority: 0.8 },
  { path: "/contact", changeFrequency: "yearly", priority: 0.7 },
  { path: "/privacy", changeFrequency: "yearly", priority: 0.3 },
  { path: "/terms", changeFrequency: "yearly", priority: 0.3 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({
    url: new URL(route.path, siteConfig.url).toString(),
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}

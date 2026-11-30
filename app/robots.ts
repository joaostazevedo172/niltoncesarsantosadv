import type { MetadataRoute } from "next";
import { site } from "@/lib/siteConfig";

// Buscadores e buscas por IA liberados (Googlebot, OAI-SearchBot, Claude-SearchBot, PerplexityBot…).
export default function robots(): MetadataRoute.Robots {
  return { rules: [{ userAgent: "*", allow: "/" }], sitemap: `${site.url}/sitemap.xml`, host: site.url };
}

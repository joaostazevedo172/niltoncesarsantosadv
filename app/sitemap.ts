import type { MetadataRoute } from "next";
import { areas, site } from "@/lib/siteConfig";
import { posts } from "@/lib/posts";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const fixas = ["", "/areas-de-atuacao", "/profissional", "/institucional", "/contato", "/politica-de-privacidade", "/termos-de-uso"].map((p) => ({
    url: `${site.url}${p}`, lastModified: now, changeFrequency: "monthly" as const, priority: p === "" ? 1 : p.startsWith("/politica") || p.startsWith("/termos") ? 0.3 : 0.8,
  }));
  const areaUrls = areas.map((a) => ({ url: `${site.url}/areas-de-atuacao/${a.slug}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.8 }));
  const postUrls = posts.map((p) => ({ url: `${site.url}/blog/${p.slug}`, lastModified: new Date(p.data), priority: 0.6 }));
  return [...fixas, ...areaUrls, ...(posts.length ? [{ url: `${site.url}/blog`, lastModified: now }] : []), ...postUrls];
}

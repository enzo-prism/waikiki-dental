import type { MetadataRoute } from "next";
import { guideRoutes } from "@/lib/patient-guides";
import { absoluteUrl, canonicalPageRoutes, siteLastUpdated } from "@/lib/site";

/** Pages whose visible content changed after `siteLastUpdated`. */
const pageUpdated: Record<string, string> = {};

const allSitemapRoutes = [
  ...canonicalPageRoutes,
  "guides",
  ...guideRoutes,
];

export default function sitemap(): MetadataRoute.Sitemap {
  return allSitemapRoutes.map((path) => ({
    url: absoluteUrl(path ? `/${path}/` : "/"),
    lastModified: new Date(pageUpdated[path] ?? siteLastUpdated),
    changeFrequency: path ? "monthly" : "weekly",
    priority: path === "" ? 1 : path.startsWith("guides/") ? 0.65 : 0.75,
  }));
}

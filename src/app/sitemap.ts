import type { MetadataRoute } from "next";
import { patientGuides } from "@/lib/patient-guides";
import { patientTools } from "@/lib/patient-tools";
import { absoluteUrl, canonicalPageRoutes, siteLastUpdated } from "@/lib/site";

/** Per-route update dates so sitemap freshness tracks real substantive edits. */
const pageUpdated: Record<string, string> = {
  ...Object.fromEntries(patientGuides.map((guide) => [`guides/${guide.slug}`, guide.updatedOn])),
  ...Object.fromEntries(patientTools.map((tool) => [`tools/${tool.slug}`, tool.updatedOn])),
};

const allSitemapRoutes = [
  ...canonicalPageRoutes,
  "guides",
  ...patientGuides.map((guide) => `guides/${guide.slug}`),
  "tools",
  ...patientTools.map((tool) => `tools/${tool.slug}`),
];

export default function sitemap(): MetadataRoute.Sitemap {
  return allSitemapRoutes.map((path) => ({
    url: absoluteUrl(path ? `/${path}/` : "/"),
    lastModified: new Date(pageUpdated[path] ?? siteLastUpdated),
    changeFrequency: path ? "monthly" : "weekly",
    priority:
      path === ""
        ? 1
        : path.startsWith("guides/")
          ? 0.65
          : path.startsWith("tools/")
            ? 0.7
            : 0.75,
  }));
}

import type { MetadataRoute } from "next";
import { patientGuides } from "@/lib/patient-guides";
import { patientTools } from "@/lib/patient-tools";
import { absoluteUrl, canonicalPageRoutes } from "@/lib/site";

// Update only the routes whose content or structured data changed. The
// December 9 release updated the shared practice graph across the site.
// Omit lastmod for a new route until it has a confirmed date.
const pageUpdated: Record<string, string> = {
  "": "2026-12-09",
  "michael-narodovich-dmd": "2026-12-09",
  "roseville-dental-care": "2026-12-09",
  "waikiki-dental-roseville": "2026-12-09",
  "new-patients": "2026-12-09",
  "patient-testimonials": "2026-12-09",
  "contact-waikiki-dental": "2026-12-09",
  "orthodontics": "2026-12-09",
  "oral-sedation": "2026-12-09",
  "request-appointment": "2026-12-09",
  "granite-bay-dentist": "2026-12-09",
  "rocklin-dentist": "2026-12-09",
  "lincoln-dentist": "2026-12-09",
  "sun-city-roseville-dentist": "2026-12-09",
  "west-roseville-dentist": "2026-12-09",
  "folsom-sedation-dentist": "2026-12-09",
  "citrus-heights-dentist": "2026-12-09",
  "loomis-dentist": "2026-12-09",
  "el-dorado-hills-dentist": "2026-12-09",
  "auburn-sedation-dentist": "2026-12-09",
  "cleanings-exams": "2026-12-09",
  "composite-fillings": "2026-12-09",
  "dental-crowns": "2026-12-09",
  "digital-x-ray": "2026-12-09",
  "early-dental-care": "2026-12-09",
  "smile-makeover": "2026-12-09",
  "teeth-whitening": "2026-12-09",
  "veneers": "2026-12-09",
  "roseville-invisalign": "2026-12-09",
  "traditional-braces": "2026-12-09",
  "roseville-dental-implants": "2026-12-09",
  "iv-sedation": "2026-12-09",
  "dental-emergencies": "2026-12-09",
  "guides": "2026-12-09",
  "tools": "2026-12-09",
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
    lastModified: pageUpdated[path] ? new Date(pageUpdated[path]) : undefined,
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

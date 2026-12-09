import type { MetadataRoute } from "next";
import { isPreviewDeploy, site } from "@/lib/site";

/**
 * Explicit allowlist for major search and answer-engine crawlers on production,
 * while keeping preview deployments fully disallowed.
 */
const productionAiCrawlers = [
  "Googlebot",
  "Google-Extended",
  "Bingbot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "PerplexityBot",
  "Claude-SearchBot",
  "ClaudeBot",
  "Applebot",
  "Applebot-Extended",
];

export default function robots(): MetadataRoute.Robots {
  if (isPreviewDeploy) {
    return {
      rules: {
        userAgent: "*",
        disallow: "/",
      },
      host: site.baseUrl,
    };
  }

  return {
    rules: [
      { userAgent: "*", allow: "/" },
      ...productionAiCrawlers.map((userAgent) => ({
        userAgent,
        allow: "/",
      })),
    ],
    sitemap: `${site.baseUrl}/sitemap.xml`,
    host: site.baseUrl,
  };
}

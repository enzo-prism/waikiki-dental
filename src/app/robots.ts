import type { MetadataRoute } from "next";
import { isPreviewDeploy, site } from "@/lib/site";

/**
 * Explicit allowlist for major search and answer-engine crawlers on production,
 * while keeping preview deployments fully disallowed.
 *
 * Do not Disallow by Host on the production build. Aliases such as
 * waikiki-dental.vercel.app must stay crawlable so Googlebot can see the
 * host-based X-Robots-Tag: noindex, nofollow from next.config.ts. Blocking
 * those URLs in robots.txt would leave already-indexed aliases in results.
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

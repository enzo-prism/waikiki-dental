import type { NextConfig } from "next";

/** The only hosts that should be indexed; every other host gets noindex. */
export const productionHost = "waikikidental.com";

/** Host values in `has`/`missing` are anchored regexes; escape the dots. */
const escapeHost = (host: string) => host.replace(/\./g, "\\.");

/** Apex plus www; Next anchors this as `^pattern$` against the hostname. */
export const indexableHostPattern = `(?:www\\.)?${escapeHost(productionHost)}`;

export const robotsNoindexHeader = "noindex, nofollow";

/**
 * Production Content-Security-Policy. The site is fully static, so there are
 * no per-request nonces: Next's inline bootstrap scripts and the inline
 * JSON-LD need 'unsafe-inline'. External origins are limited to GA4
 * (gtag.js + collection), Formspree, and the Jarvis scheduler iframe.
 * Vercel Web Analytics loads from /_vercel/insights on this origin in
 * production, so 'self' covers it. frame-ancestors stays 'none' so other
 * sites cannot embed this origin; X-Frame-Options DENY matches that.
 */
export function contentSecurityPolicy() {
  const googleAnalytics = [
    "https://www.googletagmanager.com",
    "https://*.google-analytics.com",
    "https://*.analytics.google.com",
    // GA4 also beacons to www.google.com/g/collect; without it hits are
    // blocked (verified against a production build on 2026-09-24).
    "https://www.google.com",
  ];
  const directives: Record<string, string[]> = {
    "default-src": ["'self'"],
    "script-src": ["'self'", "'unsafe-inline'", "https://www.googletagmanager.com"],
    "style-src": ["'self'", "'unsafe-inline'"],
    "img-src": ["'self'", "data:", "blob:", ...googleAnalytics],
    "font-src": ["'self'"],
    "media-src": ["'self'"],
    "connect-src": ["'self'", ...googleAnalytics, "https://formspree.io"],
    "form-action": ["'self'", "https://formspree.io"],
    "frame-src": ["https://schedule.jarvisanalytics.com"],
    "object-src": ["'none'"],
    "base-uri": ["'self'"],
    "frame-ancestors": ["'none'"],
    "upgrade-insecure-requests": [],
  };
  return Object.entries(directives)
    .map(([name, values]) => [name, ...values].join(" "))
    .join("; ");
}

export const securityHeaders = [
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value:
      "accelerometer=(), browsing-topics=(), camera=(), geolocation=(), gyroscope=(), magnetometer=(), microphone=(), payment=(), usb=()",
  },
];

type LegacyRedirect = {
  source: string;
  destination: string;
} & ({ permanent: true } | { statusCode: 301 });

/** Origin every old host and path should land on, in a single hop. */
export const canonicalOrigin = `https://${productionHost}`;

/** The pre-redesign site lived on www; Google still holds some of its URLs. */
export const legacyWwwHost = `www.${productionHost}`;

/**
 * Old URLs and retired pages. Every destination must be a live canonical page,
 * never another redirect source, so each old URL resolves in one hop.
 */
export const legacyRedirects: LegacyRedirect[] = [
  { source: "/cosmetic-dentistry/", destination: "/smile-makeover/", permanent: true },
  { source: "/roseville-family-dentist/", destination: "/cleanings-exams/", permanent: true },
  { source: "/family-dentistry/", destination: "/cleanings-exams/", permanent: true },
  {
    source: "/dental-blog/2746154-say-goodbye-to-dental-anxiety-with-iv-sedation/",
    destination: "/iv-sedation/",
    permanent: true,
  },
  { source: "/iv-sedation-roseville/", destination: "/iv-sedation/", permanent: true },
  { source: "/orthodontist-roseville/", destination: "/orthodontics/", permanent: true },
  { source: "/roseville-dental-emergencies/", destination: "/dental-emergencies/", permanent: true },
  { source: "/roseville-teeth-whitening/", destination: "/teeth-whitening/", permanent: true },
  { source: "/roseville-veneers/", destination: "/veneers/", permanent: true },
  { source: "/appointments/", destination: "/request-appointment/", permanent: true },
  // Conversion URL: extra segments (ads, relative links, index.html) must
  // land on the real form. :path+ requires at least one extra segment so
  // /request-appointment/ itself is not redirected. Query strings pass through.
  { source: "/request-appointment/:path+", destination: "/request-appointment/", permanent: true },
  { source: "/request-appointment/:path+/", destination: "/request-appointment/", permanent: true },
  // Same-day/CEREC crowns are not offered; traditional crowns are.
  {
    source: "/roseville-cerec-same-day-crowns/",
    destination: "/dental-crowns/",
    statusCode: 301,
  },
  // Bonding is not offered, so the retired page goes to the services hub.
  { source: "/dental-bonding/", destination: "/roseville-dental-care/", permanent: true },
  { source: "/dental-implants/", destination: "/roseville-dental-implants/", permanent: true },
  { source: "/invisalign/", destination: "/roseville-invisalign/", permanent: true },
  { source: "/meet-our-doctors/", destination: "/dr-narodovich/", permanent: true },
  { source: "/michael-narodovich-dds/", destination: "/dr-narodovich/", permanent: true },
  { source: "/michael-narodovich-dmd/", destination: "/dr-narodovich/", permanent: true },
  { source: "/michael-narodovich-dmd", destination: "/dr-narodovich/", permanent: true },
  { source: "/privacy-policy/", destination: "/privacy-practices/", permanent: true },
  { source: "/our-practice/", destination: "/waikiki-dental-roseville/", permanent: true },
  { source: "/contact/", destination: "/contact-waikiki-dental/", permanent: true },
  { source: "/our-practice/testimonials/", destination: "/patient-testimonials/", permanent: true },
  { source: "/patient-reviews/", destination: "/patient-testimonials/", permanent: true },
  { source: "/procedures/restorations/dental-implants/", destination: "/roseville-dental-implants/", permanent: true },
  { source: "/dental-implants/full-arch-replacement/", destination: "/roseville-dental-implants/", permanent: true },
  { source: "/procedures/dental-anxiety-and-fear/", destination: "/iv-sedation/", permanent: true },
  { source: "/six-month-smiles/", destination: "/orthodontics/", permanent: true },
  { source: "/dental-blog/", destination: "/iv-sedation/", permanent: true },
  {
    source: "/dental-blog/2758117-relaxation-dentist-sedation-roseville-ca/",
    destination: "/iv-sedation/",
    permanent: true,
  },
  {
    source: "/dental-blog/2758118-the-benefits-of-iv-sedation/",
    destination: "/iv-sedation/",
    permanent: true,
  },
  {
    source: "/dental-blog/2758133-sedation-dentistry-in-roseville-ca/",
    destination: "/iv-sedation/",
    permanent: true,
  },
  { source: "/dental-blog/archive-202508/", destination: "/iv-sedation/", permanent: true },
  { source: "/dental-blog/archive-202606/", destination: "/iv-sedation/", permanent: true },
  { source: "/dental-blog/archive-202607/", destination: "/iv-sedation/", permanent: true },
  {
    source: "/dental-blog/category/sedation-dentistry/",
    destination: "/iv-sedation/",
    permanent: true,
  },
];

/**
 * Host-matched twins of `legacyRedirects` for the old www host, so
 * `www.waikikidental.com/invisalign/` goes straight to
 * `https://waikikidental.com/roseville-invisalign/` instead of hopping to the
 * apex first. They run before the www catch-alls, which keep the path (and
 * the trailing slash pages are served at) for every other URL. Only effective
 * while the www domain is served by this deployment rather than redirected by
 * a Vercel domain setting (see docs/ANALYTICS-SEARCH.md, "Old www addresses").
 */
export function siteRedirects() {
  const www = [{ type: "host" as const, value: escapeHost(legacyWwwHost) }];
  return [
    ...legacyRedirects.map((rule) => ({
      ...rule,
      has: www,
      destination: `${canonicalOrigin}${rule.destination}`,
    })),
    // Every other www URL keeps its path, in one hop. Files and
    // /.well-known/ keep their exact path; pages always get the trailing
    // slash the apex serves them at (Next may match without it, so a plain
    // `/:path*` would land on /iv-sedation and take a second hop).
    {
      source: "/.well-known/:path*",
      has: www,
      destination: `${canonicalOrigin}/.well-known/:path*`,
      permanent: true,
    },
    {
      source: "/:file((?:[^/]+/)*[^/]+\\.\\w+)",
      has: www,
      destination: `${canonicalOrigin}/:file`,
      permanent: true,
    },
    {
      source: "/:path+",
      has: www,
      destination: `${canonicalOrigin}/:path+/`,
      permanent: true,
    },
    { source: "/", has: www, destination: `${canonicalOrigin}/`, permanent: true },
    ...legacyRedirects,
  ];
}

const nextConfig: NextConfig = {
  trailingSlash: true,
  poweredByHeader: false,
  experimental: {
    // Next 16.3 turns Turbopack's build cache on by default. On Vercel, the
    // restored cache compiled a stale globals.css: new Tailwind utilities,
    // but the previous commit's hand-written CSS (preview of PR #11,
    // 2026-10-07). Builds take ~40s, so correctness wins over a warm cache.
    turbopackFileSystemCacheForBuild: false,
  },
  async headers() {
    // CSP is production-only: dev HMR and React's dev tooling need eval and
    // websocket connections that the production policy intentionally blocks.
    const csp =
      process.env.NODE_ENV === "development"
        ? []
        : [{ key: "Content-Security-Policy", value: contentSecurityPolicy() }];
    return [
      { source: "/:path*", headers: [...securityHeaders, ...csp] },
      {
        // Any host other than waikikidental.com / www.waikikidental.com —
        // including waikiki-dental.vercel.app and preview aliases — must
        // not be indexed. `missing` is the inverse of a host `has`: Next
        // anchors the value as ^pattern$ against the port-less hostname,
        // so the header is omitted on the two production hosts and sent
        // everywhere else. `has` would apply the header *to* production.
        // Do not intercept robots.txt by Host: Google needs to crawl
        // alias URLs to observe this header. Preview deploys still
        // Disallow via robots.ts (VERCEL_ENV=preview).
        source: "/:path*",
        missing: [{ type: "host", value: indexableHostPattern }],
        headers: [{ key: "X-Robots-Tag", value: robotsNoindexHeader }],
      },
    ];
  },
  // Imagery is self-hosted in /public/media, so no remote patterns are needed.
  async redirects() {
    return siteRedirects();
  },
};

export default nextConfig;

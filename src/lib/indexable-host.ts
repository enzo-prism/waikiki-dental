/** Apex host Google should index. Every other host gets noindex. */
export const productionHost = "waikikidental.com";

/** Pre-redesign host; still a production hostname, even though it 308s to apex. */
export const legacyWwwHost = `www.${productionHost}`;

export const indexableHosts = [productionHost, legacyWwwHost] as const;

export const robotsNoindexHeader = "noindex, nofollow";

/** Host values in Next `has`/`missing` are anchored regexes; escape the dots. */
export const escapeHost = (host: string) => host.replace(/\./g, "\\.");

/**
 * Matches `waikikidental.com` and `www.waikikidental.com` only.
 * Next/Vercel anchors this as `^pattern$` against the port-less hostname, so
 * `*.vercel.app` and other aliases do not match and receive X-Robots-Tag.
 */
export const indexableHostPattern = `(?:www\\.)?${escapeHost(productionHost)}`;

export const nonProductionRobotsTxt = "User-agent: *\nDisallow: /\n";

export function hostnameOf(hostHeader: string | null | undefined): string {
  return (hostHeader ?? "").split(":")[0].toLowerCase();
}

export function isIndexableHost(hostHeader: string | null | undefined): boolean {
  const host = hostnameOf(hostHeader);
  return host === productionHost || host === legacyWwwHost;
}

/** Next/Vercel host conditions are anchored regexes (`^pattern$`). */
export function hostConditionMatches(pattern: string, host: string): boolean {
  return new RegExp(`^${pattern}$`).test(host);
}

export function shouldServeDisallowAllRobots(
  pathname: string,
  hostHeader: string | null | undefined,
): boolean {
  return pathname === "/robots.txt" && !isIndexableHost(hostHeader);
}

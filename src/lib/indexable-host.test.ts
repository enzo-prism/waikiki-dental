import assert from "node:assert/strict";
import { describe, it } from "node:test";
import nextConfig, {
  indexableHostPattern,
  legacyWwwHost,
  productionHost,
  robotsNoindexHeader,
} from "../../next.config.ts";
import {
  hostConditionMatches,
  indexableHostPattern as libIndexableHostPattern,
  isIndexableHost,
  legacyWwwHost as libLegacyWwwHost,
  nonProductionRobotsTxt,
  productionHost as libProductionHost,
  robotsNoindexHeader as libRobotsNoindexHeader,
  shouldServeDisallowAllRobots,
} from "./indexable-host.ts";

describe("indexable production hosts", () => {
  it("keeps next.config host constants in lockstep with the shared helper", () => {
    assert.equal(productionHost, libProductionHost);
    assert.equal(legacyWwwHost, libLegacyWwwHost);
    assert.equal(indexableHostPattern, libIndexableHostPattern);
    assert.equal(robotsNoindexHeader, libRobotsNoindexHeader);
  });

  it("treats only the apex and www hosts as indexable", () => {
    assert.equal(isIndexableHost("waikikidental.com"), true);
    assert.equal(isIndexableHost("www.waikikidental.com"), true);
    assert.equal(isIndexableHost("WAIKIKIDENTAL.COM"), true);
    assert.equal(isIndexableHost("waikikidental.com:443"), true);

    assert.equal(isIndexableHost("waikiki-dental-preview.vercel.app"), false);
    assert.equal(isIndexableHost("waikiki-dental.vercel.app"), false);
    assert.equal(isIndexableHost("waikiki-dental-preview-git-main.vercel.app"), false);
    assert.equal(isIndexableHost("localhost"), false);
    assert.equal(isIndexableHost("localhost:3000"), false);
    assert.equal(isIndexableHost("notwaikikidental.com"), false);
    assert.equal(isIndexableHost("wwwXwaikikidental.com"), false);
    assert.equal(isIndexableHost(null), false);
  });

  it("serves disallow-all robots.txt only on /robots.txt of non-production hosts", () => {
    assert.equal(shouldServeDisallowAllRobots("/robots.txt", "waikiki-dental.vercel.app"), true);
    assert.equal(shouldServeDisallowAllRobots("/robots.txt", productionHost), false);
    assert.equal(shouldServeDisallowAllRobots("/robots.txt", legacyWwwHost), false);
    assert.equal(shouldServeDisallowAllRobots("/", "waikiki-dental.vercel.app"), false);
    assert.match(nonProductionRobotsTxt, /User-agent: \*\nDisallow: \/\n/);
  });
});

describe("host-based X-Robots-Tag", () => {
  it("noindexes every host except waikikidental.com and www.waikikidental.com", async () => {
    const rules = await nextConfig.headers!();
    const noindex = rules.find((rule) =>
      rule.headers.some((header) => header.key === "X-Robots-Tag"),
    );

    assert.equal(noindex?.source, "/:path*");
    assert.equal(noindex?.has, undefined, "use missing so the header is the default");
    assert.deepEqual(noindex?.missing, [{ type: "host", value: indexableHostPattern }]);
    assert.equal(indexableHostPattern, "(?:www\\.)?waikikidental\\.com");

    const header = noindex?.headers.find((item) => item.key === "X-Robots-Tag");
    assert.equal(header?.value, robotsNoindexHeader);
    assert.equal(header?.value, "noindex, nofollow");

    const pattern = noindex?.missing?.[0]?.value ?? "";
    assert.equal(hostConditionMatches(pattern, productionHost), true);
    assert.equal(hostConditionMatches(pattern, legacyWwwHost), true);
    // `missing` applies the header when the host does *not* match.
    assert.equal(hostConditionMatches(pattern, "waikiki-dental.vercel.app"), false);
    assert.equal(hostConditionMatches(pattern, "waikiki-dental-preview.vercel.app"), false);
    assert.equal(hostConditionMatches(pattern, "example.vercel.app"), false);
    assert.equal(hostConditionMatches(pattern, "notwaikikidental.com"), false);
  });
});

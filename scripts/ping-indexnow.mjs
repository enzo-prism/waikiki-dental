#!/usr/bin/env node
/**
 * Submits all canonical URLs from the live sitemap to IndexNow (Bing,
 * Microsoft Copilot, DuckDuckGo, and ChatGPT Search discovery).
 *
 * Usage: node scripts/ping-indexnow.mjs
 */

const HOST = "waikikidental.com";
const KEY = "8f4a9c2e7b1d4e6f9a0c3b5d8e2f1a4c";
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;
const SITEMAP_URL = `https://${HOST}/sitemap.xml`;

async function main() {
  const keyCheck = await fetch(KEY_LOCATION);
  if (!keyCheck.ok || (await keyCheck.text()).trim() !== KEY) {
    throw new Error(`IndexNow key verification failed at ${KEY_LOCATION} (status ${keyCheck.status})`);
  }

  const sitemapRes = await fetch(SITEMAP_URL);
  if (!sitemapRes.ok) {
    throw new Error(`Failed to fetch sitemap at ${SITEMAP_URL} (status ${sitemapRes.status})`);
  }
  const xml = await sitemapRes.text();
  const urls = Array.from(xml.matchAll(/<loc>(.*?)<\/loc>/g), (m) => m[1].trim());
  if (urls.length === 0) {
    throw new Error("No URLs found in sitemap.xml");
  }

  const payload = {
    host: HOST,
    key: KEY,
    keyLocation: KEY_LOCATION,
    urlList: urls,
  };

  const res = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const body = await res.text();
    throw new Error(`IndexNow API returned ${res.status}: ${body}`);
  }

  console.log(`IndexNow accepted ${urls.length} URLs (HTTP ${res.status}).`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

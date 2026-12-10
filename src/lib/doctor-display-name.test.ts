import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, it } from "node:test";
import { reviewExcerpts, reviewThemeLabels, reviewTopics } from "./site.ts";

/** Patient-authored Google excerpts. Do not edit these strings. */
export const verbatimGoogleReviewQuotes = [
  "Dr. Mike is a friendly, professional, talented dentist. I especially appreciate his sedation services.",
  "Great location and welcoming team. Dr. Mike is awesome.",
] as const;

function sourceFiles(dir: string): string[] {
  const names: string[] = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === "node_modules") continue;
      names.push(...sourceFiles(path));
      continue;
    }
    if (!/\.(ts|tsx)$/.test(entry.name)) continue;
    if (entry.name.endsWith(".test.ts")) continue;
    names.push(path);
  }
  return names;
}

describe("doctor display name", () => {
  it("keeps the two Google review excerpts verbatim", () => {
    const quotes = reviewExcerpts.map((review) => review.quote);
    for (const quote of verbatimGoogleReviewQuotes) {
      assert.equal(quotes.includes(quote), true, quote);
    }
    assert.equal(
      quotes.filter((quote) => quote.includes("Dr. Mike")).length,
      verbatimGoogleReviewQuotes.length,
    );
  });

  it("uses Dr. Narodovich for our own review labels", () => {
    assert.equal(reviewThemeLabels.doctor, "Dr. Narodovich");
    assert.equal(
      reviewTopics.find((topic) => topic.mentions === 58)?.label,
      "Dr. Narodovich",
    );
  });

  it("does not use Dr. Mike in site copy outside those quoted reviews", () => {
    const srcRoot = join(import.meta.dirname, "..");
    let remainder = sourceFiles(srcRoot)
      .map((path) => readFileSync(path, "utf8"))
      .join("\n");
    for (const quote of verbatimGoogleReviewQuotes) {
      remainder = remainder.split(quote).join("");
    }
    assert.doesNotMatch(remainder, /Dr\. Mike/);
  });
});

import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { oralSedationGuide, visibleCareQuestions } from "./care-guides.ts";
import { localAreas } from "./local-areas.ts";
import { guideRoutes, patientGuides, relatedPatientGuides } from "./patient-guides.ts";
import { patientTools, toolRoutes } from "./patient-tools.ts";
import {
  canonicalPageRoutes,
  dentistJsonLd,
  formatIsoDate,
  localAreaSlugs,
  medicalEntities,
  serviceAreaEntities,
  site,
} from "./site.ts";

const renderedTitle = (title: string) => `${title} | ${site.name}`;
const bannedMarketing =
  /\$|\d+\s*%|\bfree\b|guarantee|\bspecial\b|discount|24\/7|walk[-\s]?in|painless|bonding/i;

const validInternalPaths = new Set([
  ...canonicalPageRoutes.map((slug) => (slug ? `/${slug}/` : "/")),
  "/guides/",
  ...guideRoutes.map((route) => `/${route}/`),
  "/tools/",
  ...toolRoutes.map((route) => `/${route}/`),
]);

describe("entity disambiguation and verified Wikidata areaServed", () => {
  it("disambiguates Roseville, CA from Waikiki, Hawaii with verified Wikidata entities", () => {
    assert.match(dentistJsonLd.disambiguatingDescription, /Roseville, California/);
    assert.match(dentistJsonLd.disambiguatingDescription, /not located in Waikiki, Hawaii/);
    assert.ok(serviceAreaEntities.length >= 10);
    // Verify exact corrected Wikidata Q-IDs for core South Placer entities
    assert.equal(
      serviceAreaEntities.find((e) => e.name === "Roseville, California")?.sameAs,
      "https://www.wikidata.org/wiki/Q491340",
    );
    assert.equal(
      serviceAreaEntities.find((e) => e.name === "Granite Bay, California")?.sameAs,
      "https://www.wikidata.org/wiki/Q2327725",
    );
    assert.equal(
      serviceAreaEntities.find((e) => e.name === "Rocklin, California")?.sameAs,
      "https://www.wikidata.org/wiki/Q984599",
    );
    assert.equal(
      serviceAreaEntities.find((e) => e.name === "Lincoln, California")?.sameAs,
      "https://www.wikidata.org/wiki/Q966492",
    );
    assert.equal(
      serviceAreaEntities.find((e) => e.name === "Placer County, California")?.sameAs,
      "https://www.wikidata.org/wiki/Q156353",
    );
    for (const entity of [...serviceAreaEntities, ...Object.values(medicalEntities)]) {
      assert.match(entity.sameAs, /^https:\/\/www\.wikidata\.org\/wiki\/Q\d+$/);
    }
    assert.deepEqual(dentistJsonLd.areaServed, serviceAreaEntities);
    assert.ok(dentistJsonLd.sameAs.includes("https://www.yelp.com/biz/waikiki-dental-roseville"));
  });

  it("formats ISO dates cleanly in UTC without timezone drift", () => {
    assert.equal(formatIsoDate("2026-12-09"), "December 9, 2026");
    assert.equal(formatIsoDate("2026-01-01"), "January 1, 2026");
  });
});

describe("regional specialty and demographic landing pages", () => {
  it("keeps all localAreas synced with localAreaSlugs, clean metadata, and verified guardrails", () => {
    assert.deepEqual(
      localAreas.map((area) => area.slug),
      [...localAreaSlugs],
    );
    assert.equal(localAreas.length, 10);
    for (const area of localAreas) {
      assert.ok(canonicalPageRoutes.includes(area.slug), area.slug);
      assert.ok(
        renderedTitle(area.seoTitle).length <= 60,
        `${area.slug} title is ${renderedTitle(area.seoTitle).length} chars`,
      );
      assert.ok(
        area.seoDescription.length <= 155,
        `${area.slug} description is ${area.seoDescription.length} chars`,
      );
      const copy = [
        area.seoTitle,
        area.seoDescription,
        area.h1,
        area.intro,
        area.driveNote,
        ...area.sections.flatMap((s) => [s.heading, s.body]),
        ...area.questions.flatMap((q) => [q.question, q.answer]),
      ].join(" ");
      assert.doesNotMatch(copy, bannedMarketing, area.slug);
      for (const phone of copy.match(/\(\d{3}\) \d{3}-\d{4}/g) ?? []) {
        assert.equal(phone, site.phone, area.slug);
      }
      for (const link of area.relatedGuides) {
        assert.ok(validInternalPaths.has(link.href), `${area.slug} -> ${link.href}`);
      }
    }
  });
});

describe("oral conscious sedation page, patient guides, and interactive tools", () => {
  it("keeps oral sedation copy accurate, licensed, and free of banned claims", () => {
    assert.ok(canonicalPageRoutes.includes("oral-sedation"));
    const copy = [
      oralSedationGuide.title ?? "",
      ...oralSedationGuide.sections.flatMap((s) => [s.heading, s.body]),
      ...visibleCareQuestions(oralSedationGuide).flatMap((q) => [q.question, q.answer]),
    ].join(" ");
    assert.doesNotMatch(copy, bannedMarketing);
    assert.match(copy, /1628/);
    assert.match(oralSedationGuide.source.href, /^https:\/\/www\.mouthhealthy\.org\//);
    for (const link of [...oralSedationGuide.links, ...(oralSedationGuide.relatedGuides ?? [])]) {
      assert.ok(validInternalPaths.has(link.href), `oral-sedation -> ${link.href}`);
    }
  });

  it("keeps all 24 patient guides accurate, table-backed, unique, and within SERP limits", () => {
    assert.equal(patientGuides.length, 24);
    const slugs = new Set<string>();
    for (const guide of patientGuides) {
      assert.equal(slugs.has(guide.slug), false, `duplicate slug ${guide.slug}`);
      slugs.add(guide.slug);
      assert.ok(
        renderedTitle(guide.seoTitle).length <= 60,
        `${guide.slug} title is ${renderedTitle(guide.seoTitle).length} chars`,
      );
      assert.ok(
        guide.seoDescription.length <= 155,
        `${guide.slug} description is ${guide.seoDescription.length} chars`,
      );
      assert.ok(guide.quickAnswer.length >= 120, `${guide.slug} quickAnswer`);
      assert.ok(guide.table.headers.length >= 2, `${guide.slug} table headers`);
      assert.ok(guide.table.rows.length >= 3, `${guide.slug} table rows`);
      for (const row of guide.table.rows) {
        assert.equal(row.length, guide.table.headers.length, `${guide.slug} row column count`);
      }
      assert.ok(guide.about.length >= 1, `${guide.slug} about entities`);
      assert.ok(guide.sections.length >= 4, `${guide.slug} sections`);
      assert.ok(guide.questions.length >= 3, `${guide.slug} questions`);
      assert.match(guide.source.href, /^https:\/\/www\.mouthhealthy\.org\//, guide.slug);
      const copy = [
        guide.title,
        guide.seoTitle,
        guide.seoDescription,
        guide.summary,
        guide.quickAnswer,
        guide.intro,
        guide.table.caption,
        ...guide.table.headers,
        ...guide.table.rows.flat(),
        ...guide.sections.flatMap((s) => [s.heading, s.body]),
        ...guide.questions.flatMap((q) => [q.question, q.answer]),
      ].join(" ");
      assert.doesNotMatch(copy, bannedMarketing, guide.slug);
      for (const phone of copy.match(/\(\d{3}\) \d{3}-\d{4}/g) ?? []) {
        assert.equal(phone, site.phone, guide.slug);
      }
      if (guide.slug !== "lab-made-crowns-vs-same-day-crowns") {
        assert.doesNotMatch(copy, /same[-\s]?day|cerec/i, guide.slug);
      } else {
        assert.match(copy, /does not|no:|no\./i, guide.slug);
      }
      for (const link of guide.relatedLinks) {
        assert.ok(validInternalPaths.has(link.href), `${guide.slug} -> ${link.href}`);
      }
      const qNames = guide.questions.map((q) => q.question);
      assert.equal(new Set(qNames).size, qNames.length, guide.slug);
    }
  });

  it("claims a doctor review only for guides with a recorded review date", () => {
    for (const guide of patientGuides) {
      if (guide.reviewedOn) {
        assert.ok(guide.reviewedOn <= guide.updatedOn, guide.slug);
      }
    }
    assert.deepEqual(
      patientGuides.filter((guide) => !guide.reviewedOn).map((guide) => guide.slug),
      [
        "temporary-crown-fell-off-what-to-do",
        "tooth-pain-after-dental-crown",
        "dental-crown-fell-off-what-to-do",
        "broken-bracket-or-poking-wire",
        "teeth-whitening-options-compared",
        "porcelain-veneers-vs-crowns",
      ],
    );
  });

  it("links every guide from at least one other guide and never to itself", () => {
    const linked = new Set<string>();
    for (const guide of patientGuides) {
      const related = relatedPatientGuides(guide);
      assert.equal(related.length, 3, guide.slug);
      assert.ok(!related.includes(guide), guide.slug);
      for (const item of related) linked.add(`/guides/${item.slug}/`);
      for (const { href } of guide.relatedLinks) linked.add(href);
    }
    for (const guide of patientGuides) {
      assert.ok(linked.has(`/guides/${guide.slug}/`), `${guide.slug} has no guide linking to it`);
    }
  });

  it("keeps all 5 interactive patient tools accurate, table-backed, and free of banned claims", () => {
    assert.equal(patientTools.length, 5);
    const slugs = new Set<string>();
    for (const tool of patientTools) {
      assert.equal(slugs.has(tool.slug), false, `duplicate tool slug ${tool.slug}`);
      slugs.add(tool.slug);
      assert.ok(
        renderedTitle(tool.seoTitle).length <= 60,
        `${tool.slug} title is ${renderedTitle(tool.seoTitle).length} chars`,
      );
      assert.ok(
        tool.seoDescription.length <= 155,
        `${tool.slug} description is ${tool.seoDescription.length} chars`,
      );
      assert.ok(tool.quickAnswer.length >= 120, `${tool.slug} quickAnswer`);
      assert.ok(tool.table.headers.length >= 3, `${tool.slug} table headers`);
      assert.ok(tool.table.rows.length >= 3, `${tool.slug} table rows`);
      assert.match(tool.source.href, /^https:\/\/www\.mouthhealthy\.org\//, tool.slug);
      for (const link of tool.relatedLinks) {
        assert.ok(validInternalPaths.has(link.href), `${tool.slug} -> ${link.href}`);
      }
      const copy = [
        tool.title,
        tool.seoTitle,
        tool.seoDescription,
        tool.summary,
        tool.quickAnswer,
        tool.intro,
        tool.table.caption,
        ...tool.table.headers,
        ...tool.table.rows.flat(),
        ...tool.questions.flatMap((q) => [q.question, q.answer]),
      ].join(" ");
      assert.doesNotMatch(copy, bannedMarketing, tool.slug);
      for (const phone of copy.match(/\(\d{3}\) \d{3}-\d{4}/g) ?? []) {
        assert.equal(phone, site.phone, tool.slug);
      }
    }
  });
});

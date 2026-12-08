import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { oralSedationGuide, visibleCareQuestions } from "./care-guides.ts";
import { localAreas } from "./local-areas.ts";
import { guideRoutes, patientGuides } from "./patient-guides.ts";
import {
  canonicalPageRoutes,
  dentistJsonLd,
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
]);

describe("entity disambiguation and structured areaServed", () => {
  it("disambiguates Roseville, CA from Waikiki, Hawaii with Wikidata entities", () => {
    assert.match(dentistJsonLd.disambiguatingDescription, /Roseville, California/);
    assert.match(dentistJsonLd.disambiguatingDescription, /not located in Waikiki, Hawaii/);
    assert.ok(serviceAreaEntities.length >= 5);
    for (const entity of serviceAreaEntities) {
      assert.match(entity.sameAs, /^https:\/\/www\.wikidata\.org\/wiki\/Q\d+$/);
    }
    assert.deepEqual(dentistJsonLd.areaServed, serviceAreaEntities);
    assert.ok(dentistJsonLd.sameAs.includes("https://www.yelp.com/biz/waikiki-dental-roseville"));
  });
});

describe("surrounding-city local landing pages", () => {
  it("covers Granite Bay, Rocklin, and Lincoln in canonicalPageRoutes with clean metadata", () => {
    assert.deepEqual(
      localAreas.map((area) => area.slug),
      ["granite-bay-dentist", "rocklin-dentist", "lincoln-dentist"],
    );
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

describe("oral conscious sedation page and patient guides", () => {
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

  it("keeps all patient guides accurate, unique, well-linked, and within SERP width limits", () => {
    assert.ok(patientGuides.length >= 6);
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
      assert.ok(guide.sections.length >= 4, `${guide.slug} sections`);
      assert.ok(guide.questions.length >= 3, `${guide.slug} questions`);
      assert.match(guide.source.href, /^https:\/\/www\.mouthhealthy\.org\//, guide.slug);
      const copy = [
        guide.title,
        guide.seoTitle,
        guide.seoDescription,
        guide.summary,
        guide.intro,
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
});

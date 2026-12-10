import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { dentistJsonLd, doctorPersonId, ownership, site } from "./site.ts";

const trustCopy = `${ownership.trustLead} ${ownership.trustSupport} ${ownership.aboutSentence}`;

describe("privately owned practice messaging", () => {
  it("keeps the homepage meta description within SERP width with local keywords", () => {
    assert.ok(
      site.description.length <= 160,
      `homepage description is ${site.description.length} chars`,
    );
    assert.match(site.description, /Roseville/);
    assert.match(site.description, /IV sedation/i);
    assert.match(site.description, /implant/i);
    assert.match(site.description, /privately owned/i);
    assert.match(site.description, /Dr\. Narodovich/);
    assert.doesNotMatch(site.description, /\bMike\b|\bMichael\b/);
  });

  it("publishes the same ownership description on Dentist JSON-LD", () => {
    assert.equal(dentistJsonLd.description, site.description);
    assert.equal(dentistJsonLd.slogan, ownership.trustLead);
    assert.deepEqual(dentistJsonLd.founder, { "@id": doctorPersonId });
  });

  it("keeps visible trust copy warm, specific, and non-disparaging", () => {
    assert.match(trustCopy, /Dr\. Narodovich/);
    assert.match(trustCopy, /neighborhood dental team/);
    assert.doesNotMatch(trustCopy, /\bMike\b|\bMichael\b/);
    assert.doesNotMatch(
      trustCopy,
      /DSO|corporate dentistry|dental chain|private equity firm/i,
    );
  });
});

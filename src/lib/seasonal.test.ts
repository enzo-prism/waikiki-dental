import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { describe, it } from "node:test";
import { runInNewContext } from "node:vm";
import {
  SEASON_ATTRIBUTE,
  SEASON_CALM_ATTRIBUTE,
  SEASON_OPT_OUT_KEY,
  SEASON_PREVIEW_KEY,
  activeSeason,
  buildSeasonScript,
  christmas2026,
  halloween2026,
  isSeasonInRange,
  type SeasonalTheme,
} from "./seasonal.ts";

// Pacific Daylight Time is UTC-7 throughout October 2026; Pacific Standard
// Time is UTC-8 from November 1, 2026 through the new year.
const SEP_30_LAST_MINUTE = "2026-10-01T06:59:00Z";
const OCT_1_MIDNIGHT = "2026-10-01T07:00:00Z";
const OCT_31_LAST_MINUTE = "2026-11-01T06:59:00Z";
const NOV_1_MIDNIGHT = "2026-11-01T07:00:00Z";
const NOV_26_LAST_MINUTE = "2026-11-27T07:59:00Z";
const NOV_27_MIDNIGHT = "2026-11-27T08:00:00Z";
const DEC_31_LAST_MINUTE = "2027-01-01T07:59:00Z";
const JAN_1_MIDNIGHT = "2027-01-01T08:00:00Z";

describe("isSeasonInRange", () => {
  it("follows the practice's Pacific calendar day, not UTC", () => {
    assert.equal(isSeasonInRange(halloween2026, new Date(SEP_30_LAST_MINUTE)), false);
    assert.equal(isSeasonInRange(halloween2026, new Date(OCT_1_MIDNIGHT)), true);
    assert.equal(isSeasonInRange(halloween2026, new Date(OCT_31_LAST_MINUTE)), true);
    assert.equal(isSeasonInRange(halloween2026, new Date(NOV_1_MIDNIGHT)), false);
    assert.equal(isSeasonInRange(christmas2026, new Date(NOV_26_LAST_MINUTE)), false);
    assert.equal(isSeasonInRange(christmas2026, new Date(NOV_27_MIDNIGHT)), true);
    assert.equal(isSeasonInRange(christmas2026, new Date(DEC_31_LAST_MINUTE)), true);
    assert.equal(isSeasonInRange(christmas2026, new Date(JAN_1_MIDNIGHT)), false);
  });
});

type Storage = Map<string, string> | "throws";

function storageArea(store: Storage) {
  if (store === "throws") return undefined;
  return {
    getItem: (key: string) => (store.has(key) ? store.get(key)! : null),
    setItem: (key: string, value: string) => void store.set(key, value),
    removeItem: (key: string) => void store.delete(key),
  };
}

/** Runs the real inline script against a fake browser. */
function runScript({
  now,
  theme = christmas2026,
  search = "",
  local = new Map<string, string>(),
  session = new Map<string, string>(),
  reducedMotion,
  saveData,
}: {
  now: string;
  theme?: SeasonalTheme;
  search?: string;
  local?: Storage;
  session?: Storage;
  reducedMotion?: boolean;
  saveData?: boolean;
}) {
  const attributes = new Map<string, string>();
  const fixed = new Date(now).getTime();
  class FixedDate extends Date {
    constructor(...args: unknown[]) {
      if (args.length === 0) super(fixed);
      else super(...(args as [string]));
    }
  }
  const window: Record<string, unknown> = {
    location: { search },
  };
  if (reducedMotion !== undefined) {
    window.matchMedia = (query: string) => ({
      matches: query.includes("reduce") && reducedMotion,
    });
  }
  for (const [name, store] of [
    ["localStorage", local],
    ["sessionStorage", session],
  ] as const) {
    Object.defineProperty(window, name, {
      get() {
        if (store === "throws") {
          throw new Error("SecurityError: storage is blocked");
        }
        return storageArea(store);
      },
    });
  }
  const document = {
    documentElement: {
      setAttribute: (name: string, value: string) => void attributes.set(name, value),
    },
  };

  runInNewContext(buildSeasonScript(theme), {
    window,
    document,
    navigator: saveData === undefined ? {} : { connection: { saveData } },
    Date: FixedDate,
    Intl,
    URLSearchParams,
  });

  return {
    season: attributes.get(SEASON_ATTRIBUTE) ?? null,
    calm: attributes.has(SEASON_CALM_ATTRIBUTE),
    local,
    session,
  };
}

describe("buildSeasonScript", () => {
  it("turns Christmas on only from Nov 27 through Dec 31, Pacific time", () => {
    assert.equal(runScript({ now: NOV_26_LAST_MINUTE }).season, null);
    assert.equal(runScript({ now: NOV_27_MIDNIGHT }).season, "christmas");
    assert.equal(runScript({ now: DEC_31_LAST_MINUTE }).season, "christmas");
    assert.equal(runScript({ now: JAN_1_MIDNIGHT }).season, null);
  });

  it("kept the October Halloween window (history)", () => {
    const theme = halloween2026;
    assert.equal(runScript({ theme, now: SEP_30_LAST_MINUTE }).season, null);
    assert.equal(runScript({ theme, now: OCT_1_MIDNIGHT }).season, "halloween");
    assert.equal(runScript({ theme, now: OCT_31_LAST_MINUTE }).season, "halloween");
    assert.equal(runScript({ theme, now: NOV_1_MIDNIGHT }).season, null);
  });

  it("previews out of season with ?season=christmas for the rest of the session", () => {
    const session = new Map<string, string>();
    assert.equal(
      runScript({ now: JAN_1_MIDNIGHT, search: "?season=christmas", session }).season,
      "christmas",
    );
    assert.equal(session.get(SEASON_PREVIEW_KEY), "1");
    assert.equal(runScript({ now: JAN_1_MIDNIGHT, session }).season, "christmas");
  });

  it("opts a browser out with ?season=off and resets with ?season=auto", () => {
    const local = new Map<string, string>();
    assert.equal(runScript({ now: NOV_27_MIDNIGHT, search: "?season=off", local }).season, null);
    assert.equal(local.get(SEASON_OPT_OUT_KEY), "off");
    assert.equal(runScript({ now: DEC_31_LAST_MINUTE, local }).season, null);
    assert.equal(
      runScript({ now: NOV_27_MIDNIGHT, search: "?season=auto", local }).season,
      "christmas",
    );
    assert.equal(local.has(SEASON_OPT_OUT_KEY), false);
  });

  it("an explicit ?season=off wins over an active preview", () => {
    const session = new Map([[SEASON_PREVIEW_KEY, "1"]]);
    assert.equal(runScript({ now: NOV_27_MIDNIGHT, search: "?season=off", session }).season, null);
    assert.equal(session.has(SEASON_PREVIEW_KEY), false);
  });

  it("still follows the calendar (and honors ?season=) when storage is blocked", () => {
    assert.equal(
      runScript({ now: NOV_27_MIDNIGHT, local: "throws", session: "throws" }).season,
      "christmas",
    );
    assert.equal(
      runScript({ now: JAN_1_MIDNIGHT, local: "throws", session: "throws" }).season,
      null,
    );
    assert.equal(
      runScript({
        now: JAN_1_MIDNIGHT,
        search: "?season=christmas",
        local: "throws",
        session: "throws",
      }).season,
      "christmas",
    );
  });

  it("marks the page calm for reduced-motion and Save-Data visitors", () => {
    assert.equal(runScript({ now: NOV_27_MIDNIGHT }).calm, false);
    assert.equal(runScript({ now: NOV_27_MIDNIGHT, reducedMotion: false, saveData: false }).calm, false);
    assert.equal(runScript({ now: NOV_27_MIDNIGHT, reducedMotion: true }).calm, true);
    assert.equal(runScript({ now: NOV_27_MIDNIGHT, saveData: true }).calm, true);
    assert.equal(runScript({ now: JAN_1_MIDNIGHT, reducedMotion: true }).calm, false);
  });

  it("escapes markup in the inlined config", () => {
    assert.doesNotMatch(buildSeasonScript(christmas2026), /<\/?script/i);
    assert.doesNotMatch(buildSeasonScript(halloween2026), /<\/?script/i);
  });
});

describe("seasonal assets", () => {
  it("ship every file the active season references", () => {
    assert.equal(activeSeason, christmas2026);
    assert.ok(activeSeason.startsOn <= activeSeason.endsOn);
    const files = [activeSeason.icon];
    for (const file of files) {
      assert.ok(existsSync(new URL(`../../public${file}`, import.meta.url)), `${file} is missing`);
    }
  });
});

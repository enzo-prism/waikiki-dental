import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { describe, it } from "node:test";
import { runInNewContext } from "node:vm";
import {
  SEASON_ATTRIBUTE,
  SEASON_CALM_ATTRIBUTE,
  SEASON_DAYPART_ATTRIBUTE,
  SEASON_EVE_ATTRIBUTE,
  SEASON_EVE_KEY,
  SEASON_OPT_OUT_KEY,
  SEASON_PAUSED_ATTRIBUTE,
  SEASON_PAUSE_KEY,
  SEASON_PHASE_ATTRIBUTE,
  SEASON_PREVIEW_KEY,
  DAYPART_RECHECK_MS,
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
  pathname = "/",
  local = new Map<string, string>(),
  session = new Map<string, string>(),
  reducedMotion,
  saveData,
}: {
  now: string;
  theme?: SeasonalTheme;
  search?: string;
  pathname?: string;
  local?: Storage;
  session?: Storage;
  reducedMotion?: boolean;
  saveData?: boolean;
}) {
  const attributes = new Map<string, string>();
  const clock = { now: new Date(now).getTime() };
  const intervals: { fn: () => void; ms: number }[] = [];
  class FixedDate extends Date {
    constructor(...args: unknown[]) {
      if (args.length === 0) super(clock.now);
      else super(...(args as [string]));
    }
  }
  const window: Record<string, unknown> = {
    location: { search, pathname },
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
      getAttribute: (name: string) => attributes.get(name) ?? null,
    },
  };

  runInNewContext(buildSeasonScript(theme), {
    window,
    document,
    navigator: saveData === undefined ? {} : { connection: { saveData } },
    Date: FixedDate,
    Intl,
    URLSearchParams,
    setInterval: (fn: () => void, ms: number) => void intervals.push({ fn, ms }),
  });

  return {
    season: attributes.get(SEASON_ATTRIBUTE) ?? null,
    calm: attributes.has(SEASON_CALM_ATTRIBUTE),
    phase: attributes.get(SEASON_PHASE_ATTRIBUTE) ?? null,
    daypart: attributes.get(SEASON_DAYPART_ATTRIBUTE) ?? null,
    paused: attributes.has(SEASON_PAUSED_ATTRIBUTE),
    eve: attributes.has(SEASON_EVE_ATTRIBUTE),
    intervals,
    /** Moves the fake clock and fires the re-check timers. */
    tick(to: string) {
      clock.now = new Date(to).getTime();
      for (const interval of intervals) interval.fn();
      return {
        phase: attributes.get(SEASON_PHASE_ATTRIBUTE) ?? null,
        daypart: attributes.get(SEASON_DAYPART_ATTRIBUTE) ?? null,
      };
    },
    local,
    session,
  };
}

/** A Pacific Standard Time (UTC-8) instant, as the practice's clock reads it. */
const pst = (day: string, time: string) => `${day}T${time}:00-08:00`;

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

describe("December arc (phase and daypart)", () => {
  it("moves advent → eve → newyear at local midnight on Dec 24 and Dec 26", () => {
    const at = (day: string, time: string) => runScript({ now: pst(day, time) }).phase;
    assert.equal(at("2026-11-27", "00:00"), "advent");
    assert.equal(at("2026-12-23", "23:59"), "advent");
    assert.equal(at("2026-12-24", "00:00"), "eve");
    assert.equal(at("2026-12-25", "23:59"), "eve");
    assert.equal(at("2026-12-26", "00:00"), "newyear");
    assert.equal(at("2026-12-31", "23:59"), "newyear");
  });

  it("switches everything off at local midnight on Jan 1", () => {
    const last = runScript({ now: pst("2026-12-31", "23:59") });
    assert.equal(last.season, "christmas");
    const jan1 = runScript({ now: pst("2027-01-01", "00:00") });
    assert.deepEqual([jan1.season, jan1.phase, jan1.daypart], [null, null, null]);
  });

  it("follows Roseville's sunset: dusk from 30 minutes before to 30 after", () => {
    // Dec 1-7 sunset is 16:45, sunrise 07:06.
    const at = (time: string) => runScript({ now: pst("2026-12-03", time) }).daypart;
    assert.equal(at("07:05"), "night");
    assert.equal(at("07:06"), "day");
    assert.equal(at("12:00"), "day");
    assert.equal(at("16:14"), "day");
    assert.equal(at("16:15"), "dusk");
    assert.equal(at("16:45"), "dusk");
    assert.equal(at("17:14"), "dusk");
    assert.equal(at("17:15"), "night");
    assert.equal(at("23:59"), "night");
    assert.equal(at("00:00"), "night");
  });

  it("uses each week's sunset (later by New Year's Eve)", () => {
    // Dec 29-31 sunset is 16:53, so 16:22 is still day and 17:22 still dusk.
    const at = (time: string) => runScript({ now: pst("2026-12-31", time) }).daypart;
    assert.equal(at("16:22"), "day");
    assert.equal(at("16:23"), "dusk");
    assert.equal(at("17:22"), "dusk");
    assert.equal(at("17:23"), "night");
  });

  it("re-checks the daypart every 10 minutes while the tab is open", () => {
    const run = runScript({ now: pst("2026-12-10", "16:10") });
    assert.equal(run.daypart, "day");
    assert.deepEqual(
      run.intervals.map((interval) => interval.ms),
      [DAYPART_RECHECK_MS],
    );
    assert.equal(run.tick(pst("2026-12-10", "16:20")).daypart, "dusk");
    assert.equal(run.tick(pst("2026-12-10", "17:20")).daypart, "night");
    assert.equal(run.tick(pst("2026-12-24", "00:00")).phase, "eve");
  });

  it("previews ?phase= and ?daypart= only while the season is on", () => {
    const eve = runScript({
      now: pst("2026-12-03", "12:00"),
      search: "?season=christmas&phase=eve&daypart=night",
    });
    assert.deepEqual([eve.phase, eve.daypart, eve.intervals.length], ["eve", "night", 0]);
    const newYear = runScript({ now: pst("2026-12-03", "12:00"), search: "?phase=newyear&daypart=dusk" });
    assert.deepEqual([newYear.phase, newYear.daypart], ["newyear", "dusk"]);
    const bogus = runScript({ now: pst("2026-12-03", "12:00"), search: "?phase=summer&daypart=noon" });
    assert.deepEqual([bogus.phase, bogus.daypart], ["advent", "day"]);
    const off = runScript({ now: pst("2026-12-03", "12:00"), search: "?season=off&phase=eve" });
    assert.deepEqual([off.season, off.phase], [null, null]);
    const outOfSeason = runScript({ now: pst("2027-02-01", "12:00"), search: "?phase=eve&daypart=night" });
    assert.deepEqual([outOfSeason.phase, outOfSeason.daypart], [null, null]);
  });

  it("plays the Christmas Eve moment once per session, on the homepage, with motion", () => {
    const session = new Map<string, string>();
    const now = pst("2026-12-24", "18:00");
    assert.equal(runScript({ now, pathname: "/reviews/", session }).eve, false);
    assert.equal(runScript({ now, session }).eve, true);
    assert.equal(session.get(SEASON_EVE_KEY), "1");
    assert.equal(runScript({ now, session }).eve, false);
    assert.equal(runScript({ now, reducedMotion: true }).eve, false);
    assert.equal(runScript({ now: pst("2026-12-23", "18:00") }).eve, false);
  });

  it("remembers the pause control and skips the Eve moment while paused", () => {
    const local = new Map([[SEASON_PAUSE_KEY, "1"]]);
    const paused = runScript({ now: pst("2026-12-24", "18:00"), local });
    assert.deepEqual([paused.paused, paused.eve], [true, false]);
    assert.equal(runScript({ now: pst("2026-12-24", "18:00") }).paused, false);
    assert.equal(runScript({ now: JAN_1_MIDNIGHT, local }).paused, false);
  });

  it("sets no arc for themes without one (the Halloween history)", () => {
    const run = runScript({ now: pst("2026-12-03", "12:00"), theme: halloween2026 });
    assert.equal(run.season, null);
    assert.equal(runScript({ now: OCT_1_MIDNIGHT, theme: halloween2026 }).phase, null);
  });
});

describe("seasonal assets", () => {
  it("ship every file the active season references", () => {
    assert.equal(activeSeason, christmas2026);
    assert.ok(activeSeason.startsOn <= activeSeason.endsOn);
    const files = [
      activeSeason.icon,
      "/seasonal/christmas-2026/petal.svg",
      "/seasonal/christmas-2026/petal-soft.svg",
    ];
    for (const file of files) {
      assert.ok(existsSync(new URL(`../../public${file}`, import.meta.url)), `${file} is missing`);
    }
  });
});

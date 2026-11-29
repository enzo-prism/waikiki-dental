/* ------------------------------------------------------------------ *
 * Seasonal layer — small, optional delight on top of the design system,
 * never a re-theme. See AGENTS.md "Seasonal layer".
 *
 * Pages are prerendered, so the season is decided in the browser by a
 * tiny <head> script (`buildSeasonScript`) that sets
 * <html data-wd-season="christmas"> before first paint. Decorations switch
 * on and off on the practice's local calendar day without a redeploy, and
 * every seasonal style is keyed off that attribute.
 *
 * This module has no imports so the Node test runner can load it directly.
 * ------------------------------------------------------------------ */

export const SEASON_ATTRIBUTE = "data-wd-season";
/**
 * Set beside the season attribute (before first paint) for visitors who ask
 * for reduced motion or Save-Data, so seasonal CSS shows every piece in its
 * finished state without animating it.
 */
export const SEASON_CALM_ATTRIBUTE = "data-wd-season-calm";

/** `?season=christmas` previews, `?season=off` opts out, `?season=auto` resets. */
export const SEASON_QUERY_PARAM = "season";
/** localStorage: "off" keeps decorations off in this browser. */
export const SEASON_OPT_OUT_KEY = "wd-season";
/** sessionStorage: "1" forces the season on for this tab (previews/QA). */
export const SEASON_PREVIEW_KEY = "wd-season-preview";

/**
 * The December arc. The head script sets these beside the season attribute
 * from the practice's local calendar and clock (see `christmas2026`):
 * `data-wd-phase` is advent | eve | newyear, `data-wd-daypart` is
 * day | dusk | night. Preview with `?phase=` and `?daypart=` (ignored when
 * the season is off).
 */
export const SEASON_PHASE_ATTRIBUTE = "data-wd-phase";
export const SEASON_DAYPART_ATTRIBUTE = "data-wd-daypart";
export const SEASON_PHASES = ["advent", "eve", "newyear"] as const;
export const SEASON_DAYPARTS = ["day", "dusk", "night"] as const;
export type SeasonPhase = (typeof SEASON_PHASES)[number];
export type SeasonDaypart = (typeof SEASON_DAYPARTS)[number];
/** How often an open tab re-checks the daypart. */
export const DAYPART_RECHECK_MS = 10 * 60 * 1000;
/** Dusk runs from this many minutes before local sunset to as many after. */
export const DUSK_WINDOW_MINUTES = 30;

/** Set when the visitor pressed "Pause holiday animations" (looping
 *  ambience stops; the scene stays lit). Persisted in localStorage. */
export const SEASON_PAUSED_ATTRIBUTE = "data-wd-season-paused";
export const SEASON_PAUSE_KEY = "wd-season-paused";

/** Set (homepage, once per tab session, motion allowed) for the Christmas
 *  Eve moment: a sleigh crosses the sky and every bulb chases once. */
export const SEASON_EVE_ATTRIBUTE = "data-wd-eve-moment";
export const SEASON_EVE_KEY = "wd-season-eve";

export type SeasonName = "halloween" | "christmas";

export type SeasonalTheme = {
  id: string;
  name: SeasonName;
  /** Inclusive local calendar days (YYYY-MM-DD) in `timeZone`. */
  startsOn: string;
  endsOn: string;
  timeZone: string;
  /** Seasonal favicon swapped in after hydration. */
  icon: string;
  /** Optional phase arc: each phase starts on its local day (YYYY-MM-DD). */
  phases?: { name: SeasonPhase; from: string }[];
  /**
   * Optional local sunrise and sunset ("HH:MM"), one row per week, keyed
   * by the first local day ("MM-DD") it applies to.
   */
  sun?: { from: string; sunrise: string; sunset: string }[];
};

/** History: October 2026. Its art lives in git history and public/seasonal. */
export const halloween2026: SeasonalTheme = {
  id: "halloween-2026",
  name: "halloween",
  startsOn: "2026-10-01",
  endsOn: "2026-10-31",
  timeZone: "America/Los_Angeles",
  icon: "/seasonal/halloween-2026/icon.svg",
};

/**
 * "Mele Kalikimaka": the day after Thanksgiving through New Year's Eve on
 * the practice's calendar. The office is in Roseville, CA, so the season
 * follows Pacific time even though the brand is Hawaiian.
 */
export const christmas2026: SeasonalTheme = {
  id: "christmas-2026",
  name: "christmas",
  startsOn: "2026-11-27",
  endsOn: "2026-12-31",
  timeZone: "America/Los_Angeles",
  icon: "/seasonal/christmas-2026/icon.svg",
  phases: [
    { name: "advent", from: "2026-11-27" },
    { name: "eve", from: "2026-12-24" },
    { name: "newyear", from: "2026-12-26" },
  ],
  // Roseville, CA (38.75°N): sunset bottoms out near 16:44 in early December.
  sun: [
    { from: "11-27", sunrise: "07:02", sunset: "16:46" },
    { from: "12-01", sunrise: "07:06", sunset: "16:45" },
    { from: "12-08", sunrise: "07:12", sunset: "16:44" },
    { from: "12-15", sunrise: "07:17", sunset: "16:46" },
    { from: "12-22", sunrise: "07:20", sunset: "16:49" },
    { from: "12-29", sunrise: "07:22", sunset: "16:53" },
  ],
};

/** The season this build knows about, or null to ship no seasonal script. */
export const activeSeason: SeasonalTheme | null = christmas2026;


/** YYYY-MM-DD for `now` on the theme's local calendar. */
export function seasonLocalDate(now: Date, timeZone: string) {
  return new Intl.DateTimeFormat("en-CA", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    timeZone,
  }).format(now);
}

export function isSeasonInRange(theme: SeasonalTheme, now: Date) {
  const today = seasonLocalDate(now, theme.timeZone);
  return today >= theme.startsOn && today <= theme.endsOn;
}

/** Client helper: the season the head script applied, if any. */
export function readActiveSeason(): string | null {
  if (typeof document === "undefined") return null;
  return document.documentElement.getAttribute(SEASON_ATTRIBUTE);
}

/**
 * Inline <head> script. It runs synchronously before first paint, so
 * seasonal art never flashes in or shifts layout, and it fails closed (no
 * attribute) on any error. Storage access is individually guarded because
 * blocked site data makes even the `localStorage` getter throw.
 */
export function buildSeasonScript(theme: SeasonalTheme) {
  const config = JSON.stringify({
    attribute: SEASON_ATTRIBUTE,
    calm: SEASON_CALM_ATTRIBUTE,
    name: theme.name,
    startsOn: theme.startsOn,
    endsOn: theme.endsOn,
    timeZone: theme.timeZone,
    param: SEASON_QUERY_PARAM,
    optOutKey: SEASON_OPT_OUT_KEY,
    previewKey: SEASON_PREVIEW_KEY,
    phaseAttr: SEASON_PHASE_ATTRIBUTE,
    daypartAttr: SEASON_DAYPART_ATTRIBUTE,
    phaseNames: SEASON_PHASES,
    daypartNames: SEASON_DAYPARTS,
    phases: theme.phases ?? null,
    sun: theme.sun ?? null,
    dusk: DUSK_WINDOW_MINUTES,
    recheck: DAYPART_RECHECK_MS,
    pausedAttr: SEASON_PAUSED_ATTRIBUTE,
    pauseKey: SEASON_PAUSE_KEY,
    eveAttr: SEASON_EVE_ATTRIBUTE,
    eveKey: SEASON_EVE_KEY,
  }).replace(/</g, "\\u003c");

  // Phase and daypart come from the same local clock as the season. Each
  // step is guarded, so a failure leaves the season on without its arc.
  return `(function(c){try{
var d=document.documentElement;
function area(n){try{return window[n]||null}catch(e){return null}}
function get(s,k){try{return s?s.getItem(k):null}catch(e){return null}}
function put(s,k,v){try{if(s){if(v===null)s.removeItem(k);else s.setItem(k,v)}}catch(e){}}
var ls=area("localStorage"),ss=area("sessionStorage"),u=null,q=null;
try{u=new URLSearchParams(window.location.search);q=u.get(c.param)}catch(e){}
if(q==="off"){put(ls,c.optOutKey,"off");put(ss,c.previewKey,null)}
else if(q===c.name){put(ls,c.optOutKey,null);put(ss,c.previewKey,"1")}
else if(q==="auto"){put(ls,c.optOutKey,null);put(ss,c.previewKey,null)}
if(q==="off"||get(ls,c.optOutKey)==="off")return;
var on=q===c.name||get(ss,c.previewKey)==="1";
if(!on){var t=new Intl.DateTimeFormat("en-CA",{year:"numeric",month:"2-digit",day:"2-digit",timeZone:c.timeZone}).format(new Date());
on=/^\\d{4}-\\d{2}-\\d{2}$/.test(t)&&t>=c.startsOn&&t<=c.endsOn}
if(!on)return;
d.setAttribute(c.attribute,c.name);
var calm=false;
try{var n=navigator.connection;if((n&&n.saveData)||window.matchMedia("(prefers-reduced-motion: reduce)").matches){calm=true;d.setAttribute(c.calm,"")}}catch(e){}
var paused=get(ls,c.pauseKey)==="1";
if(paused)d.setAttribute(c.pausedAttr,"");
if(!c.phases||!c.sun)return;
function pick(n,l){var v=null;try{v=u?u.get(n):null}catch(e){}return l.indexOf(v)>=0?v:null}
var qp=pick("phase",c.phaseNames),qd=pick("daypart",c.daypartNames);
function clock(){var o={},p=new Intl.DateTimeFormat("en-CA",{year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23",timeZone:c.timeZone}).formatToParts(new Date());
for(var i=0;i<p.length;i++)o[p[i].type]=p[i].value;
return{date:o.year+"-"+o.month+"-"+o.day,min:(+o.hour%24)*60+ +o.minute}}
function hm(s){var a=s.split(":");return a[0]*60+ +a[1]}
function phase(k){var r=c.phases[0].name;for(var i=0;i<c.phases.length;i++)if(k.date>=c.phases[i].from)r=c.phases[i].name;return r}
function part(k){var md=k.date.slice(5),s=c.sun[0];for(var i=0;i<c.sun.length;i++)if(md>=c.sun[i].from)s=c.sun[i];
var m=k.min,set=hm(s.sunset);return m>=set-c.dusk&&m<set+c.dusk?"dusk":m>=set+c.dusk||m<hm(s.sunrise)?"night":"day"}
function apply(){try{var k=clock();d.setAttribute(c.phaseAttr,qp||phase(k));d.setAttribute(c.daypartAttr,qd||part(k))}catch(e){}}
apply();
if(!qp||!qd){try{setInterval(apply,c.recheck)}catch(e){}}
var path="";try{path=window.location.pathname}catch(e){}
if(d.getAttribute(c.phaseAttr)==="eve"&&!calm&&!paused&&path==="/"&&get(ss,c.eveKey)!=="1"){put(ss,c.eveKey,"1");d.setAttribute(c.eveAttr,"")}
}catch(e){}})(${config});`;
}

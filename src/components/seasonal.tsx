import Image from "next/image";
import { SeasonPlay } from "@/components/seasonal-client";
import { activeSeason, buildSeasonScript } from "@/lib/seasonal";
import { artwork, doctorPortrait, teamStory } from "@/lib/site";

/**
 * December seasonal layer: "Mele Kalikimaka". Every piece here is hidden
 * (`wd-season-only`) until the head script sets <html data-wd-season>, so
 * nothing renders, shifts, or downloads out of season. Art is original,
 * hand-built SVG. See AGENTS.md "Seasonal layer".
 */

/**
 * Sets <html data-wd-season> before first paint while a season is active
 * (or previewed). Render inside the root layout's <head>.
 */
export function SeasonScript() {
  if (!activeSeason) return null;
  return (
    <script
      id="wd-season"
      dangerouslySetInnerHTML={{ __html: buildSeasonScript(activeSeason) }}
    />
  );
}

/** Marks a page where the seasonal layer stays out of the way (booking,
 *  contact, emergencies, sedation, privacy). globals.css hides the footer
 *  greeting whenever this marker is on the page. */
export function SeasonQuiet() {
  return <span hidden data-wd-season-quiet="" />;
}

const f = (n: number) => Number(n.toFixed(2));
const f1 = (n: number) => Number(n.toFixed(1));

/* ------------------------------------------------------------------ *
 * Little art pieces
 * ------------------------------------------------------------------ */

/** A poinsettia with a golden heart, for the hero note and footer. */
export function PoinsettiaGlyph({ className = "" }: { className?: string }) {
  const bract = "M12 12C10.6 8.6 11 5 12 1.6 13 5 13.4 8.6 12 12Z";
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      <g fill="#2f7d5b">
        {[24, 204].map((angle) => (
          <path key={angle} d={bract} transform={`rotate(${angle} 12 12)`} />
        ))}
      </g>
      <g fill="#c8323f">
        {[0, 72, 144, 216, 288].map((angle) => (
          <path key={angle} d={bract} transform={`rotate(${angle} 12 12)`} />
        ))}
      </g>
      <g fill="#e65a4f">
        {[36, 108, 180, 252, 324].map((angle) => (
          <path
            key={angle}
            d={bract}
            transform={`translate(12 12) rotate(${angle}) scale(0.8) translate(-12 -12)`}
          />
        ))}
      </g>
      <circle cx="12" cy="12" r="2.1" fill="#ffd36b" />
      <circle cx="11.3" cy="11.4" r="0.6" fill="#fff6dc" />
    </svg>
  );
}

/** A friendly molar in a Santa hat and a flower lei, as a die-cut sticker. */
export function SantaTooth({ className = "" }: { className?: string }) {
  const tooth =
    "M18 40c0-10.5 8-17 16-14.6 1 .3 1.6.6 2 .6s1-.3 2-.6C46 23 54 29.5 54 40c0 7-1.6 11.6-3.2 16.6l-3.2 15c-.7 3.2-4.9 3.2-5.5 0l-2.6-10.8c-.7-2.6-4.3-2.6-5 0L31.9 71.6c-.6 3.2-4.8 3.2-5.5 0l-3.2-15C21.6 51.6 18 47 18 40Z";
  const hat = "M15.6 33.4C18.8 20 30 11.6 46 12.6c7.4.5 12.6 4.6 15 10.4-4.4-2.4-8.8-2.4-12.2.4L56 32Z";
  const lei = Array.from({ length: 9 }, (_, i) => {
    const t = i / 8;
    return {
      x: f(20 + 32 * t),
      y: f(55 + 14 * t * (1 - t)),
      color: ["#ff7a66", "#ffd36b", "#f7a8c4", "#fdfcfa"][i % 4],
    };
  });
  return (
    <svg viewBox="0 0 72 82" aria-hidden="true" className={className}>
      {/* die-cut sticker edge */}
      <g fill="#fdfcfa" stroke="#fdfcfa" strokeWidth="7" strokeLinejoin="round">
        <path d={tooth} />
        <path d={hat} />
        <circle cx="63" cy="25.5" r="5" />
      </g>
      <path d={tooth} fill="#fdfcfa" stroke="#06438c" strokeWidth="1.8" strokeLinejoin="round" />
      {/* happy, squinting eyes and a full, healthy smile */}
      <path
        d="M26.5 44.5q3-3.6 6 0M39.5 44.5q3-3.6 6 0"
        fill="none"
        stroke="#14243d"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path d="M31 49c2.8 2.8 7.2 2.8 10 0" fill="none" stroke="#14243d" strokeWidth="2" strokeLinecap="round" />
      <circle cx="24.5" cy="49" r="2.6" fill="#e39179" opacity="0.6" />
      <circle cx="47.5" cy="49" r="2.6" fill="#e39179" opacity="0.6" />
      {/* Santa hat */}
      <path d={hat} fill="#c8323f" />
      <path d="M30 15.4c7.6-3 17-2.2 23 2.4" fill="none" stroke="#e65a4f" strokeWidth="2" strokeLinecap="round" opacity="0.7" />
      <rect
        x="14"
        y="29"
        width="43"
        height="8.4"
        rx="4.2"
        fill="#fdfcfa"
        stroke="#dcd6cc"
        strokeWidth="0.8"
        transform="rotate(-6 35 33)"
      />
      <circle cx="63" cy="25.5" r="5" fill="#fdfcfa" stroke="#dcd6cc" strokeWidth="0.8" />
      {/* flower lei */}
      {lei.map((flower) => (
        <g key={flower.x}>
          <circle
            cx={flower.x}
            cy={flower.y}
            r="3.1"
            fill={flower.color}
            stroke="#c9563f"
            strokeWidth="0.5"
            strokeOpacity="0.45"
          />
          <circle cx={flower.x} cy={flower.y} r="0.9" fill="#f0b84a" />
        </g>
      ))}
    </svg>
  );
}

/** A red present with a gold ribbon and a plumeria bow, as a sticker. */
export function PlumeriaGift({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 80" aria-hidden="true" className={className}>
      <defs>
        <linearGradient id="wd-gift-sheen" x1="0" x2="1">
          <stop offset="0" stopColor="#fff3c4" stopOpacity="0.7" />
          <stop offset="0.5" stopColor="#fff3c4" stopOpacity="0" />
        </linearGradient>
      </defs>
      <g fill="#fdfcfa" stroke="#fdfcfa" strokeWidth="8" strokeLinejoin="round">
        <rect x="10" y="32" width="60" height="42" rx="4" />
        <rect x="6" y="24" width="68" height="13" rx="3" />
        <circle cx="40" cy="18" r="13" />
      </g>
      <rect x="10" y="32" width="60" height="42" rx="4" fill="#c8323f" />
      <path d="M10 46h60M10 60h60" stroke="#9e2431" strokeWidth="1.2" opacity="0.45" />
      <rect x="6" y="24" width="68" height="13" rx="3" fill="#e05045" />
      <rect x="35" y="24" width="10" height="50" fill="#e8c06a" />
      <rect x="35" y="24" width="10" height="50" fill="url(#wd-gift-sheen)" />
      {/* plumeria bow */}
      <g transform="translate(40 18)">
        {[0, 72, 144, 216, 288].map((angle) => (
          <ellipse
            key={angle}
            cx="0"
            cy="-6.6"
            rx="4.8"
            ry="7.4"
            fill="#fffaf0"
            stroke="#e9d9b8"
            strokeWidth="0.6"
            transform={`rotate(${angle}) rotate(14 0 -6.6)`}
          />
        ))}
        <circle r="4.6" fill="#ffd36b" />
        <circle r="2.2" fill="#f4a93a" />
      </g>
      <path d="M58 40l1.3 3.2 3.2 1.3-3.2 1.3-1.3 3.2-1.3-3.2-3.2-1.3 3.2-1.3Z" fill="#fdfcfa" />
    </svg>
  );
}

/* ------------------------------------------------------------------ *
 * Homepage hero scene (December): a palm tree dressed as the Christmas
 * tree, crowned with a star, lights wound up the trunk, and a string of
 * lights tied to it with the real team and Dr. Narodovich clipped on as
 * Polaroids. Positions are % of the square scene, so every piece lines up
 * at every width. The photos are lazy, so other months never fetch them.
 * ------------------------------------------------------------------ */

type Swag = { x0: number; y0: number; x1: number; y1: number; sag: number };

/** Light-string wire, in % of the scene. The second swag ties off at the palm. */
const swags: Swag[] = [
  { x0: -4, y0: 4, x1: 54, y1: 5, sag: 15 },
  { x0: 54, y0: 5, x1: 86, y1: 14, sag: 6 },
];

function wireY(swag: Swag, x: number) {
  const t = (x - swag.x0) / (swag.x1 - swag.x0);
  return swag.y0 + (swag.y1 - swag.y0) * t + 4 * swag.sag * t * (1 - t);
}

function wirePath() {
  return swags
    .map((swag) => {
      const points = Array.from({ length: 25 }, (_, i) => {
        const x = swag.x0 + ((swag.x1 - swag.x0) * i) / 24;
        return `${f(x)} ${f(wireY(swag, x))}`;
      });
      return `M${points.join(" L")}`;
    })
    .join(" ");
}

const bulbColors = ["#ff5a4e", "#ffd27a", "#5fd39a", "#fff1cf", "#7cc0ff"];

const wireBulbs = [
  [0, 3],
  [0, 11],
  [0, 19],
  [0, 39],
  [0, 46],
  [1, 60],
  [1, 76],
  [1, 82],
].map(([swag, x], i) => ({
  x,
  y: wireY(swags[swag], x),
  color: bulbColors[i % bulbColors.length],
  delay: f(0.3 + i * 0.14),
}));

type Pt = { x: number; y: number };

/**
 * A palm, in scene units. The trunk is a quadratic curve from `base` (off
 * the bottom or side of the frame) to the crown. The desktop palm grows from
 * the beach; the phone palm leans in from the right edge.
 */
type PalmSpec = {
  id: string;
  crown: Pt;
  base: Pt;
  ctrl: Pt;
  /** Trunk half-width at the base; it tapers to half of this at the crown. */
  width: number;
  /** Fade the trunk out toward the beach (desktop). */
  fade: boolean;
  fronds: Frond[];
  baubles: { frond: number; color: string; shine: string; drop: number }[];
  trunkBulbs: number;
};

type Frond = { angle: number; length: number; droop: number };

function trunkPoint(P: PalmSpec, t: number) {
  const u = 1 - t;
  return {
    x: u * u * P.base.x + 2 * u * t * P.ctrl.x + t * t * P.crown.x,
    y: u * u * P.base.y + 2 * u * t * P.ctrl.y + t * t * P.crown.y,
  };
}
function trunkNormal(P: PalmSpec, t: number) {
  const dx = 2 * (1 - t) * (P.ctrl.x - P.base.x) + 2 * t * (P.crown.x - P.ctrl.x);
  const dy = 2 * (1 - t) * (P.ctrl.y - P.base.y) + 2 * t * (P.crown.y - P.ctrl.y);
  const length = Math.hypot(dx, dy);
  return { x: -dy / length, y: dx / length };
}
const trunkWidth = (P: PalmSpec, t: number) => P.width * (1 - 0.5 * t);

function trunkShape(P: PalmSpec) {
  const left: string[] = [];
  const right: string[] = [];
  for (let i = 0; i <= 20; i++) {
    const t = i / 20;
    const p = trunkPoint(P, t);
    const n = trunkNormal(P, t);
    const w = trunkWidth(P, t);
    left.push(`${f(p.x + n.x * w)} ${f(p.y + n.y * w)}`);
    right.unshift(`${f(p.x - n.x * w)} ${f(p.y - n.y * w)}`);
  }
  return `M${left.join(" L")} L${right.join(" L")}Z`;
}

function trunkRings(P: PalmSpec) {
  return Array.from({ length: 16 }, (_, i) => {
    const t = 0.04 + i * 0.058;
    const p = trunkPoint(P, t);
    const n = trunkNormal(P, t);
    const w = trunkWidth(P, t) * 0.96;
    return `M${f(p.x + n.x * w)} ${f(p.y + n.y * w)} Q${f(p.x + 0.4)} ${f(p.y + 1.2)} ${f(p.x - n.x * w)} ${f(p.y - n.y * w)}`;
  }).join(" ");
}

/** Lights wound around the trunk: alternate sides, bottom to top. */
function trunkBulbs(P: PalmSpec) {
  return Array.from({ length: P.trunkBulbs }, (_, i) => {
    const t = 0.16 + i * 0.088;
    const p = trunkPoint(P, t);
    const n = trunkNormal(P, t);
    const w = trunkWidth(P, t) * 0.9 * (i % 2 === 0 ? 1 : -1);
    return {
      x: f(p.x + n.x * w),
      y: f(p.y + n.y * w),
      color: bulbColors[(i + 2) % bulbColors.length],
      delay: f(1.25 + i * 0.13),
    };
  });
}

function trunkWrap(P: PalmSpec) {
  const points = Array.from({ length: 61 }, (_, i) => {
    const t = 0.13 + (i / 60) * 0.76;
    const p = trunkPoint(P, t);
    const n = trunkNormal(P, t);
    const phase = Math.cos(((t - 0.16) / 0.088) * Math.PI);
    const w = trunkWidth(P, t) * 0.9 * phase;
    return `${f(p.x + n.x * w)} ${f(p.y + n.y * w)}`;
  });
  return `M${points.join(" L")}`;
}

function frondGeometry(crown: Pt, frond: Frond) {
  const a = (frond.angle * Math.PI) / 180;
  const dir = { x: Math.cos(a), y: Math.sin(a) };
  const tip = {
    x: crown.x + dir.x * frond.length,
    y: crown.y + dir.y * frond.length + frond.droop,
  };
  const ctrl = {
    x: crown.x + dir.x * frond.length * 0.55,
    y: crown.y + dir.y * frond.length * 0.55 - frond.droop * 0.35,
  };
  const at = (t: number) => {
    const u = 1 - t;
    return {
      x: u * u * crown.x + 2 * u * t * ctrl.x + t * t * tip.x,
      y: u * u * crown.y + 2 * u * t * ctrl.y + t * t * tip.y,
    };
  };
  const tangent = (t: number) => {
    const dx = 2 * (1 - t) * (ctrl.x - crown.x) + 2 * t * (tip.x - ctrl.x);
    const dy = 2 * (1 - t) * (ctrl.y - crown.y) + 2 * t * (tip.y - ctrl.y);
    const l = Math.hypot(dx, dy);
    return { x: dx / l, y: dy / l };
  };
  // Three greens: leaflets that turn up catch the moonlight (upper left),
  // the ones that hang down sit in shadow, and the lit ones get a bright edge.
  const lit: string[] = [];
  const shade: string[] = [];
  const edge: string[] = [];
  for (let t = 0.12; t <= 0.98; t += 0.068) {
    const p = at(t);
    const d = tangent(t);
    const len = frond.length * 0.3 * (1 - 0.62 * t);
    for (const side of [-1, 1]) {
      // Leaflets sweep forward toward the tip and droop with gravity.
      const r = side * 1.05;
      const vx = d.x * Math.cos(r) - d.y * Math.sin(r);
      const vy = d.x * Math.sin(r) + d.y * Math.cos(r) + 0.35;
      const l = Math.hypot(vx, vy);
      const end = { x: p.x + (vx / l) * len, y: p.y + (vy / l) * len };
      const segment = `M${f1(p.x)} ${f1(p.y)}L${f1(end.x)} ${f1(end.y)}`;
      const facesLight = vy / l < 0.2 && vx / l < 0.55;
      (facesLight ? lit : shade).push(segment);
      if (facesLight) {
        const mid = { x: (p.x + end.x) / 2, y: (p.y + end.y) / 2 };
        edge.push(`M${f1(p.x)} ${f1(p.y - 0.12)}L${f1(mid.x)} ${f1(mid.y - 0.12)}`);
      }
    }
  }
  return {
    spine: `M${f1(crown.x)} ${f1(crown.y)}Q${f1(ctrl.x)} ${f1(ctrl.y)} ${f1(tip.x)} ${f1(tip.y)}`,
    lit: lit.join(""),
    shade: shade.join(""),
    edge: edge.join(""),
    tip,
  };
}

/** The desktop palm: grows from the beach in the bottom-right corner. */
const desktopPalm: PalmSpec = {
  id: "d",
  crown: { x: 88, y: 13 },
  base: { x: 101, y: 104 },
  ctrl: { x: 103, y: 52 },
  width: 2.6,
  fade: true,
  fronds: [
    { angle: -158, length: 21, droop: 8 },
    { angle: -128, length: 17, droop: 5 },
    { angle: -92, length: 12, droop: 3 },
    { angle: -52, length: 15, droop: 5 },
    { angle: -14, length: 17, droop: 8 },
    { angle: 168, length: 22, droop: 12 },
    { angle: 138, length: 16, droop: 10 },
    { angle: 52, length: 13, droop: 8 },
  ],
  baubles: [
    { frond: 3, color: "#e0a93a", shine: "#fff1c4", drop: 3.5 },
    { frond: 4, color: "#c8323f", shine: "#ffb3a6", drop: 4.5 },
    { frond: 7, color: "#2f7d5b", shine: "#b9f0d2", drop: 4 },
  ],
  trunkBulbs: 9,
};

/**
 * The phone palm leans in from the right edge, so its crown, star and
 * baubles sit in the hero's empty top-right corner, clear of the text.
 * Its scene units are shown through PHONE_VIEW (x, y, width, height).
 */
const phonePalm: PalmSpec = {
  id: "m",
  crown: { x: 76, y: 15 },
  base: { x: 116, y: 50 },
  ctrl: { x: 104, y: 19 },
  width: 3.2,
  fade: false,
  fronds: [
    { angle: 176, length: 24, droop: 6 },
    { angle: 150, length: 16, droop: 4 },
    { angle: -166, length: 22, droop: 5 },
    { angle: -136, length: 18, droop: 4 },
    { angle: -104, length: 16, droop: 3 },
    { angle: -72, length: 16, droop: 3 },
    { angle: -40, length: 17, droop: 5 },
    { angle: -8, length: 18, droop: 6 },
    { angle: 26, length: 14, droop: 5 },
    { angle: 122, length: 10, droop: 2 },
  ],
  baubles: [
    { frond: 2, color: "#c8323f", shine: "#ffb3a6", drop: 2.2 },
    { frond: 3, color: "#e0a93a", shine: "#fff1c4", drop: 1.4 },
    { frond: 7, color: "#2f7d5b", shine: "#b9f0d2", drop: 2.4 },
  ],
  trunkBulbs: 5,
};
const PHONE_VIEW = { x: 40, y: -6, w: 64, h: 48 };

function placedBaubles(P: PalmSpec) {
  const tips = P.fronds.map((frond) => frondGeometry(P.crown, frond).tip);
  return P.baubles.map((bauble, i) => ({
    ...bauble,
    x: f(tips[bauble.frond].x - 0.6),
    y: f(tips[bauble.frond].y + 0.4),
    delay: f(2.2 + i * 0.18),
  }));
}

/**
 * The palm, lit like the scene: moonlight from the upper left, the sunset
 * (and the lights) warming it from the lower right.
 */
function PalmTree({ palm, viewBox = "0 0 100 100" }: { palm: PalmSpec; viewBox?: string }) {
  const id = (name: string) => `wd-${palm.id}-${name}`;
  const fronds = palm.fronds.map((frond) => frondGeometry(palm.crown, frond));
  const baubles = placedBaubles(palm);
  const { crown } = palm;
  return (
    <svg
      aria-hidden="true"
      viewBox={viewBox}
      className="wd-palm pointer-events-none absolute inset-0 size-full overflow-visible"
    >
      <defs>
        <linearGradient id={id("trunk")} x1="0" x2="1">
          <stop offset="0" stopColor="#6a4a30" />
          <stop offset="0.45" stopColor="#7a5436" />
          <stop offset="1" stopColor="#3f2a1c" />
        </linearGradient>
        {baubles.map((bauble) => (
          <radialGradient key={bauble.frond} id={id(`bauble-${bauble.frond}`)} cx="0.34" cy="0.3" r="0.78">
            <stop offset="0" stopColor={bauble.shine} />
            <stop offset="0.42" stopColor={bauble.color} />
            <stop offset="0.86" stopColor="#14243d" stopOpacity="0.92" />
            <stop offset="1" stopColor="#0a1226" />
          </radialGradient>
        ))}
        <linearGradient id={id("cap")} x1="0" x2="1">
          <stop offset="0" stopColor="#fff0c2" />
          <stop offset="0.5" stopColor="#d6b271" />
          <stop offset="1" stopColor="#8a6a34" />
        </linearGradient>
        {palm.fade ? (
          <>
            {/* The trunk fades out toward the beach so the palm reads as foreground. */}
            <linearGradient id={id("trunk-fade")} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0.86" stopColor="#fff" />
              <stop offset="1" stopColor="#fff" stopOpacity="0" />
            </linearGradient>
            <mask id={id("trunk-mask")} maskUnits="userSpaceOnUse" x="-20" y="-20" width="140" height="125">
              <rect x="-20" y="0" width="140" height="101" fill={`url(#${id("trunk-fade")})`} />
              <rect x="-20" y="-20" width="140" height="20" fill="#fff" />
            </mask>
          </>
        ) : null}
      </defs>
      <g mask={palm.fade ? `url(#${id("trunk-mask")})` : undefined}>
        <path d={trunkShape(palm)} fill={`url(#${id("trunk")})`} />
        <path d={trunkRings(palm)} fill="none" stroke="#2e1d12" strokeWidth="0.4" strokeLinecap="round" opacity="0.8" />
        <path d={trunkWrap(palm)} fill="none" stroke="var(--wd-wire, var(--wd-xmas-wire))" strokeWidth="0.35" />
      </g>
      <g
        className="wd-fronds"
        fill="none"
        strokeLinecap="round"
        style={{ transformOrigin: `${crown.x}px ${crown.y}px` }}
      >
        <path d={fronds.map((shape) => shape.shade).join("")} stroke="#174a37" strokeWidth="0.95" />
        <path d={fronds.map((shape) => shape.lit).join("")} stroke="#2f7d5b" strokeWidth="0.85" />
        <path d={fronds.map((shape) => shape.edge).join("")} stroke="#6fbf8f" strokeWidth="0.32" opacity="0.85" />
        <path d={fronds.map((shape) => shape.spine).join("")} stroke="#1f5e45" strokeWidth="0.7" />
      </g>
      <g fill="#5b3d28">
        <circle cx={crown.x - 1.6} cy={crown.y + 2.2} r="1.7" />
        <circle cx={crown.x + 1.4} cy={crown.y + 2.6} r="1.6" />
        <circle cx={crown.x - 0.1} cy={crown.y + 3.9} r="1.5" />
      </g>
      <g fill="#8a6446" opacity="0.7">
        <circle cx={crown.x - 2.1} cy={crown.y + 1.7} r="0.55" />
        <circle cx={crown.x + 0.9} cy={crown.y + 2.1} r="0.5" />
      </g>
      {baubles.map((bauble) => {
        const cy = bauble.y + bauble.drop + 2.3;
        return (
          <g
            key={bauble.frond}
            className="wd-bauble"
            style={
              {
                "--delay": `${bauble.delay}s`,
                transformOrigin: `${bauble.x}px ${bauble.y}px`,
              } as React.CSSProperties
            }
          >
            <path d={`M${bauble.x} ${bauble.y}v${bauble.drop}`} stroke="#d6b271" strokeWidth="0.3" />
            <rect
              x={bauble.x - 0.75}
              y={bauble.y + bauble.drop - 0.4}
              width="1.5"
              height="1.1"
              rx="0.3"
              fill={`url(#${id("cap")})`}
            />
            <circle cx={bauble.x} cy={cy} r="2.3" fill={`url(#${id(`bauble-${bauble.frond}`)})`} />
            {/* rim light: the sunset catching the lower-right edge */}
            <path
              d={`M${f(bauble.x + 1.92)} ${f(cy - 0.34)}A1.95 1.95 0 0 1 ${f(bauble.x - 0.34)} ${f(cy + 1.92)}`}
              fill="none"
              stroke="#ffb08a"
              strokeWidth="0.32"
              strokeLinecap="round"
              opacity="0.75"
            />
            {/* the sky reflected across the middle, then the specular hotspot */}
            <ellipse cx={bauble.x + 0.2} cy={cy + 0.5} rx="1.7" ry="0.32" fill="#9cc7ff" opacity="0.18" />
            <ellipse
              cx={bauble.x - 0.85}
              cy={cy - 0.95}
              rx="0.62"
              ry="0.4"
              fill="#fff"
              opacity="0.92"
              transform={`rotate(-35 ${bauble.x - 0.85} ${cy - 0.95})`}
            />
          </g>
        );
      })}
    </svg>
  );
}

/** The star on top of a palm: a gold-foil star with one highlight sweep. */
function TreeStar({ id, left, top }: { id: string; left: string; top: string }) {
  const star = "M20 2.5l5.1 11.3 12.3 1.3-9.2 8.3 2.6 12.1L20 29.3 9.2 35.5l2.6-12.1-9.2-8.3 12.3-1.3Z";
  return (
    <span aria-hidden="true" className="wd-star pointer-events-none" style={{ left, top }}>
      <span className="wd-star-glow" />
      <span className="wd-star-rays" />
      <svg viewBox="0 0 40 40" className="wd-star-shape">
        <defs>
          <linearGradient id={`wd-${id}-star-fill`} x1="0" y1="0" x2="0.4" y2="1">
            <stop offset="0" stopColor="#fff6d2" />
            <stop offset="0.45" stopColor="#ffd56a" />
            <stop offset="1" stopColor="#d2902c" />
          </linearGradient>
          <linearGradient id={`wd-${id}-star-sheen`} x1="0" x2="1">
            <stop offset="0" stopColor="#fff" stopOpacity="0" />
            <stop offset="0.5" stopColor="#fff" stopOpacity="0.9" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
          <radialGradient id={`wd-${id}-star-core`}>
            <stop offset="0" stopColor="#fffbe8" stopOpacity="0.95" />
            <stop offset="1" stopColor="#fff3c4" stopOpacity="0" />
          </radialGradient>
          <clipPath id={`wd-${id}-star-clip`}>
            <path d={star} />
          </clipPath>
        </defs>
        <path d={star} fill={`url(#wd-${id}-star-fill)`} stroke="#fff6d2" strokeWidth="1" strokeLinejoin="round" />
        <g clipPath={`url(#wd-${id}-star-clip)`}>
          <rect className="wd-star-sheen" x="-18" y="-6" width="12" height="52" fill={`url(#wd-${id}-star-sheen)`} />
        </g>
        <circle cx="20" cy="19" r="6" fill={`url(#wd-${id}-star-core)`} />
      </svg>
    </span>
  );
}

/**
 * A string-light bulb: a socket, a glass with a hot core, and a pre-rendered
 * additive halo (no live blur). `--u` (set by the parent) is one scene unit.
 * With `poke`, a 34px invisible hit area lets a tap pluck the strand.
 */
function Bulb({
  x,
  y,
  color,
  delay,
  index = 0,
  unit = "%",
  className = "",
  poke = false,
}: {
  x: number;
  y: number;
  color: string;
  delay: number;
  index?: number;
  unit?: "%" | "px";
  className?: string;
  poke?: boolean;
}) {
  return (
    <span
      aria-hidden="true"
      className={`wd-bulb pointer-events-none ${className}`}
      style={
        {
          left: `${x}%`,
          top: `${y}${unit}`,
          "--bulb": color,
          "--delay": `${delay}s`,
          "--i": index,
        } as React.CSSProperties
      }
    >
      <span />
      {poke ? <i className="wd-hit" data-wd-poke="bulb" /> : null}
    </span>
  );
}

const teamPin = { x: 30, y: wireY(swags[0], 30) };
const doctorPin = { x: 70, y: wireY(swags[1], 70) };
/** The doctor's Polaroid hangs lower, on a short twine. */
const doctorTop = 33;
const desktopTrunkBulbs = trunkBulbs(desktopPalm);

/**
 * Coloured light from the nearest bulbs, pooled on each Polaroid (screen
 * blend; its strength follows the daypart).
 */
const teamPool =
  "radial-gradient(34% 26% at 30% 0%, rgb(95 211 154 / 0.85), transparent 72%), radial-gradient(30% 24% at 67% 0%, rgb(255 241 207 / 0.9), transparent 72%), radial-gradient(28% 22% at 80% 0%, rgb(124 192 255 / 0.85), transparent 72%)";
const doctorPool =
  "radial-gradient(44% 22% at 22% 0%, rgb(255 90 78 / 0.55), transparent 72%), radial-gradient(40% 20% at 70% 0%, rgb(255 210 122 / 0.6), transparent 72%)";

export function ChristmasHeroScene() {
  return (
    <div className="wd-season-only wd-scene relative aspect-square w-full" data-wd-crown-host="">
      <PalmTree palm={desktopPalm} />
      <TreeStar id="d" left={`${desktopPalm.crown.x}%`} top={`${desktopPalm.crown.y - 6.5}%`} />
      {/* tap the crown: the star flares, the fronds rustle, the baubles swing */}
      <i
        aria-hidden="true"
        className="wd-hit wd-hit-crown"
        data-wd-poke="crown"
        style={{ left: `${desktopPalm.crown.x}%`, top: `${desktopPalm.crown.y - 2}%` }}
      />

      <div className="pointer-events-none absolute inset-0" data-wd-strand="">
        <svg
          aria-hidden="true"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 size-full overflow-visible"
        >
          <path
            d={`${wirePath()} M${doctorPin.x} ${f(doctorPin.y)} V${doctorTop}`}
            fill="none"
            stroke="var(--wd-wire)"
            strokeWidth="1.6"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
        {wireBulbs.map((bulb, i) => (
          <Bulb key={`w${bulb.x}`} {...bulb} index={i} y={bulb.y - 0.6} poke />
        ))}
      </div>
      {desktopTrunkBulbs.map((bulb, i) => (
        <Bulb key={`t${bulb.y}`} {...bulb} index={wireBulbs.length + i} y={bulb.y - 1.4} className="wd-bulb-sm" />
      ))}

      <SantaTooth className="wd-santa absolute left-[-4%] top-[44%] w-[14%] -rotate-[9deg] drop-shadow-[0.6cqw_1.3cqw_1.6cqw_rgb(3_8_22/0.5)]" />

      <figure
        className="wd-polaroid p-[2cqw] pb-0"
        data-wd-poke="self"
        style={
          {
            left: `${teamPin.x - 27}%`,
            top: `${teamPin.y}%`,
            width: "54%",
            "--tilt": "-3.5deg",
            "--pool": teamPool,
          } as React.CSSProperties
        }
      >
        <span aria-hidden="true" className="wd-clothespin" />
        <span className="relative block aspect-square overflow-hidden rounded-[0.3cqw] bg-ocean-50">
          <Image
            src={teamStory.groupImage}
            alt={teamStory.groupImageAlt}
            fill
            sizes="(max-width: 1024px) 50vw, 340px"
            className="origin-[50%_45%] scale-[1.3] object-cover object-[50%_60%]"
          />
        </span>
        <figcaption className="py-[2.2cqw] text-center font-serif text-[3.5cqw] italic leading-tight text-ink">
          Mele Kalikimaka!
        </figcaption>
      </figure>

      {doctorPortrait ? (
        <figure
          className="wd-polaroid p-[1.8cqw] pb-0"
          data-wd-poke="self"
          style={
            {
              left: `${doctorPin.x - 18}%`,
              top: `${doctorTop}%`,
              width: "36%",
              "--tilt": "4deg",
              "--delay": "0.25s",
              "--pool": doctorPool,
            } as React.CSSProperties
          }
        >
          <span aria-hidden="true" className="wd-clothespin" />
          <span className="relative block aspect-[4/5] overflow-hidden rounded-[0.3cqw] bg-ocean-50">
            <Image
              src={doctorPortrait}
              alt="Dr. Narodovich, smiling"
              fill
              sizes="(max-width: 1024px) 34vw, 220px"
              className="origin-[50%_18%] scale-[1.3] object-cover object-[50%_10%]"
            />
          </span>
          <figcaption className="py-[2cqw] text-center font-serif text-[3.4cqw] italic leading-tight text-ink">
            Dr. Narodovich
          </figcaption>
        </figure>
      ) : null}

      <PlumeriaGift className="wd-gift absolute left-[83%] top-[69%] w-[15%] rotate-[8deg] drop-shadow-[0.7cqw_1.5cqw_1.8cqw_rgb(3_8_22/0.55)]" />
      {/* tap targets for the stickers (the SVGs themselves stay inert) */}
      <i aria-hidden="true" className="wd-hit wd-hit-sticker" data-wd-poke="santa" style={{ left: "3%", top: "52%" }} />
      <i aria-hidden="true" className="wd-hit wd-hit-sticker" data-wd-poke="gift" style={{ left: "90.5%", top: "76%" }} />
    </div>
  );
}

/* ------------------------------------------------------------------ *
 * Phone first screen (below lg): a string of lights along the top edge of
 * the hero, plugged into the pause control and tied off at a palm that
 * leans in from the right edge with its star, baubles and wound lights.
 * Everything sits in the hero's top padding and empty top-right corner,
 * so it never covers text or controls and never shifts layout.
 * ------------------------------------------------------------------ */

/** Phone strand: x in % of the strand box, y in px (the box is 64px tall). */
const phoneSwags: Swag[] = [
  { x0: 0, y0: 27, x1: 38, y1: 5, sag: 15 },
  { x0: 38, y0: 5, x1: 100, y1: 46, sag: 4 },
];
const phoneStrandBulbs = [
  [0, 9],
  [0, 20],
  [0, 30],
  [1, 46],
  [1, 56],
  [1, 66],
  [1, 78],
  [1, 90],
].map(([swag, x], i) => ({
  x,
  y: f(wireY(phoneSwags[swag], x) - 3),
  color: bulbColors[(i + 1) % bulbColors.length],
  delay: f(0.25 + i * 0.13),
}));

/** Scene units → % of the phone canopy box. */
const phoneX = (x: number) => f(((x - PHONE_VIEW.x) / PHONE_VIEW.w) * 100);
const phoneY = (y: number) => f(((y - PHONE_VIEW.y) / PHONE_VIEW.h) * 100);
const phoneTrunkBulbs = trunkBulbs(phonePalm).filter((bulb) => bulb.x < PHONE_VIEW.x + PHONE_VIEW.w - 1);

export function PhoneHeroCanopy() {
  const wire = phoneSwags
    .map((swag) => {
      const points = Array.from({ length: 25 }, (_, i) => {
        const x = swag.x0 + ((swag.x1 - swag.x0) * i) / 24;
        return `${f(x)} ${f(wireY(swag, x))}`;
      });
      return `M${points.join(" L")}`;
    })
    .join(" ");
  return (
    <div className="wd-season-only wd-canopy pointer-events-none absolute inset-x-0 top-0 z-[1] lg:hidden">
      <span aria-hidden="true" className="wd-canopy-pool" />
      <div className="wd-strand" data-wd-strand="">
        <svg
          aria-hidden="true"
          viewBox="0 0 100 64"
          preserveAspectRatio="none"
          className="absolute inset-0 size-full overflow-visible"
        >
          <path d={wire} fill="none" stroke="var(--wd-xmas-wire-light)" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
        </svg>
        {phoneStrandBulbs.map((bulb, i) => (
          <Bulb key={bulb.x} {...bulb} index={i} unit="px" poke />
        ))}
      </div>
      <div className="wd-canopy-palm" data-wd-crown-host="">
        <PalmTree
          palm={phonePalm}
          viewBox={`${PHONE_VIEW.x} ${PHONE_VIEW.y} ${PHONE_VIEW.w} ${PHONE_VIEW.h}`}
        />
        {phoneTrunkBulbs.map((bulb, i) => (
          <Bulb
            key={bulb.y}
            {...bulb}
            x={phoneX(bulb.x)}
            y={phoneY(bulb.y - 1.4)}
            index={phoneStrandBulbs.length + i}
            className="wd-bulb-sm"
          />
        ))}
        <TreeStar id="m" left={`${phoneX(phonePalm.crown.x)}%`} top={`${phoneY(phonePalm.crown.y - 6.5)}%`} />
        <i
          aria-hidden="true"
          className="wd-hit wd-hit-crown"
          data-wd-poke="crown"
          style={{ left: `${phoneX(phonePalm.crown.x)}%`, top: `${phoneY(phonePalm.crown.y)}%` }}
        />
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ *
 * Hero sky pieces: the moon (dusk and night) and, on Christmas Eve, a
 * sleigh that crosses in front of it once per session.
 * ------------------------------------------------------------------ */

export function HeroSky() {
  return (
    <div aria-hidden="true" className="wd-season-only wd-sky pointer-events-none absolute inset-0">
      <span className="wd-moon">
        <span className="wd-moon-halo" />
        <svg viewBox="0 0 64 64">
          <defs>
            <radialGradient id="wd-moon-fill" cx="0.38" cy="0.34" r="0.7">
              <stop offset="0" stopColor="#fffbea" />
              <stop offset="0.7" stopColor="#f3e6c2" />
              <stop offset="1" stopColor="#d9c79c" />
            </radialGradient>
            <mask id="wd-moon-crescent">
              <rect width="64" height="64" fill="#fff" />
              <circle cx="42" cy="25" r="19" fill="#000" />
            </mask>
          </defs>
          <circle cx="32" cy="32" r="22" fill="url(#wd-moon-fill)" mask="url(#wd-moon-crescent)" />
        </svg>
      </span>
      <span className="wd-sleigh">
        <span className="wd-sleigh-bob">
          <svg viewBox="0 0 220 60">
            <defs>
              <linearGradient id="wd-sleigh-trail" x1="0" x2="1">
                <stop offset="0" stopColor="#ffd56a" stopOpacity="0" />
                <stop offset="1" stopColor="#ffd56a" stopOpacity="0.85" />
              </linearGradient>
            </defs>
            <path d="M0 46C40 42 70 34 96 36" fill="none" stroke="url(#wd-sleigh-trail)" strokeWidth="1.6" strokeLinecap="round" />
            <g fill="#0a1226" stroke="#ffe7a6" strokeWidth="0.7" strokeOpacity="0.6" strokeLinejoin="round">
              {/* sleigh, runner and Santa */}
              <path d="M96 32h28c2 0 3 2 2 4l-3 6h-19c-4 0-7-4-8-10Z" />
              <path d="M98 46h28c3 0 5-2 6-5" fill="none" />
              <path d="M108 32v-7c0-3 2-5 5-5s5 2 5 5v7Z" />
              <circle cx="113" cy="17" r="3.6" />
              <path d="M110 15l5-6 4 4Z" />
              {/* the reins and three leaping reindeer */}
              <path d="M126 34L196 22" fill="none" strokeOpacity="0.45" />
              {[0, 1, 2].map((i) => {
                const x = 142 + i * 24;
                const y = 34 - i * 4;
                return (
                  <g key={i}>
                    <path
                      d={`M${x} ${y}c3-3 11-3 15 0l3-5 3 1-3 6c0 2-1 4-4 5l4 5-2 1-5-5h-6l-4 4-2-1 3-5c-2-1-2-3-2-6Z`}
                    />
                    <path d={`M${x + 18} ${y - 4}l-1-5m2 4l3-4`} fill="none" />
                  </g>
                );
              })}
            </g>
          </svg>
        </span>
      </span>
    </div>
  );
}

/** The greeting chip above the hero eyebrow. Its line follows the December
 *  arc (set before first paint, so it never shifts): Mele Kalikimaka, then
 *  Merry Christmas on the 24th and 25th, then a New Year greeting. The
 *  greeting is set in the display serif with one gold-foil sheen. */
export function SeasonGreetingChip({ children }: { children?: React.ReactNode }) {
  return (
    <div className="wd-season-only relative mb-6">
      {children}
      <p className="wd-chip inline-flex items-center gap-2 rounded-full border border-cream/20 bg-cream/[0.07] py-1.5 pl-2 pr-4 text-[13px] font-medium text-cream/90">
        <PoinsettiaGlyph className="wd-chip-glyph size-5 shrink-0" />
        <span className="wd-greet wd-greet-advent">
          <span className="wd-foil" data-text="Mele Kalikimaka">
            Mele Kalikimaka
          </span>
          <span className="hidden sm:inline"> · calm, gentle care all season</span>
        </span>
        <span className="wd-greet wd-greet-eve">
          <span className="wd-foil" data-text="Merry Christmas">
            Merry Christmas
          </span>
          <span className="hidden sm:inline"> · Mele Kalikimaka from all of us</span>
        </span>
        <span className="wd-greet wd-greet-newyear">
          <span className="wd-foil sm:hidden" data-text="Happy New Year">
            Happy New Year
          </span>
          <span className="wd-foil hidden sm:inline" data-text="Hauʻoli Makahiki Hou">
            Hauʻoli Makahiki Hou
          </span>
          <span className="hidden sm:inline"> · Happy New Year from Waikiki Dental</span>
        </span>
      </p>
    </div>
  );
}

/** [x, width, height] of the hotel towers along the beach. */
const hotels = [
  [430, 16, 12],
  [450, 12, 20],
  [466, 20, 16],
  [492, 14, 27],
  [510, 22, 19],
  [538, 12, 31],
  [556, 18, 22],
  [580, 14, 15],
  [600, 24, 25],
  [630, 12, 18],
  [648, 18, 12],
] as const;
const hotelWindows = hotels.flatMap(([x, w, h], b) =>
  Array.from({ length: Math.floor((h - 1) / 3.2) * Math.floor((w - 2) / 3.6) }, (_, i) => {
    const cols = Math.floor((w - 2) / 3.6);
    const col = i % cols;
    const row = Math.floor(i / cols);
    return [x + 1.8 + col * 3.6, 92 - h + 2 + row * 3.2, (b * 7 + i * 13) % 7] as const;
  }).filter(([, , lit]) => lit > 2),
);

const hotelWindowPaths = (() => {
  const tiers: [number, string[]][] = [
    [0.55, []],
    [0.75, []],
    [0.92, []],
  ];
  hotelWindows.forEach(([x, y], i) => {
    const bucket = (i * 37) % 3;
    tiers[bucket][1].push(`M${f1(x)} ${f1(y)}h1.6v1.2h-1.6z`);
  });
  return tiers.map(([opacity, segments]) => ({
    opacity,
    d: segments.join(""),
  }));
})();

/** Diamond Head and the evening Pacific at the foot of the twilight hero,
 *  settling into the navy of the reviews band. */
export function HeroShoreline() {
  // Sunset light on the water: soft streaks under Diamond Head.
  const glints = [
    [800, 99, 46, 0.5],
    [910, 104, 30, 0.7],
    [1010, 98, 64, 0.55],
    [1090, 108, 36, 0.6],
    [1180, 101, 52, 0.45],
    [1270, 110, 28, 0.6],
    [960, 116, 22, 0.4],
    [1140, 120, 40, 0.35],
    [1320, 103, 34, 0.5],
  ];
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 140"
      preserveAspectRatio="none"
      className="wd-season-only wd-shore pointer-events-none absolute inset-x-0 bottom-0 h-[clamp(64px,9vw,140px)] w-full"
    >
      <defs>
        <radialGradient id="wd-city-glow">
          <stop offset="0" stopColor="#ffb98a" stopOpacity="0.32" />
          <stop offset="1" stopColor="#ffb98a" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="wd-diamond-head" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3a2f63" />
          <stop offset="1" stopColor="#1c1f4c" />
        </linearGradient>
      </defs>
      {/* Diamond Head (Lēʻahi), seen from the beach at Waikiki */}
      <path
        d="M700 92C780 86 850 70 930 50c40-10 70-26 104-30 22-3 34 4 46 12 14 9 26 6 40 10 22 6 30 22 52 34 30 16 70 18 118 20 40 2 80 0 100 2V96Z"
        fill="url(#wd-diamond-head)"
      />
      <path
        d="M1034 20c22-3 34 4 46 12"
        fill="none"
        stroke="#ff9a7a"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.45"
      />
      {/* Waikiki's hotels at the foot of the crater: their windows glow up
          at dusk and night (opacity follows the daypart). */}
      <ellipse className="wd-windows" cx="540" cy="90" rx="150" ry="16" fill="url(#wd-city-glow)" />
      <g fill="#22204f" opacity="0.92">
        {hotels.map(([x, w, h]) => (
          <rect key={x} x={x} y={92 - h} width={w} height={h + 4} rx="0.6" />
        ))}
      </g>
      <g className="wd-windows" fill="#ffd89a">
        {hotelWindowPaths.map(({ opacity, d }) => (
          <path key={opacity} d={d} opacity={opacity} />
        ))}
      </g>
      <path d="M0 140V88c240-10 480-8 720-2s480 4 720-6v60Z" className="fill-deep" />
      <path d="M0 140V104c260-8 520-4 760 2s440 2 680-8v42Z" fill="#0d2648" opacity="0.8" />
      <g className="wd-glints">
        {glints.map(([x, y, w, o], i) => (
          <ellipse
            key={i}
            cx={x}
            cy={y}
            rx={w / 2}
            ry="1.1"
            fill={i % 2 ? "#ffd9a0" : "#ffa58a"}
            opacity={o}
            style={{ "--delay": `${(i * 0.19).toFixed(2)}s` } as React.CSSProperties}
          />
        ))}
      </g>
    </svg>
  );
}

/* ------------------------------------------------------------------ *
 * Smaller touches
 * ------------------------------------------------------------------ */

/** 404: the Santa tooth over a porthole of the night Tide. */
export function SeasonalNotFoundArt() {
  return (
    <div aria-hidden="true" className="wd-season-only mb-10">
      <div
        className="wd-porthole relative mx-auto grid size-40 place-items-center overflow-hidden rounded-full bg-deep shadow-soft-lg ring-4 ring-cream"
        style={{ "--wd-season-porthole": `url(${artwork.tideNight.poster})` } as React.CSSProperties}
      >
        <span className="wd-porthole-stars absolute inset-0" />
        <SantaTooth className="wd-float relative w-20 drop-shadow-[0_10px_18px_rgb(11_33_64/0.45)]" />
      </div>
      <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.2em] text-ink-soft">
        Mele Kalikimaka from Waikiki Dental
      </p>
    </div>
  );
}

/** A greeting across the top of the footer (hidden on quiet pages). */
export function SeasonalFooterGreeting() {
  return (
    <div className="wd-season-only wd-footer-greeting border-b border-cream/10">
      <SeasonPlay className="wd-greeting wrap-wide relative flex flex-col items-center gap-1.5 py-7 text-center sm:flex-row sm:justify-center sm:gap-4">
        <span aria-hidden="true" className="wd-greeting-sparkles pointer-events-none absolute inset-0" />
        <PoinsettiaGlyph className="relative size-7 shrink-0" />
        <p className="relative text-balance font-serif text-xl italic text-gold-soft sm:text-2xl">
          <span className="wd-foil" data-text="Mele Kalikimaka & Hauʻoli Makahiki Hou">
            Mele Kalikimaka &amp; Hauʻoli Makahiki Hou
          </span>
        </p>
        <p className="relative text-sm text-cream/70">
          <span className="wd-greet wd-greet-advent wd-greet-eve">
            Warm holiday wishes from Dr. Narodovich and the Waikiki Dental team.
          </span>
          <span className="wd-greet wd-greet-newyear">
            Happy New Year from Dr. Narodovich and the Waikiki Dental team.
          </span>
        </p>
      </SeasonPlay>
    </div>
  );
}

/** A garland of tropical leaves, flowers, and lights draped across the
 *  top of the team photo. The lights switch on when it scrolls into view. */
export function TeamGarland() {
  const sag = (t: number) => 6 + 22 * 4 * t * (1 - t);
  const bulbs = Array.from({ length: 9 }, (_, i) => {
    const t = 0.1 + i * 0.1;
    return {
      x: f(t * 100),
      y: f(sag(t)),
      color: bulbColors[i % bulbColors.length],
      delay: f(0.2 + i * 0.12),
    };
  });
  const leafCluster = (x: number, flip: 1 | -1) =>
    [
      { dx: 0, dy: 0, r: -30, s: 1, c: "#1d5a43" },
      { dx: 4, dy: 4, r: 20, s: 0.85, c: "#2f7d5b" },
      { dx: -2, dy: 7, r: -70, s: 0.8, c: "#24694e" },
      { dx: 7, dy: -1, r: 50, s: 0.7, c: "#2f7d5b" },
    ].map((leaf, i) => (
      <ellipse
        key={`${x}-${i}`}
        cx={x + leaf.dx * flip}
        cy={7 + leaf.dy}
        rx={7 * leaf.s}
        ry={2.4 * leaf.s}
        fill={leaf.c}
        transform={`rotate(${leaf.r * flip} ${x + leaf.dx * flip} ${7 + leaf.dy})`}
      />
    ));
  const flower = (x: number, y: number, fill: string, turn: number) => (
    <g transform={`translate(${x} ${y})`}>
      {[0, 72, 144, 216, 288].map((a) => (
        <ellipse key={a} cx="0" cy="-2.4" rx="1.9" ry="2.8" fill={fill} transform={`rotate(${a + turn})`} />
      ))}
      <circle r="1.2" fill="#ffd36b" />
    </g>
  );
  return (
    <SeasonPlay
      ariaHidden
      strand
      className="wd-season-only wd-garland pointer-events-none absolute inset-x-[-2%] top-[-2.5%] z-10 aspect-[100/30]"
    >
      <svg viewBox="0 0 100 30" preserveAspectRatio="none" className="absolute inset-0 size-full overflow-visible">
        <path
          d={`M${Array.from({ length: 21 }, (_, i) => `${i * 5} ${f(sag(i / 20))}`).join(" L")}`}
          fill="none"
          stroke="var(--wd-xmas-wire)"
          strokeWidth="1.4"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <svg viewBox="0 0 100 30" className="absolute inset-0 size-full overflow-visible">
        {leafCluster(4, 1)}
        {leafCluster(96, -1)}
        {flower(6, 8, "#e65a4f", 0)}
        {flower(94, 8, "#fffaf0", 20)}
      </svg>
      {bulbs.map((bulb, i) => (
        <Bulb key={bulb.x} {...bulb} index={i} y={f((bulb.y / 30) * 100 - 2)} className="wd-bulb-garland" poke />
      ))}
    </SeasonPlay>
  );
}

import Image from "next/image";
import { PlumeriaFlurry, SeasonPlay } from "@/components/seasonal-client";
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
 * lights tied to it with the real team and Dr. Mike clipped on as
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

/* The palm: a quadratic trunk from the bottom-right corner to its crown. */
const CROWN = { x: 88, y: 13 };
const BASE = { x: 101, y: 104 };
const TRUNK_CTRL = { x: 103, y: 52 };

function trunkPoint(t: number) {
  const u = 1 - t;
  return {
    x: u * u * BASE.x + 2 * u * t * TRUNK_CTRL.x + t * t * CROWN.x,
    y: u * u * BASE.y + 2 * u * t * TRUNK_CTRL.y + t * t * CROWN.y,
  };
}
function trunkNormal(t: number) {
  const dx = 2 * (1 - t) * (TRUNK_CTRL.x - BASE.x) + 2 * t * (CROWN.x - TRUNK_CTRL.x);
  const dy = 2 * (1 - t) * (TRUNK_CTRL.y - BASE.y) + 2 * t * (CROWN.y - TRUNK_CTRL.y);
  const length = Math.hypot(dx, dy);
  return { x: -dy / length, y: dx / length };
}
const trunkWidth = (t: number) => 2.6 - 1.3 * t;

function trunkShape() {
  const left: string[] = [];
  const right: string[] = [];
  for (let i = 0; i <= 20; i++) {
    const t = i / 20;
    const p = trunkPoint(t);
    const n = trunkNormal(t);
    const w = trunkWidth(t);
    left.push(`${f(p.x + n.x * w)} ${f(p.y + n.y * w)}`);
    right.unshift(`${f(p.x - n.x * w)} ${f(p.y - n.y * w)}`);
  }
  return `M${left.join(" L")} L${right.join(" L")}Z`;
}

function trunkRings() {
  return Array.from({ length: 16 }, (_, i) => {
    const t = 0.04 + i * 0.058;
    const p = trunkPoint(t);
    const n = trunkNormal(t);
    const w = trunkWidth(t) * 0.96;
    return `M${f(p.x + n.x * w)} ${f(p.y + n.y * w)} Q${f(p.x + 0.4)} ${f(p.y + 1.2)} ${f(p.x - n.x * w)} ${f(p.y - n.y * w)}`;
  }).join(" ");
}

/** Lights wound around the trunk: alternate sides, bottom to top. */
const trunkBulbs = Array.from({ length: 9 }, (_, i) => {
  const t = 0.16 + i * 0.088;
  const p = trunkPoint(t);
  const n = trunkNormal(t);
  const w = trunkWidth(t) * 0.9 * (i % 2 === 0 ? 1 : -1);
  return {
    x: f(p.x + n.x * w),
    y: f(p.y + n.y * w),
    color: bulbColors[(i + 2) % bulbColors.length],
    delay: f(1.25 + i * 0.13),
  };
});

function trunkWrap() {
  const points = Array.from({ length: 61 }, (_, i) => {
    const t = 0.13 + (i / 60) * 0.76;
    const p = trunkPoint(t);
    const n = trunkNormal(t);
    const phase = Math.cos(((t - 0.16) / 0.088) * Math.PI);
    const w = trunkWidth(t) * 0.9 * phase;
    return `${f(p.x + n.x * w)} ${f(p.y + n.y * w)}`;
  });
  return `M${points.join(" L")}`;
}

type Frond = { angle: number; length: number; droop: number };

/** Fronds radiate from the crown; angles in degrees (0 = right, -90 = up). */
const fronds: Frond[] = [
  { angle: -158, length: 21, droop: 8 },
  { angle: -128, length: 17, droop: 5 },
  { angle: -92, length: 12, droop: 3 },
  { angle: -52, length: 15, droop: 5 },
  { angle: -14, length: 17, droop: 8 },
  { angle: 168, length: 22, droop: 12 },
  { angle: 138, length: 16, droop: 10 },
  { angle: 52, length: 13, droop: 8 },
];

function frondGeometry(frond: Frond) {
  const a = (frond.angle * Math.PI) / 180;
  const dir = { x: Math.cos(a), y: Math.sin(a) };
  const tip = {
    x: CROWN.x + dir.x * frond.length,
    y: CROWN.y + dir.y * frond.length + frond.droop,
  };
  const ctrl = {
    x: CROWN.x + dir.x * frond.length * 0.55,
    y: CROWN.y + dir.y * frond.length * 0.55 - frond.droop * 0.35,
  };
  const at = (t: number) => {
    const u = 1 - t;
    return {
      x: u * u * CROWN.x + 2 * u * t * ctrl.x + t * t * tip.x,
      y: u * u * CROWN.y + 2 * u * t * ctrl.y + t * t * tip.y,
    };
  };
  const tangent = (t: number) => {
    const dx = 2 * (1 - t) * (ctrl.x - CROWN.x) + 2 * t * (tip.x - ctrl.x);
    const dy = 2 * (1 - t) * (ctrl.y - CROWN.y) + 2 * t * (tip.y - ctrl.y);
    const l = Math.hypot(dx, dy);
    return { x: dx / l, y: dy / l };
  };
  const dark: string[] = [];
  const light: string[] = [];
  let k = 0;
  for (let t = 0.12; t <= 0.98; t += 0.055, k++) {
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
      ((k + (side > 0 ? 1 : 0)) % 2 ? dark : light).push(
        `M${f(p.x)} ${f(p.y)}L${f(end.x)} ${f(end.y)}`,
      );
    }
  }
  return {
    spine: `M${CROWN.x} ${CROWN.y}Q${f(ctrl.x)} ${f(ctrl.y)} ${f(tip.x)} ${f(tip.y)}`,
    dark: dark.join(""),
    light: light.join(""),
    tip,
  };
}

const frondShapes = fronds.map(frondGeometry);

/** Baubles hanging from three frond tips. */
const baubles = [
  { frond: 3, color: "#e0a93a", shine: "#ffe7a6", drop: 3.5 },
  { frond: 4, color: "#c8323f", shine: "#ff8a7a", drop: 4.5 },
  { frond: 7, color: "#2f7d5b", shine: "#8fe0b6", drop: 4 },
].map((bauble, i) => {
  const tip = frondShapes[bauble.frond].tip;
  return { ...bauble, x: f(tip.x - 0.6), y: f(tip.y + 0.4), delay: f(2.2 + i * 0.18) };
});

function PalmTree() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 100 100"
      className="wd-palm pointer-events-none absolute inset-0 size-full overflow-visible"
    >
      <defs>
        <linearGradient id="wd-trunk" x1="0" x2="1">
          <stop offset="0" stopColor="#4d3322" />
          <stop offset="0.55" stopColor="#7a5436" />
          <stop offset="1" stopColor="#5b3d28" />
        </linearGradient>
        {baubles.map((bauble) => (
          <radialGradient key={bauble.frond} id={`wd-bauble-${bauble.frond}`} cx="0.36" cy="0.32" r="0.75">
            <stop offset="0" stopColor={bauble.shine} />
            <stop offset="0.55" stopColor={bauble.color} />
            <stop offset="1" stopColor="#14243d" stopOpacity="0.9" />
          </radialGradient>
        ))}
        {/* The trunk fades out toward the beach so the palm reads as foreground. */}
        <linearGradient id="wd-trunk-fade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0.86" stopColor="#fff" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <mask id="wd-trunk-mask" maskUnits="userSpaceOnUse" x="-20" y="-20" width="140" height="125">
          <rect x="-20" y="0" width="140" height="101" fill="url(#wd-trunk-fade)" />
          <rect x="-20" y="-20" width="140" height="20" fill="#fff" />
        </mask>
      </defs>
      <g mask="url(#wd-trunk-mask)">
        <path d={trunkShape()} fill="url(#wd-trunk)" />
        <path d={trunkRings()} fill="none" stroke="#3b2618" strokeWidth="0.4" strokeLinecap="round" opacity="0.8" />
        <path d={trunkWrap()} fill="none" stroke="var(--wd-xmas-wire)" strokeWidth="0.35" />
      </g>
      <g fill="none" strokeLinecap="round">
        {frondShapes.map((shape, i) => (
          <g key={i}>
            <path d={shape.dark} stroke="#1d5a43" strokeWidth="0.95" />
            <path d={shape.light} stroke="#2f7d5b" strokeWidth="0.85" />
            <path d={shape.spine} stroke="#24694e" strokeWidth="0.7" />
          </g>
        ))}
      </g>
      <g fill="#5b3d28">
        <circle cx={CROWN.x - 1.6} cy={CROWN.y + 2.2} r="1.7" />
        <circle cx={CROWN.x + 1.4} cy={CROWN.y + 2.6} r="1.6" />
        <circle cx={CROWN.x - 0.1} cy={CROWN.y + 3.9} r="1.5" />
      </g>
      {baubles.map((bauble) => (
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
            fill="#d6b271"
          />
          <circle cx={bauble.x} cy={bauble.y + bauble.drop + 2.3} r="2.3" fill={`url(#wd-bauble-${bauble.frond})`} />
        </g>
      ))}
    </svg>
  );
}

function Bulb({
  x,
  y,
  color,
  delay,
  className = "",
}: {
  x: number;
  y: number;
  color: string;
  delay: number;
  className?: string;
}) {
  return (
    <span
      aria-hidden="true"
      className={`wd-bulb pointer-events-none ${className}`}
      style={
        {
          left: `${x}%`,
          top: `${y}%`,
          "--bulb": color,
          "--delay": `${delay}s`,
        } as React.CSSProperties
      }
    >
      <span />
    </span>
  );
}

const teamPin = { x: 30, y: wireY(swags[0], 30) };
const doctorPin = { x: 70, y: wireY(swags[1], 70) };
/** The doctor's Polaroid hangs lower, on a short twine. */
const doctorTop = 33;

export function ChristmasHeroScene() {
  return (
    <div className="wd-season-only wd-scene relative aspect-square w-full">
      <PalmTree />

      {/* the star on top of the palm */}
      <span
        aria-hidden="true"
        className="wd-star pointer-events-none"
        style={{ left: `${CROWN.x}%`, top: `${CROWN.y - 6.5}%` }}
      >
        <span className="wd-star-glow" />
        <span className="wd-star-rays" />
        <svg viewBox="0 0 40 40" className="wd-star-shape">
          <defs>
            <linearGradient id="wd-star-fill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#fff6d2" />
              <stop offset="0.5" stopColor="#ffd56a" />
              <stop offset="1" stopColor="#e7a93a" />
            </linearGradient>
          </defs>
          <path
            d="M20 2.5l5.1 11.3 12.3 1.3-9.2 8.3 2.6 12.1L20 29.3 9.2 35.5l2.6-12.1-9.2-8.3 12.3-1.3Z"
            fill="url(#wd-star-fill)"
            stroke="#fff6d2"
            strokeWidth="1"
            strokeLinejoin="round"
          />
        </svg>
      </span>

      <svg
        aria-hidden="true"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 size-full overflow-visible"
      >
        <path
          d={`${wirePath()} M${doctorPin.x} ${f(doctorPin.y)} V${doctorTop}`}
          fill="none"
          stroke="var(--wd-xmas-wire)"
          strokeWidth="1.6"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      {wireBulbs.map((bulb) => (
        <Bulb key={`w${bulb.x}`} {...bulb} y={bulb.y - 0.6} />
      ))}
      {trunkBulbs.map((bulb) => (
        <Bulb key={`t${bulb.y}`} {...bulb} y={bulb.y - 1.4} className="wd-bulb-sm" />
      ))}

      <PlumeriaFlurry />

      <SantaTooth className="wd-santa pointer-events-none absolute left-[-4%] top-[44%] w-[14%] -rotate-[9deg] drop-shadow-[0_8px_16px_rgb(3_8_22/0.5)]" />

      <figure
        className="wd-polaroid p-[2cqw] pb-0"
        style={
          {
            left: `${teamPin.x - 27}%`,
            top: `${teamPin.y}%`,
            width: "54%",
            "--tilt": "-3.5deg",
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
          style={
            {
              left: `${doctorPin.x - 18}%`,
              top: `${doctorTop}%`,
              width: "36%",
              "--tilt": "4deg",
              "--delay": "0.25s",
            } as React.CSSProperties
          }
        >
          <span aria-hidden="true" className="wd-clothespin" />
          <span className="relative block aspect-[4/5] overflow-hidden rounded-[0.3cqw] bg-ocean-50">
            <Image
              src={doctorPortrait}
              alt="Dr. Michael Narodovich, smiling"
              fill
              sizes="(max-width: 1024px) 34vw, 220px"
              className="origin-[50%_18%] scale-[1.3] object-cover object-[50%_10%]"
            />
          </span>
          <figcaption className="py-[2cqw] text-center font-serif text-[3.4cqw] italic leading-tight text-ink">
            Dr. Mike
          </figcaption>
        </figure>
      ) : null}

      <PlumeriaGift className="wd-gift pointer-events-none absolute left-[83%] top-[69%] w-[15%] rotate-[8deg] drop-shadow-[0_10px_18px_rgb(3_8_22/0.55)]" />
    </div>
  );
}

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
        <p className="relative font-serif text-xl italic text-gold-soft sm:text-2xl">
          Mele Kalikimaka &amp; Hauʻoli Makahiki Hou
        </p>
        <p className="relative text-sm text-cream/70">
          Warm holiday wishes from Dr. Mike and the Waikiki Dental team.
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
      {bulbs.map((bulb) => (
        <Bulb key={bulb.x} {...bulb} y={(bulb.y / 30) * 100 - 2} className="wd-bulb-garland" />
      ))}
    </SeasonPlay>
  );
}

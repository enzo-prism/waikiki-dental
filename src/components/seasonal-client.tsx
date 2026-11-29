"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { isAmbientMotionAllowed } from "@/components/ambient-video";
import {
  SEASON_CALM_ATTRIBUTE,
  SEASON_PAUSED_ATTRIBUTE,
  SEASON_PAUSE_KEY,
  activeSeason,
  readActiveSeason,
} from "@/lib/seasonal";

function seasonIsOn() {
  return Boolean(activeSeason) && readActiveSeason() === activeSeason?.name;
}

const SVG_ICON = /\.svg(\?|$)/;

/**
 * Swaps the SVG favicon for the seasonal one after hydration. Next can
 * re-insert its metadata <link>s later (streamed metadata), so a
 * MutationObserver re-applies the swap to any SVG icon added afterwards.
 */
export function SeasonalFavicon() {
  useEffect(() => {
    if (!activeSeason || !seasonIsOn()) return;
    const icon = activeSeason.icon;
    const originals = new Map<HTMLLinkElement, string>();

    const swap = () => {
      for (const link of document.querySelectorAll<HTMLLinkElement>('link[rel~="icon"]')) {
        const href = link.getAttribute("href") ?? "";
        if (href === icon || !SVG_ICON.test(href)) continue;
        originals.set(link, href);
        link.setAttribute("href", icon);
      }
    };

    swap();
    const observer = new MutationObserver(swap);
    observer.observe(document.head, { childList: true });
    return () => {
      observer.disconnect();
      for (const [link, href] of originals) link.setAttribute("href", href);
    };
  }, []);

  return null;
}

/**
 * Plays a below-the-fold seasonal moment once it is mostly on screen by
 * setting `data-play` (globals.css keys the animation off it). Without
 * motion the piece simply shows its finished state.
 */
export function SeasonPlay({
  className = "",
  ariaHidden = false,
  strand = false,
  children,
}: {
  className?: string;
  ariaHidden?: boolean;
  /** A light strand whose bulbs pluck when tapped (see SeasonPokes). */
  strand?: boolean;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node || !seasonIsOn() || !isAmbientMotionAllowed()) return;
    node.setAttribute("data-play", "ready");
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        node.setAttribute("data-play", "on");
      },
      { threshold: 0.5 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden={ariaHidden || undefined}
      data-wd-strand={strand ? "" : undefined}
      className={className}
    >
      {children}
    </div>
  );
}

/* ------------------------------------------------------------------ *
 * Pause control (WCAG 2.2.2). The looping ambience (twinkling lights,
 * drifting petals, the star's slow rays) runs only while this is not
 * pressed. The head script restores the choice before first paint.
 * Hidden, with nothing looping, for reduced-motion and Save-Data visitors.
 * ------------------------------------------------------------------ */

const PAUSE_EVENT = "wd-season-pause-change";

function readSeasonPaused() {
  return document.documentElement.hasAttribute(SEASON_PAUSED_ATTRIBUTE);
}

function subscribeSeasonPaused(onChange: () => void) {
  window.addEventListener(PAUSE_EVENT, onChange);
  return () => window.removeEventListener(PAUSE_EVENT, onChange);
}

const serverFalse = () => false;

export function SeasonPauseButton({ className = "" }: { className?: string }) {
  const paused = useSyncExternalStore(subscribeSeasonPaused, readSeasonPaused, serverFalse);

  const toggle = () => {
    const next = !readSeasonPaused();
    const root = document.documentElement;
    if (next) root.setAttribute(SEASON_PAUSED_ATTRIBUTE, "");
    else root.removeAttribute(SEASON_PAUSED_ATTRIBUTE);
    try {
      if (next) window.localStorage.setItem(SEASON_PAUSE_KEY, "1");
      else window.localStorage.removeItem(SEASON_PAUSE_KEY);
    } catch {
      // Storage is blocked: the choice still holds for this page view.
    }
    window.dispatchEvent(new Event(PAUSE_EVENT));
  };

  return (
    <button
      type="button"
      className={`wd-pause ${className}`}
      aria-pressed={paused}
      aria-label="Pause holiday animations"
      title={paused ? "Play holiday animations" : "Pause holiday animations"}
      onClick={toggle}
    >
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <path
          className="wd-pause-star"
          d="M16 2l3.4 10.6L30 16l-10.6 3.4L16 30l-3.4-10.6L2 16l10.6-3.4Z"
        />
        {paused ? (
          <path className="wd-pause-glyph" d="M13.6 12v8l6.4-4Z" />
        ) : (
          <path className="wd-pause-glyph" d="M12.9 12.2h2.3v7.6h-2.3ZM16.8 12.2h2.3v7.6h-2.3Z" />
        )}
      </svg>
    </button>
  );
}

/* ------------------------------------------------------------------ *
 * Ambience: plumeria petals and gold dust drifting through the hero in
 * three depths (far dust, mid petals and stars, near soft-focus petals
 * from a pre-blurred sprite). 36 particles on desktop, 18 on phones,
 * CSS-only, paused while the hero is off screen or the tab is hidden.
 * In the New Year week some mid petals turn into gold confetti.
 * ------------------------------------------------------------------ */

type Particle = {
  layer: "far" | "mid" | "near";
  /** Shown below lg too (phones get the first 18). */
  phone: boolean;
  x: number;
  /** Phone x for near petals, kept to the right-hand edge. */
  xPhone?: number;
  size: number;
  fall: number;
  sway: number;
  delay: number;
  drift: number;
  spin: number;
  alt: boolean;
};

const rand = (seed: number) => {
  const x = Math.sin(seed * 12.9898) * 43758.5453;
  return x - Math.floor(x);
};

function makeParticles(): Particle[] {
  const out: Particle[] = [];
  const add = (layer: Particle["layer"], count: number, phoneCount: number) => {
    for (let i = 0; i < count; i++) {
      const seed = out.length + 1;
      const r = (k: number) => rand(seed * 7 + k);
      out.push({
        layer,
        phone: i < phoneCount,
        // Far dust drifts anywhere, like the stars. Mid petals keep to the sky
        // and scene beside the text (the right half on desktop, the right
        // edge on phones), and near, soft-focus petals frame the edges.
        x:
          layer === "far"
            ? 2 + ((i * 61 + r(1) * 23) % 96)
            : layer === "mid"
              ? 52 + ((i * 37 + r(1) * 17) % 46)
              : i % 3 === 0
                ? r(1) * 3
                : 88 + r(1) * 11,
        xPhone: layer === "far" ? undefined : layer === "mid" ? 72 + r(2) * 26 : 90 + r(2) * 9,
        size: layer === "far" ? 2 + r(3) * 2.2 : layer === "mid" ? 9 + r(3) * 6 : 26 + r(3) * 12,
        fall: layer === "far" ? 22 + r(4) * 8 : layer === "mid" ? 12 + r(4) * 5 : 8 + r(4) * 3,
        sway: 3 + r(5) * 3,
        delay: -r(6) * 30,
        drift: (layer === "far" ? 8 : layer === "mid" ? 22 : 38) * (r(7) > 0.5 ? 1 : -1),
        spin: Math.round((r(8) - 0.5) * (layer === "far" ? 0 : 320)),
        alt: layer === "mid" && i % 3 === 1,
      });
    }
  };
  add("far", 14, 7);
  add("mid", 14, 7);
  add("near", 8, 4);
  return out;
}

const particles = makeParticles();

function useHeroAmbience() {
  const [on, setOn] = useState(false);
  useEffect(() => {
    if (!seasonIsOn() || document.documentElement.hasAttribute(SEASON_CALM_ATTRIBUTE)) return;
    if (!isAmbientMotionAllowed()) return;
    // Mount after first paint so the hero's own reveal goes first.
    const id = window.requestAnimationFrame(() => setOn(true));
    return () => window.cancelAnimationFrame(id);
  }, []);
  return on;
}

/**
 * The particle layers for the homepage hero. Render `depth="back"` before
 * the hero content (far and mid, behind the text) and `depth="front"`
 * after it (near petals, in front of the scene).
 */
export function SeasonAmbience({ depth }: { depth: "back" | "front" }) {
  const on = useHeroAmbience();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const layer = ref.current;
    if (!on || !layer) return;
    let visible = true;
    const sync = () => {
      if (visible && document.visibilityState === "visible") layer.removeAttribute("data-idle");
      else layer.setAttribute("data-idle", "");
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(layer);
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
  }, [on]);

  if (!on) return null;
  const layers = depth === "back" ? ["far", "mid"] : ["near"];
  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`wd-ambience wd-ambience-${depth} pointer-events-none absolute inset-0`}
    >
      {particles
        .filter((p) => layers.includes(p.layer))
        .map((p, i) => (
          <span
            key={i}
            className={`wd-p wd-p-${p.layer}`}
            data-desk={p.phone ? undefined : ""}
            data-alt={p.alt ? "" : undefined}
            style={
              {
                "--x": `${p.x.toFixed(1)}%`,
                "--xp": p.xPhone ? `${p.xPhone.toFixed(1)}%` : undefined,
                "--s": `${p.size.toFixed(1)}px`,
                "--fall": `${p.fall.toFixed(1)}s`,
                "--sway": `${p.sway.toFixed(1)}s`,
                "--d": `${p.delay.toFixed(1)}s`,
                "--drift": `${p.drift}px`,
                "--spin": `${p.spin}deg`,
              } as React.CSSProperties
            }
          >
            <i />
          </span>
        ))}
    </div>
  );
}

/* ------------------------------------------------------------------ *
 * Tap (and click) reactions on the signature pieces: a light strand
 * plucks outward from the bulb you touch, the palm crown flares its star
 * and swings its baubles, the Polaroids swing on their pins, the Santa
 * tooth waves and the gift hops. Decorations stay aria-hidden and
 * unfocusable; hit areas never sit over links, buttons or fields.
 * ------------------------------------------------------------------ */

function replay(node: Element) {
  node.removeAttribute("data-poked");
  // Force a style flush so the same animation starts over.
  void node.getBoundingClientRect();
  node.setAttribute("data-poked", "");
}

export function SeasonPokes() {
  useEffect(() => {
    if (!seasonIsOn() || document.documentElement.hasAttribute(SEASON_CALM_ATTRIBUTE)) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const onClick = (event: MouseEvent) => {
      if (motion.matches) return;
      const hit = (event.target as Element | null)?.closest?.("[data-wd-poke]");
      if (!hit) return;
      const kind = hit.getAttribute("data-wd-poke");
      if (kind === "bulb") {
        const strand = hit.closest("[data-wd-strand]");
        const bulb = hit.closest(".wd-bulb");
        if (!strand || !bulb) return;
        const bulbs = [...strand.querySelectorAll<HTMLElement>(".wd-bulb")];
        const at = bulbs.indexOf(bulb as HTMLElement);
        bulbs.forEach((node, i) => node.style.setProperty("--pd", `${Math.abs(i - at) * 70}ms`));
        replay(strand);
      } else if (kind === "crown") {
        const host = hit.closest("[data-wd-crown-host]");
        if (host) replay(host);
      } else if (kind === "santa" || kind === "gift") {
        const sticker = hit.parentElement?.querySelector(`.wd-${kind}`);
        if (sticker) replay(sticker);
      } else {
        replay(hit);
      }
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}

"use client";

import { useEffect, useRef, useState } from "react";
import { isAmbientMotionAllowed } from "@/components/ambient-video";
import {
  activeSeason,
  petalFlurryStorageKey,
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
  children,
}: {
  className?: string;
  ariaHidden?: boolean;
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
    <div ref={ref} aria-hidden={ariaHidden || undefined} className={className}>
      {children}
    </div>
  );
}

const FLURRY_MS = 4_800;

// Plumeria blossoms and a few gold stars drift down through the scene on
// staggered, slightly different paths. Each piece's delay + duration stays
// under 5s (WCAG 2.2.2).
const petals = Array.from({ length: 14 }, (_, i) => {
  const golden = (i * 7) % 5;
  return {
    kind: i % 4 === 3 ? "star" : "plumeria",
    left: `${(4 + ((i * 37) % 92)).toFixed(0)}%`,
    size: `${(1.05 + ((i * 3) % 5) * 0.18).toFixed(2)}rem`,
    duration: `${(3.3 + golden * 0.17).toFixed(2)}s`,
    delay: `${((i * 0.11) % 0.95).toFixed(2)}s`,
    drift: `${(((i * 53) % 21) - 10).toFixed(0)}cqw`,
    spin: `${(((i * 97) % 300) - 150).toFixed(0)}deg`,
  };
});

function Plumeria() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      {[0, 72, 144, 216, 288].map((angle) => (
        <ellipse
          key={angle}
          cx="12"
          cy="6.6"
          rx="3.4"
          ry="5.6"
          fill="#fffaf0"
          transform={`rotate(${angle} 12 12) rotate(16 12 6.6)`}
        />
      ))}
      <circle cx="12" cy="12" r="3.1" fill="#ffd36b" />
      <circle cx="12" cy="12" r="1.4" fill="#f4a93a" />
    </svg>
  );
}

function Sparkle() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 1.5l2.4 8.1 8.1 2.4-8.1 2.4-2.4 8.1-2.4-8.1-8.1-2.4 8.1-2.4Z" fill="#ffe6a3" />
    </svg>
  );
}

/**
 * Plumeria petals drifting through the homepage hero scene, like snow in
 * the islands. Plays once per session, only in season, only when the scene
 * is mostly on screen, and never for reduced-motion, data-saver, or
 * paused-animation visitors.
 */
export function PlumeriaFlurry() {
  const layerRef = useRef<HTMLDivElement>(null);
  const [falling, setFalling] = useState(false);

  useEffect(() => {
    const layer = layerRef.current;
    if (!layer || !activeSeason || !seasonIsOn() || !isAmbientMotionAllowed()) return;

    const key = petalFlurryStorageKey(activeSeason);
    let session: Storage | null = null;
    try {
      session = window.sessionStorage;
      if (session.getItem(key) === "1") return;
    } catch {
      // Storage is blocked: still play once for this page view.
    }

    let timer: number | undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        try {
          session?.setItem(key, "1");
        } catch {
          // Best effort only.
        }
        setFalling(true);
        timer = window.setTimeout(() => setFalling(false), FLURRY_MS + 200);
      },
      { threshold: 0.6 },
    );
    observer.observe(layer);
    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
    };
  }, []);

  return (
    <div
      ref={layerRef}
      aria-hidden="true"
      className="wd-flurry pointer-events-none absolute inset-0"
    >
      {falling
        ? petals.map((petal, i) => (
            <span
              key={i}
              className={`wd-petal wd-petal-${petal.kind}`}
              style={
                {
                  left: petal.left,
                  "--size": petal.size,
                  "--duration": petal.duration,
                  "--delay": petal.delay,
                  "--drift": petal.drift,
                  "--spin": petal.spin,
                } as React.CSSProperties
              }
            >
              {petal.kind === "star" ? <Sparkle /> : <Plumeria />}
            </span>
          ))
        : null}
    </div>
  );
}

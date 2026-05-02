"use client";

import type { CSSProperties } from "react";

type FlowerShowerProps = {
  reduceMotion: boolean | null;
  className?: string;
};

const TONE_ORDER = ["classic", "ivory", "blush", "sage"] as const;
type FlowerTone = (typeof TONE_ORDER)[number];

const TONE_STYLES: Record<
  FlowerTone,
  { center: string; p1: string; p2: string; p3: string; p4: string; dot: string }
> = {
  /** Marigold — gold + maroon (default festive look). */
  classic: {
    center: "fill-gold/90",
    p1: "fill-maroon/55",
    p2: "fill-maroon/45",
    p3: "fill-gold/50",
    p4: "fill-maroon/40",
    dot: "fill-gold/70",
  },
  /** Soft ivory / cream petals, maroon heart. */
  ivory: {
    center: "fill-maroon/65",
    p1: "fill-cream/95",
    p2: "fill-cream/80",
    p3: "fill-gold/40",
    p4: "fill-white/75",
    dot: "fill-gold/80",
  },
  /** Romantic blush — still reads with maroon + gold invite. */
  blush: {
    center: "fill-gold/85",
    p1: "fill-rose-200/80",
    p2: "fill-rose-300/65",
    p3: "fill-maroon/30",
    p4: "fill-rose-200/50",
    dot: "fill-maroon/45",
  },
  /** Sage / forest — fresh contrast, gold center. */
  sage: {
    center: "fill-gold/82",
    p1: "fill-forest/42",
    p2: "fill-forest/58",
    p3: "fill-emerald-100/45",
    p4: "fill-forest/32",
    dot: "fill-gold/72",
  },
};

/** Blooms — fixed values for stable SSR / hydration; `s` = pixel size (varied). */
const PETALS = [
  { left: 5, dur: 14, delay: 0, x0: 0, x1: -18, rot: 185, s: 15, topRest: 22 },
  { left: 11, dur: 17, delay: 1.1, x0: 4, x1: 22, rot: -210, s: 9, topRest: 36 },
  { left: 18, dur: 12, delay: 2.6, x0: -6, x1: 10, rot: 165, s: 12, topRest: 14 },
  { left: 26, dur: 16, delay: 0.8, x0: 2, x1: 14, rot: -172, s: 7, topRest: 48 },
  { left: 38, dur: 15, delay: 3.4, x0: -4, x1: 18, rot: 192, s: 14, topRest: 26 },
  { left: 44, dur: 13, delay: 5.2, x0: 6, x1: -10, rot: -198, s: 10, topRest: 40 },
  { left: 50, dur: 19, delay: 1.5, x0: -8, x1: 8, rot: 178, s: 8, topRest: 18 },
  { left: 56, dur: 14, delay: 6.8, x0: 0, x1: -20, rot: -188, s: 16, topRest: 32 },
  { left: 62, dur: 18, delay: 4.1, x0: 5, x1: 12, rot: 205, s: 11, topRest: 52 },
  { left: 72, dur: 11, delay: 7.2, x0: -3, x1: -14, rot: -165, s: 6, topRest: 10 },
  { left: 80, dur: 15, delay: 2.2, x0: 0, x1: 20, rot: 175, s: 13, topRest: 44 },
  { left: 88, dur: 16, delay: 0.3, x0: -5, x1: -22, rot: -182, s: 9, topRest: 28 },
  { left: 94, dur: 20, delay: 3.9, x0: 7, x1: -16, rot: 190, s: 12, topRest: 38 },
  { left: 3, dur: 13, delay: 5.6, x0: 0, x1: 10, rot: -155, s: 8, topRest: 8 },
  { left: 8, dur: 17, delay: 8.4, x0: 3, x1: 24, rot: 168, s: 10, topRest: 54 },
  { left: 31, dur: 14, delay: 9.1, x0: -7, x1: 6, rot: -200, s: 7, topRest: 20 },
  { left: 41, dur: 12, delay: 4.7, x0: 4, x1: -12, rot: 182, s: 17, topRest: 46 },
  { left: 47, dur: 21, delay: 6.3, x0: -10, x1: 16, rot: -175, s: 9, topRest: 12 },
  { left: 59, dur: 15, delay: 1.9, x0: 2, x1: -8, rot: 195, s: 11, topRest: 34 },
  { left: 68, dur: 18, delay: 8.9, x0: 0, x1: 22, rot: -192, s: 14, topRest: 16 },
  { left: 76, dur: 10, delay: 10.2, x0: -4, x1: -18, rot: 160, s: 7, topRest: 42 },
  { left: 85, dur: 16, delay: 7.7, x0: 6, x1: 10, rot: -208, s: 10, topRest: 24 },
  { left: 91, dur: 14, delay: 2.6, x0: -2, x1: -24, rot: 188, s: 8, topRest: 50 },
  { left: 15, dur: 19, delay: 11, x0: 8, x1: 18, rot: -170, s: 13, topRest: 30 },
  { left: 35, dur: 13, delay: 10.5, x0: -6, x1: 14, rot: 200, s: 9, topRest: 6 },
] as const;

function toneForIndex(i: number): FlowerTone {
  return TONE_ORDER[(i * 5 + 2) % TONE_ORDER.length];
}

function MiniFlower({ size, tone }: { size: number; tone: FlowerTone }) {
  const t = TONE_STYLES[tone];
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="drop-shadow-sm"
      aria-hidden
    >
      <circle cx="16" cy="16" r="3.2" className={t.center} />
      <path
        d="M16 6c2.2 2.8 3.5 6.2 3.5 10s-1.3 7.2-3.5 10c-2.2-2.8-3.5-6.2-3.5-10S13.8 8.8 16 6z"
        className={t.p1}
      />
      <path
        d="M26 16c-2.8 2.2-6.2 3.5-10 3.5S8.8 18.2 6 16c2.8-2.2 6.2-3.5 10-3.5s7.2 1.3 10 3.5z"
        className={t.p2}
      />
      <path
        d="M16 26c-2.2-2.8-3.5-6.2-3.5-10s1.3-7.2 3.5-10c2.2 2.8 3.5 6.2 3.5 10s-1.3 7.2-3.5 10z"
        className={t.p3}
      />
      <path
        d="M6 16c2.8-2.2 6.2-3.5 10-3.5s7.2 1.3 10 3.5c-2.8 2.2-6.2 3.5-10 3.5S8.8 13.8 6 16z"
        className={t.p4}
      />
      <circle cx="16" cy="16" r="1.8" className={t.dot} />
    </svg>
  );
}

export function FlowerShower({
  reduceMotion,
  className = "",
}: FlowerShowerProps) {
  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      aria-hidden
    >
      {PETALS.map((p, i) => {
        const tone = toneForIndex(i);
        const anchorStyle: CSSProperties = {
          left: `${p.left}%`,
          transform: "translateX(-50%)",
        };

        if (reduceMotion) {
          return (
            <span
              key={i}
              className="absolute opacity-[0.32]"
              style={{ ...anchorStyle, top: `${p.topRest}%` }}
            >
              <MiniFlower size={p.s} tone={tone} />
            </span>
          );
        }

        const fallStyle: CSSProperties = {
          ["--petal-x0" as string]: `${p.x0}px`,
          ["--petal-x1" as string]: `${p.x1}px`,
          ["--petal-rot" as string]: `${p.rot}deg`,
          animationDuration: `${p.dur}s`,
          animationDelay: `${p.delay}s`,
        };

        const spinStyle: CSSProperties = {
          animationDuration: `${p.dur * 1.75}s`,
          animationDelay: `${p.delay}s`,
        };

        return (
          <span
            key={i}
            className="absolute top-[-4%]"
            style={anchorStyle}
          >
            <span
              className="inline-block motion-safe:animate-petal-fall"
              style={fallStyle}
            >
              <span
                className="inline-block motion-safe:animate-petal-spin"
                style={spinStyle}
              >
                <MiniFlower size={p.s} tone={tone} />
              </span>
            </span>
          </span>
        );
      })}
    </div>
  );
}

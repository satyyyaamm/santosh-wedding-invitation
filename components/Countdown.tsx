"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

/** Ceremonial start — Thu 7 May 2026, 6:59 PM (local). */
const WEDDING = new Date("2026-05-07T18:59:00");

type TimeLeft = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  ended: boolean;
};

function getTimeLeft(): TimeLeft {
  const now = Date.now();
  const diff = WEDDING.getTime() - now;

  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, ended: true };
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  return { days, hours, minutes, seconds, ended: false };
}

const labels = ["Days", "Hours", "Minutes", "Seconds"] as const;

function formatUnit(time: TimeLeft | null, value: number): string {
  if (time === null) return "00";
  if (time.ended) return "0";
  return String(value).padStart(2, "0");
}

export function Countdown() {
  const reduceMotion = useReducedMotion();
  /** `null` until mount so prerendered HTML matches the client (avoids hydration errors). */
  const [time, setTime] = useState<TimeLeft | null>(null);

  useEffect(() => {
    setTime(getTimeLeft());
    const id = window.setInterval(() => setTime(getTimeLeft()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const units =
    time === null
      ? [0, 0, 0, 0]
      : [time.days, time.hours, time.minutes, time.seconds];

  return (
    <div
      className="grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-6"
      aria-busy={time === null}
    >
      {units.map((value, i) => (
        <div
          key={labels[i]}
          className="flex flex-col items-center justify-center rounded-2xl border border-gold/50 bg-cream/[0.08] px-3 py-7 text-center shadow-[0_12px_40px_-12px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,248,240,0.12)] backdrop-blur-[2px] transition-[transform,box-shadow] sm:py-9 md:hover:-translate-y-0.5 md:hover:shadow-lg"
        >
          {time === null ? (
            <span className="font-display text-4xl text-gold/50 tabular-nums sm:text-5xl md:text-6xl lg:text-7xl">
              00
            </span>
          ) : reduceMotion ? (
            <span className="font-display text-4xl text-gold tabular-nums sm:text-5xl md:text-6xl lg:text-7xl">
              {formatUnit(time, value)}
            </span>
          ) : (
            <motion.span
              key={
                time.ended ? `end-${labels[i]}` : `${labels[i]}-${value}`
              }
              className="font-display text-4xl text-gold tabular-nums sm:text-5xl md:text-6xl lg:text-7xl"
              initial={{ y: 14, opacity: 0, scale: 0.92 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
            >
              {formatUnit(time, value)}
            </motion.span>
          )}
          <span className="mt-3 font-accent text-sm uppercase tracking-[0.35em] text-cream/85 sm:text-base">
            {labels[i]}
          </span>
        </div>
      ))}
    </div>
  );
}

"use client";

import { motion } from "framer-motion";

type EventCardProps = {
  title: string;
  date?: string;
  time?: string;
  lunch?: string;
  dinner?: string;
  attire?: string;
  description: string;
  index: number;
  align: "left" | "right";
};

export function EventCard({
  title,
  date,
  time,
  lunch,
  dinner,
  attire,
  description,
  index,
  align,
}: EventCardProps) {
  const isLeft = align === "left";
  const hasMeals = Boolean(lunch || dinner);

  return (
    <motion.div
      initial={{ opacity: 0, x: isLeft ? -40 : 40 }}
      whileInView={{ opacity: 1, x: 0 }}
      whileHover={{ y: -4, transition: { type: "spring", stiffness: 380, damping: 22 } }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.62, ease: [0.22, 1, 0.36, 1] }}
      className={`relative flex w-full min-w-0 max-w-xl flex-col gap-3 rounded-2xl border border-gold/35 bg-white/90 p-5 shadow-card backdrop-blur-sm sm:p-6 md:gap-4 md:p-9 ${
        isLeft
          ? "mr-auto translate-x-[-3%] sm:translate-x-[-5%] md:translate-x-[-8%]"
          : "ml-auto translate-x-[3%] sm:translate-x-[5%] md:translate-x-[8%]"
      }`}
    >
      <span className="font-accent text-xs tracking-[0.45em] text-maroon/60 sm:text-sm">
        {String(index + 1).padStart(2, "0")}
      </span>
      <h3 className="break-words font-display text-2xl text-maroon sm:text-3xl md:text-4xl">
        {title}
      </h3>
      {date || time ? (
        <div className="flex flex-col gap-0.5 rounded-xl border border-gold/45 bg-gradient-to-br from-cream via-cream/90 to-white/85 px-4 py-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.65)] sm:gap-1 sm:px-5 sm:py-3.5">
          {date ? (
            <p className="font-display text-[1.0625rem] leading-snug tracking-[0.02em] text-maroon sm:text-lg md:text-xl">
              {date}
            </p>
          ) : null}
          {time ? (
            <p className="border-t border-gold/25 pt-2 font-accent text-[0.8125rem] uppercase tracking-[0.28em] text-forest/88 sm:border-gold/30 sm:pt-2.5 sm:text-sm">
              {time}
            </p>
          ) : null}
        </div>
      ) : null}

      {lunch || dinner || attire ? (
        <div className="rounded-2xl border border-gold/45 bg-gradient-to-br from-cream/95 via-white/90 to-cream/75 px-4 py-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.85),0_12px_32px_-18px_rgba(122,30,44,0.12)] sm:px-6 sm:py-5">
          <div className="flex flex-col gap-0 divide-y divide-gold/20">
            {lunch ? (
              <div className="flex gap-2.5 pb-2.5 pt-0 first:pt-0 sm:gap-3 sm:pb-3">
                <span className="shrink-0 pt-[1px] font-accent text-[0.58rem] uppercase tracking-[0.32em] text-amber-900/80 sm:text-[0.62rem]">
                  Lunch
                </span>
                <span className="min-w-0 text-[11px] leading-snug text-forest/88 sm:text-xs">
                  {lunch}
                </span>
              </div>
            ) : null}
            {dinner ? (
              <div className="flex gap-2.5 pb-2.5 pt-2.5 sm:gap-3 sm:pb-3 sm:pt-3">
                <span className="shrink-0 pt-[1px] font-accent text-[0.58rem] uppercase tracking-[0.32em] text-maroon/80 sm:text-[0.62rem]">
                  Dinner
                </span>
                <span className="min-w-0 text-[11px] leading-snug text-forest/88 sm:text-xs">
                  {dinner}
                </span>
              </div>
            ) : null}
            {attire ? (
              <div
                className={`flex gap-2.5 pb-0 sm:gap-3 ${hasMeals ? "pt-2.5 sm:pt-3" : ""}`}
              >
                <span className="shrink-0 pt-[1px] font-accent text-[0.58rem] uppercase tracking-[0.32em] text-forest/65 sm:text-[0.62rem]">
                  Attire
                </span>
                <span className="min-w-0 text-[11px] leading-snug text-maroon/90 sm:text-xs">
                  {attire}
                </span>
              </div>
            ) : null}
          </div>
        </div>
      ) : null}

      <p className="text-sm leading-relaxed text-forest/82 sm:text-[0.9375rem]">
        {description}
      </p>
      <div
        className="mt-1 h-px w-16 bg-gradient-to-r from-gold to-transparent"
        aria-hidden
      />
    </motion.div>
  );
}

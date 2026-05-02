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
      <span className="font-accent text-[10px] tracking-[0.4em] text-maroon/60 sm:text-xs">
        {String(index + 1).padStart(2, "0")}
      </span>
      <h3 className="whitespace-nowrap font-display text-base leading-tight tracking-tight text-maroon sm:text-2xl md:text-3xl">
        {title}
      </h3>
      {date || time ? (
        <div className="flex min-w-0 flex-col gap-1 sm:gap-1.5">
          {date ? (
            <p className="font-display text-sm leading-snug tracking-[0.02em] text-maroon sm:text-base md:text-lg">
              {date}
            </p>
          ) : null}
          {time ? (
            <p className="font-accent text-[0.6875rem] uppercase tracking-[0.26em] text-forest/85 sm:text-xs">
              {time}
            </p>
          ) : null}
        </div>
      ) : null}

      {lunch || dinner || attire ? (
        <div className="flex min-w-0 flex-col gap-1 border-l border-gold/30 pl-3 sm:gap-1.5 sm:pl-4">
          {lunch ? (
            <p className="min-w-0 text-[10px] leading-snug text-forest/85 sm:text-[11px]">
              <span className="whitespace-nowrap font-accent text-[0.52rem] uppercase tracking-[0.24em] text-amber-900/78 sm:text-[0.56rem]">
                Lunch ·{" "}
              </span>
              <span className="break-words">{lunch}</span>
            </p>
          ) : null}
          {dinner ? (
            <p className="min-w-0 text-[10px] leading-snug text-forest/85 sm:text-[11px]">
              <span className="whitespace-nowrap font-accent text-[0.52rem] uppercase tracking-[0.24em] text-maroon/78 sm:text-[0.56rem]">
                Dinner ·{" "}
              </span>
              <span className="break-words">{dinner}</span>
            </p>
          ) : null}
          {attire ? (
            <p className="min-w-0 text-[10px] leading-snug text-maroon/88 sm:text-[11px]">
              <span className="whitespace-nowrap font-accent text-[0.52rem] uppercase tracking-[0.24em] text-forest/62 sm:text-[0.56rem]">
                Attire ·{" "}
              </span>
              <span className="break-words">{attire}</span>
            </p>
          ) : null}
        </div>
      ) : null}

      <p className="text-xs leading-relaxed text-forest/82 sm:text-sm">
        {description}
      </p>
      <div
        className="mt-1 h-px w-16 bg-gradient-to-r from-gold to-transparent"
        aria-hidden
      />
    </motion.div>
  );
}

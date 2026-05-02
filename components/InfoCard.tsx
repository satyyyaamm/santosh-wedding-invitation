"use client";

import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";

type InfoCardProps = {
  icon: LucideIcon;
  title: string;
  description: string;
  delay?: number;
};

export function InfoCard({
  icon: Icon,
  title,
  description,
  delay = 0,
}: InfoCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5, transition: { type: "spring", stiffness: 400, damping: 24 } }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      className="group relative overflow-hidden rounded-2xl bg-white/80 p-9 shadow-card-gold backdrop-blur-sm transition-shadow duration-500 hover:shadow-card sm:p-10"
    >
      <div
        className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full border border-gold/20 opacity-60"
        aria-hidden
      />
      <div className="mb-6 inline-flex rounded-full border border-gold/40 bg-cream/90 p-3.5 text-maroon">
        <Icon className="h-7 w-7 sm:h-8 sm:w-8" strokeWidth={1.35} aria-hidden />
      </div>
      <h3 className="font-accent text-sm tracking-[0.35em] text-maroon/80 sm:text-base">
        {title}
      </h3>
      <p className="mt-4 font-display text-2xl text-forest md:text-3xl">
        {description}
      </p>
    </motion.article>
  );
}

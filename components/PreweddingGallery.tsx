"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Pre-wedding photos in `public/photos/prewedding/` (not `public/video/`).
 * Stored as compressed `.webp` in-repo — paths use `encodeURIComponent` for spaces.
 */
const PREWEDDING_FILENAMES = [
  "TPS  (309 of 1143).webp",
  "TPS  (421 of 1143).webp",
  "TPS  (526 of 1143).webp",
  "TPS  (547 of 1143).webp",
  "TPS  (619 of 1143).webp",
  "TPS  (688 of 1143).webp",
  "TPS  (810 of 1143).webp",
] as const;

export const PREWEDDING_IMAGE_PATHS: readonly string[] = PREWEDDING_FILENAMES.map(
  (name) => `/photos/prewedding/${encodeURIComponent(name)}`
);

const ease = [0.22, 1, 0.36, 1] as const;

const AUTO_ADVANCE_MS = 3000;

type PreweddingGalleryProps = {
  /** When true (e.g. fullscreen reveal duplicate), autoplay interval is disabled. */
  suppressAutoplay?: boolean;
};

export function PreweddingGallery({
  suppressAutoplay = false,
}: PreweddingGalleryProps) {
  const photos = PREWEDDING_IMAGE_PATHS;
  const count = photos.length;
  const [active, setActive] = useState(0);
  /** Bumped on manual nav so the 3s autoplay timer restarts from that moment. */
  const [autoplayNonce, setAutoplayNonce] = useState(0);
  const thumbStripRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  const bumpAutoplay = useCallback(() => {
    setAutoplayNonce((n) => n + 1);
  }, []);

  const go = useCallback(
    (dir: -1 | 1) => {
      if (count < 1) return;
      setActive((i) => (i + dir + count) % count);
    },
    [count]
  );

  const goInteractive = useCallback(
    (dir: -1 | 1) => {
      bumpAutoplay();
      go(dir);
    },
    [bumpAutoplay, go]
  );

  useEffect(() => {
    if (count < 2 || reduceMotion || suppressAutoplay) return;
    const id = window.setInterval(() => {
      setActive((i) => (i + 1) % count);
    }, AUTO_ADVANCE_MS);
    return () => window.clearInterval(id);
  }, [count, autoplayNonce, reduceMotion, suppressAutoplay]);

  /** Scroll only the thumbnail row — never `scrollIntoView` (that scrolls the page). */
  useEffect(() => {
    if (count < 1) return;
    const id = requestAnimationFrame(() => {
      try {
        const strip = thumbStripRef.current;
        const thumb = document.getElementById(`prew-thumb-${active}`);
        if (!strip || !thumb) return;
        const thumbEl = thumb as HTMLElement;
        const thumbCenter = thumbEl.offsetLeft + thumbEl.offsetWidth / 2;
        const nextLeft = Math.max(
          0,
          thumbCenter - strip.clientWidth / 2
        );
        strip.scrollTo({ left: nextLeft, behavior: "smooth" });
      } catch {
        /* ignore layout edge cases */
      }
    });
    return () => cancelAnimationFrame(id);
  }, [active, count]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (
        t &&
        (t.tagName === "INPUT" ||
          t.tagName === "TEXTAREA" ||
          t.tagName === "SELECT" ||
          t.isContentEditable)
      ) {
        return;
      }
      if (e.key === "ArrowLeft") goInteractive(-1);
      if (e.key === "ArrowRight") goInteractive(1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [goInteractive]);

  if (count < 1) {
    return null;
  }

  return (
    <motion.div
      initial={false}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, ease }}
      className="relative overflow-hidden rounded-3xl border border-gold/35 bg-gradient-to-b from-cream/40 to-white shadow-card"
    >
      {/* Main viewer */}
      <div className="relative aspect-[3/4] w-full sm:aspect-[5/4] md:aspect-[16/10] md:max-h-[min(78vh,720px)] md:min-h-[380px]">
        <AnimatePresence initial={false} mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45, ease }}
            className="absolute inset-0"
          >
            <Image
              src={photos[active]}
              alt={`Santosh and Samiksha, pre-wedding photograph ${active + 1} of ${count}`}
              fill
              priority={active === 0}
              quality={90}
              sizes="(max-width: 640px) 100vw, (max-width: 1280px) 92vw, 1280px"
              className={
                active === 4
                  ? "bg-maroon/10 object-cover object-bottom"
                  : active === 0 || active === 2
                    ? "bg-maroon/10 object-cover object-[center_42%] sm:object-[center_48%] md:object-[center_45%]"
                    : "bg-maroon/10 object-cover object-center"
              }
            />
          </motion.div>
        </AnimatePresence>

        <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-maroon/95 via-maroon/45 to-transparent px-5 pb-6 pt-24 text-center sm:px-8 sm:pb-8 sm:pt-28">
          <p className="font-accent text-xs uppercase tracking-[0.42em] text-gold/90 sm:text-sm">
            Pre-wedding
          </p>
          <p className="mt-2 font-display text-3xl text-cream sm:text-4xl md:text-5xl">
            Santosh <span className="text-gold/95">&amp;</span> Samiksha
          </p>
          <p className="mt-3 font-accent text-[0.65rem] tracking-[0.28em] text-cream/55 sm:text-xs">
            {active + 1} / {count}
          </p>
        </div>

        <button
          type="button"
          aria-label="Previous photo"
          onClick={() => goInteractive(-1)}
          className="absolute left-2 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-gold/40 bg-cream/90 text-maroon shadow-md backdrop-blur-sm transition hover:bg-cream focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold sm:left-4 sm:h-12 sm:w-12"
        >
          <ChevronLeft className="h-6 w-6" strokeWidth={1.5} aria-hidden />
        </button>
        <button
          type="button"
          aria-label="Next photo"
          onClick={() => goInteractive(1)}
          className="absolute right-2 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-gold/40 bg-cream/90 text-maroon shadow-md backdrop-blur-sm transition hover:bg-cream focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold sm:right-4 sm:h-12 sm:w-12"
        >
          <ChevronRight className="h-6 w-6" strokeWidth={1.5} aria-hidden />
        </button>
      </div>

      {/* Thumbnail filmstrip */}
      <div
        ref={thumbStripRef}
        className="relative flex gap-2.5 overflow-x-auto px-4 py-4 [scrollbar-width:none] [-ms-overflow-style:none] sm:gap-3 sm:px-5 sm:py-5 md:px-6 [&::-webkit-scrollbar]:hidden"
      >
        {photos.map((src, i) => {
          const isActive = i === active;
          return (
            <button
              key={src}
              id={`prew-thumb-${i}`}
              type="button"
              onClick={() => {
                bumpAutoplay();
                setActive(i);
              }}
              aria-label={`Show pre-wedding photo ${i + 1}`}
              aria-current={isActive ? "true" : undefined}
              className={`relative h-[4.5rem] w-[3.35rem] shrink-0 overflow-hidden rounded-xl border-2 transition sm:h-[5.25rem] sm:w-[4rem] ${
                isActive
                  ? "border-gold shadow-md ring-2 ring-gold/25"
                  : "border-transparent opacity-65 hover:opacity-100"
              } `}
            >
              <Image
                src={src}
                alt=""
                fill
                quality={82}
                sizes="(max-width: 640px) 90px, 128px"
                className={
                  i === 4
                    ? "object-cover object-bottom"
                    : i === 0 || i === 2
                      ? "object-cover object-[center_42%]"
                      : "object-cover object-center"
                }
              />
            </button>
          );
        })}
      </div>

      <div
        className="pointer-events-none absolute -right-5 -top-5 h-20 w-20 rounded-full border border-gold/25 md:h-24 md:w-24"
        aria-hidden
      />
    </motion.div>
  );
}

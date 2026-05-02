"use client";

import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { Calendar, Clock, MapPin } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { PreweddingGallery } from "@/components/PreweddingGallery";
import { Countdown } from "@/components/Countdown";
import { DesignerHeart } from "@/components/DesignerHeart";
import { FlowerShower } from "@/components/FlowerShower";
import { EventCard } from "@/components/EventCard";
import { InfoCard } from "@/components/InfoCard";
import { InvitationBackdrop } from "@/components/InvitationBackdrop";
import { MandalaPattern } from "@/components/MandalaPattern";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";

const events = [
  {
    title: "Engagement",
    date: "Wed 6 May 2026",
    time: "11:00 AM onwards",
    lunch: "After the ceremony",
    attire: "Indo Western",
    description:
      "We exchange rings with our families beside us—stay on for lunch and share in the joy.",
  },
  {
    title: "Haldi",
    date: "Wed 6 May 2026",
    time: "4:00 PM onwards",
    attire: "Hues of sunset",
    description:
      "Turmeric, laughter, and blessings—colourful rituals before the big day.",
  },
  {
    title: "Sangeet",
    date: "Wed 6 May 2026",
    time: "6:00 PM onwards",
    dinner: "Following performances",
    attire: "Bling is on!",
    description:
      "Music, dance, and sparkle—then dinner together under the lights.",
  },
  {
    title: "The Big Day",
    date: "Thu 7 May 2026",
    time: "6:59 PM onwards",
    dinner: "From 8:00 PM · post ceremony",
    attire: "Festive Indian",
    description:
      "Our vows and rituals—then break bread with us at the wedding feast.",
  },
] as const;

/** Display + map search string (pin aligns with shared directions link). */
const venueLine = "Silver Palace Banquets & Lawn, Laxmi Chawk";
const venueMapsQuery = encodeURIComponent(venueLine);
const mapsEmbedSrc = `https://www.google.com/maps?q=${venueMapsQuery}&output=embed`;
const directionsUrl = "https://maps.app.goo.gl/DoAfzZ9oebgxGcRh8";

/**
 * Countdown section background video — switch key to swap clip:
 * - `mixkit` — small stock clip + poster (https://mixkit.co/license/#videoFree)
 * - `traditional` — public/video/glimpse of traditional.mp4
 */
type CountdownBgKey = "mixkit" | "traditional";

/** Spaces in filenames under `public/video/` are URL-encoded below. */
const COUNTDOWN_BG: CountdownBgKey = "traditional";

const countdownBgByKey: Record<
  CountdownBgKey,
  { src: string; poster?: string }
> = {
  mixkit: {
    src: "/video/countdown-bg.mp4",
    poster: "/video/countdown-bg-poster.jpg",
  },
  traditional: {
    src: `/video/${encodeURIComponent("glimpse of traditional.mp4")}`,
  },
};

const countdownBgVideo = countdownBgByKey[COUNTDOWN_BG];

/** Smooth deceleration — short entrance, no sluggish tail. */
const heroEase = [0.22, 1, 0.36, 1] as const;

export function WeddingInvitation() {
  const reduceMotion = useReducedMotion();
  const bridgeRef = useRef<HTMLDivElement>(null);
  const countdownVideoRef = useRef<HTMLVideoElement>(null);
  const [heroPassthrough, setHeroPassthrough] = useState(false);

  const { scrollYProgress } = useScroll({
    target: bridgeRef,
    offset: ["start start", "end start"],
  });

  /** 0 → 1 while scrolling through the hero “bridge” (sticky scroll-linked reveal). */
  const heroOpacity = useTransform(
    scrollYProgress,
    [0, 0.38, 0.62, 0.88, 1],
    [1, 1, 0.75, 0.2, 0]
  );
  const heroScale = useTransform(scrollYProgress, [0, 0.55, 1], [1, 0.985, 0.94]);
  const coupleLift = useTransform(scrollYProgress, [0.2, 0.55, 1], [36, 12, 0]);

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    if (reduceMotion) return;
    setHeroPassthrough(v > 0.88);
  });

  useEffect(() => {
    if (reduceMotion) setHeroPassthrough(false);
  }, [reduceMotion]);

  const scrollToSection = useCallback((id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  }, []);

  /** Native `loop` is not always honoured for long MP4s — restart explicitly on end. */
  const replayCountdownBg = useCallback(() => {
    const el = countdownVideoRef.current;
    if (!el) return;
    el.currentTime = 0;
    void el.play().catch(() => {});
  }, []);

  /** Same motion as scrolling: smooth-scroll through the reveal bridge. */
  const scrollToRevealCouple = useCallback(() => {
    if (reduceMotion) {
      scrollToSection("couple");
      return;
    }
    document
      .getElementById("invitation-scroll-end")
      ?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [reduceMotion, scrollToSection]);

  return (
    <main className="relative overflow-x-hidden bg-cream bg-page-aurora">
      {/* soft bokeh + diagonal shimmer */}
      <div
        className="pointer-events-none fixed inset-0 z-0 bg-gold-shimmer bg-[length:200%_200%] opacity-60 motion-safe:animate-shimmer"
        aria-hidden
      />
      <div className="pointer-events-none fixed inset-0 z-0 opacity-90" aria-hidden>
        <div className="absolute -left-[10%] top-[12%] h-[min(55vw,420px)] w-[min(55vw,420px)] rounded-full bg-gradient-to-br from-gold/25 via-gold/5 to-transparent blur-3xl" />
        <div className="absolute -right-[8%] top-[38%] h-[min(48vw,380px)] w-[min(48vw,380px)] rounded-full bg-gradient-to-bl from-maroon/20 via-maroon/5 to-transparent blur-3xl" />
        <div className="absolute bottom-[5%] left-[15%] h-[min(42vw,340px)] w-[min(42vw,340px)] rounded-full bg-gradient-to-tr from-forest/15 via-transparent to-transparent blur-3xl" />
        <div className="absolute left-[8%] top-[18%] h-3 w-3 rounded-full bg-gold/55 blur-[2px]" />
        <div className="absolute right-[12%] top-[32%] h-2 w-2 rounded-full bg-maroon/40 blur-[1px]" />
        <div className="absolute left-[22%] bottom-[22%] h-2.5 w-2.5 rounded-full bg-gold/45 blur-[1px]" />
        <div className="absolute right-[20%] bottom-[16%] h-1.5 w-1.5 rounded-full bg-forest/35" />
      </div>

      <InvitationBackdrop />

      {/* Scroll-linked “sticky reveal”: hero stays pinned while you scroll the bridge, then fades so #couple (pulled up underneath) appears — same effect as many cinematic landing pages. */}
      <div
        ref={bridgeRef}
        className="relative h-[min(200vh,2200px)] w-full"
      >
        <motion.header
          className={`sticky top-0 z-20 flex h-[100dvh] min-h-[100dvh] w-full flex-col items-center justify-center overflow-hidden px-6 py-16 text-center ${
            !reduceMotion && heroPassthrough ? "pointer-events-none" : ""
          }`}
          style={
            reduceMotion
              ? undefined
              : {
                  opacity: heroOpacity,
                  scale: heroScale,
                  transformOrigin: "50% 88%",
                }
          }
        >
        <div className="pointer-events-none absolute inset-0 bg-mandala-fade" />
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.35]"
          style={{
            backgroundImage:
              "repeating-linear-gradient(-32deg, transparent, transparent 100px, rgba(212, 175, 55, 0.04) 100px, rgba(212, 175, 55, 0.04) 101px)",
          }}
          aria-hidden
        />
        <MandalaPattern className="pointer-events-none absolute left-1/2 top-1/2 h-[min(130vw,820px)] w-[min(130vw,820px)] -translate-x-1/2 -translate-y-1/2 motion-safe:animate-float-soft opacity-[0.92]" />
        <div
          className="pointer-events-none absolute -left-24 top-24 h-48 w-48 rounded-full border border-gold/20"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute -right-16 bottom-32 h-40 w-40 rounded-full border border-maroon/15"
          aria-hidden
        />

        <FlowerShower reduceMotion={reduceMotion} className="z-[5]" />

        <div className="relative z-10 flex max-w-4xl flex-col items-center gap-9 sm:gap-10">
          <div className="flex flex-col items-center gap-2.5 sm:gap-3">
            <motion.p
              initial={{ opacity: 0, x: reduceMotion ? -10 : -36 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{
                duration: reduceMotion ? 0.32 : 0.82,
                ease: heroEase,
                delay: reduceMotion ? 0.04 : 0.06,
              }}
              className="font-accent text-sm tracking-[0.55em] text-maroon/80 sm:text-base"
            >
              || श्री गणेशाय नमः ||
            </motion.p>
          </div>

          <div className="space-y-4">
            <h1 className="font-display text-5xl leading-[1.08] text-maroon sm:text-6xl md:text-7xl lg:text-8xl">
              <motion.span
                className="inline-block"
                initial={{ opacity: 0, x: reduceMotion ? -12 : -64 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  duration: reduceMotion ? 0.32 : 0.9,
                  ease: heroEase,
                  delay: reduceMotion ? 0.04 : 0.08,
                }}
              >
                Santosh
              </motion.span>{" "}
              <motion.span
                className="mx-2 inline-flex sm:mx-3"
                aria-hidden
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{
                  duration: reduceMotion ? 0.28 : 0.55,
                  ease: heroEase,
                  delay: reduceMotion ? 0.1 : 0.32,
                }}
              >
                <DesignerHeart />
              </motion.span>{" "}
              <motion.span
                className="inline-block"
                initial={{ opacity: 0, x: reduceMotion ? 12 : 64 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  duration: reduceMotion ? 0.32 : 0.9,
                  ease: heroEase,
                  delay: reduceMotion ? 0.04 : 0.08,
                }}
              >
                Samiksha
              </motion.span>
            </h1>
            <motion.p
              initial={{ opacity: 0, x: reduceMotion ? 10 : 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{
                duration: reduceMotion ? 0.3 : 0.78,
                ease: heroEase,
                delay: reduceMotion ? 0.12 : 0.22,
              }}
              className="font-accent text-xs uppercase tracking-[0.5em] text-forest/75 sm:text-sm"
            >
              A celebration of love
            </motion.p>
          </div>

          <motion.p
            initial={{ opacity: 0, x: reduceMotion ? -10 : -44 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              duration: reduceMotion ? 0.3 : 0.8,
              ease: heroEase,
              delay: reduceMotion ? 0.16 : 0.3,
            }}
            className="font-display text-3xl text-forest/90 sm:text-4xl md:text-5xl"
          >
            7 May 2026
          </motion.p>

          <motion.div
            initial={{ opacity: 0, x: reduceMotion ? 10 : 44 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              duration: reduceMotion ? 0.3 : 0.8,
              ease: heroEase,
              delay: reduceMotion ? 0.2 : 0.38,
            }}
          >
            <Button type="button" onClick={scrollToRevealCouple}>
              Open Invitation
            </Button>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: reduceMotion ? 0.45 : 0.62, duration: 0.55 }}
          className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2"
          aria-hidden
        >
          <span className="font-accent text-xs uppercase tracking-[0.4em] text-maroon/50 sm:text-sm">
            Scroll
          </span>
          <motion.span
            className="block h-12 w-px bg-gradient-to-b from-maroon/45 to-transparent"
            animate={
              reduceMotion
                ? undefined
                : { scaleY: [1, 1.15, 1], opacity: [0.55, 1, 0.55] }
            }
            transition={
              reduceMotion
                ? undefined
                : { duration: 2.2, repeat: Infinity, ease: "easeInOut" }
            }
          />
          <motion.span
            className="mt-0.5 block size-1.5 rounded-full bg-gold/60"
            animate={
              reduceMotion ? undefined : { y: [0, 6, 0], opacity: [0.5, 1, 0.5] }
            }
            transition={
              reduceMotion
                ? undefined
                : { duration: 2.2, repeat: Infinity, ease: "easeInOut" }
            }
          />
        </motion.div>
        </motion.header>
        <div
          id="invitation-scroll-end"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-px w-full"
          aria-hidden
        />
      </div>

      {/* Couple — overlapped under sticky hero; revealed as you scroll the bridge (or tap Open Invitation). */}
      <Section id="couple" className="-mt-[100dvh] z-10 bg-cream">
        <motion.div
          initial={{ opacity: 0, y: 32, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mb-16 max-w-3xl text-center"
        >
          <p className="font-accent text-xs uppercase tracking-[0.45em] text-maroon/70 sm:text-sm">
            The couple
          </p>
          <h2 className="mt-5 font-display text-4xl text-maroon sm:text-5xl md:text-6xl">
            Two souls, one beautiful journey...
          </h2>
          <p className="mx-auto mt-4 max-w-xl font-accent text-sm leading-relaxed tracking-[0.12em] text-forest/75 sm:text-base">
            A few favourite frames from our pre-wedding shoot — together in one place.
          </p>
          <div className="mx-auto mt-6 h-px w-24 bg-gradient-to-r from-transparent via-gold to-transparent" />
        </motion.div>

        <motion.div
          className="mx-auto w-full max-w-5xl"
          style={reduceMotion ? undefined : { y: coupleLift }}
        >
          <PreweddingGallery />
        </motion.div>
      </Section>

      {/* Details */}
      <Section
        id="details"
        className="bg-gradient-to-b from-cream via-white/40 to-cream"
      >
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="mb-16 text-center"
        >
          <p className="font-accent text-xs uppercase tracking-[0.45em] text-maroon/70 sm:text-sm">
            Save the date
          </p>
          <h2 className="mt-4 font-display text-4xl text-maroon sm:text-5xl md:text-6xl">
            Wedding Details
          </h2>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-3 md:gap-8">
          <InfoCard
            icon={Calendar}
            title="Date"
            description="7 May 2026"
            delay={0}
          />
          <InfoCard
            icon={Clock}
            title="Time"
            description="Multi-day celebrations — see Events for full schedule"
            delay={0.08}
          />
          <InfoCard
            icon={MapPin}
            title="Venue"
            description={venueLine}
            delay={0.16}
          />
        </div>
      </Section>

      {/* Timeline */}
      <Section id="events" className="bg-cream">
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="mb-16 text-center md:mb-20"
        >
          <p className="font-accent text-xs uppercase tracking-[0.45em] text-maroon/70 sm:text-sm">
            The day
          </p>
          <h2 className="mt-4 font-display text-4xl text-maroon sm:text-5xl md:text-6xl">
            Events
          </h2>
        </motion.div>

        <div className="relative mx-auto max-w-3xl">
          <div
            className="pointer-events-none absolute left-1/2 top-0 z-0 h-full w-px -translate-x-1/2 bg-gradient-to-b from-gold via-maroon/25 to-gold"
            aria-hidden
          />

          <ol className="relative z-[1] flex flex-col gap-8 sm:gap-12 md:gap-16">
            {events.map((ev, i) => (
              <li
                key={ev.title}
                className="relative grid min-w-0 grid-cols-2"
              >
                <div
                  className={`min-w-0 ${i % 2 === 0 ? "pr-2 sm:pr-6 md:pr-12" : "order-2 min-w-0 pl-2 sm:pl-6 md:pl-12"}`}
                />
                <div
                  className={`relative min-w-0 ${i % 2 === 0 ? "pl-2 sm:pl-8 md:pl-12" : "pr-2 sm:pr-8 md:pr-12 text-right"}`}
                >
                  <div className="absolute left-1/2 top-6 z-[2] hidden h-9 w-9 -translate-x-1/2 items-center justify-center rounded-full border border-gold bg-cream shadow-sm md:flex md:h-10 md:w-10">
                    <span className="font-accent text-xs text-maroon sm:text-sm">
                      {i + 1}
                    </span>
                  </div>
                  <EventCard
                    title={ev.title}
                    date={ev.date}
                    time={ev.time}
                    lunch={"lunch" in ev ? ev.lunch : undefined}
                    dinner={"dinner" in ev ? ev.dinner : undefined}
                    attire={ev.attire}
                    description={ev.description}
                    index={i}
                    align={i % 2 === 0 ? "right" : "left"}
                  />
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      {/* Countdown */}
      <Section
        id="countdown"
        className="text-cream shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]"
        backdrop={
          <>
            <div className="absolute inset-0 bg-maroon" aria-hidden />
            {!reduceMotion ? (
              <video
                key={countdownBgVideo.src}
                ref={countdownVideoRef}
                className="absolute inset-0 h-full w-full object-cover [transform:translateZ(0)]"
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                poster={countdownBgVideo.poster}
                onEnded={replayCountdownBg}
                aria-hidden
              >
                <source src={countdownBgVideo.src} type="video/mp4" />
              </video>
            ) : null}
            <div
              className={
                reduceMotion
                  ? "absolute inset-0 bg-maroon"
                  : "absolute inset-0 bg-gradient-to-b from-maroon/78 via-maroon/48 to-maroon/82"
              }
              aria-hidden
            />
          </>
        }
      >
        <MandalaPattern className="pointer-events-none absolute right-[-20%] top-1/2 h-[min(90vw,520px)] w-[min(90vw,520px)] -translate-y-1/2 opacity-[0.38] [filter:drop-shadow(0_0_40px_rgba(212,175,55,0.15))]" />
        <motion.div
          initial={{ opacity: 0, y: 22, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 mb-14 text-center"
        >
          <p className="font-accent text-xs uppercase tracking-[0.45em] text-gold/85 sm:text-sm">
            Until we say “I do”
          </p>
          <h2 className="mt-4 font-display text-4xl sm:text-5xl md:text-6xl">
            Countdown
          </h2>
        </motion.div>
        <div className="relative z-10">
          <Countdown />
        </div>
      </Section>

      {/* Location */}
      <Section id="location" className="bg-cream">
        <motion.div
          initial={{ opacity: 0, y: 22, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="mb-12 text-center"
        >
          <p className="font-accent text-xs uppercase tracking-[0.45em] text-maroon/70 sm:text-sm">
            Where
          </p>
          <h2 className="mt-4 font-display text-4xl text-maroon sm:text-5xl md:text-6xl">
            {venueLine}
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="overflow-hidden rounded-3xl border border-gold/40 bg-white shadow-card-gold"
        >
          <iframe
            title={`${venueLine} on Google Maps`}
            src={mapsEmbedSrc}
            className="aspect-[16/11] min-h-[280px] w-full border-0 sm:min-h-[360px]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-8 flex justify-center"
        >
          <motion.a
            href={directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            transition={{ type: "spring", stiffness: 400, damping: 22 }}
            className="inline-flex items-center justify-center gap-2 rounded-full border border-gold/30 bg-forest px-9 py-4 text-base font-accent uppercase tracking-[0.2em] text-cream shadow-card transition-colors hover:bg-forest/95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold md:text-lg"
          >
            Get Directions
          </motion.a>
        </motion.div>
      </Section>

      {/* Footer */}
      <footer className="relative overflow-hidden border-t border-gold/25 bg-maroon px-6 py-20 text-center text-cream">
        <MandalaPattern className="pointer-events-none absolute -left-1/4 top-1/2 h-[min(100vw,480px)] w-[min(100vw,480px)] -translate-y-1/2 opacity-25" />
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.99 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 mx-auto max-w-3xl space-y-7"
        >
          <p className="font-display text-2xl leading-relaxed text-cream/95 sm:text-3xl md:text-4xl">
            Your presence will make our celebration special
          </p>
          <p className="font-display text-xl text-gold/95 sm:text-2xl md:text-3xl">
            आपल्या उपस्थितीने सोहळ्याची शोभा वाढेल
          </p>
          <div className="mx-auto h-px w-24 bg-gradient-to-r from-transparent via-gold to-transparent" />
          <p className="font-accent text-xs uppercase tracking-[0.5em] text-cream/55 sm:text-sm">
            Santosh &amp; Samiksha · 2026
          </p>
        </motion.div>
      </footer>
    </main>
  );
}

"use client";

import Image from "next/image";
import { useRef } from "react";
import { useLocale } from "next-intl";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { heroModes, site, type Mode } from "@/content/data";
import { useMode } from "@/components/system/ModeProvider";
import { Magnetic } from "@/components/system/Magnetic";
import { CursorSpotlight } from "@/components/system/CursorSpotlight";
import { CvButton } from "@/components/system/CvButton";
import { scrollToHash } from "@/components/system/SmoothScroll";
import { track } from "@/lib/analytics";
import { cn } from "@/lib/utils";

const tagPositions = [
  "left-2 top-3 sm:left-[-6%] sm:top-[8%] md:left-[-10%] md:top-[10%]",
  "right-2 top-14 sm:right-[-8%] sm:top-[18%] md:right-[-12%] md:top-[16%]",
  "left-2 bottom-3 sm:left-[-4%] sm:bottom-[10%] md:left-[-8%] md:bottom-[12%]",
];

const ease = [0.22, 1, 0.36, 1] as const;

function AnimatedWord({ text, className, delay = 0 }: { text: string; className?: string; delay?: number }) {
  return (
    <span className={cn("block overflow-hidden", className)} aria-label={text}>
      {text.split("").map((char, i) => (
        <motion.span
          key={`${char}-${i}`}
          aria-hidden
          className="inline-block"
          initial={{ y: "110%" }}
          animate={{ y: "0%" }}
          transition={{ duration: 0.75, delay: delay + i * 0.035, ease }}
        >
          {char === " " ? "\u00a0" : char}
        </motion.span>
      ))}
    </span>
  );
}

function ModeSwitch({ locale }: { locale: "fr" | "en" }) {
  const { mode, setMode } = useMode();
  const modes: Mode[] = ["engineer", "athlete"];

  return (
    <div
      role="tablist"
      aria-label={locale === "fr" ? "Choisir une facette du profil" : "Choose a side of the profile"}
      className="relative inline-flex rounded-full border border-[var(--line)] bg-[var(--surface)] p-1 backdrop-blur"
    >
      {modes.map((m) => {
        const active = mode === m;
        return (
          <button
            key={m}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => {
              setMode(m);
              track("mode_switch", { mode: m });
            }}
            className={cn(
              "relative z-10 rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition-colors duration-300",
              active ? "text-white" : "text-muted hover:text-ink"
            )}
          >
            {active ? (
              <motion.span
                layoutId="mode-pill"
                className="absolute inset-0 -z-10 rounded-full bg-accent shadow-[0_8px_24px_var(--accent-glow)]"
                transition={{ type: "spring", stiffness: 380, damping: 30 }}
              />
            ) : null}
            {heroModes[m].toggle[locale]}
          </button>
        );
      })}
    </div>
  );
}

export function Hero() {
  const locale = useLocale() as "fr" | "en";
  const { mode } = useMode();
  const content = heroModes[mode];
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  const photoY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  const glowY = useTransform(scrollYProgress, [0, 1], ["0%", "-25%"]);

  const photo = mode === "engineer" ? site.avatarHero : site.avatarAthlete;
  const photoAlt =
    mode === "engineer"
      ? locale === "fr"
        ? "Ilias Kharbouch, ingénieur et athlète, avec sa médaille de champion"
        : "Ilias Kharbouch, engineer and athlete, with his championship medal"
      : locale === "fr"
        ? "Ilias Kharbouch en régate ILCA 7"
        : "Ilias Kharbouch racing ILCA 7";

  return (
    <section
      id="top"
      ref={sectionRef}
      data-section="hero"
      className="grain relative flex min-h-[100svh] items-center overflow-x-clip px-4 pb-12 pt-20 sm:px-5 md:min-h-screen md:snap-start md:px-12 md:pb-10 md:pt-24 lg:px-20"
    >
      <CursorSpotlight />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "linear-gradient(var(--line) 1px, transparent 1px), linear-gradient(90deg, var(--line) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
          maskImage: "radial-gradient(ellipse 70% 60% at 50% 40%, #000 20%, transparent 75%)",
        }}
      />
      <motion.div
        aria-hidden
        style={{ y: glowY }}
        className="pointer-events-none absolute -left-24 top-10 h-[420px] w-[420px] rounded-full bg-[var(--accent-glow)] blur-[130px] transition-colors duration-700"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-content items-center gap-8 sm:gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
        <div className="order-1">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease }}
            className="mb-5 flex flex-wrap items-center gap-2.5 sm:mb-6 sm:gap-3"
          >
            <ModeSwitch locale={locale} />
            <span className="inline-flex max-w-full items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--surface)] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-accent-soft backdrop-blur sm:tracking-[0.16em]">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
              </span>
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={mode}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.25 }}
                >
                  {content.badge[locale]}
                </motion.span>
              </AnimatePresence>
            </span>
          </motion.div>

          <h1 className="text-[clamp(2.2rem,9.5vw,4.6rem)] font-extrabold leading-[0.94] tracking-[-0.04em]">
            <AnimatedWord text={site.firstName} className="text-ink" delay={0.15} />
            <AnimatedWord text={site.lastName} className="text-accent transition-colors duration-700" delay={0.35} />
          </h1>

          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={mode}
              initial={{ opacity: 0, y: 14, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -10, filter: "blur(6px)" }}
              transition={{ duration: 0.45, ease }}
            >
              <p className="mt-5 max-w-xl text-lg font-semibold leading-snug text-ink-soft md:text-xl">
                {content.headline[locale]}
              </p>
              <p className="mt-3 max-w-lg text-sm leading-relaxed text-muted md:text-[15px]">{content.pitch[locale]}</p>
            </motion.div>
          </AnimatePresence>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.7, ease }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <Magnetic>
              <a
                href={content.primary.href}
                onClick={(event) => {
                  if (content.primary.href.startsWith("#")) {
                    event.preventDefault();
                    scrollToHash(content.primary.href);
                  }
                }}
                className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-semibold text-white shadow-[0_10px_30px_var(--accent-glow)] transition-colors duration-500 hover:bg-accent-soft"
              >
                {content.primary.label[locale]}
                <span aria-hidden>→</span>
              </a>
            </Magnetic>
            <Magnetic>
              {mode === "athlete" ? (
                <a
                  href={site.sponsoringDossier}
                  download
                  onClick={() => track("cv_click", { from: "hero_sponsoring" })}
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--surface)] px-5 py-3 text-sm font-semibold text-ink transition hover:border-accent/40 hover:text-accent"
                >
                  {content.secondary.label[locale]}
                  <span aria-hidden>↓</span>
                </a>
              ) : (
                <CvButton locale={locale} />
              )}
            </Magnetic>
            <Magnetic strength={0.5}>
              <a
                href={site.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--surface)] text-ink transition hover:border-accent/40 hover:text-accent"
                aria-label="LinkedIn"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                  <path d="M4.98 3.5C4.98 4.88 3.86 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.5 8.5h4V23h-4V8.5zM8.5 8.5h3.8v2h.05c.53-1 1.84-2.05 3.78-2.05 4.04 0 4.79 2.66 4.79 6.12V23h-4v-5.9c0-1.41-.03-3.22-1.96-3.22-1.96 0-2.26 1.53-2.26 3.12V23h-4V8.5z" />
                </svg>
              </a>
            </Magnetic>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.08, ease }}
          className="order-2 mx-auto w-full max-w-[330px] sm:max-w-[380px] lg:max-w-none"
        >
          <div className="relative mx-auto aspect-[4/4] w-full sm:aspect-[4/5] sm:max-w-[380px] lg:max-w-[440px]">
            <div aria-hidden className="absolute inset-[8%] rounded-[2rem] bg-[var(--accent-glow)] blur-3xl transition-colors duration-700" />

            <div className="hero-frame relative z-[1] h-full w-full overflow-hidden rounded-[1.75rem] bg-[var(--surface-strong)] md:rounded-[2rem]">
              <AnimatePresence initial={false}>
                <motion.div
                  key={photo}
                  className="absolute inset-0"
                  initial={{ opacity: 0, scale: 1.08 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.7, ease }}
                >
                  <motion.div style={{ y: photoY }} className="absolute inset-[-6%_0]">
                    <Image
                      src={photo}
                      alt={photoAlt}
                      fill
                      priority
                      quality={95}
                      sizes="(max-width:1024px) 380px, 440px"
                      className={mode === "engineer" ? "object-cover object-[52%_28%]" : "object-cover object-[48%_40%]"}
                    />
                  </motion.div>
                </motion.div>
              </AnimatePresence>
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "linear-gradient(to top, var(--photo-fade) 0%, transparent 22%), linear-gradient(to bottom, color-mix(in srgb, var(--bg) 18%, transparent) 0%, transparent 14%)",
                }}
              />
            </div>

            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={mode} className="absolute inset-0 z-20">
                {content.tags.map((tag, i) => (
                  <motion.span
                    key={tag.en}
                    initial={{ opacity: 0, y: 10, scale: 0.92 }}
                    animate={{ opacity: 1, y: [0, -6, 0], scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{
                      opacity: { delay: 0.35 + i * 0.1, duration: 0.4 },
                      scale: { delay: 0.35 + i * 0.1, duration: 0.4 },
                      y: { delay: 0.8 + i * 0.4, duration: 4 + i, repeat: Infinity, ease: "easeInOut" },
                    }}
                    className={`floating-tag pointer-events-none absolute whitespace-nowrap rounded-full px-3 py-1.5 text-[11px] font-semibold shadow-lg ${tagPositions[i]}`}
                  >
                    {tag[locale]}
                  </motion.span>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>
      </div>

      <motion.a
        href="#stats"
        onClick={(event) => {
          event.preventDefault();
          scrollToHash("#stats");
        }}
        aria-label={locale === "fr" ? "Défiler" : "Scroll"}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 md:block"
      >
        <span className="flex h-10 w-6 justify-center rounded-full border border-[var(--line)] pt-2">
          <motion.span
            className="h-2 w-1 rounded-full bg-accent"
            animate={{ y: [0, 12, 0], opacity: [1, 0.2, 1] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          />
        </span>
      </motion.a>
    </section>
  );
}

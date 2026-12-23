"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { useLocale } from "next-intl";
import { AnimatePresence, motion } from "framer-motion";
import { competencies, skillKeyCategories, site, type Competency } from "@/content/data";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/system/Reveal";

function BrandLogo({
  skill,
  size = 28,
  className,
}: {
  skill: Competency;
  size?: number;
  className?: string;
}) {
  return (
    <Image
      src={skill.logo}
      alt=""
      width={size}
      height={size}
      unoptimized
      draggable={false}
      className={cn("pointer-events-none select-none object-contain", skill.invertOnDark && "dark:invert", className)}
    />
  );
}

function orbitPoint(index: number, total: number, radius = 42) {
  // Start at top, clockwise
  const angle = (Math.PI * 2 * index) / total - Math.PI / 2;
  return {
    x: 50 + radius * Math.cos(angle),
    y: 50 + radius * Math.sin(angle),
  };
}

export function TechStack() {
  const locale = useLocale() as "fr" | "en";
  const [activeId, setActiveId] = useState<string>(competencies[0].id);
  const hoverTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const byId = useMemo(() => {
    const map = new Map<string, Competency>();
    competencies.forEach((c) => map.set(c.id, c));
    return map;
  }, []);

  const nodes = useMemo(
    () =>
      competencies.map((skill, index) => ({
        skill,
        ...orbitPoint(index, competencies.length),
      })),
    []
  );

  const active = byId.get(activeId) ?? competencies[0];
  const activeIndex = competencies.findIndex((c) => c.id === activeId);
  const activeColor = active.brand;
  const category = skillKeyCategories[active.category];
  const connected = active.links.map((id) => byId.get(id)).filter(Boolean) as Competency[];

  const selectSkill = (id: string) => {
    if (hoverTimer.current) clearTimeout(hoverTimer.current);
    hoverTimer.current = setTimeout(() => setActiveId(id), 40);
  };

  useEffect(() => {
    return () => {
      if (hoverTimer.current) clearTimeout(hoverTimer.current);
    };
  }, []);

  return (
    <section
      id="stack"
      data-section="tech"
      className="relative flex flex-col justify-center overflow-hidden px-4 py-16 sm:px-5 md:min-h-screen md:snap-start md:px-12 md:py-28 lg:px-20"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "linear-gradient(var(--line) 1px, transparent 1px), linear-gradient(90deg, var(--line) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage: "radial-gradient(ellipse 65% 55% at 50% 40%, #000 15%, transparent 75%)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute left-[22%] top-[32%] h-[380px] w-[380px] -translate-x-1/2 rounded-full bg-accent/16 blur-[140px]"
      />

      <Reveal className="relative mx-auto mb-10 w-full max-w-content text-center md:mb-12">
        <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.28em] text-accent-soft">
          {locale === "fr" ? "Compétences" : "Skills"}
        </p>
        <h2 className="text-[clamp(1.9rem,4.5vw,3.2rem)] font-extrabold tracking-tight text-ink">
          {locale === "fr" ? "Stack & savoir-faire" : "Stack & craft"}
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-sm text-muted">
          {locale === "fr"
            ? "Les outils que j’utilise vraiment — web, data, backends et automation."
            : "Tools I actually ship with — web, data, backends and automation."}
        </p>
      </Reveal>

      <div className="relative mx-auto grid w-full max-w-content items-center gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 xl:gap-14">
        {/* Orbit */}
        <div className="relative mx-auto aspect-square w-full max-w-[330px] sm:max-w-[440px] lg:max-w-[520px]">
          <div className="absolute inset-[8%] rounded-full border border-dashed border-[var(--line)] opacity-70" />
          <div className="absolute inset-[22%] rounded-full border border-dashed border-[var(--line)] opacity-45" />

          <svg className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden>
            {nodes.map(({ skill, x, y }) => {
              const linked = active.links.includes(skill.id) || skill.id === activeId;
              return (
                <line
                  key={`spoke-${skill.id}`}
                  x1="50%"
                  y1="50%"
                  x2={`${x}%`}
                  y2={`${y}%`}
                  stroke={linked ? activeColor : "var(--line)"}
                  strokeWidth={linked ? 1.5 : 1}
                  strokeOpacity={linked ? 0.75 : 0.28}
                  strokeDasharray={linked ? "3 5" : "2 6"}
                />
              );
            })}
            {connected.map((other) => {
              const from = nodes.find((n) => n.skill.id === activeId);
              const to = nodes.find((n) => n.skill.id === other.id);
              if (!from || !to) return null;
              return (
                <line
                  key={`link-${activeId}-${other.id}`}
                  x1={`${from.x}%`}
                  y1={`${from.y}%`}
                  x2={`${to.x}%`}
                  y2={`${to.y}%`}
                  stroke={activeColor}
                  strokeWidth={1.4}
                  strokeOpacity={0.55}
                  strokeDasharray="4 6"
                />
              );
            })}
          </svg>

          <div className="absolute left-1/2 top-1/2 z-10 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--surface-strong)] shadow-[0_16px_40px_rgba(0,0,0,0.28)] sm:h-24 sm:w-24 md:h-28 md:w-28">
            <span className="font-display text-lg font-extrabold tracking-[0.08em] text-ink sm:text-2xl md:text-3xl">
              {site.monogram}
            </span>
          </div>

          {nodes.map(({ skill, x, y }) => {
            const isActive = skill.id === activeId;
            const isLinked = active.links.includes(skill.id);

            return (
              <button
                key={skill.id}
                type="button"
                onMouseEnter={() => selectSkill(skill.id)}
                onFocus={() => setActiveId(skill.id)}
                onClick={() => setActiveId(skill.id)}
                className="absolute z-20 -translate-x-1/2 -translate-y-1/2 outline-none"
                style={{ left: `${x}%`, top: `${y}%` }}
                aria-pressed={isActive}
                aria-label={skill.label[locale]}
              >
                <span
                  className={cn(
                    "relative mx-auto flex h-10 w-10 items-center justify-center rounded-full border bg-[var(--surface-strong)] transition-[transform,box-shadow,border-color] duration-200 sm:h-14 sm:w-14 md:h-[4.25rem] md:w-[4.25rem]",
                    isActive ? "scale-110" : "hover:scale-105"
                  )}
                  style={{
                    borderColor: isActive || isLinked ? skill.brand : "var(--line)",
                    boxShadow: isActive
                      ? `0 0 0 1px ${skill.brand}55, 0 0 32px ${skill.brand}55, 0 12px 28px rgba(0,0,0,0.25)`
                      : isLinked
                        ? `0 0 18px ${skill.brand}33`
                        : "0 8px 22px rgba(0,0,0,0.14)",
                  }}
                >
                  <BrandLogo skill={skill} size={22} className="h-5 w-5 sm:h-[26px] sm:w-[26px]" />
                </span>
                <span
                  className={cn(
                    "mt-1 block whitespace-nowrap text-center text-[8.5px] font-semibold uppercase tracking-[0.08em] sm:mt-2 sm:text-[10px] sm:tracking-[0.12em]",
                    isActive ? "text-ink" : "text-muted"
                  )}
                >
                  {skill.card[locale]}
                </span>
              </button>
            );
          })}
        </div>

        {/* Detail card */}
        <div className="relative w-full md:min-h-[340px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={{ opacity: 0, y: 12, filter: "blur(4px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -8, filter: "blur(4px)" }}
              transition={{ duration: 0.22 }}
              className="rounded-[1.75rem] border bg-[var(--surface)]/80 p-5 shadow-[0_30px_80px_rgba(0,0,0,0.22)] backdrop-blur-xl md:p-7"
              style={{
                borderColor: `${activeColor}55`,
                boxShadow: `0 30px 80px rgba(0,0,0,0.22), 0 0 28px ${activeColor}22`,
              }}
            >
              <div className="flex items-start justify-between gap-4">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[var(--line)] bg-[var(--surface-strong)]">
                  <BrandLogo skill={active} size={30} />
                </span>
                <span
                  className="rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em]"
                  style={{
                    color: category.color,
                    background: `${category.color}18`,
                    border: `1px solid ${category.color}44`,
                  }}
                >
                  {category.label[locale]}
                </span>
              </div>

              <h3 className="mt-5 text-2xl font-extrabold tracking-tight text-ink md:text-3xl">
                {active.label[locale]}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted md:text-[15px]">{active.description[locale]}</p>

              <div className="mt-6">
                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-accent-soft">
                  {locale === "fr" ? "Utilisée dans" : "Used in"}
                </p>
                <p className="mt-2 font-serif text-base italic text-ink/90 md:text-lg">{active.usedIn[locale]}</p>
              </div>

              {connected.length > 0 ? (
                <div className="mt-6">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-accent-soft">
                    {locale === "fr" ? "Connectée à" : "Connected to"}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {connected.map((skill) => (
                      <button
                        key={skill.id}
                        type="button"
                        onClick={() => setActiveId(skill.id)}
                        className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--surface-strong)] px-3 py-1.5 text-xs font-medium text-ink transition hover:border-accent/40"
                      >
                        <BrandLogo skill={skill} size={16} />
                        {skill.card[locale]}
                      </button>
                    ))}
                  </div>
                </div>
              ) : null}

              <div className="mt-8 flex items-center justify-between gap-4">
                <div className="flex items-center gap-1.5" aria-hidden>
                  {competencies.map((skill, index) => (
                    <span
                      key={skill.id}
                      className="h-[3px] rounded-full transition-all duration-200"
                      style={{
                        width: index === activeIndex ? 22 : 10,
                        background: index === activeIndex ? activeColor : "var(--line)",
                      }}
                    />
                  ))}
                </div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted">
                  {locale === "fr" ? "Survolez ou touchez une techno" : "Hover or tap a technology"}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import { useLocale } from "next-intl";
import { animate, useInView } from "framer-motion";
import { athleteStats, stats } from "@/content/data";
import { useMode } from "@/components/system/ModeProvider";
import { prefersReducedMotion } from "@/lib/utils";
import { RevealGroup, RevealItem } from "@/components/system/Reveal";

function Counter({ value, suffix }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (prefersReducedMotion()) {
      setDisplay(value);
      return;
    }
    const controls = animate(0, value, {
      duration: 1.6,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setDisplay(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, value]);

  return (
    <span ref={ref} className="tabular-nums">
      {display}
      {suffix}
    </span>
  );
}

export function Stats() {
  const locale = useLocale() as "fr" | "en";
  const { mode } = useMode();
  const items = mode === "athlete" ? athleteStats : stats;

  return (
    <section id="stats" data-section="stats" className="relative px-4 py-10 sm:px-5 md:px-12 md:py-20 lg:px-20">
      <RevealGroup className="mx-auto grid max-w-content grid-cols-2 overflow-hidden rounded-[1.5rem] border border-[var(--line)] bg-[var(--surface)] backdrop-blur md:grid-cols-4 md:rounded-[1.75rem]">
        {items.map((stat, i) => (
          <RevealItem
            key={stat.label.en}
            className={`group relative px-3.5 py-5 text-center sm:px-5 sm:py-7 md:px-6 md:py-9 ${
              i % 2 === 0 ? "border-r border-[var(--line)]" : ""
            } ${i < 2 ? "border-b border-[var(--line)] md:border-b-0" : ""} ${i === 1 ? "md:border-r" : ""}`}
          >
            <span
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,var(--accent-glow),transparent_70%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            />
            <p className="relative text-[clamp(2rem,8vw,3.6rem)] font-extrabold leading-none tracking-tight text-accent transition-colors duration-700">
              <Counter value={stat.value} suffix={stat.suffix} />
            </p>
            <p className="relative mt-2.5 text-[11px] font-medium uppercase leading-snug tracking-[0.1em] text-muted sm:mt-3 sm:text-xs sm:tracking-[0.14em] md:text-[13px]">
              {stat.label[locale]}
            </p>
          </RevealItem>
        ))}
      </RevealGroup>
    </section>
  );
}

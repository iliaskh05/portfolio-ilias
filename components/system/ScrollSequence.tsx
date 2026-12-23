"use client";

import { useEffect } from "react";
import { getGsap } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/utils";
import { useMode } from "@/components/system/ModeProvider";

export function ScrollSequence({ children }: { children: React.ReactNode }) {
  const { mode } = useMode();

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const { gsap, ScrollTrigger } = getGsap();

    const sections = gsap
      .utils.toArray<HTMLElement>("[data-section]")
      .filter((section) => section.dataset.section !== "hero" && section.dataset.section !== "work");

    const triggers = sections.map((section) =>
      gsap.fromTo(
        section,
        { opacity: 0.82, y: 22 },
        {
          opacity: 1,
          y: 0,
          ease: "power2.out",
          scrollTrigger: {
            trigger: section,
            start: "top 88%",
            end: "top 52%",
            scrub: 0.55,
          },
        }
      )
    );

    const raf = requestAnimationFrame(() => ScrollTrigger.refresh());

    return () => {
      cancelAnimationFrame(raf);
      triggers.forEach((t) => {
        t.scrollTrigger?.kill();
        t.kill();
      });
    };
  }, [mode]);

  return <div className="scroll-sequence">{children}</div>;
}

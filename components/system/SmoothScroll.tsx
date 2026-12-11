"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { getGsap, gsap } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/utils";

type LenisWindow = Window & { __lenis?: Lenis };

export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const { ScrollTrigger } = getGsap();
    const lenis = new Lenis({
      // Shorter easing keeps pinned horizontal sections usable with a trackpad.
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.85,
      touchMultiplier: 1.15,
      syncTouch: false,
      autoRaf: false,
      anchors: false,
    });

    lenis.on("scroll", ScrollTrigger.update);

    const ticker = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(ticker);
    gsap.ticker.lagSmoothing(0);

    (window as LenisWindow).__lenis = lenis;

    const refresh = () => ScrollTrigger.refresh();
    const onLoad = () => refresh();
    window.addEventListener("resize", refresh);
    window.addEventListener("load", onLoad);
    // Images / fonts can change pin distances after first paint.
    const t1 = window.setTimeout(refresh, 400);
    const t2 = window.setTimeout(refresh, 1200);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.removeEventListener("resize", refresh);
      window.removeEventListener("load", onLoad);
      gsap.ticker.remove(ticker);
      lenis.destroy();
      delete (window as LenisWindow).__lenis;
    };
  }, []);

  // Returning from a case-study page remounts home content — refresh pin math.
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const { ScrollTrigger } = getGsap();
    const id = window.setTimeout(() => ScrollTrigger.refresh(), 80);
    return () => window.clearTimeout(id);
  }, [pathname]);

  return <>{children}</>;
}

/** Smooth-scroll to a hash (#work) via Lenis when available. */
export function scrollToHash(hash: string) {
  if (!hash.startsWith("#")) return;
  const el = document.querySelector(hash);
  if (!el) return;
  const lenis = (window as LenisWindow).__lenis;
  if (lenis) {
    lenis.scrollTo(el as HTMLElement, { offset: 0, duration: 1.1 });
  } else {
    el.scrollIntoView({ behavior: "smooth" });
  }
}

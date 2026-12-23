"use client";

import { useEffect, useState } from "react";
import { useParams, usePathname } from "next/navigation";
import { site } from "@/content/data";
import { ThemeToggle } from "@/components/system/ThemeToggle";
import { useMode } from "@/components/system/ModeProvider";
import { scrollToHash } from "@/components/system/SmoothScroll";

const navByModeAndLocale = {
  engineer: {
    fr: [
      { href: "#work", label: "Projets" },
      { href: "#experience", label: "Parcours" },
      { href: "#sailing", label: "Voile" },
      { href: "#stack", label: "Stack" },
      { href: "#contact", label: "Contact" },
    ],
    en: [
      { href: "#work", label: "Work" },
      { href: "#experience", label: "Path" },
      { href: "#sailing", label: "Sailing" },
      { href: "#stack", label: "Stack" },
      { href: "#contact", label: "Contact" },
    ],
  },
  athlete: {
    fr: [
      { href: "#sailing", label: "Campagne LA28" },
      { href: "#galerie", label: "Galerie" },
      { href: "#competitions", label: "Compétitions" },
      { href: "#la28", label: "Préparation" },
      { href: "#contact", label: "Contact" },
    ],
    en: [
      { href: "#sailing", label: "LA28 Campaign" },
      { href: "#galerie", label: "Gallery" },
      { href: "#competitions", label: "Competitions" },
      { href: "#la28", label: "Preparation" },
      { href: "#contact", label: "Contact" },
    ],
  },
} as const;

export const OPEN_PALETTE_EVENT = "ik:open-command-palette";

function PaletteButton({ locale }: { locale: "fr" | "en" }) {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(OPEN_PALETTE_EVENT))}
      className="hidden items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--surface)] px-3 py-1.5 text-[11px] font-semibold text-muted backdrop-blur transition hover:border-accent/40 hover:text-ink lg:inline-flex"
      aria-label={locale === "fr" ? "Ouvrir la palette de commandes" : "Open command palette"}
    >
      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-3.5-3.5" strokeLinecap="round" />
      </svg>
      <kbd className="font-sans">Ctrl K</kbd>
    </button>
  );
}

function resolveLocale(param: unknown): "fr" | "en" {
  return param === "en" ? "en" : "fr";
}

export function Header() {
  const params = useParams();
  const pathname = usePathname();
  const locale = resolveLocale(params?.locale);
  const { mode } = useMode();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const links = navByModeAndLocale[mode][locale].map((link) => ({ ...link, href: `/${locale}${link.href}` }));
  const homePath = `/${locale}`;

  const onNavClick = (event: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    const hashIndex = href.indexOf("#");
    if (hashIndex === -1) return;
    const hash = href.slice(hashIndex);
    // Stay on the home page: scroll with Lenis instead of a hard jump that desyncs GSAP.
    if (pathname === homePath || pathname === `${homePath}/`) {
      event.preventDefault();
      setOpen(false);
      scrollToHash(hash);
    }
  };

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={`flex h-14 items-center justify-between gap-4 px-4 transition-[background,border-color,backdrop-filter] duration-300 sm:px-5 md:h-[72px] md:px-10 lg:px-12 ${
          scrolled
            ? "border-b border-[var(--line)] bg-[var(--bg)]/85 backdrop-blur-xl"
            : "border-b border-transparent bg-[var(--bg)]/60 backdrop-blur-md md:bg-transparent md:backdrop-blur-none"
        }`}
      >
        <a
          href={`/${locale}#top`}
          onClick={() => setOpen(false)}
          className="relative z-[60] shrink-0 text-[17px] font-extrabold tracking-[0.08em] text-ink md:text-[19px]"
        >
          {site.monogram}
        </a>

        <div className="hidden min-w-0 flex-1 items-center justify-end gap-4 md:flex lg:gap-6">
          <nav className="flex items-center gap-5 lg:gap-7">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(event) => onNavClick(event, link.href)}
                className="whitespace-nowrap text-[11px] font-semibold uppercase tracking-[0.14em] text-ink transition-opacity hover:opacity-55 lg:text-[12px]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--surface)] p-1 backdrop-blur">
            <a
              href="/en"
              hrefLang="en"
              className={`rounded-full px-3 py-1.5 text-[11px] font-semibold tracking-[0.12em] transition-colors ${
                locale === "en" ? "bg-accent text-white" : "text-muted hover:text-ink"
              }`}
            >
              EN
            </a>
            <a
              href="/fr"
              hrefLang="fr"
              className={`rounded-full px-3 py-1.5 text-[11px] font-semibold tracking-[0.12em] transition-colors ${
                locale === "fr" ? "bg-accent text-white" : "text-muted hover:text-ink"
              }`}
            >
              FR
            </a>
          </div>

          <PaletteButton locale={locale} />
          <ThemeToggle />
        </div>

        <div className="relative z-[60] flex items-center gap-2 md:hidden">
          <div className="flex items-center gap-1 rounded-full border border-[var(--line)] bg-[var(--surface)] p-1">
            <a
              href="/en"
              className={`rounded-full px-2.5 py-1 text-[10px] font-semibold ${
                locale === "en" ? "bg-accent text-white" : "text-muted"
              }`}
            >
              EN
            </a>
            <a
              href="/fr"
              className={`rounded-full px-2.5 py-1 text-[10px] font-semibold ${
                locale === "fr" ? "bg-accent text-white" : "text-muted"
              }`}
            >
              FR
            </a>
          </div>
          <ThemeToggle compact />
          <button
            type="button"
            aria-expanded={open}
            aria-label={open ? (locale === "fr" ? "Fermer le menu" : "Close menu") : locale === "fr" ? "Ouvrir le menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--surface)]"
          >
            <span className="sr-only">Menu</span>
            <span className="relative block h-3.5 w-4">
              <span
                className={`absolute left-0 top-0 h-[1.5px] w-full bg-ink transition-transform duration-300 ${
                  open ? "translate-y-[6px] rotate-45" : ""
                }`}
              />
              <span
                className={`absolute left-0 top-[6px] h-[1.5px] w-full bg-ink transition-opacity duration-200 ${
                  open ? "opacity-0" : "opacity-100"
                }`}
              />
              <span
                className={`absolute left-0 top-[12px] h-[1.5px] w-full bg-ink transition-transform duration-300 ${
                  open ? "-translate-y-[6px] -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      <div
        className={`fixed inset-0 z-50 bg-[var(--bg)]/95 px-6 pb-10 pt-20 transition-[opacity,visibility] duration-300 md:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0 pointer-events-none"
        }`}
      >
        <nav className="flex h-full flex-col justify-between">
          <div className="flex flex-col gap-2">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(event) => onNavClick(event, link.href)}
                className="border-b border-[var(--line)] py-4 text-2xl font-semibold tracking-tight text-ink"
              >
                {link.label}
              </a>
            ))}
          </div>
          <div className="space-y-3 text-sm text-muted">
            <a href={`mailto:${site.email}`} className="block text-accent-soft">
              {site.email}
            </a>
            <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="block hover:text-ink">
              LinkedIn ↗
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}

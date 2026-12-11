"use client";

import { site } from "@/content/data";
import { track } from "@/lib/analytics";
import { cn } from "@/lib/utils";

export function CvButton({
  locale,
  className,
  variant = "ghost",
}: {
  locale: "fr" | "en";
  className?: string;
  variant?: "ghost" | "solid";
}) {
  const hasFile = Boolean(site.cv);
  const label = hasFile
    ? locale === "fr"
      ? "Télécharger le CV"
      : "Download CV"
    : locale === "fr"
      ? "Demander le CV"
      : "Request CV";

  const href = hasFile
    ? site.cv!
    : `mailto:${site.email}?subject=${encodeURIComponent(
        locale === "fr" ? "Demande de CV — Portfolio" : "CV request — Portfolio"
      )}`;

  return (
    <a
      href={href}
      download={hasFile ? "CV-Ilias-Kharbouch.pdf" : undefined}
      onClick={() => track("cv_click", { hasFile })}
      className={cn(
        "inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition",
        variant === "solid"
          ? "bg-accent text-white hover:bg-accent-soft"
          : "border border-[var(--line)] bg-[var(--surface)] text-ink backdrop-blur hover:border-accent/40 hover:text-accent",
        className
      )}
    >
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden>
        <path d="M12 3v12m0 0-4.5-4.5M12 15l4.5-4.5M4.5 19.5h15" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      {label}
    </a>
  );
}

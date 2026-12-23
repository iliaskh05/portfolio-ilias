"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { useLocale } from "next-intl";
import { sailing, site } from "@/content/data";
import { useMode } from "@/components/system/ModeProvider";
import { Reveal, RevealGroup, RevealItem } from "@/components/system/Reveal";
import { track } from "@/lib/analytics";

export function Sailing() {
  const locale = useLocale() as "fr" | "en";
  const { mode } = useMode();
  const isAthlete = mode === "athlete";
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight") setLightboxIndex((i) => (i === null ? 0 : (i + 1) % sailing.gallery.length));
      if (e.key === "ArrowLeft")
        setLightboxIndex((i) => (i === null ? 0 : (i - 1 + sailing.gallery.length) % sailing.gallery.length));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxIndex]);

  const activePhoto = lightboxIndex !== null ? sailing.gallery[lightboxIndex] : null;

  return (
    <section
      id="sailing"
      data-section="sailing"
      className="relative flex items-center overflow-hidden px-4 py-16 sm:px-5 md:min-h-[85vh] md:snap-start md:px-12 md:py-28 lg:px-20"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -left-20 top-24 h-72 w-72 rounded-full bg-accent/15 blur-[120px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-10 bottom-16 h-64 w-64 rounded-full bg-accent/20 blur-[110px]"
      />

      <div className="relative mx-auto w-full max-w-content">
        {!isAthlete ? (
          <Reveal className="mb-8 max-w-2xl">
            <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.28em] text-muted">
              {locale === "fr" ? "En dehors du code" : "Beyond the code"}
            </p>
            <p className="text-sm leading-relaxed text-muted md:text-[15px]">
              {locale === "fr"
                ? "La voile reste une discipline personnelle — séparée du parcours ingénieur, mais utile pour la prise de décision et l’endurance sur les projets."
                : "Sailing stays a personal discipline — separate from the engineering path, but useful for decision-making and endurance on projects."}
            </p>
          </Reveal>
        ) : null}

        <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 xl:gap-16">
          <Reveal>
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.28em] text-accent-soft">
              {isAthlete
                ? locale === "fr"
                  ? "Campagne Olympique LA28 · ILCA 7"
                  : "LA28 Olympic Campaign · ILCA 7"
                : sailing.label[locale]}
            </p>
            <h2 className="max-w-xl text-[clamp(1.85rem,4.5vw,3.25rem)] font-extrabold leading-[1.08] tracking-tight text-ink">
              {isAthlete
                ? locale === "fr"
                  ? "Cap sur Los Angeles 2028 — dossier partenaires."
                  : "Road to Los Angeles 2028 — partner deck."
                : sailing.title[locale]}
            </h2>
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-muted md:text-[15px]">
              {isAthlete
                ? locale === "fr"
                  ? "Champion du Maroc ILCA 7, représentant voile auprès du CNOM. Préparation internationale, calendrier 2026–2028, visibilité sur coque et voile : tout est structuré dans le dossier de sponsoring."
                  : "Morocco ILCA 7 champion, sailing representative with the CNOM. International preparation, 2026–2028 calendar, hull and sail visibility: everything is detailed in the sponsorship deck."
                : sailing.body[locale]}
            </p>

            {isAthlete ? (
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href={site.sponsoringDossier}
                  download
                  onClick={() => track("cv_click", { from: "sailing_sponsoring" })}
                  className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-semibold text-white shadow-[0_12px_36px_var(--accent-glow)] transition hover:bg-accent-soft"
                >
                  {locale === "fr" ? "Télécharger le dossier sponsoring" : "Download sponsoring deck"}
                  <span aria-hidden>↓</span>
                </a>
              </div>
            ) : null}
          </Reveal>

          <Reveal delay={0.06} className="relative mx-auto w-full max-w-[540px] lg:mx-0 lg:max-w-none">
            <div className="sailing-photo relative aspect-[4/3] w-full overflow-hidden rounded-[1.5rem] md:aspect-[5/4] md:rounded-[1.75rem]">
              <Image
                src={isAthlete ? sailing.gallery[0].src : sailing.image}
                alt={isAthlete ? sailing.gallery[0].alt[locale] : sailing.imageAlt[locale]}
                fill
                quality={95}
                sizes="(max-width:1024px) 92vw, 540px"
                className={
                  isAthlete
                    ? "object-cover object-[50%_38%]"
                    : "object-cover object-[38%_40%] scale-[1.06]"
                }
                priority
              />

              <div
                aria-hidden
                className="pointer-events-none absolute inset-0"
                style={{
                  background: `
                    linear-gradient(to right, var(--bg) 0%, transparent 16%, transparent 80%, color-mix(in srgb, var(--bg) 45%, transparent) 100%),
                    linear-gradient(to top, var(--bg) 0%, transparent 20%, transparent 82%, color-mix(in srgb, var(--bg) 30%, transparent) 100%),
                    linear-gradient(135deg, color-mix(in srgb, var(--accent) 16%, transparent) 0%, transparent 42%)
                  `,
                }}
              />

              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 rounded-[inherit] border border-accent/25"
              />

              <span className="absolute bottom-4 left-4 z-10 rounded-full border border-white/20 bg-black/50 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-white backdrop-blur-md md:bottom-5 md:left-5">
                {isAthlete ? sailing.gallery[0].caption[locale] : sailing.imageCaption[locale]}
              </span>
            </div>

            <div
              aria-hidden
              className="pointer-events-none absolute -bottom-6 -right-6 h-36 w-36 rounded-full bg-accent/25 blur-[70px] md:-bottom-8 md:-right-8"
            />
          </Reveal>
        </div>

        {/* Athlete Mode: High-res Photo Gallery */}
        {isAthlete ? (
          <div id="galerie" className="mt-16 scroll-mt-24 md:mt-24">
            <Reveal className="mb-7 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-accent-soft">
                  {locale === "fr" ? "Sur l’eau" : "On the water"}
                </p>
                <h3 className="mt-2 text-2xl font-extrabold tracking-tight text-ink md:text-3xl">
                  {locale === "fr" ? "Galerie régate & entraînement" : "Race & training gallery"}
                </h3>
              </div>
              <p className="text-xs text-muted">
                {locale === "fr" ? "Touchez une photo pour l’agrandir" : "Tap any photo to zoom"}
              </p>
            </Reveal>

            <RevealGroup className="grid gap-4 sm:grid-cols-2 lg:gap-5">
              {sailing.gallery.map((photo, index) => (
                <RevealItem key={photo.src}>
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(index)}
                    className="group relative block aspect-[3/2] w-full overflow-hidden rounded-[1.35rem] border border-[var(--line)] bg-[var(--surface-strong)] text-left outline-none transition duration-300 hover:border-accent/45 focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    <Image
                      src={photo.src}
                      alt={photo.alt[locale]}
                      fill
                      quality={95}
                      sizes="(max-width: 640px) 95vw, (max-width: 1200px) 48vw, 580px"
                      className={`object-cover ${photo.position} transition-transform duration-700 group-hover:scale-[1.04]`}
                    />
                    <div
                      aria-hidden
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent"
                    />
                    <span className="absolute bottom-3.5 left-3.5 rounded-full border border-white/20 bg-black/50 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-white backdrop-blur-md">
                      {photo.caption[locale]}
                    </span>
                  </button>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
        ) : null}

        {/* Athlete Mode: Competitions & Palmarès */}
        {isAthlete ? (
          <div id="competitions" className="mt-16 scroll-mt-24 md:mt-24">
            <Reveal className="mb-7">
              <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-accent-soft">
                {locale === "fr" ? "Compétitions & palmarès" : "Competitions & results"}
              </p>
              <h3 className="mt-2 text-2xl font-extrabold tracking-tight text-ink md:text-3xl">
                {locale === "fr"
                  ? "Des titres nationaux au circuit international"
                  : "From national titles to the international circuit"}
              </h3>
            </Reveal>

            <RevealGroup className="grid gap-4 md:grid-cols-2">
              {sailing.competitions.map((comp) => (
                <RevealItem key={comp.title.en}>
                  <div className="h-full rounded-[1.5rem] border border-[var(--line)] bg-[var(--surface)] p-5 backdrop-blur transition-colors duration-300 hover:border-accent/40 md:p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="rounded-full border border-accent/30 bg-accent/15 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-accent-soft">
                        {comp.tag[locale]}
                      </span>
                      <span className="text-xs font-semibold text-ink">{comp.result[locale]}</span>
                    </div>
                    <h4 className="mt-4 text-lg font-bold tracking-tight text-ink">{comp.title[locale]}</h4>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{comp.detail[locale]}</p>
                  </div>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
        ) : (
          <RevealGroup className="mt-12 grid gap-3 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">
            {sailing.proofs.map((proof) => (
              <RevealItem key={proof.title.en}>
                <div className="h-full rounded-2xl border border-[var(--line)] bg-[var(--surface)] px-4 py-4 backdrop-blur transition-colors duration-300 hover:border-accent/35">
                  <p className="text-sm font-semibold text-ink">{proof.title[locale]}</p>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted">{proof.detail[locale]}</p>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        )}

        {/* Athlete Mode: LA28 Olympic Campaign Preparation Roadmap */}
        {isAthlete ? (
          <div id="la28" className="mt-16 scroll-mt-24 md:mt-24">
            <Reveal className="mb-7">
              <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-accent-soft">
                {locale === "fr" ? "Feuille de route 2026 – 2028" : "2026 – 2028 Roadmap"}
              </p>
              <h3 className="mt-2 text-2xl font-extrabold tracking-tight text-ink md:text-3xl">
                {locale === "fr"
                  ? "Préparation de la campagne olympique LA28"
                  : "LA28 Olympic campaign preparation"}
              </h3>
            </Reveal>

            <RevealGroup className="grid gap-4 md:grid-cols-3">
              {sailing.la28Roadmap.map((step) => (
                <RevealItem key={step.period}>
                  <div className="relative h-full overflow-hidden rounded-[1.5rem] border border-[var(--line)] bg-[var(--surface)] p-5 backdrop-blur transition-colors duration-300 hover:border-accent/45 md:p-6">
                    <span className="text-3xl font-extrabold tracking-tight text-accent">{step.period}</span>
                    <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-accent-soft">
                      {step.phase[locale]}
                    </p>
                    <h4 className="mt-3 text-base font-bold text-ink md:text-lg">{step.title[locale]}</h4>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{step.detail[locale]}</p>
                  </div>
                </RevealItem>
              ))}
            </RevealGroup>

            <Reveal className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-[1.5rem] border border-accent/30 bg-accent/10 p-5 md:p-6">
              <div>
                <p className="text-base font-bold text-ink">
                  {locale === "fr"
                    ? "Associer votre marque à la campagne LA28"
                    : "Partner your brand with the LA28 campaign"}
                </p>
                <p className="mt-1 text-sm text-muted">
                  {locale === "fr"
                    ? "Visibilité sur voile, coque, équipements, prises de parole et contenus régate."
                    : "Visibility on sail, hull, gear, talks and race content."}
                </p>
              </div>
              <a
                href={site.sponsoringDossier}
                download
                onClick={() => track("cv_click", { from: "la28_roadmap_sponsoring" })}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-semibold text-white shadow-[0_12px_36px_var(--accent-glow)] transition hover:bg-accent-soft sm:w-auto"
              >
                {locale === "fr" ? "Télécharger le dossier sponsoring" : "Download sponsoring deck"}
                <span aria-hidden>↓</span>
              </a>
            </Reveal>
          </div>
        ) : (
          <div className="mt-12">
            <Reveal>
              <h3 className="mb-4 text-[11px] font-semibold uppercase tracking-[0.24em] text-accent-soft">
                {locale === "fr" ? "Ce que ça apporte au métier" : "What it brings to the work"}
              </h3>
            </Reveal>
            <RevealGroup className="grid gap-4 md:grid-cols-3">
              {sailing.transfers.map((item) => (
                <RevealItem key={item.title.en}>
                  <div className="h-full rounded-2xl border border-[var(--line)] bg-[var(--surface)] px-5 py-5 backdrop-blur transition-colors duration-300 hover:border-accent/35">
                    <p className="text-sm font-semibold text-accent">{item.title[locale]}</p>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{item.detail[locale]}</p>
                  </div>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
        )}
      </div>

      {/* Fullscreen Lightbox for Gallery Photos */}
      {activePhoto ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.caption[locale]}
          onClick={() => setLightboxIndex(null)}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-black/92 p-4 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex w-full max-w-5xl flex-col items-center gap-4"
          >
            <div className="relative aspect-[3/2] w-full overflow-hidden rounded-2xl border border-white/15 bg-black">
              <Image
                src={activePhoto.src}
                alt={activePhoto.alt[locale]}
                fill
                quality={100}
                sizes="95vw"
                className="object-contain"
              />
            </div>
            <div className="flex w-full items-center justify-between gap-3">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white/85">
                {activePhoto.caption[locale]}
              </p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex((i) =>
                      i === null ? 0 : (i - 1 + sailing.gallery.length) % sailing.gallery.length
                    )
                  }
                  className="rounded-full border border-white/20 bg-white/10 px-3.5 py-2 text-xs font-semibold text-white hover:bg-white/20"
                  aria-label="Previous photo"
                >
                  ←
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex((i) => (i === null ? 0 : (i + 1) % sailing.gallery.length))
                  }
                  className="rounded-full border border-white/20 bg-white/10 px-3.5 py-2 text-xs font-semibold text-white hover:bg-white/20"
                  aria-label="Next photo"
                >
                  →
                </button>
                <button
                  type="button"
                  onClick={() => setLightboxIndex(null)}
                  className="rounded-full border border-white/20 bg-white/10 px-3.5 py-2 text-xs font-semibold text-white hover:bg-white/20"
                >
                  {locale === "fr" ? "Fermer" : "Close"} ✕
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { projects } from "@/content/data";
import { Reveal, RevealGroup, RevealItem } from "@/components/system/Reveal";
import { CvButton } from "@/components/system/CvButton";

type Params = { locale: string; slug: string };

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => projects.map((p) => ({ locale, slug: p.id })));
}

function resolve(params: Params) {
  const locale = params.locale === "en" ? "en" : "fr";
  const project = projects.find((p) => p.id === params.slug);
  return { locale, project } as const;
}

export function generateMetadata({ params }: { params: Params }): Metadata {
  const { locale, project } = resolve(params);
  if (!project) return {};
  const title = `${project.title} — ${locale === "fr" ? "Étude de cas" : "Case study"} | Ilias Kharbouch`;
  const description = `${project.tagline[locale]}. ${project.impact[locale]}.`;

  return {
    title,
    description,
    alternates: {
      canonical: `/${locale}/projets/${project.id}`,
      languages: { fr: `/fr/projets/${project.id}`, en: `/en/projets/${project.id}` },
    },
    openGraph: { type: "article", title, description, url: `/${locale}/projets/${project.id}` },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default function CaseStudyPage({ params }: { params: Params }) {
  const { locale, project } = resolve(params);
  if (!project) notFound();
  setRequestLocale(locale);

  const t = (fr: string, en: string) => (locale === "fr" ? fr : en);
  const index = projects.findIndex((p) => p.id === project.id);
  const next = projects[(index + 1) % projects.length];
  const cover = project.cover ?? project.logo;
  const { caseStudy } = project;

  return (
    <article className="relative px-5 pb-24 pt-28 md:px-12 md:pt-32 lg:px-20">
      <div aria-hidden className="pointer-events-none absolute -left-24 top-10 h-[420px] w-[420px] rounded-full bg-[var(--accent-glow)] blur-[130px]" />

      <div className="relative mx-auto max-w-content">
        <Reveal>
          <Link
            href={`/${locale}#work`}
            className="inline-flex items-center gap-2 text-sm font-medium text-muted transition hover:text-accent"
          >
            <span aria-hidden>←</span> {t("Tous les projets", "All projects")}
          </Link>

          <div className="mt-8 flex flex-wrap items-center gap-2">
            <span className="rounded-full border border-[var(--line)] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-muted">
              {project.year} · {project.status === "shipped" ? t("Livré", "Shipped") : t("En cours", "Ongoing")}
            </span>
            <span className="rounded-full bg-[var(--accent-glow)] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-accent">
              {t("Étude de cas", "Case study")} {String(index + 1).padStart(2, "0")}
            </span>
          </div>

          <h1 className="mt-5 text-[clamp(2.6rem,7vw,5.2rem)] font-extrabold leading-[0.95] tracking-[-0.04em] text-ink">
            {project.title}
          </h1>
          <p className="mt-4 max-w-2xl text-lg font-medium text-ink-soft md:text-xl">{project.tagline[locale]}</p>
          <p className="mt-5 inline-flex items-start gap-2 text-base font-semibold text-accent">
            <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
            {project.impact[locale]}
          </p>
        </Reveal>

        <Reveal delay={0.1} className="mt-12">
          <div className="hero-frame relative aspect-[16/9] w-full overflow-hidden rounded-[1.75rem] bg-[#0a0a0a]">
            <Image
              src={cover}
              alt={`${project.title} — ${t("aperçu", "preview")}`}
              fill
              priority
              sizes="(max-width:1280px) 100vw, 1280px"
              unoptimized={cover.endsWith(".svg")}
              className="object-cover object-top"
            />
            <div aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
          </div>
        </Reveal>

        <div className="mt-16 grid gap-12 lg:grid-cols-[1fr_320px] lg:gap-16">
          <div className="space-y-14">
            <Reveal>
              <h2 className="text-[11px] font-semibold uppercase tracking-[0.28em] text-accent-soft">{t("Contexte", "Context")}</h2>
              <p className="mt-3 text-lg leading-relaxed text-ink-soft">{caseStudy.context[locale]}</p>
            </Reveal>

            <Reveal>
              <h2 className="text-[11px] font-semibold uppercase tracking-[0.28em] text-accent-soft">{t("Le défi", "The challenge")}</h2>
              <p className="mt-3 text-lg leading-relaxed text-ink-soft">{caseStudy.problem[locale]}</p>
            </Reveal>

            <div>
              <Reveal>
                <h2 className="text-[11px] font-semibold uppercase tracking-[0.28em] text-accent-soft">{t("Ce que j'ai construit", "What I built")}</h2>
              </Reveal>
              <RevealGroup className="mt-5 grid gap-3 sm:grid-cols-3">
                {caseStudy.solution.map((step, i) => (
                  <RevealItem key={step.en}>
                    <div className="h-full rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 backdrop-blur transition-colors hover:border-accent/35">
                      <p className="text-3xl font-extrabold text-accent">{String(i + 1).padStart(2, "0")}</p>
                      <p className="mt-3 text-sm leading-relaxed text-ink">{step[locale]}</p>
                    </div>
                  </RevealItem>
                ))}
              </RevealGroup>
            </div>

            <Reveal>
              <div className="rounded-[1.75rem] border border-accent/30 bg-[var(--surface)] p-6 shadow-[0_0_40px_var(--accent-glow)] md:p-8">
                <h2 className="text-[11px] font-semibold uppercase tracking-[0.28em] text-accent-soft">{t("Résultat", "Outcome")}</h2>
                <p className="mt-3 text-lg font-medium leading-relaxed text-ink">{caseStudy.result[locale]}</p>
              </div>
            </Reveal>
          </div>

          <Reveal className="lg:sticky lg:top-28 lg:self-start">
            <aside className="space-y-6 rounded-[1.5rem] border border-[var(--line)] bg-[var(--surface)] p-6 backdrop-blur">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-muted">{t("Rôle", "Role")}</p>
                <p className="mt-1.5 text-sm font-medium text-ink">{project.role[locale]}</p>
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-muted">Stack</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {project.tools.map((tool) => (
                    <span key={tool} className="rounded-full border border-[var(--line)] px-3 py-1 text-[11px] text-muted-2">
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
              <div className="flex flex-col gap-3">
                {project.url ? (
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-semibold text-white transition hover:bg-accent-soft"
                  >
                    {t("Voir le site", "Visit the site")} ↗
                  </a>
                ) : null}
                <CvButton locale={locale} className="justify-center" />
              </div>
            </aside>
          </Reveal>
        </div>

        <Reveal className="mt-20">
          <Link
            href={`/${locale}/projets/${next.id}`}
            className="group flex items-center justify-between gap-6 rounded-[1.75rem] border border-[var(--line)] bg-[var(--surface)] p-6 transition hover:border-accent/40 md:p-8"
          >
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-muted">{t("Projet suivant", "Next project")}</p>
              <p className="mt-2 text-2xl font-bold tracking-tight text-ink md:text-4xl">{next.title}</p>
              <p className="mt-1 text-sm text-muted">{next.tagline[locale]}</p>
            </div>
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-accent text-xl text-white transition-transform group-hover:translate-x-1">
              →
            </span>
          </Link>
        </Reveal>
      </div>
    </article>
  );
}

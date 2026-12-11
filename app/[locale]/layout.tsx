import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import { site } from "@/content/data";
import { ThemeProvider } from "@/components/system/ThemeProvider";
import { SmoothScroll } from "@/components/system/SmoothScroll";
import { Header } from "@/components/layout/Header";
import { SocialRail } from "@/components/layout/SocialRail";
import { ModeProvider } from "@/components/system/ModeProvider";
import { Intro } from "@/components/system/Intro";
import { CommandPalette } from "@/components/system/CommandPalette";
import { AskIlias } from "@/components/system/AskIlias";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

type Props = {
  children: React.ReactNode;
  params: { locale: string };
};

const seo = {
  fr: {
    title: "Ilias Kharbouch — Ingénieur Full-Stack & IA Santé | Portfolio",
    description:
      "Ilias Kharbouch, étudiant ingénieur en Génie Digital & IA en Santé (Suptech Santé). Full-Stack, CRM, machine learning et automation — et athlète ILCA 7, champion du Maroc.",
  },
  en: {
    title: "Ilias Kharbouch — Full-Stack & Health AI Engineer | Portfolio",
    description:
      "Ilias Kharbouch, engineering student in Digital Engineering & Health AI (Suptech Santé). Full-Stack, CRMs, machine learning and automation — and ILCA 7 sailor, Morocco champion.",
  },
} as const;

export function generateMetadata({ params }: { params: { locale: string } }): Metadata {
  const locale = params.locale === "en" ? "en" : "fr";
  const { title, description } = seo[locale];

  return {
    title,
    description,
    alternates: {
      canonical: `/${locale}`,
      languages: { fr: "/fr", en: "/en", "x-default": "/fr" },
    },
    openGraph: {
      type: "profile",
      url: `/${locale}`,
      siteName: site.name,
      title,
      description,
      locale: locale === "fr" ? "fr_FR" : "en_US",
      alternateLocale: locale === "fr" ? "en_US" : "fr_FR",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  url: site.url,
  image: `${site.url}${site.avatarHero}`,
  email: `mailto:${site.email}`,
  jobTitle: "Full-Stack & Health AI Engineer",
  alumniOf: { "@type": "CollegeOrUniversity", name: "Suptech Santé" },
  address: { "@type": "PostalAddress", addressLocality: "Mohammedia", addressCountry: "MA" },
  sameAs: [site.linkedin, site.github],
};

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = params;

  if (!routing.locales.includes(locale as "fr" | "en")) {
    notFound();
  }

  setRequestLocale(locale);
  const messages = await getMessages();

  return (
    <NextIntlClientProvider locale={locale} messages={messages}>
      <div lang={locale}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <Intro />
        <ThemeProvider>
          <ModeProvider>
            <SmoothScroll>
              <Header />
              <SocialRail />
              <main className="relative z-10 min-h-screen bg-bg">{children}</main>
              <CommandPalette />
              <AskIlias />
            </SmoothScroll>
          </ModeProvider>
        </ThemeProvider>
      </div>
    </NextIntlClientProvider>
  );
}

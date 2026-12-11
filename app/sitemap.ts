import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { projects, site } from "@/content/data";

export default function sitemap(): MetadataRoute.Sitemap {
  const alternatesFor = (path: string) => ({
    languages: Object.fromEntries(routing.locales.map((l) => [l, `${site.url}/${l}${path}`])),
  });

  const home = routing.locales.map((locale) => ({
    url: `${site.url}/${locale}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: locale === routing.defaultLocale ? 1 : 0.9,
    alternates: alternatesFor(""),
  }));

  const caseStudies = routing.locales.flatMap((locale) =>
    projects.map((project) => ({
      url: `${site.url}/${locale}/projets/${project.id}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.7,
      alternates: alternatesFor(`/projets/${project.id}`),
    }))
  );

  return [...home, ...caseStudies];
}

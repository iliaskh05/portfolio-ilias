import { renderOg, ogSize } from "@/lib/og";
import { projects, site } from "@/content/data";

export const size = ogSize;
export const contentType = "image/png";
export const alt = "Ilias Kharbouch — Case study";

export default function Image({ params }: { params: { locale: string; slug: string } }) {
  const locale = params.locale === "en" ? "en" : "fr";
  const project = projects.find((p) => p.id === params.slug);
  const raster = project?.cover && !project.cover.endsWith(".svg") ? project.cover : site.avatarHero;

  return renderOg({
    eyebrow: locale === "fr" ? "Étude de cas" : "Case study",
    title: project?.title ?? site.name,
    subtitle: project?.impact[locale] ?? "",
    image: raster,
  });
}

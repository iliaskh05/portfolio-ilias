import { renderOg, ogSize } from "@/lib/og";
import { site } from "@/content/data";

export const size = ogSize;
export const contentType = "image/png";
export const alt = "Ilias Kharbouch — Portfolio";

export default function Image({ params }: { params: { locale: string } }) {
  const fr = params.locale !== "en";
  return renderOg({
    eyebrow: fr ? "Ingénieur & Athlète" : "Engineer & Athlete",
    title: site.name,
    subtitle: fr
      ? "Full-Stack · IA en santé · Champion du Maroc ILCA 7"
      : "Full-Stack · Health AI · Morocco ILCA 7 champion",
    image: site.avatarHero,
  });
}

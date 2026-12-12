import { bio, competencies, education, experience, languages, projects, sailing, site } from "@/content/data";

/** Plain-text profile the assistant is allowed to answer from. */
export function buildKnowledge() {
  const projectLines = projects
    .map(
      (p) =>
        `- ${p.title} (${p.year}, ${p.status === "shipped" ? "livré" : "en cours"}) : ${p.description.fr} Rôle : ${p.role.fr}. Résultat : ${p.caseStudy.result.fr} Stack : ${p.tools.join(", ")}.${p.url ? ` Lien : ${p.url}` : ""}`
    )
    .join("\n");

  const path = [...education, ...experience]
    .map((c) => `- ${c.year.fr} — ${c.title.fr}${c.company ? ` (${c.company.fr})` : ""} : ${c.detail.fr}`)
    .join("\n");

  return `
PROFIL
Nom : ${site.name}. Localisation : ${site.location.fr}. E-mail : ${site.email}. LinkedIn : ${site.linkedin}. GitHub : ${site.github}.
${bio.fr}
Positionnement : profil orienté IA et transformation digitale (produits web, data/Python, automation, systèmes métier). Ouvert aux missions produit / IA / digital, et aux partenariats / sponsors pour son projet voile ILCA 7.

PROJETS
${projectLines}

PARCOURS
${path}

COMPÉTENCES
${competencies.map((c) => `${c.label.fr} : ${c.description.fr}`).join("\n")}

LANGUES
${languages.map((l) => `${l.label.fr} : ${l.level.fr}`).join(", ")}

VOILE
${sailing.body.fr}
Palmarès : ${sailing.proofs.map((p) => `${p.title.fr} (${p.detail.fr})`).join(" ; ")}.
`.trim();
}

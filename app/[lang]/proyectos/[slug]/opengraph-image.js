import { ogCard, OG_SIZE } from "../../../lib/ogCard";
import { getProyectoBySlug, proyectos } from "../../../data/proyectos";
import { locales } from "../../../i18n/config";
import { getTranslations } from "../../../i18n/translations";

export const size = OG_SIZE;
export const contentType = "image/png";
export const generateStaticParams = () =>
  locales.flatMap((lang) => proyectos.map((p) => ({ lang, slug: p.slug })));
export const alt = "Julián Lipari — case study";

export default async function Image({ params }) {
  const { lang, slug } = await params;
  const project = getProyectoBySlug(slug, lang);
  const tags = getTranslations(lang).tags;
  return ogCard({
    eyebrow: lang === "es" ? "Caso de estudio" : "Case study",
    title: project?.title ?? "Julián Lipari",
    subtitle: project ? project.tags.map((t) => tags[t] ?? t).join(" · ") : "",
  });
}

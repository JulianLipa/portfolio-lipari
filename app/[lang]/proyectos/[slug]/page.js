import { notFound } from "next/navigation";
import ProjectView from "../../../components/organisms/ProjectView";
import JsonLd from "../../../components/atoms/JsonLd";
import { proyectos, getProyectoBySlug } from "../../../data/proyectos";
import { locales } from "../../../i18n/config";
import { pageMetadata, projectJsonLd, seo } from "../../../lib/seo";

export const generateStaticParams = () =>
  locales.flatMap((lang) => proyectos.map((p) => ({ lang, slug: p.slug })));

export async function generateMetadata({ params }) {
  const { lang, slug } = await params;
  const meta = seo[lang]?.projects[slug];
  const project = getProyectoBySlug(slug, lang);
  if (!project) return {};
  const base = pageMetadata(lang, `/proyectos/${slug}`, {
    title: meta?.title ?? `${project.title} | Julián Lipari`,
    description: meta?.description ?? seo[lang].description,
  });
  // The social card comes from ./opengraph-image.js (1200×630, per language).
  return base;
}

export default async function ProyectoPage({ params }) {
  const { lang, slug } = await params;
  const project = getProyectoBySlug(slug, lang);
  if (!project) notFound();
  return (
    <>
      <JsonLd data={projectJsonLd(lang, project)} />
      <ProjectView slug={slug} />
    </>
  );
}

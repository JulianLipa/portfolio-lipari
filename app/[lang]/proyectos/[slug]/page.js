import { notFound } from "next/navigation";
import ProjectView from "../../../components/organisms/ProjectView";
import { proyectos, getProyectoBySlug } from "../../../data/proyectos";
import { locales } from "../../../i18n/config";
import { pageMetadata, seo } from "../../../lib/seo";

export const generateStaticParams = () =>
  locales.flatMap((lang) => proyectos.map((p) => ({ lang, slug: p.slug })));

export async function generateMetadata({ params }) {
  const { lang, slug } = await params;
  const meta = seo[lang]?.projects[slug];
  const project = getProyectoBySlug(slug, lang);
  if (!project) return {};
  return {
    ...pageMetadata(lang, `/proyectos/${slug}`, {
      title: meta?.title ?? `${project.title} | Julián Lipari`,
      description: meta?.description ?? seo[lang].description,
    }),
    openGraph: {
      ...pageMetadata(lang, `/proyectos/${slug}`, {
        title: meta?.title ?? project.title,
        description: meta?.description ?? seo[lang].description,
      }).openGraph,
      images: [{ url: project.image, alt: project.title }],
    },
  };
}

export default async function ProyectoPage({ params }) {
  const { slug } = await params;
  if (!getProyectoBySlug(slug)) notFound();
  return <ProjectView slug={slug} />;
}

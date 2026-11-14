"use client";

import { getProyectos } from "../../data/proyectos";
import { useLanguage } from "../../i18n/LanguageContext";
import { ProjectCardItem } from "./ProjectCard";

export default function OtherProjects({ currentSlug }) {
  const { t, lang } = useLanguage();
  const others = getProyectos(lang).filter((p) => p.slug !== currentSlug);
  if (others.length === 0) return null;

  return (
    <section className="flex flex-col gap-4">
      <h2 className="titulo text-xl sm:text-2xl">{t.projects.otherProjects}</h2>
      <ul className="flex flex-col sm:flex-row list-none gap-4 overflow-x-auto snap-x no-scrollbar">
        {others.map((p) => (
          <ProjectCardItem key={p.slug} {...p} />
        ))}
      </ul>
    </section>
  );
}

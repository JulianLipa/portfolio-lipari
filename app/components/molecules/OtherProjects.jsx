"use client";

import { getProyectos } from "../../data/proyectos";
import { useLanguage } from "../../i18n/LanguageContext";
import ProjectTile from "./ProjectTile";

export default function OtherProjects({ currentSlug }) {
  const { t, lang } = useLanguage();
  const others = getProyectos(lang).filter((p) => p.slug !== currentSlug);
  if (others.length === 0) return null;

  return (
    <section className="flex flex-col gap-4">
      <h2 className="titulo text-xl sm:text-2xl">{t.projects.otherProjects}</h2>
      <ul className="flex list-none flex-col gap-6">
        {others.map((p) => (
          <li key={p.slug}>
            <ProjectTile {...p} />
          </li>
        ))}
      </ul>
    </section>
  );
}

"use client";

import Link from "next/link";
import MagneticButton from "../atoms/MagneticButton";
import ProjectsButton from "../molecules/ProjectsButton";
import StoryAvatar from "../molecules/StoryAvatar";
import RollText from "../atoms/RollText";
import StackRow from "../molecules/StackRow";
import ProjectTile from "../molecules/ProjectTile";
import { getProyectos } from "../../data/proyectos";
import { useLanguage } from "../../i18n/LanguageContext";

export default function HomeView() {
  const { t, lang, localize } = useLanguage();
  const h = t.home;

  return (
    <div className="flex flex-col gap-14">
      <section className="rise flex flex-col gap-6">
        <div className="flex items-center gap-3 rounded-3xl bg-(--surface-muted) p-3 sm:gap-5 sm:p-4">
          <div className="shrink-0">
            <StoryAvatar label={h.profileLabel} intro />
          </div>
          <div className="flex min-w-0 flex-1 flex-col gap-1">
            <h1 className="titulo text-2xl leading-[1.1] sm:text-4xl">Julián Lipari</h1>
            <p className="txt text-sm text-(--azul) sm:text-base">{h.role}</p>
          </div>
        </div>
        <p className="titulo text-2xl leading-snug sm:text-3xl">{h.headline}</p>
        <StackRow />
        {h.bio.map((text) => (
          <p key={text} className="txt leading-relaxed">
            {text}
          </p>
        ))}
        <div className="flex flex-wrap items-center gap-3">
          <MagneticButton className="max-sm:w-full">
            <Link
              href={localize("/contacto")}
              className="btn-brand btn-magnet roll-host txt inline-flex h-10 items-center justify-center px-5 focus-ring max-sm:w-full"
            >
              <RollText text={h.cta} />
            </Link>
          </MagneticButton>
          <ProjectsButton label={h.myProjects} />
        </div>
      </section>

      <section id="proyectos" className="flex scroll-mt-8 flex-col gap-6">
        <h2 className="titulo text-2xl">{h.projectsTitle}</h2>
        <ul className="rise flex list-none flex-col gap-6">
          {getProyectos(lang).map((p) => (
            <li key={p.slug}>
              <ProjectTile {...p} />
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

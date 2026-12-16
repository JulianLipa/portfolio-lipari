"use client";

import { useRef } from "react";
import { ProjectCardItem } from "../molecules/ProjectCard";
import CarouselArrows from "../molecules/CarouselArrows";
import TransitionText from "../atoms/TransitionText";
import { useLanguage } from "../../i18n/LanguageContext";
import { getProyectos } from "../../data/proyectos";
import { stepItem, useScrollEdges, useSnapSettle } from "../../lib/hScroll";

// Project cards align to the start of the row.
const CARDS = { align: "start", axis: "x" };

// The projects of the home page.
//   Mobile   a plain section: every card, in one column, at its natural
//            height (no scrolling between cards).
//   Desktop  a panel (`panel-sm`: flat on mobile, a card from `sm`) with one row
//            of cards that scrolls horizontally, one card per arrow click
//            (lib/hScroll).
export default function ProjectsCarousel() {
  const { t, lang } = useLanguage();
  const proyectos = getProyectos(lang);
  const scrollRef = useRef(null);
  const { canPrev, canNext } = useScrollEdges(scrollRef, CARDS);
  useSnapSettle(scrollRef, CARDS);

  return (
    <section
      data-cursor="projects"
      className="panel-sm flex flex-col"
      aria-labelledby="proyectos-heading"
    >
      <div className="mb-4 flex items-center justify-between">
        <TransitionText
          as="h2"
          id="proyectos-heading"
          className="titulo text-[1.625rem] leading-[1.15] sm:text-3xl"
          text={t.projects.heading}
          charDelay={30}
        />

        <div className="hidden sm:block">
          <CarouselArrows
            onPrev={() => stepItem(scrollRef.current, -1, CARDS)}
            onNext={() => stepItem(scrollRef.current, 1, CARDS)}
            canPrev={canPrev}
            canNext={canNext}
            prevLabel={t.projects.prevProject}
            nextLabel={t.projects.nextProject}
          />
        </div>
      </div>

      <ul
        ref={scrollRef}
        aria-label={t.projects.listAriaLabel}
        className="flex list-none flex-col gap-4 sm:flex-row sm:snap-x sm:snap-mandatory sm:overflow-x-auto no-scrollbar rounded-t-2xl"
      >
        {proyectos.map((p) => (
          <ProjectCardItem key={p.slug} {...p} />
        ))}
      </ul>
    </section>
  );
}

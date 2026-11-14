"use client";

import IntroPanel from "./IntroPanel";
import HeroPanel from "./HeroPanel";
import ProjectsCarousel from "./ProjectsCarousel";
import SlideCarousel, { scrollChildIntoView } from "./SlideCarousel";
import { useLanguage } from "../../i18n/LanguageContext";
import { animateScroll } from "../../lib/animateScroll";

const PROJECTS_ID = "proyectos";

// CTA of the hero: glide to the projects with an ease-in-out. On mobile the
// slides sit side by side (horizontal scroll); on desktop they are stacked.
const goToProjects = () => {
  const target = document.getElementById(PROJECTS_ID);
  if (!target) return;
  if (window.matchMedia("(min-width: 640px)").matches) {
    const top =
      target.getBoundingClientRect().top + window.scrollY - 32;
    animateScroll(window, Math.max(0, top), { axis: "y", duration: 1000 });
    return;
  }
  const row = target.parentElement;
  scrollChildIntoView(row, Array.from(row.children).indexOf(target));
};

export default function HomeCarousel() {
  const { t } = useLanguage();

  return (
    <SlideCarousel
      names={t.home.slideNames}
      lockY
      desktopClassName="sm:grid sm:grid-cols-1 sm:gap-y-8"
      slides={[
        // Mobile: as tall as its content (the card and the footer card), not stretched.
        { key: "hero", node: <HeroPanel onViewProjects={goToProjects} />, className: "self-start h-fit!" },
        { key: "projects", id: PROJECTS_ID, node: <ProjectsCarousel /> },
        // On desktop the intro panel lives in AppShell so it persists across pages.
        { key: "intro", node: <IntroPanel />, className: "sm:hidden" },
      ]}
    />
  );
}

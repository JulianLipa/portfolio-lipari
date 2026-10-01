"use client";

import IntroPanel from "./IntroPanel";
import HeroPanel from "./HeroPanel";
import ProjectsCarousel from "./ProjectsCarousel";
import SlideCarousel from "./SlideCarousel";
import { useLanguage } from "../../i18n/LanguageContext";

export default function HomeCarousel() {
  const { t } = useLanguage();

  return (
    <SlideCarousel
      names={t.home.slideNames}
      desktopClassName="sm:grid sm:grid-cols-1 sm:gap-y-8"
      slides={[
        { key: "hero", node: <HeroPanel /> },
        { key: "projects", node: <ProjectsCarousel /> },
        // On desktop the intro panel lives in AppShell so it persists across pages.
        { key: "intro", node: <IntroPanel />, className: "sm:hidden" },
      ]}
    />
  );
}

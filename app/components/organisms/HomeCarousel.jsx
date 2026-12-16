"use client";

import IntroPage from "./IntroPage";
import HeroPanel from "./HeroPanel";
import ProjectsCarousel from "./ProjectsCarousel";
import SlideCarousel from "./SlideCarousel";
import HomeActions from "../molecules/HomeActions";
import { useLanguage } from "../../i18n/LanguageContext";
import { animateScroll } from "../../lib/animateScroll";

const PROJECTS_ID = "proyectos";

// CTA of the hero: glide down to the projects with an ease-in-out. On desktop
// the window scrolls; on mobile the first page is a vertical scroller (hero,
// CTA + email, projects), so that scroller does.
const goToProjects = () => {
  const target = document.getElementById(PROJECTS_ID);
  if (!target) return;
  if (window.matchMedia("(min-width: 640px)").matches) {
    const top = target.getBoundingClientRect().top + window.scrollY - 32;
    animateScroll(window, Math.max(0, top), { axis: "y", duration: 1000 });
    return;
  }
  const scroller = target.closest("[data-home-scroller]");
  if (!scroller) return;
  const pad = parseFloat(getComputedStyle(scroller).paddingTop) || 0;
  const top =
    target.getBoundingClientRect().top -
    scroller.getBoundingClientRect().top +
    scroller.scrollTop -
    pad;
  animateScroll(scroller, Math.max(0, Math.round(top)), {
    axis: "y",
    duration: 1000,
  });
};

// Mobile: two pages side by side. Page 1 is a vertical scroll: the hero card
// (with the email and the CTA inside), the projects section, the "Charlemos" and
// "Sobre mí" buttons, then the hero's footer card. Page 2 (swipe right) is "about me".
// Desktop: the hero card (with the CTA and email inside) and the projects
// panel stacked; the intro panel lives in AppShell.
export default function HomeCarousel() {
  const { t } = useLanguage();

  const main = (
    // -m-6 / p-6: room for the cards' shadows, which the scroller would clip.
    <div
      data-home-scroller=""
      className="-m-6 min-h-0 overflow-y-auto p-6 no-scrollbar max-sm:mb-0 max-sm:pb-8 max-sm:[-webkit-mask-image:linear-gradient(to_bottom,transparent,#000_1.5rem)] max-sm:[mask-image:linear-gradient(to_bottom,transparent,#000_1.5rem)] sm:m-0 sm:overflow-visible sm:p-0"
    >
      {/* One container, one gap: every panel and section below is a direct child. */}
      <div className="flex flex-col gap-8">
        <HeroPanel onViewProjects={goToProjects} />
        <div id={PROJECTS_ID}>
          <ProjectsCarousel />
        </div>
        {/* Mobile only; the footer card is ordered after it (order-last). */}
        <HomeActions />
      </div>
    </div>
  );

  return (
    <SlideCarousel
      names={t.home.mobileSlideNames}
      lockY
      reportsHeader
      desktopClassName="sm:grid sm:grid-cols-1 sm:gap-y-8"
      slides={[
        { key: "main", node: main },
        // On desktop the intro panel lives in AppShell so it persists across pages.
        { key: "intro", node: <IntroPage />, className: "sm:hidden max-sm:h-full!" },
      ]}
    />
  );
}

"use client";

import RollText from "../atoms/RollText";
import { useLanguage } from "../../i18n/LanguageContext";

// Hero CTA: invites to the projects and glides there (see HomeCarousel). Used
// inside the hero card on desktop and in the fixed bottom bar on mobile.
export default function ViewProjectsButton({ onClick }) {
  const { t } = useLanguage();
  return (
    <button
      data-cursor="see-projects"
      type="button"
      onClick={onClick}
      className="roll-host txt group inline-flex h-10 cursor-pointer items-center justify-center gap-2 rounded-full border border-(--negro) bg-(--negro) px-4 text-(--surface) focus-ring max-sm:flex max-sm:w-full max-sm:justify-center"
    >
      <RollText text={t.intro.viewProjects} />
      {/* The projects are below the hero, on both mobile and desktop. */}
      <span
        aria-hidden="true"
        className="transition-transform duration-300 group-hover:translate-y-0.5"
      >
        ↓
      </span>
    </button>
  );
}

"use client";

import { useId } from "react";
import Link from "next/link";
import RollText from "../atoms/RollText";
import { useLanguage } from "../../i18n/LanguageContext";

// Closing call to action at the end of every project: the visitor has just
// seen the work, so this is where "tell me about your project" belongs.
export default function ProjectCta() {
  const { t, localize } = useLanguage();
  const titleId = useId();
  return (
    <section
      aria-labelledby={titleId}
      className="flex flex-col items-start gap-3 rounded-2xl border border-(--gris) p-5"
    >
      <h2 id={titleId} className="titulo text-xl sm:text-2xl">
        {t.projects.ctaTitle}
      </h2>
      <p className="txt">{t.projects.ctaText}</p>
      <Link
        data-cursor="cta"
        href={localize("/contacto")}
        className="roll-host txt rounded-full border border-(--negro) bg-(--negro) px-4 py-2 text-(--surface) focus-ring"
      >
        <RollText text={t.intro.workTogether} />
      </Link>
    </section>
  );
}

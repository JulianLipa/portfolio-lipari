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
      className="flex flex-col items-start gap-3 max-sm:items-stretch"
    >
      <h2 id={titleId} className="titulo text-xl sm:text-2xl">
        {t.projects.ctaTitle}
      </h2>
      <p className="txt">{t.projects.ctaText}</p>
      <Link
        data-cursor="cta"
        href={localize("/contacto")}
        className="roll-host txt rounded-full border border-(--azul) bg-(--azul) inline-flex h-10 items-center justify-center px-4 text-white focus-ring max-sm:flex max-sm:w-full max-sm:justify-center max-sm:text-center"
      >
        <RollText text={t.intro.workTogether} />
      </Link>
    </section>
  );
}

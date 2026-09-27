"use client";

import Image from "next/image";
import TransitionText from "../atoms/TransitionText";
import { useLanguage } from "../../i18n/LanguageContext";

export default function ProjectCard({ title, tags, image }) {
  const { t } = useLanguage();
  const displayTags = tags.map((tag) => t.tags[tag] ?? tag);

  return (
    <article className="w-full h-full bg-white rounded-2xl border border-(--gris)">
      <div className="relative w-full aspect-video rounded-t-2xl overflow-hidden bg-gray-200">
        <Image
          src={image}
          alt={t.projects.imageAlt(title)}
          fill
          className="object-cover"
        />
      </div>

      <div className="p-4 flex flex-col gap-1">
        <h3 className="titulo text-xl">{title}</h3>
        <TransitionText
          as="p"
          className="txt text-[.85em] text-(--gris)"
          text={displayTags.join(" · ")}
          charDelay={6}
        />
      </div>
    </article>
  );
}

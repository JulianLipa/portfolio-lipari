"use client";

import Image from "next/image";
import { skel } from "../../lib/skel";
import Link from "next/link";
import TransitionText from "../atoms/TransitionText";
import LinkPending from "../atoms/LinkPending";
import { useLanguage } from "../../i18n/LanguageContext";

export default function ProjectCard({ slug, title, tags, image, imageAlt }) {
  const { t, localize } = useLanguage();
  const displayTags = tags.map((tag) => t.tags[tag] ?? tag);

  return (
    <Link
      data-cursor="card"
      href={localize(`/proyectos/${slug}`)}
      className="relative block w-full h-full overflow-hidden bg-(--surface) rounded-2xl border border-(--gris) sm:transition-colors sm:duration-300 sm:hover:border-(--negro)"
    >
      <article className="w-full h-full">
        <div className="relative w-full aspect-video overflow-hidden bg-(--surface-muted)">
          <Image
            src={image}
            alt={imageAlt ?? t.projects.imageAlt(title)}
            fill
            sizes="(min-width: 640px) 30vw, 100vw"
            className="img-skel object-cover"
            {...skel}
          />
        </div>

        <div className="p-4 flex flex-col gap-1">
          <h3 className="titulo text-xl">{title}</h3>
          <TransitionText
            as="p"
            className="txt text-[.85em] text-(--suave)"
            text={displayTags.join(" / ")}
            charDelay={6}
          />
        </div>
      </article>
      <LinkPending overlay />
    </Link>
  );
}

// List item that sizes the card: full width on mobile, 60% of the row from
// `sm`, so the next card peeks in. Shared by the home carousel and "Otros proyectos".
export function ProjectCardItem(props) {
  return (
    <li className="w-full shrink-0 snap-start sm:w-[60%]">
      <ProjectCard {...props} />
    </li>
  );
}

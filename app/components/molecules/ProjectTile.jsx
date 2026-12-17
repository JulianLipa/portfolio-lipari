"use client";

import Image from "next/image";
import Link from "next/link";
import LinkPending from "../atoms/LinkPending";
import { skel } from "../../lib/skel";
import { useLanguage } from "../../i18n/LanguageContext";

// Image-only card: title and chips appear on hover or keyboard focus. On touch
// screens, with no hover, they sit under the image (see .tile-info).
export default function ProjectTile({ slug, title, tags, image, imageAlt }) {
  const { t, localize } = useLanguage();

  return (
    <Link
      href={localize(`/proyectos/${slug}`)}
      className="tile relative block rounded-2xl focus-ring"
    >
      <div className="tile-media relative aspect-video w-full overflow-hidden rounded-2xl bg-(--surface-muted)">
        <Image
          src={image}
          alt={imageAlt ?? t.projects.imageAlt(title)}
          fill
          sizes="(min-width: 640px) 40rem, 100vw"
          className="img-skel object-cover"
          {...skel}
        />
      </div>
      <div className="tile-info">
        <h3 className="titulo text-2xl">{title}</h3>
        <ul className="txt flex list-none flex-wrap gap-2 text-xs">
          {tags.map((tag) => (
            <li key={tag} className="tile-chip">
              {t.tags[tag] ?? tag}
            </li>
          ))}
        </ul>
      </div>
      <LinkPending overlay />
    </Link>
  );
}

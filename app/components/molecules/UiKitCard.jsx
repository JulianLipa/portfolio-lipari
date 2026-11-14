"use client";

import RollText from "../atoms/RollText";
import { skel } from "../../lib/skel";
import { useState } from "react";
import Image from "next/image";
import { useLanguage } from "../../i18n/LanguageContext";

// A UI kit component group: preview, title and a "UI Kit" chip. Opens the
// matching section of the live UI kit in a new tab.
export default function UiKitCard({ title, image, href, alt }) {
  const { t } = useLanguage();
  const [failed, setFailed] = useState(false);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t.projects.openUiKitSection(title)}
      className="group roll-host flex h-full w-full flex-col overflow-hidden rounded-2xl border border-(--gris) bg-(--surface) focus-ring sm:transition-colors sm:duration-300 sm:hover:border-(--negro)"
    >
      <div className="relative aspect-4/3 w-full bg-(--surface-muted)">
        {!failed && (
          <Image
            src={image}
            alt={alt ?? t.projects.uiKitImageAlt(title)}
            fill
            sizes="(min-width: 640px) 25vw, 100vw"
            className="img-skel object-cover"
            {...skel}
            onError={() => setFailed(true)}
          />
        )}
      </div>

      <div className="flex items-center justify-between gap-2 p-4">
        <h4 className="titulo text-lg">{title}</h4>
        <span className="txt shrink-0 rounded-full border border-(--gris) px-2 py-0.5 text-xs font-semibold tracking-wide sm:transition-colors sm:duration-300 sm:group-hover:border-(--negro)">
          <RollText text={t.projects.uiKit} />
        </span>
      </div>
    </a>
  );
}

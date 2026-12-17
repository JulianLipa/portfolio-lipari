"use client";

import Image from "next/image";
import { useLanguage } from "../../i18n/LanguageContext";

// These ship their own tile and fill the whole box.
const FULL_BLEED = new Set(["adobe", "github", "nextjs", "tailwind", "javascript", "typescript"]);

const GROUPS = [
  { id: "design", icons: ["figma", "adobe"] },
  { id: "code", icons: ["javascript", "typescript", "react", "nextjs", "tailwind", "mongodb"] },
  { id: "workflow", icons: ["claude", "visual", "github", "vercel"] },
];

// Position of each icon across all groups, so they keep popping in one after another.
const ORDER = GROUPS.flatMap((group) => group.icons);

// The whole toolset at once, by kind of tool; each name shows on hover or focus.
export default function StackRow() {
  const { t } = useLanguage();
  return (
    <div
      role="group"
      className="flex flex-wrap gap-x-8 gap-y-4"
      aria-label={t.hero.toolsAriaLabel}
    >
      {GROUPS.map((group) => (
        <div key={group.id} className="flex flex-col gap-2">
          <p id={`stack-${group.id}`} className="txt text-xs uppercase tracking-wide text-(--azul)">
            {t.hero.toolGroups[group.id]}
          </p>
          <ul className="flex list-none flex-wrap gap-3" aria-labelledby={`stack-${group.id}`}>
            {group.icons.map((icon) => {
              const label = t.techIcons[icon] ?? icon;
              return (
                <li key={icon} tabIndex={0} style={{ animationDelay: `${350 + ORDER.indexOf(icon) * 80}ms` }} className="stack-pop group relative rounded-xl focus-ring">
                  <span className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl bg-white shadow-[0_2px_20px_rgba(0,0,0,0.2)] transition-transform duration-200 group-hover:-translate-y-0.5">
                    <Image
                      src={`/icons/tech/${icon}.svg`}
                      alt={label}
                      width={40}
                      height={40}
                      className={FULL_BLEED.has(icon) ? `h-full w-full object-cover ${icon === "adobe" ? "scale-[1.08]" : ""}` : `object-contain ${icon === "vercel" ? "h-[22px] w-[22px]" : "h-[26px] w-[26px]"}`}
                    />
                  </span>
                  <span
                    aria-hidden="true"
                    className="txt pointer-events-none absolute left-1/2 top-full z-10 mt-2 -translate-x-1/2 whitespace-nowrap rounded-md bg-(--azul) px-2 py-1 text-xs text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100"
                  >
                    {label}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </div>
  );
}

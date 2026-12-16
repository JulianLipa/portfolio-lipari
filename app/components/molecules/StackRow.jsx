"use client";

import Image from "next/image";
import { useLanguage } from "../../i18n/LanguageContext";

// These ship their own tile and fill the whole box.
const FULL_BLEED = new Set(["adobe", "github", "nextjs", "tailwind", "javascript"]);

const ICONS = [
  "figma",
  "adobe",
  "claude",
  "visual",
  "javascript",
  "react",
  "nextjs",
  "tailwind",
  "mongodb",
  "github",
  "vercel",
];

// The whole toolset at once; the name of each app shows on hover or focus.
export default function StackRow() {
  const { t } = useLanguage();
  return (
    <ul
      className="flex list-none flex-wrap gap-3"
      aria-label={t.hero.toolsAriaLabel}
    >
      {ICONS.map((icon, i) => {
        const label = t.techIcons[icon] ?? icon;
        return (
          <li key={icon} tabIndex={0} style={{ animationDelay: `${350 + i * 80}ms` }} className="stack-pop group relative rounded-xl focus-ring">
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
  );
}

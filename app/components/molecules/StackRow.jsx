"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useLanguage } from "../../i18n/LanguageContext";
import { useReducedMotion } from "../../lib/useReducedMotion";

// These ship their own tile and fill the whole box.
const FULL_BLEED = new Set(["adobe", "github", "nextjs", "tailwind", "javascript", "typescript", "mobbin"]);

// One group per kind of tool: workflow, design and code.
const GROUPS = [
  ["claude", "visual", "github", "vercel"],
  ["figma", "adobe", "pinterest", "mobbin"],
  ["javascript", "typescript", "react", "nextjs", "tailwind", "mongodb"],
];
const HOLD_MS = 3200;
const LEAVE_MS = 600;

// The groups take turns in one row. Hover or focus shows a name and holds the
// current group. Reduced motion gets every icon at once.
export default function StackRow() {
  const { t } = useLanguage();
  const reducedMotion = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (reducedMotion || paused) return;
    const id = setTimeout(
      () => {
        if (leaving) setIndex((i) => (i + 1) % GROUPS.length);
        setLeaving(!leaving);
      },
      leaving ? LEAVE_MS : HOLD_MS,
    );
    return () => clearTimeout(id);
  }, [leaving, paused, reducedMotion]);

  const icons = reducedMotion ? GROUPS.flat() : GROUPS[index];

  return (
    <div
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {/* The whole set for screen readers and search engines. */}
      <p className="sr-only">{GROUPS.flat().map((icon) => t.techIcons[icon] ?? icon).join(", ")}</p>
      <ul className="flex min-h-10 list-none flex-wrap gap-3" aria-label={t.hero.toolsAriaLabel}>
        {icons.map((icon, i) => {
          const label = t.techIcons[icon] ?? icon;
          return (
            <li key={icon} tabIndex={0} style={{ animationDelay: `${i * 60}ms` }} className={`${leaving && !reducedMotion ? "stack-out" : "stack-pop"} group relative rounded-xl focus-ring`}>
              <span className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl bg-white shadow-[0_2px_20px_rgba(0,0,0,0.2)] transition-transform duration-200 group-hover:-translate-y-0.5">
                <Image
                  src={`/icons/tech/${icon}.svg`}
                  alt={label}
                  width={40}
                  height={40}
                  loading="eager"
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
  );
}

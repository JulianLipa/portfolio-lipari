"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Tooltip from "../atoms/Tooltip";
import { useLanguage } from "../../i18n/LanguageContext";

const defaultIcons = [
  "figma",
  "visual",
  "claude",
  "adobe",
  "github",
  "vercel",
  "nextjs",
  "mongodb",
  "tailwind",
  "javascript",
  "react",
];

const ICON_FILES = {
  figma: "figma.svg",
  visual: "visual.svg",
  claude: "claude.svg",
  adobe: "adobe.svg",
  github: "github.svg",
  vercel: "vercel.svg",
  nextjs: "nextjs.svg",
  mongodb: "mongodb.svg",
  tailwind: "tailwind.svg",
  javascript: "javascript.svg",
  react: "react.svg",
};

// Icons that already ship their own tile/background fill the whole 40px box.
const FULL_BLEED = new Set([
  "adobe",
  "github",
  "nextjs",
  "tailwind",
  "javascript",
]);

const GROUP_SIZE = 5;
const INTERVAL_MS = 2800;

// Splits into the fewest groups of at most `size`, spread evenly so none ends up alone.
const chunk = (arr, size) => {
  const count = Math.ceil(arr.length / size);
  const base = Math.floor(arr.length / count);
  const extra = arr.length % count;
  const groups = [];
  let start = 0;
  for (let i = 0; i < count; i++) {
    const len = base + (i < extra ? 1 : 0);
    groups.push(arr.slice(start, start + len));
    start += len;
  }
  return groups;
};

export default function TechStack({ icons = defaultIcons }) {
  const { t } = useLanguage();
  const groups = chunk(icons, GROUP_SIZE);
  const [groupIndex, setGroupIndex] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(query.matches);
    const handleChange = (e) => setReducedMotion(e.matches);
    query.addEventListener("change", handleChange);
    return () => query.removeEventListener("change", handleChange);
  }, []);

  useEffect(() => {
    if (reducedMotion || groups.length <= 1) return;
    const id = setInterval(() => {
      setGroupIndex((prev) => (prev + 1) % groups.length);
    }, INTERVAL_MS);
    return () => clearInterval(id);
  }, [groups.length, reducedMotion]);

  const activeGroup = reducedMotion ? groups[0] : groups[groupIndex];

  return (
    <>
      <span className="sr-only">
        {icons.map((icon) => t.techIcons[icon] ?? icon).join(", ")}
      </span>

      <ul
        className="flex gap-2"
        aria-label={t.hero.toolsAriaLabel}
        aria-hidden={reducedMotion ? undefined : "true"}
      >
        {activeGroup.map((icon, index) => {
          const label = t.techIcons[icon] ?? icon;
          return (
            <li
              key={`${groupIndex}-${icon}`}
              className={reducedMotion ? "" : "animate-char-sweep"}
              style={
                reducedMotion
                  ? undefined
                  : { animationDelay: `${index * 70}ms` }
              }
            >
              <Tooltip label={label}>
                <span role="img" aria-label={label} tabIndex={-1}>
                  <span className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl bg-white shadow-[0_2px_20px_rgba(0,0,0,0.2)]">
                    <Image
                      src={`/icons/tech/${ICON_FILES[icon] ?? `${icon}.svg`}`}
                      alt={t.techIconAlt(label)}
                      width={40}
                      height={40}
                      loading="eager"
                      className={
                        FULL_BLEED.has(icon)
                          ? `h-full w-full object-cover ${icon === "adobe" ? "scale-[1.08]" : ""}`
                          : `object-contain ${icon === "vercel" ? "h-[22px] w-[22px]" : "h-[26px] w-[26px]"}`
                      }
                    />
                  </span>
                </span>
              </Tooltip>
            </li>
          );
        })}
      </ul>
    </>
  );
}

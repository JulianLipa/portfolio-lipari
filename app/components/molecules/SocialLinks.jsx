"use client";

import Tooltip from "../atoms/Tooltip";
import { SOCIAL_LINKS } from "../../lib/socials";

// Profile URLs: replace the handles with the real ones.
const SOCIALS = [
  {
    name: "Instagram",
    href: "https://www.instagram.com/julian.lipari",
    icon: (
      <>
        <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.2" cy="6.8" r="0.6" fill="currentColor" />
      </>
    ),
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/julianlipari",
    icon: (
      <>
        <path d="M6 10v8M6 6.5v.01M10.5 18v-8M10.5 13a3 3 0 0 1 6 0v5" />
        <rect x="3" y="3" width="18" height="18" rx="4" />
      </>
    ),
  },
  {
    name: "Twitter",
    href: "https://twitter.com/julianlipari",
    icon: <path d="M4 4l16 16M20 4L4 20" />,
  },
  {
    name: "Behance",
    href: "https://www.behance.net/julianlipari",
    icon: (
      <path d="M3 6h5a2.5 2.5 0 0 1 0 5H3zM3 11h6a2.5 2.5 0 0 1 0 5H3zM3 6v10M15 7h5M21 14.5h-6.5a2.75 2.75 0 1 0 .6 2.5" />
    ),
  },
  {
    name: "GitHub",
    href: "https://github.com/JulianLipa",
    filled: true,
    icon: (
      <path d="M20 8.5c-6.35 0-11.5 5.15-11.5 11.5 0 5.08 3.29 9.39 7.86 10.91.575.106.786-.25.786-.554 0-.274-.01-1.002-.016-1.967-3.2.695-3.876-1.542-3.876-1.542-.523-1.33-1.277-1.684-1.277-1.684-1.044-.714.079-.7.079-.7 1.154.081 1.762 1.185 1.762 1.185 1.026 1.758 2.693 1.25 3.35.956.104-.744.402-1.25.731-1.538-2.555-.29-5.243-1.278-5.243-5.688 0-1.257.449-2.285 1.184-3.09-.119-.29-.513-1.462.112-3.048 0 0 .966-.309 3.164 1.18a10.99 10.99 0 0 1 2.879-.387c.977.004 1.962.132 2.88.387 2.196-1.489 3.16-1.18 3.16-1.18.627 1.586.233 2.758.114 3.048.737.805 1.183 1.833 1.183 3.09 0 4.42-2.693 5.394-5.257 5.679.413.356.781 1.058.781 2.132 0 1.539-.014 2.78-.014 3.157 0 .307.208.665.792.552C28.213 29.383 31.5 25.075 31.5 20c0-6.35-5.15-11.5-11.5-11.5Z" />
    ),
  },
];

// `listed`: only the profiles the rest of the site shows (lib/socials).
export default function SocialLinks({ listed = false }) {
  const shown = listed ? SOCIALS.filter((s) => SOCIAL_LINKS.some((l) => l.name === s.name && l.href)) : SOCIALS;
  return (
    <ul className="flex flex-wrap gap-2 list-none">
      {shown.map(({ name, href, icon, filled }) => (
        <li key={name}>
          <Tooltip label={name}>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={name}
              className="flex items-center justify-center h-10 w-10 rounded-full border border-(--gris) text-(--negro) transition-all duration-300 ease-out sm:hover:border-(--negro) focus-ring"
            >
              <svg
                width="16"
                height="16"
                viewBox={filled ? "8 8 24 24" : "0 0 24 24"}
                fill={filled ? "currentColor" : "none"}
                stroke={filled ? "none" : "currentColor"}
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                focusable="false"
              >
                {icon}
              </svg>
            </a>
          </Tooltip>
        </li>
      ))}
    </ul>
  );
}

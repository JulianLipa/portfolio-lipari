"use client";

import Image from "next/image";
import Tooltip from "../atoms/Tooltip";
import { useLanguage } from "../../i18n/LanguageContext";

const defaultIcons = ["figma", "visual", "claude", "adobe"];

export default function TechStack({ icons = defaultIcons }) {
  const { t } = useLanguage();

  return (
    <ul className="flex gap-2" aria-label={t.hero.toolsAriaLabel}>
      {icons.map((icon, index) => {
        const label = t.techIcons[icon] ?? icon;
        return (
          <li key={index}>
            <Tooltip label={label}>
              <span role="img" aria-label={label} tabIndex={0}>
                <Image
                  src={`/icons/${icon}.png`}
                  alt=""
                  aria-hidden="true"
                  width={40}
                  height={40}
                  className="shadow-[0_2px_20px_rgba(0,0,0,0.2)] rounded-xl"
                />
              </span>
            </Tooltip>
          </li>
        );
      })}
    </ul>
  );
}

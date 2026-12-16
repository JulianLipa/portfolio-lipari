"use client";

import { useTheme } from "../../theme/ThemeContext";
import { useLanguage } from "../../i18n/LanguageContext";
import Tooltip from "./Tooltip";
import SunIcon from "./SunIcon";
import MoonIcon from "./MoonIcon";

export default function ThemeSwitcher() {
  const { theme, toggleTheme } = useTheme();
  const { t } = useLanguage();
  const label = theme === "dark" ? t.theme.switchToLight : t.theme.switchToDark;

  const dark = theme === "dark";
  const iconClass =
    "absolute inset-0 flex items-center justify-center transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]";
  const shown = "opacity-100 rotate-0 scale-100";
  const hidden = "opacity-0 rotate-90 scale-50";
  const hiddenMoon = "opacity-0 -rotate-90 scale-50";

  return (
    <Tooltip label={label}>
      <button
        type="button"
        onClick={toggleTheme}
        aria-label={label}
        className="txt flex items-center justify-center h-10 w-10 rounded-full border border-(--gris) text-(--negro) transition-all duration-300 ease-out sm:hover:border-(--negro) focus-ring"
      >
        <span className="relative block w-4 h-4">
          <span className={`${iconClass} ${dark ? shown : hidden}`}>
            <SunIcon />
          </span>
          <span className={`${iconClass} ${dark ? hiddenMoon : shown}`}>
            <MoonIcon />
          </span>
        </span>
      </button>
    </Tooltip>
  );
}

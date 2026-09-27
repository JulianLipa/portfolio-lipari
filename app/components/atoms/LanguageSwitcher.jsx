"use client";

import { useLanguage } from "../../i18n/LanguageContext";
import Tooltip from "./Tooltip";

export default function LanguageSwitcher() {
  const { lang, toggleLang, t } = useLanguage();

  return (
    <Tooltip label={t.intro.switchToLabel}>
      <button
        type="button"
        onClick={toggleLang}
        aria-label={t.intro.switchToLabel}
        className="txt flex items-center gap-1 rounded-full border border-(--gris) px-3 py-1 text-xs font-semibold tracking-wide text-(--negro) transition-all duration-300 ease-out hover:border-(--negro) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--negro) focus-visible:ring-offset-2"
      >
        <span className={lang === "es" ? "text-(--azul)" : "text-(--gris)"}>
          ES
        </span>
        <span aria-hidden="true">/</span>
        <span className={lang === "en" ? "text-(--azul)" : "text-(--gris)"}>
          EN
        </span>
      </button>
    </Tooltip>
  );
}

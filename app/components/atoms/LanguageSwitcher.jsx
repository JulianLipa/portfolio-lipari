"use client";

import { useLanguage } from "../../i18n/LanguageContext";
import Tooltip from "./Tooltip";
import RollText from "./RollText";

export default function LanguageSwitcher() {
  const { lang, toggleLang, t } = useLanguage();

  const langClass =
    "inline-block transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]";
  const active = "text-(--azul)";
  const inactive = "text-(--suave)";

  return (
    <Tooltip label={t.intro.switchToLabel}>
      <button
        type="button"
      data-tip="language"
        onClick={toggleLang}
        aria-label={t.intro.switchToLabel}
        className="roll-host txt flex items-center gap-1 rounded-full border border-(--gris) h-10 max-sm:h-12 px-3 text-xs font-semibold sm:px-4 tracking-wide text-(--negro) transition-all duration-300 ease-out sm:hover:border-(--negro) focus-ring"
      >
        <span className={`${langClass} ${lang === "es" ? active : inactive}`}>
          <RollText text="ES" />
        </span>
        <span aria-hidden="true">/</span>
        <span className={`${langClass} ${lang === "en" ? active : inactive}`}>
          <RollText text="EN" charDelay={18} />
        </span>
      </button>
    </Tooltip>
  );
}

"use client";

import Link from "next/link";
import LanguageSwitcher from "../atoms/LanguageSwitcher";
import ThemeSwitcher from "../atoms/ThemeSwitcher";
import { useLanguage } from "../../i18n/LanguageContext";

export default function MobileHeader({
  center,
  onHome,
  homeHref,
  homeVisible = true,
}) {
  const { t } = useLanguage();

  const homeSharedProps = {
    "aria-label": t.home.goHome,
    "aria-hidden": !homeVisible,
    tabIndex: homeVisible ? 0 : -1,
    className: `w-8 h-8 flex items-center justify-center shrink-0 transition-opacity duration-300 ease-out ${
      homeVisible ? "opacity-100" : "opacity-0 pointer-events-none"
    }`,
  };

  return (
    <div className="flex sm:hidden items-center justify-between gap-2 mb-4 shrink-0 z-100">
      {homeHref ? (
        <Link href={homeHref} {...homeSharedProps}>
          <img src="/brand/icon.svg" alt="" className="w-5 h-5" />
        </Link>
      ) : (
        <button type="button" onClick={onHome} {...homeSharedProps}>
          <img src="/brand/icon.svg" alt="" className="w-5 h-5" />
        </button>
      )}

      {/* Absolutely centered so it sits mid-screen regardless of the side controls' widths. */}
      <div className="absolute left-1/2 -translate-x-1/2 flex justify-center">
        {center}
      </div>

      <div className="flex items-center gap-2 shrink-0">
        <ThemeSwitcher />
        <LanguageSwitcher />
      </div>
    </div>
  );
}

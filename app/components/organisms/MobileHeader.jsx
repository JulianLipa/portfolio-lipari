"use client";

import { useState } from "react";
import Link from "next/link";
import IconButton from "../atoms/IconButton";
import LanguageSwitcher from "../atoms/LanguageSwitcher";
import ThemeSwitcher from "../atoms/ThemeSwitcher";
import { useLanguage } from "../../i18n/LanguageContext";

export default function MobileHeader({
  onHome,
  homeHref,
  homeVisible = true,
}) {
  const { t } = useLanguage();
  // The theme and language switchers hide behind a + button.
  const [open, setOpen] = useState(false);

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
          <img src="/brand/icon.svg" alt={t.intro.logoAlt} className="w-5 h-5" />
        </Link>
      ) : (
        <button type="button" onClick={onHome} {...homeSharedProps}>
          <img src="/brand/icon.svg" alt={t.intro.logoAlt} className="w-5 h-5" />
        </button>
      )}

      <div className="flex items-center shrink-0">
        {/* Width opens from 0 and each button slides in with a small stagger. */}
        <div
          id="mobile-header-options"
          inert={!open}
          className={`grid transition-[grid-template-columns] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            open ? "grid-cols-[1fr]" : "grid-cols-[0fr]"
          }`}
        >
          <div className="flex min-w-0 items-center gap-2 overflow-hidden py-1 pl-1">
            {[<ThemeSwitcher key="theme" />, <LanguageSwitcher key="lang" />].map(
              (node, i) => (
                <span
                  key={i}
                  className={`block transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                    open
                      ? "translate-x-0 opacity-100"
                      : "translate-x-6 opacity-0"
                  }`}
                  style={{ transitionDelay: open ? `${i * 70}ms` : "0ms" }}
                >
                  {node}
                </span>
              ),
            )}
          </div>
        </div>

        <span className="ml-2 block">
          <IconButton
            label={open ? t.menu.close : t.menu.open}
            onClick={() => setOpen((o) => !o)}
            active={open}
            aria-expanded={open}
            aria-controls="mobile-header-options"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
              focusable="false"
              className={`transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                open ? "rotate-45" : ""
              }`}
            >
              <path d="M12 5v14M5 12h14" />
            </svg>
          </IconButton>
        </span>
      </div>
    </div>
  );
}

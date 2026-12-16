"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import IconButton from "../atoms/IconButton";
import LinkPending from "../atoms/LinkPending";
import LanguageSwitcher from "../atoms/LanguageSwitcher";
import ThemeSwitcher from "../atoms/ThemeSwitcher";
import { useLanguage } from "../../i18n/LanguageContext";
import { splitLocale } from "../../i18n/config";
import { useHomeHeader } from "../../lib/homeHeaderStore";

// Dot sizes (see STYLES.md → Paginadores): active w-6 (24px), others w-3 (12px),
// gap-1.5 (6px). Used to centre the active dot without measuring the DOM.
const DOT = 12;
const DOT_ACTIVE = 24;
const DOT_GAP = 6;

// The pager of the page's carousel, centred in the header bar. It has ONE fixed
// width (w-40, never more than what is left between the logo and the menu
// button), whatever the number of pages. If the dots do
// not fit, the dots glide inside it so the active one stays centred. It steps
// aside while the menu is open.
function HeaderPager({ pager, hidden }) {
  const { t } = useLanguage();
  const viewRef = useRef(null);
  const trackRef = useRef(null);
  const n = pager.names.length;

  useEffect(() => {
    const place = () => {
      const view = viewRef.current;
      const track = trackRef.current;
      if (!view || !track) return;
      const total = (n - 1) * DOT + DOT_ACTIVE + (n - 1) * DOT_GAP;
      const before =
        pager.active * (DOT + DOT_GAP) + DOT_ACTIVE / 2; // centre of the active dot
      const max = Math.max(0, total - view.clientWidth);
      // Fits: centred and still. Overflows: centre the active dot, clamped.
      const shift = total <= view.clientWidth ? 0 : Math.min(Math.max(before - view.clientWidth / 2, 0), max);
      track.style.transform = `translateX(${-shift}px)`;
    };
    place();
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [pager.active, n]);

  return (
    <div
      role="tablist"
      aria-label={t.home.carouselAriaLabel}
      inert={hidden}
      className={`absolute left-1/2 top-1/2 w-40 max-w-[calc(100%-7rem)] -translate-x-1/2 -translate-y-1/2 py-3 transition-opacity duration-300 ${
        hidden ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <div ref={viewRef} className="mx-4 flex justify-center overflow-hidden">
        <div
          ref={trackRef}
          className="flex w-max shrink-0 items-center gap-1.5 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
        >
          {pager.names.map((name, i) => (
            <button
              key={name}
              type="button"
              role="tab"
              aria-selected={pager.active === i}
              aria-label={t.home.goToSlide(name)}
              onClick={() => pager.go(i)}
              className={`h-1 rounded-full transition-all duration-300 ${
                pager.active === i ? "w-6 bg-(--negro)" : "w-3 bg-(--gris)"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

// Lives in AppShell, so it stays on screen while the pages change under it.
// Home: the logo button appears after the first slide and scrolls back to it.
// Any other page: the logo is a link home (dimmed while the navigation runs).
export default function MobileHeader() {
  const { t, localize } = useLanguage();
  const { path } = splitLocale(usePathname());
  const isHome = path === "/" || path === "";
  const { active, goFirst, pager } = useHomeHeader();
  const homeVisible = isHome ? active !== 0 : true;
  const homeHref = isHome ? null : localize("/");
  const onHome = () => goFirst?.();
  // The theme and language switchers hide behind a + button.
  const [open, setOpen] = useState(false);

  const homeSharedProps = {
    "aria-label": t.home.goHome,
    "aria-hidden": !homeVisible,
    tabIndex: homeVisible ? 0 : -1,
    className: `h-10 w-10 flex items-center justify-center shrink-0 transition-opacity duration-300 ease-out ${
      homeVisible ? "opacity-100" : "opacity-0 pointer-events-none"
    }`,
  };

  // The header is a bar: a surface-coloured pill whose 8px padding holds the
  // logo, the pager and the menu.
  return (
    <div className="relative flex sm:hidden items-center justify-between gap-2 shrink-0 z-100 rounded-full bg-(--surface) p-2 shadow-[0_0_20px_var(--shadow-color)]">
      {homeHref ? (
        <Link href={homeHref} {...homeSharedProps}>
          <img src="/brand/icon.svg" alt={t.intro.logoAlt} className="w-5 h-5" />
          <LinkPending />
        </Link>
      ) : (
        <button type="button" onClick={onHome} {...homeSharedProps}>
          <img src="/brand/icon.svg" alt={t.intro.logoAlt} className="w-5 h-5" />
        </button>
      )}

      {pager && <HeaderPager pager={pager} hidden={open} />}

      {/* -my-1 gives back the 4px the options row keeps free for focus rings. */}
      <div className="-my-1 flex items-center shrink-0">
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

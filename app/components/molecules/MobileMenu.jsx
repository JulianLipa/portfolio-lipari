"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import { useLanguage } from "../../i18n/LanguageContext";
import SocialLinks from "./SocialLinks";
import { splitLocale } from "../../i18n/config";

// Phones only: a hamburger that opens the list of pages. A native popover, so
// Esc and tapping outside close it.
export default function MobileMenu({ cvHref }) {
  const { t, localize } = useLanguage();
  const { path } = splitLocale(usePathname());
  const menuRef = useRef(null);
  const [open, setOpen] = useState(false);
  const close = () => menuRef.current.hidePopover();
  const links = [
    ["/", localize("/"), t.home.navHome],
    ["/sobre-mi", localize("/sobre-mi"), t.home.about],
    ["#", `${localize("/")}#proyectos`, t.home.myProjects],
    ["/contacto", localize("/contacto"), t.home.navContact],
  ];
  const item = "flex h-12 items-center rounded-2xl px-4 text-lg focus-ring focus-ring-inset";

  return (
    <div className="sm:hidden">
      <button
        type="button"
        popoverTarget="menu-mobile"
        aria-label={open ? t.home.closeMenu : t.home.openMenu}
        aria-expanded={open}
        className="flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-(--gris) bg-(--surface) focus-ring"
      >
        <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5 fill-none stroke-current" strokeWidth="2" strokeLinecap="round">
          <path d={open ? "M6 6l12 12M18 6 6 18" : "M4 7h16M4 12h16M4 17h16"} />
        </svg>
      </button>
      <div ref={menuRef} id="menu-mobile" popover="auto" onToggle={(e) => setOpen(e.newState === "open")} className="mobile-menu txt">
        <nav aria-label={t.home.carouselAriaLabel}>
          <ul className="flex list-none flex-col gap-1">
            {links.map(([key, href, label]) => (
              <li key={key}>
                <Link href={href} onClick={close} aria-current={path === key ? "page" : undefined} className={`${item} ${path === key ? "bg-(--surface-muted) text-(--azul)" : ""}`}>
                  {label}
                </Link>
              </li>
            ))}
            {cvHref && (
              <li>
                <a href={cvHref} download onClick={close} className={item}>
                  {t.home.cv}
                </a>
              </li>
            )}
          </ul>
        </nav>
        <div className="mt-2 border-t border-(--gris) px-2 pb-1 pt-3">
          <SocialLinks listed />
        </div>
      </div>
    </div>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import IconButton from "../atoms/IconButton";
import MenuIcon from "../atoms/MenuIcon";
import CursorClickIcon from "../atoms/CursorClickIcon";
import RollText from "../atoms/RollText";
import Collapse from "../atoms/Collapse";
import ThemeSwitcher from "../atoms/ThemeSwitcher";
import LanguageSwitcher from "../atoms/LanguageSwitcher";
import { useLanguage } from "../../i18n/LanguageContext";
import { useCursorTagSetting } from "../../prefs/CursorTagContext";
import { splitLocale } from "../../i18n/config";
import { getProyectos } from "../../data/proyectos";

// Footer of the intro panel: a button that click-unfolds the site's pages and, at
// the bottom, icon-only settings (dark mode, language, pointer label).
export default function SiteMenu() {
  const { t, localize, lang } = useLanguage();
  const { path } = splitLocale(usePathname());
  const { enabled, setEnabled } = useCursorTagSetting();
  const [open, setOpen] = useState(false);
  // Navigating to another page closes the menu.
  const [lastPath, setLastPath] = useState(path);
  if (path !== lastPath) {
    setLastPath(path);
    setOpen(false);
  }
  // Turning the label off is delayed so it can say goodbye first.
  const [leaving, setLeaving] = useState(false);
  const leaveTimer = useRef(null);
  const checked = enabled && !leaving;

  useEffect(
    () => () => {
      clearTimeout(leaveTimer.current);
    },
    [],
  );

  const toggleCursorTag = () => {
    if (!enabled) return setEnabled(true);
    if (leaving) return;
    setLeaving(true);
    window.dispatchEvent(
      new CustomEvent("cursortag:say", { detail: { key: "farewell" } }),
    );
    leaveTimer.current = setTimeout(() => {
      setEnabled(false);
      setLeaving(false);
    }, 1600);
  };
  const s = t.menu;

  const linkClass = (active) =>
    `roll-host txt flex w-fit items-center transition-colors duration-300 focus-ring rounded ${
      active ? "text-(--negro)" : "text-(--suave) sm:hover:text-(--negro)"
    }`;
  const navLink = (href, active, label) => (
    <Link
      href={localize(href)}
      aria-current={active ? "page" : undefined}
      className={linkClass(active)}
    >
      <RollText text={label} />
    </Link>
  );

  return (
    <div className="flex flex-col gap-3">
      <Collapse open={open}>
        <div
          id="site-menu"
          role="group"
          aria-label={s.title}
          className="flex flex-col gap-3 rounded-2xl border border-(--gris) p-4"
        >
          <nav aria-label={s.title} className="flex flex-col gap-2">
            {navLink("/", path === "/", s.home)}
            {navLink("/sobre-mi", path === "/sobre-mi", s.about)}
            <p className="txt mt-1 text-[.85em] text-(--suave)">{s.projects}</p>
            <ul className="flex list-none flex-col gap-2 pl-3">
              {getProyectos(lang).map((p) => (
                <li key={p.slug}>
                  {navLink(
                    `/proyectos/${p.slug}`,
                    path === `/proyectos/${p.slug}`,
                    p.title,
                  )}
                </li>
              ))}
            </ul>
            {navLink("/contacto", path === "/contacto", s.contact)}
          </nav>

          <div className="flex items-center gap-2 border-t border-(--gris)/30 pt-3">
            <ThemeSwitcher />
            <LanguageSwitcher />
            <button
              type="button"
              role="switch"
              aria-checked={checked}
              aria-label={s.cursorTag}
              data-cursor="switch"
              onClick={toggleCursorTag}
              className={`flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border transition-colors duration-300 focus-ring ${
                checked
                  ? "border-[#0445af] bg-[#0445af] text-white"
                  : "border-(--gris) text-(--suave) sm:hover:border-(--negro) sm:hover:text-(--negro)"
              }`}
            >
              <CursorClickIcon />
            </button>
          </div>
        </div>
      </Collapse>

      <div className="flex">
        <IconButton
          label={s.title}
          onClick={() => setOpen((o) => !o)}
          active={open}
          aria-expanded={open}
          aria-controls="site-menu"
        >
          <MenuIcon open={open} />
        </IconButton>
      </div>
    </div>
  );
}

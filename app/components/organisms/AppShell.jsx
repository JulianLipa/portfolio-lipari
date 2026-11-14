"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import IntroPanel from "./IntroPanel";
import CursorTag from "../atoms/CursorTag";
import TapFeedback from "../atoms/TapFeedback";
import { getProyectoBySlug } from "../../data/proyectos";
import { useLanguage } from "../../i18n/LanguageContext";
import { splitLocale } from "../../i18n/config";

// Persistent frame: the intro panel lives here so it survives navigation and
// can animate between its full (home) and compact (project) states.
export default function AppShell({ children }) {
  const { lang } = useLanguage();
  // Routes live under /es and /en; match on the path without the locale.
  const { path: pathname } = splitLocale(usePathname());
  const slug = pathname.split("/")[2];
  const isProject = pathname.startsWith("/proyectos/") && !!slug;
  const proyecto = isProject ? getProyectoBySlug(slug, lang) : null;
  const isHome = (pathname === "/" || pathname === "");
  const isContact = pathname === "/contacto";
  const isAbout = pathname === "/sobre-mi";

  // Keep the last project so the sub-navigation can animate out on the way home.
  const [lastProject, setLastProject] = useState(proyecto);
  if (proyecto && proyecto !== lastProject) setLastProject(proyecto);

  // The UI kit is a standalone documentation page: no intro panel.
  if (pathname.startsWith("/ui-kit"))
    return (
      <main>
        {children}
        <CursorTag />
        <TapFeedback />
      </main>
    );

  return (
    <main className="p-8 flex items-center justify-center h-dvh overflow-hidden sm:grid sm:grid-cols-[2fr_5fr] sm:gap-x-4 sm:items-start sm:h-auto sm:min-h-dvh sm:overflow-visible">
      <div className="hidden sm:block sm:sticky sm:top-8">
        <IntroPanel
          compact={!isHome && !isContact && !isAbout}
          contact={isContact || isAbout}
          project={proyecto ?? lastProject}
        />
      </div>
      {children}
      <CursorTag />
      <TapFeedback />
    </main>
  );
}

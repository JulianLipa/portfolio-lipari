"use client";

import { usePathname } from "next/navigation";
import SiteHeader from "./SiteHeader";
import SiteFooter from "./SiteFooter";
import OfflineNotice from "../atoms/OfflineNotice";
import TapFeedback from "../atoms/TapFeedback";
import HoverTip from "../atoms/HoverTip";
import CursorTag from "../atoms/CursorTag";
import { useLanguage } from "../../i18n/LanguageContext";
import { splitLocale } from "../../i18n/config";

// One centered column: header, page, footer.
export default function AppShell({ children, cvHrefs }) {
  const { t } = useLanguage();
  const { path: pathname } = splitLocale(usePathname());

  // The UI kit is a standalone documentation page.
  if (pathname.startsWith("/ui-kit"))
    return (
      <main>
        {children}
        <TapFeedback />
        <HoverTip />
      </main>
    );

  return (
    <>
      <a
        href="#contenido"
        className="txt sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-200 focus:inline-flex focus:h-10 focus:items-center focus:rounded-full focus:bg-(--negro) focus:px-4 focus:text-(--surface) focus-ring"
      >
        {t.home.skipToContent}
      </a>
      <div className="mx-auto flex w-full max-w-[42rem] flex-col gap-14 px-6 py-8">
        <SiteHeader cvHrefs={cvHrefs} />
        <main id="contenido" tabIndex={-1} className="outline-none">
          {children}
        </main>
        {pathname !== "/contacto" && <SiteFooter />}
      </div>
      <CursorTag />
      <TapFeedback />
      <HoverTip />
      <OfflineNotice />
    </>
  );
}

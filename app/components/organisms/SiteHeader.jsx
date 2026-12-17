"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import LanguageSwitcher from "../atoms/LanguageSwitcher";
import MobileMenu from "../molecules/MobileMenu";
import RollText from "../atoms/RollText";
import { useLanguage } from "../../i18n/LanguageContext";
import { splitLocale } from "../../i18n/config";

export default function SiteHeader({ cvHrefs }) {
  const { t, lang, localize } = useLanguage();
  const { path } = splitLocale(usePathname());
  const cvHref = cvHrefs?.[lang];
  const links = [
    ["/sobre-mi", t.home.about],
    ["/contacto", t.home.navContact],
  ];

  return (
    <header className="sticky top-0 z-40 -mx-6 -my-3 flex items-center justify-between gap-2 bg-(--surface) px-6 py-3">
      <nav aria-label={t.home.carouselAriaLabel}>
        <ul className="txt flex list-none items-center gap-2 text-sm sm:gap-5 sm:text-base">
          <li>
            <Link href={localize("/")} aria-label={t.home.navHome} data-tip="home" className="flex h-10 w-10 items-center justify-center rounded-full focus-ring">
              <Image src="/icon.svg" alt="" width={36} height={36} unoptimized />
            </Link>
          </li>
          {links.map(([href, label]) => {
            const current = path === href;
            return (
              <li key={href} className="max-sm:hidden">
                <Link
                  href={localize(href)}
                  aria-current={current ? "page" : undefined}
                  className={`roll-host relative inline-block whitespace-nowrap rounded-sm focus-ring sm:hover:text-(--azul) ${current ? "text-(--azul) after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:bg-current" : ""}`}
                >
                  <RollText text={label} />
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
      <div className="flex items-center gap-1 sm:gap-2">
        <div className="contents max-sm:hidden">
        {cvHref ? (
          <a href={cvHref} download className="btn-brand roll-host txt inline-flex h-10 items-center justify-center px-3 text-sm focus-ring sm:px-4 sm:text-base">
            <RollText text={t.home.cv} />
          </a>
        ) : (
          // No file in public/cv yet: visible, but never a dead link.
          <button type="button" aria-disabled="true" data-tip="cvSoon" className="btn-pill txt cursor-not-allowed text-sm opacity-50 focus-ring sm:text-base">
            {t.home.cv}
          </button>
        )}
        </div>
        <LanguageSwitcher />
        <MobileMenu cvHref={cvHref} />
      </div>
    </header>
  );
}

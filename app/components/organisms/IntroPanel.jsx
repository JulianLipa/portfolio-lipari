"use client";

import RollText from "../atoms/RollText";
import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { seo } from "../../lib/seo";
import { useLanguage } from "../../i18n/LanguageContext";
import ChevronIcon from "../atoms/ChevronIcon";
import SiteMenu from "../molecules/SiteMenu";
import Collapse from "../atoms/Collapse";
import ProjectNav from "../molecules/ProjectNav";

// `compact` collapses the photo and bio and reveals the project navigation
// (back link + section anchors), used beside a project detail.
export default function IntroPanel({
  compact = false,
  contact = false,
  backHref,
  project = null,
}) {
  const { t, lang, localize } = useLanguage();
  // The project page owns the <h1> when the panel sits beside it.
  const NameTag = compact ? "p" : "h1";

  const scrollRef = useRef(null);
  const [canScrollUp, setCanScrollUp] = useState(false);
  const [canScrollDown, setCanScrollDown] = useState(false);

  const updateScrollState = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollUp(el.scrollTop > 1);
    setCanScrollDown(el.scrollTop + el.clientHeight < el.scrollHeight - 1);
  }, []);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    updateScrollState();
    const observer = new ResizeObserver(updateScrollState);
    observer.observe(el);
    Array.from(el.children).forEach((child) => observer.observe(child));
    return () => observer.disconnect();
  }, [updateScrollState]);

  return (
    <section
      className="w-full panel flex flex-col h-full sm:h-[calc(100dvh-4rem)]"
      data-cursor="intro"
      aria-label={t.intro.ariaLabel}
    >
      <div className="relative flex-1 min-h-0">
        <div
          ref={scrollRef}
          onScroll={updateScrollState}
          className="flex flex-col h-full overflow-y-auto scroll-thin"
        >
          <Link
            href={localize("/")}
            className="flex flex-row gap-3 sm:gap-4 sm:gap-2 mb-4 w-fit rounded-lg focus-ring"
          >
            <Image src="/brand/isologo.svg" alt="" width={30} height={30} priority />

            <NameTag className="titulo font-black text-4xl leading-[1.2] text-(--azul)">
              {t.intro.name}
            </NameTag>
          </Link>

          {(compact || contact) && (
            <Link
              href={backHref ?? localize("/")}
              className="roll-host txt -mt-2 mb-4 hidden items-center gap-1 w-fit text-(--gris) sm:hover:text-(--negro) transition-colors duration-300 sm:flex"
            >
              <ChevronIcon direction="left" />
              <RollText text={t.projects.backToProjects} />
            </Link>
          )}

          <Collapse open={!compact}>
            <p className="txt pt-1 text-(--gris)">{seo[lang].role}</p>
          </Collapse>

          <Collapse open={!compact}>
            <div className="flex flex-col gap-4 pt-4">
              <Collapse open={!contact}>
                <div
                  data-cursor="photo"
                  className="relative w-full aspect-square"
                >
                  <Image
                    src="/profile/portrait.webp"
                    alt={t.intro.name}
                    fill
                    sizes="1000px"
                    quality={90}
                    className="rounded-2xl object-cover"
                  />
                </div>
              </Collapse>
            </div>
          </Collapse>

          <Collapse open={compact && !!project}>
            <div className="pt-6 flex flex-col gap-3">
              {project && (
                <>
                  <p className="titulo text-2xl">{project.title}</p>
                  <ProjectNav project={project} />
                </>
              )}
            </div>
          </Collapse>
        </div>

        <div
          aria-hidden
          className={`pointer-events-none absolute inset-x-0 top-0 h-10 backdrop-blur-sm bg-gradient-to-b from-[color-mix(in_srgb,var(--surface)_80%,transparent)] to-transparent transition-opacity duration-300 ease-out [mask-image:linear-gradient(to_bottom,black,transparent)] ${
            canScrollUp ? "opacity-100" : "opacity-0"
          }`}
        />
        <div
          aria-hidden
          className={`pointer-events-none absolute inset-x-0 bottom-0 h-10 backdrop-blur-sm bg-gradient-to-t from-[color-mix(in_srgb,var(--surface)_80%,transparent)] to-transparent transition-opacity duration-300 ease-out [mask-image:linear-gradient(to_top,black,transparent)] ${
            canScrollDown ? "opacity-100" : "opacity-0"
          }`}
        />
      </div>

      <footer className="mt-4 hidden shrink-0 flex-col gap-4 sm:flex">
        <SiteMenu />
      </footer>
    </section>
  );
}

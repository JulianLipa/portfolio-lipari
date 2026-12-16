"use client";

import RollText from "../atoms/RollText";
import { skel } from "../../lib/skel";
import Image from "next/image";
import Link from "next/link";
import { seo } from "../../lib/seo";
import { useLanguage } from "../../i18n/LanguageContext";
import ChevronIcon from "../atoms/ChevronIcon";
import LinkPending from "../atoms/LinkPending";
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
  // Every page owns its single <h1>; the panel's name is just a label.
  const NameTag = "p";

  return (
    <section
      className="w-full panel flex flex-col h-full min-h-0 max-sm:h-auto sm:h-[calc(100dvh-4rem)]"
      data-cursor="intro"
      aria-label={t.intro.ariaLabel}
    >
      <div className="relative flex-1 min-h-0">
        <div
          className="flex flex-col h-full overflow-y-auto scroll-thin"
        >
          <div className="flex flex-row gap-3 sm:gap-4 sm:gap-2 mb-4 w-fit rounded-lg focus-ring items-center">
            <Image
              src="/brand/isologo.svg"
              alt={t.intro.logoAlt}
              width={30}
              height={30}
              priority
              className="h-[30px] w-[30px] shrink-0"
            />

            <NameTag className="titulo font-black sm:text-4xl text-3xl leading-[1.2] text-(--azul)">
              {t.intro.name}
            </NameTag>
          </div>

          {(compact || contact) && (
            <Link
              href={backHref ?? localize("/")}
              className="roll-host txt -mt-2 mb-4 hidden items-center gap-1 w-fit text-(--suave) sm:hover:text-(--negro) transition-colors duration-300 sm:flex"
            >
              <ChevronIcon direction="left" />
              <RollText text={t.projects.backToProjects} />
              <LinkPending />
            </Link>
          )}

          <Collapse open={!compact}>
            <p className="txt pt-1 text-(--suave)">{seo[lang].role}</p>
          </Collapse>

          <Collapse open={!compact}>
            <div className="flex flex-col gap-4 pt-4">
              <Collapse open={!contact}>
                <div
                  data-cursor="photo"
                  className="relative w-full shrink-0 aspect-[3/2] sm:aspect-square"
                >
                  <Image
                    src="/profile/portrait.webp"
                    alt={t.intro.photoAlt}
                    fill
                    priority
                    sizes="(min-width: 640px) 28vw, 100vw"
                    quality={85}
                    className="img-skel rounded-2xl object-cover"
                    {...skel}
                  />
                </div>
              </Collapse>
            </div>
          </Collapse>

          {/* Mobile only (the hero holds it on desktop): who I am + link to the About page. */}
          {!compact && !contact && (
            <div className="flex flex-col gap-3 pt-4 sm:pb-6 sm:hidden">
              <p className="txt">{t.intro.bio}</p>
              <Link
                href={localize("/sobre-mi")}
                className="btn-brand roll-host txt w-fit inline-flex h-10 items-center justify-center px-4 focus-ring max-sm:flex max-sm:w-full max-sm:justify-center max-sm:text-center"
              >
                <RollText text={t.intro.aboutMore} />
              </Link>
            </div>
          )}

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
      </div>

      <footer className="mt-4 hidden shrink-0 flex-col gap-4 sm:flex">
        <SiteMenu />
      </footer>
    </section>
  );
}

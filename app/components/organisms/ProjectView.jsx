"use client";

import { Fragment } from "react";
import { skel } from "../../lib/skel";
import RollText from "../atoms/RollText";
import Image from "next/image";
import Link from "next/link";
import {
  getProyectoBySlug,
  getAnchors,
  getAnchorLabel,
  OTHERS_ANCHOR,
} from "../../data/proyectos";
import { useLanguage } from "../../i18n/LanguageContext";
import SlideCarousel from "./SlideCarousel";
import DocumentCard from "../molecules/DocumentCard";
import ColorPalette from "../molecules/ColorPalette";
import LogoFigure from "../molecules/LogoFigure";
import GalleryCarousel from "../molecules/GalleryCarousel";
import UiKitCard from "../molecules/UiKitCard";
import OtherProjects from "../molecules/OtherProjects";
import ProjectCta from "../molecules/ProjectCta";

const GALLERY_SLIDE = "galeria";

// Renders `code` spans from backtick-delimited text.
const RichText = ({ text }) =>
  text.split("`").map((part, i) =>
    i % 2 ? (
      <code key={i} className="rounded bg-(--surface-muted) px-1 text-[0.9em]">
        {part}
      </code>
    ) : (
      part
    ),
  );

export default function ProjectView({ slug }) {
  const { t, localize, lang } = useLanguage();
  const proyecto = getProyectoBySlug(slug, lang);

  if (!proyecto) {
    return (
      <div className="min-h-dvh sm:min-h-[calc(100dvh-4rem)] flex flex-col items-center justify-center gap-4">
        <p className="titulo text-2xl">{t.projects.notFound}</p>
        <Link
          href={localize("/")}
          className="roll-host txt cursor-pointer rounded-full border border-(--gris) bg-(--surface) px-4 py-2 transition-colors duration-300 sm:hover:border-(--negro) focus-ring"
        >
          <RollText text={t.projects.backToProjects} />
        </Link>
      </div>
    );
  }

  const displayTags = proyecto.tags.map((tag) => t.tags[tag] ?? tag);

  const anchors = getAnchors(proyecto);
  // Mobile only: the gallery gets its own slide right after the overview.
  // On desktop it stays inline in the overview.
  const slideIds = proyecto.gallery
    ? [anchors[0], GALLERY_SLIDE, ...anchors.slice(1)]
    : anchors;
  const links = proyecto.links?.filter((l) => l.href) ?? [];

  const linksNode = links.length > 0 && (
    <ul className="txt flex list-none flex-wrap gap-3">
      {links.map((l) => (
        <li key={l.label}>
          <a
            href={l.href}
            target="_blank"
            rel="noopener noreferrer"
            className="roll-host txt cursor-pointer rounded-full border border-(--gris) bg-(--surface) px-4 py-2 transition-colors duration-300 sm:hover:border-(--negro) focus-ring"
          >
            <RollText text={l.label} />
          </a>
        </li>
      ))}
    </ul>
  );

  // End of the project: invitation to get in touch, then the other projects.
  const closing = (
    <div className="flex flex-col gap-8">
      <ProjectCta />
      <OtherProjects currentSlug={proyecto.slug} />
    </div>
  );

  const slideFor = (id) => {
    // The "other projects" slide (mobile only; on desktop it is a separate panel below) comes after the last content slide.
    const isLast = id === anchors[anchors.length - 2];
    if (id === OTHERS_ANCHOR) return closing;
    if (id === GALLERY_SLIDE) {
      return <GalleryCarousel items={proyecto.gallery} />;
    }
    if (id === "overview") {
      return (
        <div className="flex flex-col gap-8 sm:gap-10">
          <div className="relative w-full aspect-video rounded-2xl overflow-hidden bg-(--surface-muted)">
            <Image
              src={proyecto.image}
              alt={proyecto.imageAlt ?? t.projects.imageAlt(proyecto.title)}
              fill
              sizes="(min-width: 640px) 60vw, 100vw"
              className="img-skel object-cover"
              {...skel}
              priority
            />
          </div>

          <div className="flex flex-col gap-2">
            <h1 className="titulo text-3xl leading-[1.1] sm:text-4xl">{proyecto.title}</h1>
            <p className="txt text-(--gris)">
              {/* The separator stays with its tag, so no line starts with a dot. */}
              {displayTags.map((tag, i) => (
                <Fragment key={tag}>
                  {/* The space sits outside the nowrap span: it is the break point. */}
                  <span className="whitespace-nowrap">
                    {tag}
                    {i < displayTags.length - 1 ? " ·" : ""}
                  </span>{" "}
                </Fragment>
              ))}
            </p>
          </div>

          {linksNode}

          {proyecto.oneLiner && (
            <>
              <p className="txt text-lg sm:text-xl">{proyecto.oneLiner}</p>

              <dl className="txt grid gap-4 sm:grid-cols-[auto_1fr] sm:gap-x-8">
                {[
                  [t.projects.role, proyecto.role],
                  [t.projects.stack, proyecto.stack.join(" · ")],
                  [t.projects.scope, proyecto.scope],
                ].map(([label, value]) => (
                  <div key={label} className="contents">
                    <dt className="text-(--gris)">{label}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>

              <section className="flex flex-col gap-2">
                <h2 className="titulo text-xl sm:text-2xl">{t.projects.description}</h2>
                <p className="txt">{proyecto.description}</p>
              </section>

              {proyecto.gallery && (
                <div className="hidden sm:block">
                  <GalleryCarousel items={proyecto.gallery} />
                </div>
              )}
            </>
          )}
        </div>
      );
    }
    const i = proyecto.sections.findIndex((s) => s.slug === id);
    const section = proyecto.sections[i];
    return (
      <section className="flex flex-col gap-3">
        <h2 className="titulo text-2xl">
          {i + 1}. {section.title}
        </h2>
        {section.intro && <p className="txt">{section.intro}</p>}
        <ul className="flex flex-col gap-3">
          {section.items.map((item) => (
            <li key={item.label} className="txt">
              <strong className="font-semibold">{item.label}:</strong>{" "}
              <RichText text={item.text} />
              {item.palettes && (
                <div className="mt-3">
                  <ColorPalette palettes={item.palettes} />
                </div>
              )}
              {item.figures && (
                <ul
                  className={`mt-3 grid list-none gap-4 ${
                    item.figureColumns === 2
                      ? "sm:grid-cols-2"
                      : item.figures.length > 1 && !item.figureColumns
                        ? "sm:grid-cols-3"
                        : ""
                  }`}
                >
                  {item.figures.map((fig) => (
                    <li key={fig.src}>
                      <LogoFigure {...fig} />
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
        {section.documents && (
          <div className="mt-2 flex flex-col gap-3">
            <h3 className="titulo text-lg text-(--gris)">
              {t.projects.process}
            </h3>
            <ul className="grid list-none gap-4 sm:grid-cols-2">
              {section.documents.map((doc) => (
                <li key={doc.image} className={doc.wide ? "sm:col-span-2" : ""}>
                  <DocumentCard {...doc} />
                </li>
              ))}
            </ul>
          </div>
        )}
        {section.uiKit && (
          <div className="mt-2 flex flex-col gap-3">
            <h3 className="titulo text-lg text-(--gris)">{t.projects.uiKit}</h3>
            <ul className="grid list-none gap-4 sm:grid-cols-2">
              {section.uiKit.items.map((item) => (
                <li key={item.title}>
                  <UiKitCard
                    title={item.title}
                    image={item.image}
                    alt={item.alt}
                    href={`${section.uiKit.url}#${item.anchor}`}
                  />
                </li>
              ))}
            </ul>
            <a
              href={section.uiKit.url}
              target="_blank"
              rel="noopener noreferrer"
              className="roll-host txt mt-1 inline-flex w-fit items-center gap-2 rounded-full border border-(--gris) px-4 py-2 focus-ring sm:transition-colors sm:duration-300 sm:hover:border-(--negro)"
            >
              <RollText text={t.projects.openUiKit} />
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        )}
      </section>
    );
  };

  return (
    <div className="w-full h-full flex flex-col sm:h-auto sm:gap-8">
      <SlideCarousel
        homeHref={localize("/")}
        className="panel-sm"
        names={slideIds.map((id) =>
          id === GALLERY_SLIDE
            ? t.projects.gallery
            : getAnchorLabel(proyecto, id, {
                overview: t.projects.description,
                others: t.projects.otherProjects,
              }),
        )}
        desktopClassName="sm:flex sm:flex-col sm:gap-10"
        slides={slideIds.map((id) => ({
          key: id,
          id: id === OTHERS_ANCHOR || id === GALLERY_SLIDE ? undefined : id,
          node: (
            <div className="h-full overflow-y-auto scroll-thin sm:h-auto sm:overflow-visible">
              {slideFor(id)}
            </div>
          ),
          className: `slide-panel scroll-mt-8 ${id === OTHERS_ANCHOR || id === GALLERY_SLIDE ? "sm:hidden" : ""}`,
        }))}
      />
      <div id={OTHERS_ANCHOR} className="hidden sm:block panel scroll-mt-8">
        {closing}
      </div>
    </div>
  );
}

"use client";

import { Fragment } from "react";
import { skel } from "../../lib/skel";
import { animateScroll } from "../../lib/animateScroll";
import RollText from "../atoms/RollText";
import Image from "next/image";
import Link from "next/link";
import {
  getProyectoBySlug,
  getAnchors,
  OTHERS_ANCHOR,
} from "../../data/proyectos";
import { useLanguage } from "../../i18n/LanguageContext";
import SubPage from "./SubPage";
import DocumentCard from "../molecules/DocumentCard";
import ColorPalette from "../molecules/ColorPalette";
import LogoFigure from "../molecules/LogoFigure";
import GalleryCarousel from "../molecules/GalleryCarousel";
import UiKitCard from "../molecules/UiKitCard";
import OtherProjects from "../molecules/OtherProjects";
import ProjectCta from "../molecules/ProjectCta";

// Renders `code` spans and [label](https://…) links.
const RichText = ({ text }) =>
  text.split(/(`[^`]*`|\[[^\]]+\]\(https:[^)\s]+\))/).map((part, i) => {
    if (i % 2 === 0) return part;
    if (part.startsWith("`"))
      return (
        <code key={i} className="rounded bg-(--surface-muted) px-1 text-[0.9em]">
          {part.slice(1, -1)}
        </code>
      );
    const [, label, href] = part.match(/^\[(.+)\]\((.+)\)$/);
    return (
      <a key={i} href={href} target="_blank" rel="noopener noreferrer" className="text-(--azul) underline focus-ring">
        {label}
      </a>
    );
  });

export default function ProjectView({ slug }) {
  const { t, localize, lang } = useLanguage();
  const proyecto = getProyectoBySlug(slug, lang);

  if (!proyecto) {
    return (
      <div className="min-h-dvh sm:min-h-[calc(100dvh-4rem)] flex flex-col items-center justify-center gap-4">
        <p className="titulo text-2xl">{t.projects.notFound}</p>
        <Link
          href={localize("/")}
          className="roll-host txt cursor-pointer rounded-full border border-(--gris) bg-(--surface) inline-flex h-10 items-center justify-center px-4 transition-colors duration-300 sm:hover:border-(--negro) focus-ring"
        >
          <RollText text={t.projects.backToProjects} />
        </Link>
      </div>
    );
  }

  const displayTags = proyecto.tags.map((tag) => t.tags[tag] ?? tag);

  const anchors = getAnchors(proyecto);
  const links = proyecto.links?.filter((l) => l.href) ?? [];

  // Index links: eased glide to the section, leaving the hash in the address.
  const goToSection = (e, id) => {
    const target = document.getElementById(id);
    if (!target || e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    const root = document.scrollingElement;
    const top = Math.min(
      root.scrollTop + target.getBoundingClientRect().top - 80,
      root.scrollHeight - root.clientHeight,
    );
    animateScroll(window, top, { axis: "y", duration: 900 }).then(() => {
      window.history.replaceState(null, "", `#${id}`);
      target.setAttribute("tabindex", "-1");
      target.focus({ preventScroll: true });
    });
  };

  const linksNode = links.length > 0 && (
    <ul className="txt flex list-none flex-wrap gap-3 max-sm:flex-col">
      {links.map((l) => (
        <li key={l.label}>
          <a
            href={l.href}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-pill roll-host txt focus-ring max-sm:w-full"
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
    if (id === "overview") {
      return (
        <div className="flex flex-col gap-8">
          <Link href={`${localize("/")}#proyectos`} className="btn-pill roll-host txt focus-ring w-fit">
            <span aria-hidden="true">←</span>
            <RollText text={t.projects.backToProjects} />
          </Link>
          <div className="relative w-full aspect-video rounded-2xl overflow-hidden bg-(--surface-muted)">
            <Image
              src={proyecto.image}
              alt={proyecto.imageAlt ?? t.projects.imageAlt(proyecto.title)}
              fill
              sizes="(min-width: 640px) 40rem, 100vw"
              className="img-skel object-cover"
              {...skel}
              priority
            />
          </div>

          <div className="flex flex-col gap-2">
            <h1 className="titulo text-3xl leading-[1.1] sm:text-4xl">{proyecto.title}</h1>
            <p className="txt text-(--suave)">
              {/* The separator stays with its tag, so no line starts with a dot. */}
              {displayTags.map((tag, i) => (
                <Fragment key={tag}>
                  {/* The space sits outside the nowrap span: it is the break point. */}
                  <span className="whitespace-nowrap">
                    {tag}
                    {i < displayTags.length - 1 ? " /" : ""}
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
                  [t.projects.stack, proyecto.stack.join(" / ")],
                  [t.projects.scope, proyecto.scope],
                ].map(([label, value]) => (
                  <div key={label} className="contents">
                    <dt className="text-(--suave)">{label}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>

              <section className="flex flex-col gap-2">
                <h2 className="titulo text-xl sm:text-2xl">{t.projects.description}</h2>
                <p className="txt">{proyecto.description}</p>
              </section>

              {proyecto.gallery && (
                <GalleryCarousel
                  items={
                    proyecto.video
                      ? [{ ...proyecto.video, type: "video", alt: proyecto.video.title }, ...proyecto.gallery]
                      : proyecto.gallery
                  }
                />
              )}
              {/* Visible text about the video, for search and AI engines. */}
              {proyecto.video && <p className="txt text-sm text-(--suave)">{proyecto.video.description}</p>}

              <nav aria-label={proyecto.title}>
                <ol className="txt flex list-none flex-col gap-1">
                  {proyecto.sections.map((s, n) => (
                    <li key={s.slug} className="flex gap-3">
                      <span className="w-4 shrink-0 text-(--azul)">{n + 1}</span>
                      <a href={`#${s.slug}`} onClick={(e) => goToSection(e, s.slug)} className="rounded-sm underline-offset-4 focus-ring sm:hover:text-(--azul) sm:hover:underline">
                        {s.title}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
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
          <span className="text-(--azul)">{i + 1}.</span> {section.title}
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
            <h3 className="titulo text-lg text-(--suave)">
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
            <h3 className="titulo text-lg text-(--suave)">{t.projects.uiKit}</h3>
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
              className="btn-pill roll-host txt focus-ring w-fit max-sm:w-full"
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
    <SubPage
      pages={anchors
        .filter((id) => id !== OTHERS_ANCHOR)
        .map((id) => ({ key: id, id, node: slideFor(id) }))}
    >
      <div id={OTHERS_ANCHOR} className="scroll-mt-8 border-t border-(--gris) pt-8">
        {closing}
      </div>
    </SubPage>
  );
}

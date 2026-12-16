"use client";

import { Fragment } from "react";
import { useParams } from "next/navigation";
import Skeleton from "../atoms/Skeleton";
import IntroPage from "./IntroPage";
import SlideCarousel from "./SlideCarousel";
import { useLanguage } from "../../i18n/LanguageContext";
import { getAnchors, getAnchorLabel, getProyectoBySlug } from "../../data/proyectos";

// Route skeletons. Each one is built from the SAME shell as the page it stands
// in for (SlideCarousel, .panel / .slide-panel, the same gaps and breakpoints),
// so when the real page arrives nothing moves: only the blocks fill in.
//   - The mobile header and the desktop intro panel live in AppShell and are
//     never part of a skeleton (they stay on screen while pages change).
//   - Headings that are plain, static text are rendered for real (no pop-in, no
//     different wrapping); the ones that animate in character by character and
//     everything that is body copy or media are placeholders.
// Every text line is a 24px row (like `.txt`) holding a 16px bar.

// `n` lines on mobile, `sm` on desktop (default: same). `row` / `bar` size a
// line (24px rows holding a 16px bar, like `.txt`).
const Lines = ({
  n = 3,
  sm = n,
  className = "",
  row = "h-6",
  bar = "h-4",
}) => (
  <div className={`flex flex-col ${className}`}>
    {Array.from({ length: n }, (_, i) => (
      <div
        key={i}
        className={`flex items-center ${row} ${i >= sm ? "sm:hidden" : ""}`}
      >
        <Skeleton
          className={`${bar} w-full ${n > 1 && i === n - 1 ? "max-sm:w-3/5" : ""} ${sm > 1 && i === sm - 1 ? "sm:w-3/5" : ""}`}
        />
      </div>
    ))}
  </div>
);

// Screen-reader announcement; it is absolutely positioned (sr-only), so it
// never takes part in the layout.
function Busy() {
  const { t } = useLanguage();
  return (
    <span role="status" aria-busy="true" className="sr-only">
      {t.home.loadingPage}
    </span>
  );
}

const CardSkeleton = () => (
  <li className="w-full shrink-0 sm:w-[60%]">
    <div className="h-full w-full overflow-hidden rounded-2xl border border-(--gris) bg-(--surface)">
      <Skeleton className="aspect-video w-full rounded-none" />
      <div className="flex min-h-[105px] flex-col gap-1 p-4">
        <Skeleton className="h-7 w-2/3" />
        <Skeleton className="h-[19px] w-1/2" />
      </div>
    </div>
  </li>
);

/* ------------------------------ Home ------------------------------ */

function HeroSkeleton() {
  return (
    <div className="panel-sm flex flex-col gap-4 max-sm:contents">
      <div className="slide-panel flex flex-col">
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-4">
            <div className="flex h-[46px] gap-2">
              {Array.from({ length: 6 }, (_, i) => (
                <Skeleton key={i} className="size-[46px] shrink-0 rounded-xl" />
              ))}
            </div>
            {/* Tagline at the real line height: 5 lines on mobile, 3 up to ~1100px wide, 2 beyond. */}
            <div className="flex flex-col">
              {[0, 1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className={`flex h-[30.4px] items-center sm:h-[35.5px] ${i > 2 ? "sm:hidden" : ""} ${i === 2 ? "min-[1100px]:hidden" : ""}`}
                >
                  <Skeleton
                    className={`h-6 sm:h-7 ${i === 4 ? "max-sm:w-2/5" : "w-full"} ${i === 1 ? "min-[1100px]:sm:w-2/5" : ""} ${i === 2 ? "sm:w-2/5" : ""}`}
                  />
                </div>
              ))}
            </div>
          </div>
          {/* Desktop: the CTA and the email side by side. Mobile: stacked, email first. */}
          <div className="flex flex-col-reverse gap-3 sm:flex-row sm:gap-2">
            <Skeleton className="h-10 w-full rounded-full sm:w-[195px]" />
            <Skeleton className="h-10 w-full rounded-full sm:w-[244px]" />
          </div>
        </div>
      </div>
      <div className="slide-panel flex min-h-40 shrink-0 flex-col justify-center max-sm:order-last sm:min-h-12">
        <Lines n={4} sm={2} />
      </div>
    </div>
  );
}

function ProjectsSkeleton() {
  return (
    <section className="panel-sm flex flex-col">
      <div className="mb-4 flex items-center justify-between">
        <Skeleton className="h-[35px] w-[147px]" />
        <div className="hidden gap-2 sm:flex">
          <Skeleton className="size-10 rounded-full" />
          <Skeleton className="size-10 rounded-full" />
        </div>
      </div>
      {/* Mobile: every card in one column; desktop: one row. */}
      <ul className="flex list-none flex-col gap-4 overflow-hidden rounded-t-2xl sm:flex-row">
        <CardSkeleton />
        <CardSkeleton />
      </ul>
    </section>
  );
}

export function HomeSkeleton() {
  const { t } = useLanguage();
  const main = (
    // Same wrapper as HomeCarousel (room for the shadows on mobile).
    <div className="-m-6 min-h-0 overflow-hidden p-6 max-sm:mb-0 max-sm:pb-8 max-sm:[-webkit-mask-image:linear-gradient(to_bottom,transparent,#000_1.5rem)] max-sm:[mask-image:linear-gradient(to_bottom,transparent,#000_1.5rem)] sm:m-0 sm:overflow-visible sm:p-0">
      <div className="flex flex-col gap-8">
        <HeroSkeleton />
        <ProjectsSkeleton />
        {/* Mobile: "Charlemos" and "Sobre mí" (HomeActions). */}
        <div className="flex flex-col gap-3 sm:hidden">
          <Skeleton className="h-10 w-full rounded-full" />
          <Skeleton className="h-10 w-full rounded-full" />
        </div>
      </div>
    </div>
  );
  return (
    <>
      <Busy />
      <SlideCarousel
        names={t.home.mobileSlideNames}
        lockY
        desktopClassName="sm:grid sm:grid-cols-1 sm:gap-y-8"
        slides={[
          { key: "main", node: main },
          // Static and already in the layout bundle: shown for real.
          { key: "intro", node: <IntroPage />, className: "sm:hidden max-sm:h-full!" },
        ]}
      />
    </>
  );
}

/* ------------------------ Shared subpage shell ---------------------- */

// Mirrors SubPage (the layout of every subpage): same card on desktop, same flat
// full-height pages on mobile, same wrappers and spacing. The ← / → buttons are
// left out (they sit below the clipped content).
function SubPageSkeleton({ names, pages, children }) {
  return (
    <div className="flex h-full w-full flex-col sm:h-auto sm:gap-8">
      <Busy />
      <SlideCarousel
        className="panel-sm"
        names={names}
        desktopClassName="sm:flex sm:flex-col sm:gap-8"
        slides={pages.map(({ key, node, mobileOnly, fill }) => ({
          key,
          node: (
            <div className={`min-h-0 flex-1 overflow-y-hidden no-scrollbar max-sm:-mt-4 max-sm:pt-4 ${fill ? "max-sm:pb-4" : "max-sm:pb-8"} max-sm:[-webkit-mask-image:linear-gradient(to_bottom,transparent,#000_1rem)] max-sm:[mask-image:linear-gradient(to_bottom,transparent,#000_1rem)] sm:h-auto sm:overflow-visible`}>
              {node}
            </div>
          ),
          // Every mobile page is as tall as the screen, whatever its content.
          className: `scroll-mt-8 max-sm:h-full! ${mobileOnly ? "sm:hidden" : ""}`,
        }))}
      />
      {children}
    </div>
  );
}

/* ----------------------------- Contact ---------------------------- */

export function ContactSkeleton() {
  const { t } = useLanguage();
  const c = t.contact;
  return (
    <SubPageSkeleton
      names={[c.heading]}
      pages={[
        {
          key: "contact",
          fill: true,
          // The chat shell (ContactChat): header, conversation and text box.
          node: (
            <div className="flex h-full min-h-0 flex-col gap-4 sm:h-[calc(100dvh-8rem)] sm:min-h-96">
              <div className="flex shrink-0 items-center gap-3">
                <Skeleton className="h-12 w-12 rounded-full" />
                <div className="min-w-0">
                  <h1 className="titulo text-xl leading-tight sm:text-2xl">
                    {c.heading}
                  </h1>
                  <p className="txt text-sm text-(--suave)">{c.chat.typing}</p>
                </div>
              </div>
              <div className="flex min-h-0 flex-1 flex-col justify-end gap-2">
                <Skeleton className="h-10 w-1/4 rounded-2xl" />
              </div>
              <div className="flex shrink-0 items-end gap-2">
                <Skeleton className="h-10 flex-1 rounded-full" />
                <Skeleton className="h-10 w-10 shrink-0 rounded-full" />
              </div>
            </div>
          ),
        },
      ]}
    />
  );
}

/* ------------------------------ About ----------------------------- */

const PanelHeading = ({ children }) => (
  <h2 className="titulo text-xl sm:text-2xl">{children}</h2>
);

export function AboutSkeleton() {
  const { t } = useLanguage();
  const a = t.about;
  const focus = (
    <section className="flex flex-col">
      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-3">
          <h1 className="titulo text-[1.625rem] leading-[1.15] sm:text-3xl">
            {a.title}
          </h1>
          <Lines n={3} />
          <Lines n={2} />
        </div>
        <div className="flex flex-col gap-3">
          <PanelHeading>{a.pathsTitle}</PanelHeading>
          <div className="grid gap-3 sm:grid-cols-2">
            {[0, 1].map((i) => (
              <div
                key={i}
                className="flex min-h-[270px] flex-col gap-2 rounded-2xl border border-(--gris) p-4"
              >
                <Skeleton className="h-7 w-1/2" />
                <Lines n={7} />
                <Skeleton className="mt-auto h-4 w-2/5" />
              </div>
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-3">
          <PanelHeading>{a.processTitle}</PanelHeading>
          <Lines n={9} />
        </div>
        <div className="flex flex-col gap-3">
          <PanelHeading>{a.factsTitle}</PanelHeading>
          <div className="h-[388px] overflow-hidden">
            <Lines n={17} />
          </div>
        </div>
        <div className="flex flex-col gap-3">
          <PanelHeading>{a.faqTitle}</PanelHeading>
          <div className="h-[388px] overflow-hidden">
            <Lines n={17} />
          </div>
        </div>
        <Skeleton className="h-10 w-full rounded-full sm:w-[186px]" />
      </div>
    </section>
  );

  // The other pages: a heading and a block. Fixed heights are the real
  // sections' (desktop / mobile).
  const block = (
    <section className="flex flex-col gap-4 overflow-hidden">
      <Skeleton className="h-[35px] w-2/5" />
      <Skeleton className="w-full flex-1 rounded-2xl" />
    </section>
  );
  const pages = [
    focus,
    <div key="u" className="h-[708px] overflow-hidden sm:h-[642px]">{block}</div>,
    <div key="p" className="h-[708px] overflow-hidden sm:h-[1075px]">{block}</div>,
    <div key="s" className="h-[558px] overflow-hidden sm:h-[459px]">{block}</div>,
  ];

  return (
    <SubPageSkeleton
      names={a.slideNames}
      pages={pages.map((node, i) => ({ key: i, node }))}
    />
  );
}

/* ----------------------------- Project ---------------------------- */

export function ProjectSkeleton() {
  const { t, lang } = useLanguage();
  const { slug } = useParams();
  const proyecto = getProyectoBySlug(slug, lang);
  // Same page list as ProjectView, so the dots match from the first frame.
  const anchors = proyecto ? getAnchors(proyecto) : ["overview"];
  const slideIds = proyecto?.gallery
    ? [anchors[0], "galeria", ...anchors.slice(1)]
    : anchors;
  const names = slideIds.map((id) =>
    id === "galeria"
      ? t.projects.gallery
      : proyecto
        ? getAnchorLabel(proyecto, id, {
            overview: t.projects.description,
            others: t.projects.otherProjects,
          })
        : id,
  );
  const tags = (proyecto?.tags ?? []).map((tag) => t.tags[tag] ?? tag);
  const linkCount = proyecto?.links?.filter((l) => l.href).length ?? 0;

  const overview = (
    <div className="flex flex-col gap-8">
      <Skeleton className="aspect-video w-full rounded-2xl" />
      <div className="flex flex-col gap-2">
        {proyecto ? (
          <h1 className="titulo text-3xl leading-[1.1] sm:text-4xl">
            {proyecto.title}
          </h1>
        ) : (
          <Skeleton className="h-10 w-2/3" />
        )}
        <p className="txt text-(--suave)">
          {/* Same markup as ProjectView: the separator stays with its tag. */}
          {tags.map((tag, i) => (
            <Fragment key={tag}>
              <span className="whitespace-nowrap">
                {tag}
                {i < tags.length - 1 ? " /" : ""}
              </span>{" "}
            </Fragment>
          ))}
        </p>
      </div>
      {linkCount > 0 && (
        <div className="flex gap-3 max-sm:flex-col">
          {Array.from({ length: linkCount }, (_, i) => (
            <Skeleton key={i} className="h-10 w-full rounded-full sm:w-40" />
          ))}
        </div>
      )}
      <Lines n={7} sm={3} row="h-7" bar="h-5" />
      <div className="h-80 overflow-hidden sm:h-32">
        <Lines n={14} />
      </div>
      <div className="flex flex-col gap-2">
        <h2 className="titulo text-xl sm:text-2xl">{t.projects.description}</h2>
        <Lines n={16} sm={6} />
      </div>
      {proyecto?.gallery && (
        <Skeleton className="hidden h-[354px] w-full rounded-2xl sm:block" />
      )}
    </div>
  );

  return (
    <SubPageSkeleton
      names={names}
      pages={slideIds.map((id, i) => ({
        key: id,
        node:
          i === 0 ? (
            overview
          ) : (
            <div className="h-[708px] overflow-hidden">
              <Lines n={25} />
            </div>
          ),
        mobileOnly: i > 0,
      }))}
    />
  );
}

"use client";

import Link from "next/link";
import SlideCarousel from "./SlideCarousel";
import ConceptMap from "./ConceptMap";
import PinterestPanel from "./PinterestPanel";
import SpotifyPanel from "./SpotifyPanel";
import RollText from "../atoms/RollText";
import { useLanguage } from "../../i18n/LanguageContext";

export default function AboutView({ pins = [] }) {
  const { t, localize } = useLanguage();
  const a = t.about;

  const focus = (
    <section
      data-cursor="about-focus"
      className="panel flex h-full flex-col sm:h-auto"
      aria-label={a.ariaLabel}
    >
      {/* The scroller sits inside the card's padding (see "Scrollbars" in STYLES.md). */}
      <div className="flex min-h-0 flex-1 flex-col gap-6 overflow-y-auto scroll-thin sm:overflow-visible">
        <div className="flex flex-col gap-3">
          <h1 className="titulo text-3xl">{a.title}</h1>
          {a.lead.map((p) => (
            <p key={p} className="txt">
              {p}
            </p>
          ))}
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="titulo text-2xl">{a.pathsTitle}</h2>
          <ul className="grid list-none gap-3 sm:grid-cols-2">
            {a.paths.map((p) => (
              <li
                key={p.title}
                className="flex flex-col gap-2 rounded-2xl border border-(--gris) p-4"
              >
                <h3 className="titulo text-xl">{p.title}</h3>
                <p className="txt">{p.text}</p>
                <p className="txt mt-auto pt-1 text-sm text-(--gris)">
                  {p.tags.join(" · ")}
                </p>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="titulo text-2xl">{a.processTitle}</h2>
          <ol className="flex list-none flex-col gap-2">
            {a.process.map(([name, text], i) => (
              <li key={name} className="txt flex gap-3">
                <span className="titulo w-5 shrink-0 text-(--gris)">
                  {i + 1}
                </span>
                <span>
                  <strong className="font-semibold">{name}.</strong> {text}
                </span>
              </li>
            ))}
          </ol>
        </div>

        <Link
          href={localize("/contacto")}
          className="roll-host txt w-fit rounded-full border border-(--negro) bg-(--negro) px-4 py-2 text-(--surface) focus-ring"
        >
          <RollText text={t.intro.workTogether} />
        </Link>
      </div>
    </section>
  );

  return (
    <div className="flex h-full w-full flex-col sm:h-auto">
      <SlideCarousel
        homeHref={localize("/")}
        names={a.slideNames}
        desktopClassName="sm:grid sm:grid-cols-1 sm:gap-y-8"
        slides={[
          { key: "focus", node: focus },
          { key: "universe", node: <ConceptMap /> },
          { key: "pinterest", node: <PinterestPanel pins={pins} /> },
          { key: "spotify", node: <SpotifyPanel /> },
        ]}
      />
    </div>
  );
}

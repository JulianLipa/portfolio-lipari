"use client";

import Link from "next/link";
import SubPage from "./SubPage";
import ConceptMap from "./ConceptMap";
import PinterestPanel from "./PinterestPanel";
import SpotifyPanel from "./SpotifyPanel";
import RollText from "../atoms/RollText";
import FaqItem from "../molecules/FaqItem";
import { useLanguage } from "../../i18n/LanguageContext";

export default function AboutView({ pins = [], cvHref = null }) {
  const { t, localize } = useLanguage();
  const a = t.about;

  const focus = (
    <section
      data-cursor="about-focus"
      className="flex flex-col"
      aria-label={a.ariaLabel}
    >
      {/* The scroller sits inside the card's padding (see "Scrollbars" in STYLES.md). */}
      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-3">
          <h1 className="titulo text-[1.625rem] leading-[1.15] sm:text-3xl">{a.title}</h1>
          {a.lead.map((p) => (
            <p key={p} className="txt">
              {p}
            </p>
          ))}
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="titulo text-xl sm:text-2xl">{a.pathsTitle}</h2>
          <ul className="grid list-none gap-3 sm:grid-cols-2">
            {a.paths.map((p) => (
              <li
                key={p.title}
                className="flex flex-col gap-2 border-t border-(--azul) pt-3"
              >
                <h3 className="titulo text-xl">{p.title}</h3>
                <p className="txt">{p.text}</p>
                <p className="txt mt-auto pt-1 text-sm text-(--suave)">
                  {p.tags.join(" / ")}
                </p>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="titulo text-xl sm:text-2xl">{a.processTitle}</h2>
          <ol className="flex list-none flex-col gap-2">
            {a.process.map(([name, text], i) => (
              <li key={name} className="txt flex gap-3">
                <span className="titulo w-5 shrink-0 text-(--suave)">
                  {i + 1}
                </span>
                <span>
                  <strong className="font-semibold">{name}.</strong> {text}
                </span>
              </li>
            ))}
          </ol>
        </div>


        <div className="flex flex-col gap-3">
          <h2 className="titulo text-xl sm:text-2xl">{a.factsTitle}</h2>
          <dl className="txt grid gap-x-6 gap-y-2 sm:grid-cols-[auto_1fr]">
            {a.facts.map(([k, v]) => (
              <div key={k} className="contents">
                <dt className="text-(--suave)">{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
          {/* Only when a CV file exists in public/cv (see lib/cv.js). */}
          {cvHref && (
            <a
              href={cvHref}
              download
              className="roll-host txt inline-flex h-10 w-fit cursor-pointer items-center justify-center gap-2 rounded-full border border-(--gris) px-4 transition-colors duration-300 focus-ring max-sm:w-full sm:hover:border-(--negro)"
            >
              <RollText text={a.cvDownload} />
              <span aria-hidden="true">↓</span>
            </a>
          )}
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="titulo text-xl sm:text-2xl">{a.faqTitle}</h2>
          <div className="flex flex-col gap-2">
            {a.faq.map(({ q, a: answer }) => (
              <FaqItem key={q} question={q} answer={answer} />
            ))}
          </div>
        </div>
        <Link
          href={localize("/contacto")}
          className="roll-host txt w-fit rounded-full border border-(--azul) bg-(--azul) inline-flex h-10 items-center justify-center px-4 text-white focus-ring max-sm:flex max-sm:w-full max-sm:justify-center max-sm:text-center"
        >
          <RollText text={t.intro.workTogether} />
        </Link>
      </div>
    </section>
  );

  return (
    <SubPage
      names={a.slideNames}
      pages={[
        { key: "focus", node: focus },
        { key: "universe", node: <ConceptMap /> },
        { key: "pinterest", node: <PinterestPanel pins={pins} /> },
        { key: "spotify", node: <SpotifyPanel /> },
      ]}
    />
  );
}

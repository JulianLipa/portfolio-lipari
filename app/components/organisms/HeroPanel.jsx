"use client";

import MateCounter from "../atoms/MateCounter";
import TechStack from "../molecules/TechStack";
import EmailCopy from "../molecules/EmailCopy";
import RotatingWords from "../molecules/RotatingWords";
import TransitionText from "../atoms/TransitionText";
import { useEffect, useState } from "react";
import Skeleton from "../atoms/Skeleton";
import Link from "next/link";
import Tooltip from "../atoms/Tooltip";
import RollText from "../atoms/RollText";
import Collapse from "../atoms/Collapse";
import { useCursorTagSetting } from "../../prefs/CursorTagContext";
import { useLanguage } from "../../i18n/LanguageContext";

export default function HeroPanel({ onViewProjects }) {
  const { t, localize } = useLanguage();
  const [aboutOpen, setAboutOpen] = useState(false);
  const { enabled: tagEnabled } = useCursorTagSetting();
  // The tagline is only shown once the fonts are loaded, so it appears in its
  // final layout; until then a skeleton holds its place (no two-step render).
  const [ready, setReady] = useState(false);
  useEffect(() => {
    let on = true;
    (document.fonts?.ready ?? Promise.resolve()).then(() =>
      requestAnimationFrame(() => on && setReady(true)),
    );
    return () => {
      on = false;
    };
  }, []);

  // With the cursor tag off there is no hover hint, so the button grows on
  // hover to reveal the label (rolling in) next to the emoji.
  const aboutButton = (
    <button
      data-cursor="about"
      type="button"
      aria-label={t.intro.aboutMe}
      aria-expanded={aboutOpen}
      onClick={() => setAboutOpen((o) => !o)}
      className={`txt group flex max-sm:hidden h-10 items-center justify-center rounded-full border border-(--gris) px-2.5 cursor-pointer focus-ring sm:transition-colors sm:duration-300 sm:hover:border-(--negro) ${
        tagEnabled ? "w-10" : "roll-host"
      }`}
    >
      <span aria-hidden="true">🙋🏻‍♂️</span>
      {!tagEnabled && (
        <span className="grid grid-cols-[0fr] transition-[grid-template-columns] duration-500 ease-out sm:group-hover:grid-cols-[1fr] group-focus-visible:grid-cols-[1fr]">
          <span className="min-w-0 overflow-hidden whitespace-nowrap">
            <span className="block pl-2 pr-1.5">
              <RollText text={t.intro.aboutMe} />
            </span>
          </span>
        </span>
      )}
    </button>
  );

  return (
    // Mobile: two cards (content + a footer card of its own), as tall as their content.
    // Desktop: one card (`panel-sm` wraps, `slide-panel` parts go flat).
    <div data-cursor="hero" className="panel-sm flex flex-col gap-4">
      <section
        aria-label={t.hero.ariaLabel}
        className="slide-panel flex flex-col"
      >
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-4">
            <TechStack />

            <div className="relative">
              {/* Remounts when ready: the entrance animation then plays on the final layout. */}
              <div
                key={ready ? "on" : "off"}
                className={ready ? "" : "invisible"}
              >
                <h2
                  data-cursor="tagline"
                  className="titulo text-[1.625rem] leading-[1.15] sm:text-3xl"
                >
                  {t.hero.taglineLines.map((line, i) => (
                    <span key={line}>
                      <TransitionText
                        as="span"
                        className="block sm:inline"
                        text={line}
                        charDelay={12}
                      />
                      {i < t.hero.taglineLines.length - 1 ? " " : null}
                    </span>
                  ))}{" "}
                  <RotatingWords
                    words={t.rotatingWords}
                    className="text-green-700"
                  />
                </h2>
              </div>
              {!ready && (
                <div
                  aria-hidden="true"
                  className="absolute inset-0 flex flex-col gap-3"
                >
                  <Skeleton className="h-6 w-full" />
                  <Skeleton className="h-6 w-4/5" />
                  <Skeleton className="h-6 w-3/5" />
                </div>
              )}
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <div className="flex flex-wrap gap-2">
              <button
                data-cursor="see-projects"
                type="button"
                onClick={onViewProjects}
                className="roll-host txt group inline-flex cursor-pointer items-center gap-2 rounded-full border border-(--negro) bg-(--negro) px-4 py-2 text-(--surface) focus-ring"
              >
                <RollText text={t.intro.viewProjects} />
                {/* Mobile projects sit to the right; desktop, below. */}
                <span
                  aria-hidden="true"
                  className="transition-transform duration-300 max-sm:group-hover:translate-x-0.5 sm:group-hover:translate-y-0.5"
                >
                  <span className="sm:hidden">→</span>
                  <span className="hidden sm:inline">↓</span>
                </span>
              </button>
              {tagEnabled ? (
                <Tooltip label={t.intro.aboutMe}>{aboutButton}</Tooltip>
              ) : (
                aboutButton
              )}
            </div>
            {/* On mobile the bio lives on the last screen (IntroPanel). */}
            <div className="max-sm:hidden">
              <Collapse open={aboutOpen}>
                <div className="flex flex-col gap-2">
                  <p className="txt">{t.intro.bio}</p>
                  <Link
                    href={localize("/sobre-mi")}
                    className="btn-brand roll-host txt w-fit px-4 py-2 focus-ring"
                  >
                    <RollText text={t.intro.aboutMore} />
                  </Link>
                </div>
              </Collapse>
            </div>
          </div>

          <EmailCopy email="julianlipari1@gmail.com" />
        </div>
      </section>

      <footer
        data-cursor="footer"
        className="slide-panel txt shrink-0 text-(--gris)"
      >
        <span aria-hidden="true">🇦🇷</span> ·{" "}
        <TransitionText text={t.hero.location} charDelay={8} /> ·{" "}
        <TransitionText text={t.hero.availability} charDelay={8} /> ·{" "}
        <MateCounter />
      </footer>
    </div>
  );
}

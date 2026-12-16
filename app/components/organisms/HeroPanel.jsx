"use client";

import MateCounter from "../atoms/MateCounter";
import TechStack from "../molecules/TechStack";
import EmailCopy from "../molecules/EmailCopy";
import ViewProjectsButton from "../molecules/ViewProjectsButton";
import RotatingWords from "../molecules/RotatingWords";
import TransitionText from "../atoms/TransitionText";
import { useEffect, useState } from "react";
import Skeleton from "../atoms/Skeleton";
import { useLanguage } from "../../i18n/LanguageContext";

export default function HeroPanel({ onViewProjects }) {
  const { t } = useLanguage();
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

  return (
    // Mobile: `contents` hands the two cards (content + a footer card of its own)
    // to the page, whose single gap spaces them like every other section; the
    // footer card goes last (order-last): it closes the page.
    // Desktop: one card (`panel-sm` wraps, `slide-panel` parts go flat).
    <div
      data-cursor="hero"
      className="panel-sm flex flex-col gap-4 max-sm:contents"
    >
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

          {/* Desktop: the CTA and the email side by side (same type size).
              Mobile: stacked, full width, the email first (flex-col-reverse). */}
          <div className="flex flex-col-reverse gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-2">
            <ViewProjectsButton onClick={onViewProjects} />
            <EmailCopy email="julianlipari1@gmail.com" />
          </div>
        </div>
      </section>

      <footer
        data-cursor="footer"
        className="slide-panel txt shrink-0 text-(--suave) max-sm:order-last"
      >
        <span aria-hidden="true">🇦🇷</span> /{" "}
        <TransitionText text={t.hero.location} charDelay={8} /> /{" "}
        <TransitionText text={t.hero.availability} charDelay={8} /> /{" "}
        <MateCounter />
      </footer>
    </div>
  );
}

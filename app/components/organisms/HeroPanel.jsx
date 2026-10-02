"use client";

import MateCounter from "../atoms/MateCounter";
import TechStack from "../molecules/TechStack";
import EmailCopy from "../molecules/EmailCopy";
import RotatingWords from "../molecules/RotatingWords";
import TransitionText from "../atoms/TransitionText";
import { useState } from "react";
import Link from "next/link";
import Tooltip from "../atoms/Tooltip";
import RollText from "../atoms/RollText";
import Collapse from "../atoms/Collapse";
import { useCursorTagSetting } from "../../prefs/CursorTagContext";
import { useLanguage } from "../../i18n/LanguageContext";

export default function HeroPanel() {
  const { t, localize } = useLanguage();
  const [aboutOpen, setAboutOpen] = useState(false);
  const { enabled: tagEnabled } = useCursorTagSetting();

  // With the cursor tag off there is no hover hint, so the button grows on
  // hover to reveal the label (rolling in) next to the emoji.
  const aboutButton = (
    <button
      data-cursor="about"
      type="button"
      aria-label={t.intro.aboutMe}
      aria-expanded={aboutOpen}
      onClick={() => setAboutOpen((o) => !o)}
      className={`txt group flex h-10 items-center justify-center rounded-full border border-(--gris) px-2.5 cursor-pointer focus-ring sm:transition-colors sm:duration-300 sm:hover:border-(--negro) ${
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
    <section
      data-cursor="hero"
      className="panel flex flex-col h-full sm:h-auto pt-2! pl-2! sm:pt-8! sm:pl-8!"
      aria-label={t.hero.ariaLabel}
    >
      <div className="flex flex-col gap-4 h-full overflow-y-auto scroll-thin pt-6 pl-6 sm:h-auto sm:overflow-visible sm:pt-0 sm:pl-0">
        <div className="flex flex-col gap-4">
          <TechStack />

          <h2 data-cursor="tagline" className="titulo text-3xl">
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
            <RotatingWords words={t.rotatingWords} className="text-green-700" />
          </h2>
        </div>

        <div className="flex flex-col gap-3">
          <div className="flex flex-wrap gap-2">
            <Link
              data-cursor="cta"
              href={localize("/contacto")}
              className="roll-host txt rounded-full border border-(--negro) bg-(--negro) text-(--surface) px-4 py-2 focus-ring"
            >
              <RollText text={t.intro.workTogether} />
            </Link>
            {tagEnabled ? (
              <Tooltip label={t.intro.aboutMe}>{aboutButton}</Tooltip>
            ) : (
              aboutButton
            )}
          </div>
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

        <EmailCopy email="julianlipari1@gmail.com" />

        <footer
          data-cursor="footer"
          className="txt text-(--gris) mt-auto pt-8 sticky bottom-0 bg-(--surface) border-t border-(--gris)/30 sm:static sm:mt-0 sm:pt-0 sm:bg-transparent sm:border-0"
        >
          <span aria-hidden="true">🇦🇷</span> ·{" "}
          <TransitionText text={t.hero.location} charDelay={8} /> ·{" "}
          <TransitionText text={t.hero.availability} charDelay={8} /> ·{" "}
          <MateCounter />
        </footer>
      </div>
    </section>
  );
}

"use client";

import TechStack from "../molecules/TechStack";
import EmailCopy from "../molecules/EmailCopy";
import RotatingWords from "../molecules/RotatingWords";
import TransitionText from "../atoms/TransitionText";
import { useLanguage } from "../../i18n/LanguageContext";

export default function HeroPanel() {
  const { t } = useLanguage();

  return (
    <section className="panel flex flex-col gap-3" aria-label={t.hero.ariaLabel}>
      <TechStack />

      <p className="titulo text-3xl">
        <TransitionText text={t.hero.taglinePrefix} charDelay={12} />{" "}
        <RotatingWords words={t.rotatingWords} className="text-green-700" />
      </p>

      <EmailCopy email="julianlipari1@gmail.com" />

      <p className="txt text-(--gris)">
        <span aria-hidden="true">🇦🇷</span> ·{" "}
        <TransitionText text={t.hero.location} charDelay={8} /> ·{" "}
        <TransitionText text={t.hero.availability} charDelay={8} />
      </p>
    </section>
  );
}

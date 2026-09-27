"use client";

import Image from "next/image";
import { useLanguage } from "../../i18n/LanguageContext";
import LanguageSwitcher from "../atoms/LanguageSwitcher";
import TransitionText from "../atoms/TransitionText";

export default function IntroPanel() {
  const { t } = useLanguage();

  return (
    <section
      className="w-full flex flex-col gap-4 panel"
      aria-label={t.intro.ariaLabel}
    >
      <div className="flex flex-col gap-2">
        <Image src="/isologo.svg" alt="" width={30} height={30} priority />

        <h1 className="titulo font-black text-4xl text-(--azul)">
          {t.intro.name}
        </h1>
      </div>

      <div className="relative w-full aspect-square">
        <Image
          src="/profile/esta.png"
          alt={t.intro.name}
          fill
          sizes="1000px"
          quality={90}
          className="rounded-2xl object-cover"
        />
      </div>

      <TransitionText as="p" className="txt" text={t.intro.bio} charDelay={4} />

      <footer className="mt-2 flex">
        <LanguageSwitcher />
      </footer>
    </section>
  );
}

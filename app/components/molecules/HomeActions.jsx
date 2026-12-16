"use client";

import Link from "next/link";
import RollText from "../atoms/RollText";
import LinkPending from "../atoms/LinkPending";
import { useLanguage } from "../../i18n/LanguageContext";

const button =
  "roll-host txt relative inline-flex h-10 w-full items-center justify-center gap-2 rounded-full px-4 focus-ring";

// Mobile home, between the projects and the footer: talk (the contact chat, with
// flowing brand colours) and, below it, "about me" as the black primary button.
export default function HomeActions() {
  const { t, localize } = useLanguage();
  return (
    <div className="flex flex-col gap-3 sm:hidden">
      <Link href={localize("/contacto")} className={`${button} btn-talk`}>
        {/* Outside RollText: it splits characters and would break the emoji. */}
        <span aria-hidden="true">💬</span>
        <RollText text={t.home.talk} />
        <LinkPending />
      </Link>
      <Link
        href={localize("/sobre-mi")}
        className={`${button} border border-(--negro) bg-(--negro) text-(--surface)`}
      >
        <RollText text={t.home.about} />
        <LinkPending />
      </Link>
    </div>
  );
}

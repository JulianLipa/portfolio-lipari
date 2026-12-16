"use client";

import EmailCopy from "../molecules/EmailCopy";
import SocialButtons from "../molecules/SocialButtons";
import { useLanguage } from "../../i18n/LanguageContext";

export default function SiteFooter() {
  const { t } = useLanguage();
  return (
    <footer className="flex flex-col gap-4 border-t border-(--gris) pt-8">
      <h2 className="titulo text-xl">{t.home.footerTitle}</h2>
      <EmailCopy email="julianlipari1@gmail.com" />
      <SocialButtons />
    </footer>
  );
}

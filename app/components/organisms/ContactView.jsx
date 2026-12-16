"use client";

import SubPage from "./SubPage";
import ContactChat from "./ContactChat";
import { useLanguage } from "../../i18n/LanguageContext";

// The contact subpage: one full-height page holding the conversation.
export default function ContactView() {
  const { t } = useLanguage();
  return (
    <SubPage
      names={[t.contact.heading]}
      pages={[{ key: "contact", node: <ContactChat />, fill: true }]}
    />
  );
}

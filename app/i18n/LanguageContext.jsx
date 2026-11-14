"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { getTranslations } from "./translations";
import { LOCALE_COOKIE, localizePath, splitLocale } from "./config";

const LanguageContext = createContext(null);

// `initialLang` comes from the URL (/es, /en). Toggling updates the state and
// the address bar in place (history.replaceState) so the persistent shell keeps
// its animations; links then navigate within the new locale.
export function LanguageProvider({ initialLang, children }) {
  const [lang, setLang] = useState(initialLang);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.cookie = `${LOCALE_COOKIE}=${lang}; path=/; max-age=31536000; samesite=lax`;
  }, [lang]);

  const toggleLang = () => {
    const next = lang === "es" ? "en" : "es";
    const { path } = splitLocale(window.location.pathname);
    // The UI kit has no language prefix (/ui-kit): keep its address as is.
    if (!path.startsWith("/ui-kit"))
      window.history.replaceState(
        null,
        "",
        `${localizePath(next, path)}${window.location.search}${window.location.hash}`,
      );
    setLang(next);
  };

  const localize = (path = "/") => localizePath(lang, path);
  const t = getTranslations(lang);

  return (
    <LanguageContext.Provider value={{ lang, toggleLang, localize, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return ctx;
}

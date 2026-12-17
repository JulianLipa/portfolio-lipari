import en from "./locales/en";
import es from "./locales/es";

const translations = { es, en };

export const getTranslations = (lang) => translations[lang] ?? translations.es;

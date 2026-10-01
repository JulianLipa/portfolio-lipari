export const locales = ["es", "en"];
export const defaultLocale = "es";
export const LOCALE_COOKIE = "language";

export const hasLocale = (value) => locales.includes(value);

// "/es/proyectos/x" -> { lang: "es", path: "/proyectos/x" }
export function splitLocale(pathname) {
  const [, first, ...rest] = pathname.split("/");
  if (hasLocale(first)) return { lang: first, path: `/${rest.join("/")}` };
  return { lang: null, path: pathname };
}

// localizePath("en", "/contacto") -> "/en/contacto"; localizePath("es", "/") -> "/es"
export const localizePath = (lang, path = "/") =>
  `/${lang}${path === "/" ? "" : path}`;

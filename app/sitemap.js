import { proyectos } from "./data/proyectos";
import { locales, localizePath } from "./i18n/config";
import { SITE_URL } from "./lib/seo";

const paths = ["/", "/contacto", ...proyectos.map((p) => `/proyectos/${p.slug}`)];

export default function sitemap() {
  return paths.flatMap((path) =>
    locales.map((lang) => ({
      url: `${SITE_URL}${localizePath(lang, path)}`,
      lastModified: new Date(),
      changeFrequency: path === "/" ? "monthly" : "yearly",
      priority: path === "/" ? 1 : path === "/contacto" ? 0.7 : 0.8,
      alternates: {
        languages: Object.fromEntries(
          locales.map((l) => [l, `${SITE_URL}${localizePath(l, path)}`]),
        ),
      },
    })),
  );
}

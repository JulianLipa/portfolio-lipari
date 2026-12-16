import { proyectos } from "./data/proyectos";
import { locales, localizePath } from "./i18n/config";
import { LAST_UPDATED, SITE_URL } from "./lib/seo";

const url = (lang, path) => `${SITE_URL}${localizePath(lang, path)}`;

// `lastModified` is a fixed date (LAST_UPDATED in lib/seo.js), not "now": a
// sitemap that changes on every build teaches crawlers to ignore the field.
const entries = [
  { path: "/", priority: 1, changeFrequency: "monthly" },
  { path: "/sobre-mi", priority: 0.8, changeFrequency: "monthly" },
  { path: "/contacto", priority: 0.7, changeFrequency: "yearly" },
  ...proyectos.map((p) => ({
    path: `/proyectos/${p.slug}`,
    priority: 0.8,
    changeFrequency: "yearly",
    images: [`${SITE_URL}${p.image}`],
    ...(p.video
      ? {
          videos: [
            {
              title: p.video.title,
              description: p.video.description,
              thumbnail_loc: `${SITE_URL}${p.video.poster}`,
              content_loc: `${SITE_URL}${p.video.src}`,
            },
          ],
        }
      : {}),
  })),
];

export default function sitemap() {
  return entries.flatMap(({ path, priority, changeFrequency, images, videos }) =>
    locales.map((lang) => ({
      url: url(lang, path),
      lastModified: LAST_UPDATED,
      changeFrequency,
      priority,
      ...(images ? { images } : {}),
      ...(videos ? { videos } : {}),
      alternates: {
        languages: Object.fromEntries(
          [...locales.map((l) => [l, url(l, path)]), ["x-default", url("es", path)]],
        ),
      },
    })),
  );
}

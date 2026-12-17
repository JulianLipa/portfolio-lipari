import butaca from "./projects/butaca";
import butacaEn from "./projects/butaca.en";
import barrial from "./projects/barrial";
import barrialEn from "./projects/barrial.en";
import graffo from "./projects/graffo";
import graffoEn from "./projects/graffo.en";

export const OTHERS_ANCHOR = "otros-proyectos";

// Anchor ids for the project page: the top ("overview"), one per section and
// the closing "other projects" banner.
export const getAnchors = (proyecto) => [
  "overview",
  ...(proyecto.sections ?? []).map((section) => section.slug),
  OTHERS_ANCHOR,
];

// The order here is the order on the home page.
export const proyectos = [butaca, barrial, graffo];

// Spanish is the source; other locales overlay their copy (objects by key,
// arrays by index) so non-text fields (paths, sizes, colors) are shared.
const merge = (base, over) => {
  if (over === undefined) return base;
  if (Array.isArray(base)) return base.map((item, i) => merge(item, over[i]));
  if (base && typeof base === "object")
    return Object.fromEntries(
      Object.entries(base).map(([k, v]) => [k, merge(v, over[k])]),
    );
  return over;
};

const overlays = {
  en: { "cineclub-butaca": butacaEn, barrial: barrialEn, graffo: graffoEn },
};
const cache = new Map();

// Projects in `lang`. Results are cached so references stay stable.
export const getProyectos = (lang = "es") => {
  if (!overlays[lang]) return proyectos;
  if (!cache.has(lang))
    cache.set(
      lang,
      proyectos.map((p) => merge(p, overlays[lang][p.slug])),
    );
  return cache.get(lang);
};

export const getProyectoBySlug = (slug, lang = "es") =>
  getProyectos(lang).find((p) => p.slug === slug);

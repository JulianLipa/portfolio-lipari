import fs from "node:fs";
import path from "node:path";

// The CV is a plain file the owner drops in public/cv/ (see docs/content-guide.md):
//   julian-lipari-cv-es.pdf   Spanish version
//   julian-lipari-cv-en.pdf   English version
// The page links the one in the visitor's language, or the other one if that is
// all there is. With no file the About page simply shows no download button, so
// there is never a dead link. Server-only (reads the disk at build/render time).
export function getCvHref(lang) {
  const other = lang === "es" ? "en" : "es";
  for (const l of [lang, other]) {
    const name = `julian-lipari-cv-${l}.pdf`;
    if (fs.existsSync(path.join(process.cwd(), "public", "cv", name)))
      return `/cv/${name}`;
  }
  return null;
}

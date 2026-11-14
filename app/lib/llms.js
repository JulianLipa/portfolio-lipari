import { getProyectos } from "../data/proyectos";
import { getTranslations } from "../i18n/translations";
import { localizePath } from "../i18n/config";
import { CONTACT_EMAIL, SITE_NAME, SITE_URL, SOCIALS, seo } from "./seo";

// Plain-text summaries for AI assistants (llmstxt.org convention). Built from
// the same data as the site, so they never drift from it.
const link = (lang, path) => `${SITE_URL}${localizePath(lang, path)}`;

export function llmsTxt() {
  const out = [`# ${SITE_NAME}`, ""];
  out.push(`> ${seo.en.description}`, "", `> ${seo.es.description}`, "");
  out.push(
    `${SITE_NAME} is a UX/UI designer and frontend developer based in Buenos Aires, Argentina. The site is available in Spanish (/es) and English (/en).`,
    "",
  );
  for (const lang of ["en", "es"]) {
    const a = getTranslations(lang).about;
    out.push(`## ${lang === "en" ? "Pages (English)" : "Páginas (español)"}`, "");
    out.push(`- [${seo[lang].title}](${link(lang, "/")}): ${seo[lang].description}`);
    out.push(`- [${seo[lang].about.title}](${link(lang, "/sobre-mi")}): ${seo[lang].about.description}`);
    out.push(`- [${seo[lang].contact.title}](${link(lang, "/contacto")}): ${seo[lang].contact.description}`);
    for (const p of getProyectos(lang)) {
      out.push(`- [${p.title}](${link(lang, `/proyectos/${p.slug}`)}): ${p.oneLiner}`);
    }
    out.push("", `### ${a.factsTitle}`, "");
    a.facts.forEach(([k, v]) => out.push(`- ${k}: ${v}`));
    out.push("");
  }
  out.push("## Optional", "", `- [Full content](${SITE_URL}/llms-full.txt)`);
  SOCIALS.forEach((u) => out.push(`- [Profile](${u})`));
  out.push(`- Email: ${CONTACT_EMAIL}`, "");
  return out.join("\n");
}

export function llmsFullTxt() {
  const out = [`# ${SITE_NAME} — full content`, ""];
  for (const lang of ["en", "es"]) {
    const t = getTranslations(lang);
    const a = t.about;
    out.push(`# ${lang === "en" ? "English" : "Español"}`, "");
    out.push(`## ${seo[lang].title}`, seo[lang].description, "");
    out.push(`## ${a.title}`, ...a.lead, "");
    out.push(`### ${a.pathsTitle}`, "");
    a.paths.forEach((p) => out.push(`- ${p.title}: ${p.text} (${p.tags.join(", ")})`));
    out.push("", `### ${a.processTitle}`, "");
    a.process.forEach(([n, d], i) => out.push(`${i + 1}. ${n}: ${d}`));
    out.push("", `### ${a.factsTitle}`, "");
    a.facts.forEach(([k, v]) => out.push(`- ${k}: ${v}`));
    out.push("", `### ${a.faqTitle}`, "");
    a.faq.forEach(({ q, a: ans }) => out.push(`**${q}**`, ans, ""));
    out.push(`## ${lang === "en" ? "Projects" : "Proyectos"}`, "");
    for (const p of getProyectos(lang)) {
      out.push(`### ${p.title} (${link(lang, `/proyectos/${p.slug}`)})`, p.oneLiner, "");
      out.push(`- ${t.projects.role}: ${p.role}`, `- ${t.projects.stack}: ${p.stack.join(", ")}`, `- ${t.projects.scope}: ${p.scope}`, "", p.description, "");
      for (const sec of p.sections ?? []) {
        out.push(`#### ${sec.title}`, ...(sec.intro ? [sec.intro] : []));
        (sec.items ?? []).forEach((it) => out.push(`- ${it.label}: ${it.text}`));
        out.push("");
      }
    }
  }
  return out.join("\n");
}

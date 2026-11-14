# 0005 · SEO y GEO derivados de los datos del sitio

**Estado:** Aceptada · **Fecha:** 2026-11

## Contexto
Posicionar en buscadores y ser citado por motores de IA exige metadatos,
datos estructurados y resúmenes legibles por máquinas que **coincidan** con el
contenido visible.

## Decisión
`lib/seo.js` centraliza títulos, descripciones y JSON-LD; `lib/llms.js` genera
`llms.txt`/`llms-full.txt`; sitemap, robots y tarjetas OG salen de los mismos
datos. El FAQ visible y el `FAQPage` comparten una única fuente
(`translations.about.faq`). Un `h1` por página; el nombre del panel es `<p>`.

## Consecuencias
- (+) Sin divergencia entre lo que ve la persona y lo que lee la máquina.
- (+) Agregar un proyecto actualiza todo automáticamente.
- (−) Los textos del FAQ deben mantenerse ciertos (son información de entidad).

# 0002 · Contenido en archivos de datos, sin CMS

**Estado:** Aceptada · **Fecha:** 2026-10

## Contexto
Hay pocos proyectos y cambian poco. El contenido necesita traducirse, derivar a
SEO/GEO y versionarse junto al código.

## Decisión
Proyectos en `app/data/proyectos.js` (español, fuente) con overlay en inglés
(`proyectos.en.js`) que se mezcla por clave/índice. Textos de UI en
`translations.js`. Sin CMS ni base de datos.

## Consecuencias
- (+) Cero dependencias y costos; todo en el repositorio, revisable por PR.
- (+) Una sola fuente alimenta UI, metadatos, JSON-LD y `llms.txt`.
- (−) Editar contenido requiere tocar archivos y desplegar.
- (−) Si el volumen crece, evaluar un CMS headless (este ADR se reemplazaría).

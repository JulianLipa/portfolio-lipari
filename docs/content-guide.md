# Guía de contenido

## Agregar un proyecto

1. **Imágenes** en `public/projects/<slug>/`:

   ```
   hero.webp           imagen principal (3:2 recomendada, ≤ 2000 px)
   gallery/            carrusel del resumen (webp, svg, mp4)
   research/ solution/ architecture/ identity/ ui-kit/    según las secciones
   ```
2. **Datos** en `app/data/projects/<nombre>.js` (y sumarlo a la lista de
   `app/data/proyectos.js`): `slug`, `title`, `tags`, `image`,
   **`imageAlt`**, `oneLiner`, `role`, `stack`, `scope`, `description`,
   `gallery`, `sections`, `links`. Cada ítem de `gallery` lleva `title` (corto y
   descriptivo, es lo que muestra el visor a pantalla completa; máx. 2 renglones
   en móvil) y `alt` (descripción completa para lectores de pantalla). Ambos se
   traducen en `<nombre>.en.js`.
3. **Inglés** en `app/data/projects/<nombre>.en.js` (registrado en `overlays`): solo textos y
   `alt` (mismo largo y orden que el original).
4. **SEO** en `app/lib/seo.js` → `seo.es.projects[slug]` y `seo.en.projects[slug]`
   (título ≤ 65 y descripción ≤ 155 caracteres).
5. **Tags nuevos** en `tags` de `i18n/locales/{es,en}.js` (es + en).
6. Verificar: `npm run build`, `/es/proyectos/<slug>`, `/en/proyectos/<slug>`,
   `/llms.txt`, `/sitemap.xml`.

`sitemap`, `llms.txt`, imagen social y JSON-LD se generan solos.

## Anatomía de una sección

| Campo | Uso |
| --- | --- |
| `slug`, `title`, `intro` | Ancla, título y bajada |
| `items[].label/text` | Puntos (el texto acepta `` `código` ``) |
| `items[].figures[]` | Imágenes: `src`, `alt`, `caption`, `width`, `height`, `large`, `background` |
| `items[].palettes[]` | Paletas de color (`name`, `role`, `value`) |
| `documents[]` | Documentos ampliables: `title`, `alt`, `image`, `background` |
| `uiKit.items[]` | Tarjetas hacia un UI kit externo: `title`, `alt`, `image`, `anchor` |

## Textos

- Tono: primera persona, directo, sin jerga innecesaria.
- Títulos descriptivos y con las palabras que la gente busca (ver [SEO.md](../SEO.md)).
- Nunca dejar un `alt` vacío o genérico ("Mockups", "Home"): ver
  [accessibility.md](accessibility.md#textos-alternativos).
- Fechas y cifras: verificables.

## Presupuestos en PDF

`docs/presupuestos/editor.html` (solo en la computadora, fuera del repositorio) es un editor autocontenido (abrir en Chrome):
edita el contenido, previsualiza y exporta a PDF con cada página ajustada a su
contenido. Guarda en el navegador y permite exportar/importar JSON.


## CV descargable (Sobre mí)

El botón "Descargar CV" del Resumen aparece solo si existe el archivo. Copiarlo en
`public/cv/` con estos nombres (`lib/cv.js` elige el del idioma de la visita, o el
otro si falta):

```
public/cv/julian-lipari-cv-es.pdf
public/cv/julian-lipari-cv-en.pdf
```

Sin archivos no hay botón ni link roto. Los datos del Resumen (título secundario,
certificación, idiomas…) están en `about.facts` de `i18n/locales/`.

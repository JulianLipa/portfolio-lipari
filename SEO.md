# SEO

Estrategia: posicionar en **Buenos Aires**, en **español e inglés**, para todos
los servicios (UX/UI, branding, diseño y desarrollo web, SEO, prototipado,
motion design).

## Implementación

| Pieza | Dónde |
| --- | --- |
| URLs por idioma `/es/...` y `/en/...` | `app/[lang]/`; `proxy.js` redirige `/` y rutas sin idioma (cookie `language` → `Accept-Language` → `es`, redirección 307). |
| Idioma | `app/i18n/config.js` (`locales`, `localizePath`, `splitLocale`); `LanguageProvider` recibe `initialLang` de la URL. Al alternar ES/EN se actualiza la URL en el lugar con `history.replaceState` (se conservan las animaciones) y el contenido se renderiza en el servidor en el idioma de la URL. |
| Metadatos, keywords y copy SEO | `app/lib/seo.js` (`seo[lang]`: title, description, keywords, rol, servicios, meta por proyecto y de contacto). Es la única fuente: la usan los metadatos y el texto visible. |
| Canonical + hreflang | `alternatesFor` / `pageMetadata` en `lib/seo.js`, cada página con su `generateMetadata`. `x-default` → `/es`. |
| Open Graph / Twitter | `pageMetadata`; imagen por defecto `app/opengraph-image.js`; los proyectos usan su imagen principal. |
| Datos estructurados | `personJsonLd` (Person + ProfessionalService, Buenos Aires) en `app/[lang]/layout.js`. |
| `sitemap.xml` y `robots.txt` | `app/sitemap.js`, `app/robots.js` (todas las páginas × idioma con alternates; `/ui-kit` y `/api` excluidos). |
| `noindex` | `/[lang]/ui-kit`. |
| Texto visible con keywords | Línea de rol bajo el nombre (`IntroPanel`) y lista de servicios en el hero; `h1` = nombre, `h2` = frase del hero. |

## Antes de publicar

- Definir `NEXT_PUBLIC_SITE_URL` (p. ej. `https://tudominio.com`) en el entorno; sin ella los canonical, el sitemap y el JSON-LD usan `http://localhost:3000`.
- Completar `sameAs` en `personJsonLd` con LinkedIn, GitHub, Behance, etc.
- Dar de alta el sitio en Google Search Console y enviar `/sitemap.xml`.

## Pendientes conocidos

- El contenido de los proyectos (`app/data/proyectos.js`) está solo en español; las páginas `/en/proyectos/...` tienen metadatos en inglés pero cuerpo en español. Traducirlo es lo que más aporta al SEO en inglés.
- Las keywords son hipótesis sin volumen medido: validarlas en Search Console / Keyword Planner y ajustar `lib/seo.js`.
- El título de la pestaña no cambia al alternar idioma sin recargar (sí es correcto para cada URL).
- Medir Core Web Vitals (imágenes grandes de proyectos) con PageSpeed Insights.

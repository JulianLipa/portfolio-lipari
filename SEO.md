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
| `noindex` | `/ui-kit` (servido desde `/es/ui-kit` por `proxy.js`). |
| Texto visible con keywords | Línea de rol bajo el nombre (`IntroPanel`) y lista de servicios en el hero; `h1` = nombre, `h2` = frase del hero. |

## Auditoría SEO + GEO (nov 2026)

GEO = Generative Engine Optimization: que ChatGPT, Claude, Perplexity, Gemini y
Google AI Overviews entiendan, citen y recomienden el sitio.

### Hallazgos y qué se corrigió

| Área | Antes | Ahora |
| --- | --- | --- |
| `<h1>` | 2 por página (nombre de los dos paneles) y 2 en Sobre mí / Contacto | **Uno por página**. El nombre del panel es un `<p>`; la home tiene un `h1` sr-only con la propuesta + ciudad (`app/[lang]/page.js`). |
| Dominio | Caía a `localhost` sin variable | Por defecto `https://www.julianlipari.com`; se sobrescribe con `NEXT_PUBLIC_SITE_URL` (`.env.example`). |
| Imagen social | Solo en proyectos; home, Sobre mí y Contacto sin `og:image` | Tarjetas 1200×630 por idioma y por proyecto (`opengraph-image.js`, `lib/ogCard.jsx`), prerenderizadas; `twitter:image` incluida. |
| Títulos / descripciones | Títulos de 78 caracteres, descripción de 181 | Títulos ≤ 65, descripciones ≤ 150 (`lib/seo.js`). |
| Datos estructurados | Solo `Person` + `ProfessionalService` | + `WebSite`, `CollectionPage` + `ItemList` (home), `AboutPage` + **`FAQPage`**, `ContactPage`, `CreativeWork` + `BreadcrumbList` por proyecto; `Person` con `sameAs` (Instagram, GitHub, Pinterest), `knowsLanguage`, `alumniOf`, `homeLocation`. Todo enlazado por `@id`. |
| Sitemap | `lastModified` = ahora (cambia en cada build) | Fecha fija `LAST_UPDATED` (`lib/seo.js`), `x-default` y **imágenes** de proyectos. |
| `robots.txt` | `*` genérico | + reglas explícitas para bots de IA (GPTBot, OAI-SearchBot, ClaudeBot, PerplexityBot, Google-Extended, Applebot-Extended…) y `host`. |
| GEO | — | `/llms.txt` y `/llms-full.txt` (es + en, generados desde los mismos datos que el sitio: `lib/llms.js`), bloque visible **Datos rápidos** y **Preguntas frecuentes** en Sobre mí (mismo texto que el `FAQPage`). |
| Metadatos | Sin `theme-color`, `viewport`, `manifest` ni ícono Apple | `viewport` + `theme-color` claro/oscuro, `manifest.webmanifest`, `apple-icon`, `googleBot` (`max-image-preview: large`, `max-snippet: -1`), `referrer`, `<link rel="alternate" type="text/plain">` a `llms.txt`, tokens de verificación por entorno. |
| Rendimiento (CWV) | Stack Sans por `@import` de Google Fonts (CSS bloqueante); retrato sin `priority` y con `sizes="1000px"` | Stack Sans autoalojada con `next/font` (0 requests externos de fuentes); retrato con `priority` y `sizes` real (LCP); AVIF/WebP. |
| Seguridad / cabeceras | Ninguna | `nosniff`, `Referrer-Policy`, `X-Frame-Options`, `Permissions-Policy`, HSTS; sin `X-Powered-By`; caché de 30 días + `stale-while-revalidate` para `/projects`, `/profile`, `/brand`, `/icons`. |

Verificado con `next build` (32 páginas, sin errores) y `next start`: canonical,
hreflang (`es`, `en`, `x-default`), `og:image` absolutas, JSON-LD y robots.

### Reglas para mantenerlo "irrompible"

- **Textos alternativos:** toda imagen lleva un `alt` descriptivo y traducido (política y
  fuentes en [docs/accessibility.md](docs/accessibility.md#textos-alternativos)). Revisión
  rápida: ninguna página debe tener `<img alt="">`.

- **Un `h1` por página**, dentro de la vista (nunca en `IntroPanel`).
- Todo texto nuevo del sitio va en `translations.js` (es + en) y, si es de un
  proyecto, en `data/proyectos.en.js`. `llms.txt` y los JSON-LD lo leen solos.
- Proyecto nuevo: agregarlo en `data/proyectos.js` (+ `.en.js`) y su `meta` en
  `seo.projects`; sitemap, `llms.txt`, OG y JSON-LD se generan solos.
- Al publicar cambios de contenido, actualizar `LAST_UPDATED` en `lib/seo.js`.
- Las respuestas del FAQ deben seguir siendo ciertas: el `FAQPage` y el texto
  visible salen de la misma fuente (`about.faq`).

## Antes de publicar (lo que no puedo hacer por vos)

1. Definir el dominio real en `NEXT_PUBLIC_SITE_URL` si no es `www.julianlipari.com`.
2. Alta en **Google Search Console** y **Bing Webmaster Tools**: pegar los tokens en
   `GOOGLE_SITE_VERIFICATION` / `BING_SITE_VERIFICATION` y enviar `/sitemap.xml`.
3. Completar `SOCIALS` en `lib/seo.js` (LinkedIn, Behance, etc.): cuantas más
   cuentas verificadas enlazadas, más fuerte es la entidad para Google y las IA.
4. Crear/reclamar el **Perfil de Negocio de Google** (Buenos Aires) y mantener
   nombre, rol y ciudad idénticos en todos los perfiles.
5. Validar con Rich Results Test y Schema Markup Validator, y medir con
   PageSpeed Insights (LCP, INP, CLS).
6. Conseguir backlinks y menciones (directorios de diseño, Behance, Awwwards,
   publicaciones propias): es lo que más mueve el ranking y las citas de las IA.

## Pendientes conocidos

- Las keywords son hipótesis sin volumen medido: validarlas en Search Console y
  ajustar `lib/seo.js`.
- El título de la pestaña no cambia al alternar idioma sin recargar (sí es
  correcto en cada URL).
- La raíz `/` redirige (307) según cookie / `Accept-Language`; `x-default` apunta
  a `/es`.
- Las imágenes de la galería son decorativas para SEO: sus `alt` están
  traducidos pero no son indexables como contenido propio.

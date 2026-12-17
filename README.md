# Portfolio · Julián Lipari

Portfolio bilingüe (es/en) de diseño UX/UI y desarrollo web. Presenta casos de
estudio, un perfil profesional (Sobre mí), un formulario de contacto y un
**sistema de diseño documentado** en `/ui-kit`.

[![Next.js](https://img.shields.io/badge/Next.js-16-black)](https://nextjs.org)
[![React](https://img.shields.io/badge/React-19-149eca)](https://react.dev)
[![Tailwind](https://img.shields.io/badge/Tailwind-4-38bdf8)](https://tailwindcss.com)

> **Atención:** esta versión de Next.js difiere de lo habitual. Antes de tocar
> APIs o convenciones, leer `AGENTS.md` y `node_modules/next/dist/docs/`.

## Objetivo

1. **Comunicar** el trabajo y la forma de trabajar de Julián a dos públicos:
   equipos/empresas (B2B, SaaS) y emprendimientos/negocios locales.
2. **Convertir** visitas en consultas (formulario de contacto, mail).
3. **Ser encontrable** por buscadores y por motores de IA (SEO + GEO).
4. Funcionar como **pieza de portfolio en sí misma**: rendimiento, accesibilidad
   y un sistema de diseño coherente y documentado.

## Stack

| Capa | Tecnología |
| --- | --- |
| Framework | Next.js 16 (App Router, SSG con `generateStaticParams`, `proxy.js`) |
| UI | React 19 · Tailwind CSS v4 · tokens CSS propios |
| Tipografías | Stack Sans Headline (títulos) · 42dot Sans (texto); ambas locales (`app/fonts/`, `next/font/local`) |
| Contenido | Archivos de datos (`app/data`) + traducciones (`app/i18n`) |
| Email | Resend (`/api/contact`) |
| Hosting | Vercel (recomendado) |

## Inicio rápido

Requisitos: Node ≥ 20 (probado en 24) y npm.

```bash
npm install
cp .env.example .env     # completar RESEND_API_KEY
npm run dev              # http://localhost:3000
```

| Script | Para qué |
| --- | --- |
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Build de producción (valida que todas las páginas se generen) |
| `npm start` | Sirve el build |
| `npm run lint` | ESLint (`eslint-config-next`) |

## Variables de entorno

Ver [`.env.example`](.env.example). Resumen:

| Variable | Requerida | Uso |
| --- | --- | --- |
| `RESEND_API_KEY` | Sí (contacto) | Envío del formulario |
| `NEXT_PUBLIC_SITE_URL` | Recomendada | Dominio público (canonical, sitemap, JSON-LD). Por defecto `https://www.julianlipari.com` |
| `CONTACT_FROM` | No | Remitente del mail (requiere dominio verificado en Resend) |
| `GOOGLE_SITE_VERIFICATION`, `BING_SITE_VERIFICATION` | No | Verificación de propiedad en buscadores |

## Rutas

| Ruta | Qué es |
| --- | --- |
| `/` | Redirige a `/es` o `/en` (cookie → `Accept-Language` → `es`) |
| `/[lang]` | Home: hero y proyectos (+ introducción en mobile) |
| `/[lang]/sobre-mi` | Enfoque, mapa de términos, referencias (Pinterest), música (Spotify), datos y FAQ |
| `/[lang]/proyectos/[slug]` | Caso de estudio |
| `/[lang]/contacto` | Formulario de contacto |
| `/ui-kit` | **UI kit y documentación del sistema de diseño** (`noindex`; sin prefijo de idioma, ver `proxy.js`) |
| `/sitemap.xml` · `/robots.txt` · `/llms.txt` · `/llms-full.txt` · `/manifest.webmanifest` | Generados desde los datos del sitio |
| `POST /api/contact` | Envío del formulario (validación, CORS, rate limit, honeypot) |

## Estructura

```
app/
  [lang]/            páginas bajo /es y /en (layout raíz, loading, opengraph-image)
  api/contact/       endpoint del formulario
  components/        atoms · molecules · organisms (Atomic Design)
  data/              projects/<nombre>.js (+ .en.js), universo, artistas
  i18n/              config de idiomas y locales/{es,en}.js
  lib/               seo, llms, contact, pinterest, voz, adjuntos…
  prefs/ · theme/    contextos (cartel del mouse, tema)
  globals.css        solo importa styles/ (un archivo por tema, en orden)
  styles/            base, components, motion, loading, accessibility, animations
proxy.js             redirección por idioma
public/              brand · icons/{tech,ui} · profile · projects/<slug>/…
docs/                documentación (ver abajo)
```

## Documentación

| Documento | Contenido |
| --- | --- |
| [docs/README.md](docs/README.md) | Índice y mapa de la documentación |
| [docs/architecture.md](docs/architecture.md) | Arquitectura, renderizado, flujo de datos, estado |
| [docs/design-system.md](docs/design-system.md) | Objetivo, principios y gobernanza del sistema de diseño |
| [STYLES.md](STYLES.md) | Tokens, tipografía, superficies, scrollbars, animaciones |
| [COMPONENTS.md](COMPONENTS.md) | Catálogo de componentes y su API |
| [docs/i18n.md](docs/i18n.md) | Cómo se traduce y se agrega contenido |
| [docs/accessibility.md](docs/accessibility.md) | Política de accesibilidad y de textos alternativos |
| [docs/security.md](docs/security.md) | Defensas, datos personales y secretos |
| [docs/performance.md](docs/performance.md) | Presupuesto de rendimiento y pipeline de imágenes |
| [docs/content-guide.md](docs/content-guide.md) | Cómo agregar un proyecto o una imagen |
| [SEO.md](SEO.md) | Auditoría y estrategia SEO + GEO |
| [docs/deployment.md](docs/deployment.md) | Despliegue y checklist de publicación |
| [docs/adr/](docs/adr/) | Decisiones de arquitectura (ADR) |
| [CONTRIBUTING.md](CONTRIBUTING.md) | Flujo de trabajo y definición de "hecho" |
| [CHANGELOG.md](CHANGELOG.md) | Historial de cambios |

La versión **navegable y con ejemplos vivos** de todo lo anterior es **`/ui-kit`**.

## Calidad

Antes de integrar un cambio: `npm run lint`, `npm run build` y la revisión de la
[definición de "hecho"](CONTRIBUTING.md#definición-de-hecho).

## Licencia y autoría

Código y contenido © Julián Lipari. Todos los derechos reservados salvo acuerdo
escrito. Las marcas, logos y proyectos de terceros pertenecen a sus titulares.

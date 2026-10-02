# Portfolio · Julián Lipari

Portfolio de diseño y desarrollo de productos digitales. Next.js (App Router),
React y Tailwind CSS v4; textos en español e inglés y tema claro/oscuro.

> Esta versión de Next.js tiene cambios respecto a lo habitual: ver `AGENTS.md`
> y `node_modules/next/dist/docs/` antes de tocar APIs o convenciones.

## Desarrollo

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # build de producción
```

## Variables de entorno

Crear `.env` (ignorado por git):

```
RESEND_API_KEY=re_xxxxxxxx
# URL pública del sitio (canonical, sitemap, JSON-LD)
NEXT_PUBLIC_SITE_URL=https://tudominio.com
# opcional, requiere dominio verificado en Resend
CONTACT_FROM="Portfolio <hola@tudominio.com>"
```

El formulario de contacto envía a `julianlipari1@gmail.com` mediante
[Resend](https://resend.com). Sin dominio verificado, Resend solo entrega al
mail dueño de la cuenta.

## Rutas

| Ruta | Qué es |
| --- | --- |
| `/` | Redirige a `/es` o `/en` según cookie / idioma del navegador |
| `/es`, `/en` | Home: hero, proyectos e introducción |
| `/[lang]/proyectos/[slug]` | Detalle de proyecto |
| `/[lang]/contacto` | Formulario de contacto |
| `/[lang]/ui-kit` | UI kit: sistema de diseño completo (`noindex`) |
| `/sitemap.xml`, `/robots.txt` | Generados en `app/sitemap.js` y `app/robots.js` |
| `POST /api/contact` | Envío del formulario (validación, CORS, rate limit, honeypot) |

## Documentación

- [STYLES.md](STYLES.md) — tokens, tipografía, superficies, formularios, botones, animaciones.
- [SEO.md](SEO.md) — estrategia SEO, i18n por URL, metadatos y pendientes.
- [COMPONENTS.md](COMPONENTS.md) — catálogo de componentes, utilidades compartidas y API de contacto.
- `/ui-kit` — versión navegable y con ejemplos vivos de todo lo anterior.

## Estructura

```
app/
  [lang]/           todas las páginas, bajo /es y /en (layout raíz incluido)
  api/contact/      endpoint del formulario
  components/       atoms · molecules · organisms (Atomic Design)
  data/             proyectos
  i18n/             traducciones es/en
  lib/contact.js    validación compartida front/back
  theme/            contexto de tema
  sitemap.js · robots.js · opengraph-image.js
proxy.js            redirección por idioma
  globals.css       tokens, superficies, animaciones
public/             brand/ (isologo, ícono) · icons/{tech,ui} · profile/ · projects/<slug>/{hero,gallery,research,solution,architecture,identity,ui-kit}
```

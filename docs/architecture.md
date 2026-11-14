# Arquitectura

## Visión general

Sitio estático-first sobre **Next.js App Router**. Todas las páginas se
prerenderizan (SSG) para cada idioma y proyecto; la única parte dinámica es el
endpoint `/api/contact`. El contenido vive en archivos de datos versionados (no
hay CMS ni base de datos).

```
Navegador ─▶ proxy.js ─▶ /es | /en ─▶ app/[lang]/layout.js
                                      ├─ ThemeProvider ─ LanguageProvider ─ CursorTagProvider
                                      └─ AppShell (panel de introducción persistente)
                                           └─ template.js (animación de entrada) ─ loading.js ─ page.js
```

## Renderizado

| Pieza | Estrategia |
| --- | --- |
| Páginas `/[lang]/…` | SSG con `generateStaticParams` (idiomas × proyectos) |
| `opengraph-image` | Prerenderizadas por idioma y proyecto |
| `sitemap.xml`, `robots.txt`, `llms*.txt`, `manifest` | Generadas en build desde los datos |
| Pines de Pinterest | `fetch` del RSS con `revalidate: 3600` (ISR) |
| `/api/contact` | Dinámico (Route Handler) |

## Idioma por URL

El idioma es parte de la ruta (`/es`, `/en`), no de una cookie. `proxy.js`
redirige las rutas sin prefijo según cookie `language` → `Accept-Language` →
`es`. Al alternar ES/EN se reemplaza la URL con `history.replaceState` para
conservar el estado y las animaciones del shell persistente. Ver
[i18n.md](i18n.md) y el [ADR 0001](adr/0001-idioma-en-la-url.md).

## Shell persistente

`AppShell` mantiene montado el panel izquierdo (`IntroPanel`) entre
navegaciones y lo anima entre sus estados (completo en home, compacto en
proyecto). Cada página renderiza solo su columna derecha. En mobile el panel
pasa a ser una pantalla más del carrusel (`SlideCarousel`).

## Flujo de datos

```
app/data/proyectos.js      (fuente, español)
app/data/proyectos.en.js   (overlay en inglés: solo campos traducibles)
        └─ getProyectos(lang) mezcla objetos por clave y arreglos por índice
app/i18n/translations.js   (todos los textos de UI, es + en)
app/lib/seo.js             (metadatos, JSON-LD) ◀── lee de los dos anteriores
app/lib/llms.js            (llms.txt) ◀── lee de los mismos datos
```

Regla: **una sola fuente por dato**. SEO, `llms.txt`, UI y structured data
derivan de los mismos archivos para no divergir.

## Componentes (Atomic Design)

`atoms` (un elemento) → `molecules` (composición pequeña) → `organisms`
(secciones/pantallas). Los server components no usan hooks ni i18n por
contexto; los `use client` reciben el idioma de `useLanguage()`.
Catálogo completo en [COMPONENTS.md](../COMPONENTS.md).

## Estado y preferencias

| Contexto | Qué guarda | Persistencia |
| --- | --- | --- |
| `ThemeContext` | claro / oscuro | `localStorage` + script previo a la hidratación (sin parpadeo) |
| `LanguageContext` | idioma activo | URL + cookie `language` |
| `CursorTagContext` | cartel que sigue al mouse | `localStorage` |

## Formulario de contacto

`ContactView` (cliente) y `/api/contact` (servidor) comparten `lib/contact.js`:
mismos límites y saneado. El servidor suma CORS, límite de tasa y honeypot, y
envía con Resend a la casilla del titular.

## Límites y convenciones

- Estilos solo con Tailwind + tokens (`var(--…)`); sin CSS por componente. Las
  excepciones (skeleton, scrollbars, botón de marca, roll) viven en
  `globals.css` y se documentan en [STYLES.md](../STYLES.md).
- Hover solo en `sm+` (`sm:hover:`); todo control interactivo lleva `.focus-ring`.
- Ningún texto de UI hardcodeado en componentes: va a `translations.js`.
- Nada de `<h1>` en componentes compartidos: cada página tiene el suyo.

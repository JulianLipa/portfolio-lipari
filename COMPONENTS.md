# Componentes

Catálogo de los componentes de `app/components` (Atomic Design). Para tokens,
superficies, animaciones y reglas de estilo ver [STYLES.md](STYLES.md). Todos
los textos vienen de `useLanguage()` (`app/i18n/translations.js`, es/en).

El catálogo vivo y navegable está en la ruta `/ui-kit`.

Convenciones: `sm:` = desde 640px (mobile-first); hover solo en `sm+`; todo
control interactivo lleva `.focus-ring`.

## Átomos (`atoms/`)

| Componente | Props | Qué es / estilos |
| --- | --- | --- |
| `Tooltip` | `label`, `className` | Envuelve un control y expone `label` en `data-cursor-tip`: el hint en hover lo dibuja `CursorTag` (mismo estilo azul que sigue al mouse). Con foco de teclado (`:focus-visible`) o en táctil muestra la misma pastilla anclada bajo el control. |
| `CursorTag` | — | Pastilla `#0445af` que sigue al mouse (lerp). Muestra los `data-cursor-tip` de los `Tooltip` (prioridad) y mensajes cortos por zona (`data-cursor="hero|tagline|cta|about|footer|projects|card|intro|form|photo"`, textos en `translations.cursor`, con emojis a veces). La foto tiene hotspots (`data/photoHotspots.js`: mate, laptop, monitor, gorra, buzo) y un easter egg de 5 clics. La primera vez por sesión muestra un aviso de cómo desactivarla. En el fondo del hero mezcla frases según la hora local (`lib/cursorTime.js`). Otros componentes pueden hacerlo hablar con `window.dispatchEvent(new CustomEvent("cursortag:say", { detail: { key } }))` (`key` = grupo de `translations.cursor`; lo usan `EmailCopy` → `copied` y el switch de Ajustes → `farewell`). Sobre el switch de Ajustes dice "No, por favor 🥺" y se despide antes de apagarse. Solo con mouse; se apaga desde Ajustes. Ver `prefs/CursorTagContext`. |
| `JsonLd` | `data` | Renderiza un bloque `<script type="application/ld+json">` (componente de servidor) escapando `<`. Lo usan el layout y cada página con su structured data (`lib/seo.js`). |
| `Skeleton` | `className` | Un bloque placeholder (`.skeleton`, pulso de opacidad; sin animación con `prefers-reduced-motion`). Se dimensiona con Tailwind (`h-4 w-2/3`). |
| `MateCounter` | — | "Mates hoy: N 🧉" en el footer del hero: parte de un número verosímil según la hora y suma uno cada 1–2 min con la página visible; se guarda por día en `localStorage`. |
| `MenuIcon` | `open` | SVG 16px de tres barras que se pliegan en una X (las de arriba y abajo giran ±45°, la del medio se achica) al pasar `open`. |
| `Magnetic` | `strength` (.3), `max` (6 px), `className` | Envuelve un control y lo atrae unos píxeles hacia el mouse mientras está en hover; al hacer clic se "hunde" (`scale .94`). Solo mouse, la transformación va en un span interno para que la zona de hover no se mueva. Sin animación con `prefers-reduced-motion`. |
| `CursorClickIcon` | — | SVG 16px de cursor con click (toggle del cartel). |
| `ArrowUpRightIcon` | — | SVG 16px de flecha diagonal ↗. |
| `IconButton` | `label`, `onClick`, `disabled`, `active` | Botón circular 40×40 con ícono, dentro de un `Tooltip`. Borde `--gris`; `--negro` si `active`. Disabled: `opacity-40`. |
| `LanguageSwitcher` | — | Pastilla `ES / EN`; el idioma activo en `--azul`, el otro en `--gris`. Alterna con `toggleLang`. |
| `ThemeSwitcher` | — | Botón circular con `SunIcon` / `MoonIcon`; alterna claro/oscuro con `useTheme`. |
| `TransitionText` | `text`, `as`, `className`, `charDelay` | Texto que, al cambiar (p. ej. idioma), reanima carácter a carácter con `.animate-char-sweep`. Cada carácter también lleva la estructura de `RollText`, así que dentro de un `roll-host` rueda en hover. Expone el texto completo en `aria-label`. |
| `RollText` | `text`, `charDelay` (30 ms), `className` | Efecto "tragamonedas" en hover: cada carácter sube y sale mientras su copia entra desde abajo. Se activa con la clase `roll-host` en el elemento hovereado (botón, link, card); solo con hover y desde `sm`. Texto completo en `sr-only`. Aplicado a todos los botones y links con texto, incluido `LanguageSwitcher`. |
| `Confetti` | `fire` | Ráfaga de confeti a pantalla completa en un `<canvas>` (portal a `<body>`, `pointer-events-none`, ~3,5 s). Se dispara cuando `fire` cambia a un valor truthy (usar un contador). Sin dependencias; se omite con `prefers-reduced-motion`. |
| `formStyles` (`formStyles.js`) | — | `fieldClass`: clases compartidas de input/textarea (chat de contacto y UI kit). |
| `Collapse` | `open`, `children` | Anima la altura 0↔contenido (`grid-template-rows`, 500 ms) y la opacidad; con `open=false` el contenido queda `inert`. |
| `CloseIcon` | — | SVG 16px "X", `currentColor`, trazo 2. |
| `ChevronIcon` | `direction` (`left`/`right`) | SVG 16px, `currentColor`, trazo 2. |
| `CheckIcon` | `className` | SVG 15px, `currentColor`, trazo 3. |
| `SunIcon`, `MoonIcon` | — | Íconos del `ThemeSwitcher`. |

## Moléculas (`molecules/`)

| Componente | Props | Qué es / estilos |
| --- | --- | --- |
| `ProjectCard` | `slug`, `title`, `tags`, `image` | Card de proyecto: link con borde `--gris` (→ `--negro` en hover), `rounded-2xl`, `overflow-hidden` (la imagen se recorta con la curva del borde, sin radio propio). Imagen 16:9, título `.titulo text-xl`, tags `.txt text-[.85em] text-(--gris)`. |
| `ProjectCardItem` | igual que `ProjectCard` | `<li>` que dimensiona la card: ancho completo en móvil y **60%** de la fila desde `sm` (la siguiente card asoma), `snap-start`. Único lugar donde se define ese ancho. |
| `DocumentCard` | `title`, `file`, `preview`, `image`, `wide` | Entregable PDF: preview (PNG de la primera página sobre fondo blanco), título `.titulo text-lg` y chip "PDF". Al hacer clic abre un modal a pantalla completa (`<dialog>` nativo: Esc, foco atrapado, click en el fondo cierra) con el PDF embebido (`<object>`) en desktop y, en móvil (donde los navegadores no embeben PDFs), la imagen en un `ZoomableImage`, link "Abrir en pestaña nueva" y botón de cerrar; bloquea el scroll del body mientras está abierto. `wide` = marco bajo para documentos muy apaisados. `preview` es la miniatura liviana de la card; `image` (opcional) es un render en alta resolución —6000 px de ancho— que se usa al hacer zoom en móvil, para que no se pixele. Se declara en `section.documents` de `data/proyectos.js`. |
| `ZoomableImage` | `src`, `alt` | Imagen con zoom y pan **dentro de su propia caja**, sin hacer zoom al layout (`touch-action: none`): pinch, arrastre, rueda, doble toque (ajuste ↔ 3×) y botones +, − y "1:1". Parte ajustada a la caja, zoom máximo 8× y los bordes nunca dejan huecos. |
| `ColorPalette` | `palettes` | Paleta como swatches en HTML (sin imágenes): por grupo (`title`), una grilla 2/3 columnas con muestra de color, nombre, rol y valor CSS. Se declara en `section.palettes` de `data/proyectos.js`. |
| `UiKitCard` (declarado en `section.uiKit`) | `title`, `image`, `href`, `alt` | Se declara en `section.uiKit` de `data/proyectos.js` (`url` + `items[{ title, image, anchor }]`); debajo va el botón "Ver UI Kit completo". Preview 4:3 (`object-cover`, con fondo neutro si la imagen falta), título y botón "UI Kit ↗". Ver la fila siguiente para el comportamiento. |
| `ProjectCta` | — | Cierre de cada proyecto: título, texto y botón "Contame tu proyecto" a `/contacto`. Va antes de `OtherProjects`. |
| `OtherProjects` | `currentSlug` | Título "Otros proyectos" + fila de `ProjectCardItem` con los demás proyectos (columna en móvil, fila con snap desde `sm`). |
| `ProjectNav` | `project` | Navegación lateral del proyecto: un link por sección (`getAnchors`), scroll suave y resaltado del ítem activo (scroll-spy; el clic tiene prioridad 1 s). Activo `--negro`, resto `--gris`. |
| `CarouselArrows` | `onPrev`, `onNext`, `canPrev`, `canNext`, `prevLabel`, `nextLabel` | Par de `IconButton` con chevrons; "siguiente" siempre resaltado. |
| `EmailCopy` | `email` | Email + botón que copia al portapapeles (`CopyToggleIcon`); feedback 1,5 s y anuncio `aria-live`. Borde redondeado unificado entre texto y botón. | En móvil ocupa todo el ancho y el texto se escala para llenarlo (`.email-fit`); en escritorio la barra es `w-fit` con texto de 18 px.
| `SiteMenu` | — | Footer del `IntroPanel`: botón de menú que se abre al acercar el mouse (el contenedor de botón y panel es una "safe box": cierra 250 ms después de salir; un clic lo deja fijo hasta otro clic) y despliega (`Collapse`) las páginas del sitio (Inicio, proyectos, Contacto; la actual en `--negro`) y, abajo, los ajustes solo con ícono: modo oscuro, idioma y el toggle del cartel que sigue al mouse (círculo `#0445af` con cursor cuando está activo). Los links y controles llevan `Magnetic`. |
| `CopyToggleIcon` | `copied` | Ícono copiar ↔ check con crossfade; `scale-105` en hover del grupo. Invertido en modo oscuro (`.copy-icon`). |
| `RotatingWords` | `words`, `interval` (2200 ms), `className` | Palabra que rota verticalmente con bucle sin salto; respeta `prefers-reduced-motion` (queda fija). |
| `TechStack` | `icons` (opcional) | Fila de íconos de herramientas (`public/icons/tech/*.svg`) en cuadros 40×40 blancos con sombra, cada uno con `Tooltip`; entran con `.animate-char-sweep`. |

## Organismos (`organisms/`)

| Componente | Props | Qué es / estilos |
| --- | --- | --- |
| `AppShell` | `children` | Marco persistente en `layout.js`: `<main>` con padding 2rem; desde `sm`, grilla `1fr / 2fr` con el `IntroPanel` a la izquierda (sticky) y la página a la derecha. Deriva el proyecto activo de la URL. |
| `IntroPanel` | `compact`, `contact`, `project`, `backHref` | Aside `.panel`: isologo, nombre, foto y bio. "Trabajemos juntos" es un `Link` a `/contacto`. Con `contact` (página de contacto) colapsa solo la foto y mantiene botones y bio; con `compact` (páginas de proyecto) colapsa foto y bio con `Collapse` y muestra título del proyecto + `ProjectNav`; el footer suma "Volver a proyectos" y los switchers. Scroll interno con bordes difuminados. |
| `MobileHeader` | — | Header móvil (`sm:hidden`), una barra con 8 px de padding interno, montado **una sola vez en `AppShell`**: no se re-anima al navegar. Logo a la izquierda (en home aparece al salir de la primera slide y vuelve a ella; en el resto es un `Link` a home con `LinkPending`) y switchers a la derecha. El estado del carrusel de home llega por `lib/homeHeaderStore`. |
| `SlideCarousel` | `slides`, `names`, `desktopClassName`, `reportsHeader`, `className` | Carrusel horizontal con snap en móvil. Su paginador (largo estándar: seleccionado `w-6`, no seleccionado `w-3`; grosor `h-1`) **vive en `MobileHeader`**, centrado en una píldora con fondo de superficie: el carrusel lo publica en `lib/homeHeaderStore`. Desplazamiento por `lib/hScroll`; `reportsHeader` (solo home) publica la slide activa al header; desde `sm` apila las slides según `desktopClassName`. `slides = [{ key, node, className, id }]`. |
| `HomeCarousel` | — | Home: `SlideCarousel` con `HeroPanel`, `ProjectsCarousel` e `IntroPanel` (este último solo en móvil). |
| `HeroPanel` | — | `.panel` con `TechStack`, frase con `RotatingWords`, `EmailCopy` y pie con ubicación y disponibilidad. |
| `ProjectsCarousel` | — | Sección "Proyectos" de la home con `panel-sm`: **sin panel en móvil** (todas las cards en una columna, sin scroll entre ellas) y **panel en escritorio** (una fila con snap, una card por clic de `CarouselArrows`, `lib/hScroll`). Sin filtro ni paginador. |
| `ContactView` | — | Página `/contacto`: `SubPage` de una sola página (`fill`, a alto completo) con `ContactChat`. |
| `ContactChat` | — | El contacto como **conversación**: Julián saluda y pregunta de a una cosa (nombre y apellido, mail, proyecto de mín. 80, presupuesto), con "escribiendo…", hora de entrega y doble check. Valida con `lib/contact.js` (igual que el servidor), muestra un resumen para confirmar o corregir un dato, y envía a `/api/contact` con honeypot; maneja fallo y reintento. |
| `UiKitView` | — | Página `/ui-kit`: catálogo completo (color, tipografía, espaciado, superficies, botones, chips, formularios, cards, íconos, navegación, feedback, animaciones, accesibilidad). Usa los componentes reales. `AppShell` no renderiza el `IntroPanel` en esta ruta. |
| `ProjectView` | `slug` | Página de proyecto: una slide por sección (`overview` + `sections` + "Otros proyectos" solo móvil). En desktop, panel único (`.panel-sm`) con todas las secciones y, debajo, un `.panel` aparte con `OtherProjects`. Soporta texto con `` `código` `` inline. |
| `ViewProjectsButton` | `onClick` | CTA del hero ("Mirá mis proyectos"). Vive dentro de la card del hero: en escritorio junto al mail (CTA primero); en móvil, el mail primero y el CTA debajo, a todo el ancho. La flecha ↓ baja hasta Proyectos. |
| `NextSectionButton` | `prev`, `next` | Navegación de fin de página en móvil (`sm:hidden`). `next`: píldora negra con el nombre de la página siguiente (con su numeración, p. ej. "1. El Problema") y →, 80 % de la fila, como el CTA del hero. Desde la segunda página, `prev` agrega un botón con ← de 20 % (contorno); en la última ocupa toda la fila con el nombre de la anterior. Si el texto no entra se anima en una sola línea (`.marquee-ping`: va y vuelve con pausa en los extremos; con movimiento reducido se parte en renglones). Desliza con `scrollToSiblingSlide`. |
| `FaqItem` | `question`, `answer` | Pregunta frecuente de Sobre mí. Toda la card con borde es el control: al tocarla se encoge entera (`data-tap-host` para `TapFeedback`) y se abre/cierra con la altura animada (`Collapse`). El `<button>` interno lleva `aria-expanded`/`aria-controls`; la respuesta es una `region` etiquetada por la pregunta. Seleccionar texto de la respuesta no la pliega. |
| `UiKitCard` | `title`, `image`, `href`, `alt` | Grupo de componentes del UI kit de un proyecto. **Dos acciones separadas:** la card (imagen y título) abre la imagen a pantalla completa con zoom y desplazamiento (`<dialog>` nativo, como `LogoFigure`); solo el botón "UI Kit ↗" abre la sección del UI kit en vivo en otra pestaña (`data-tap-self` hace que ese botón se anime solo, no la card). |
| `HomeActions` | — | Home móvil, entre los proyectos y el pie: "💬 Charlemos" (a `/contacto`, `.btn-talk`: degradado de marca en movimiento permanente, ≥ 4,5:1 con el texto blanco, quieto con movimiento reducido) y debajo "Sobre mí" (primario, a `/sobre-mi`). `sm:hidden`. |
| `IntroPage` | — | Segunda página móvil de la home: `IntroPanel` en un scroller a todo el alto (llega hasta abajo, con el borde superior difuminado); la card ocupa al menos la pantalla. |
| `LinkPending` | — | Hijo directo de un `<Link>`: mientras la navegación está en curso (`useLinkStatus`) el link se atenúa (`a:has(> [data-link-pending])` en `globals.css`, con 120 ms de retardo para no parpadear; nunca en blanco y negro) y se anuncia "Cargando…". Usado en `ProjectCard`, el logo del header móvil y el link "Volver" del panel. Con `overlay` (cards) cubre el link con un velo gris translúcido y un spinner centrado, y absorbe los clics para que no se dispare dos veces; sin `overlay` solo se atenúa. Si la ruta ya está prefetcheada la navegación es instantánea y no se muestra. |
| `PageSkeletons` | `HomeSkeleton`, `ContactSkeleton`, `AboutSkeleton`, `ProjectSkeleton` (las tres últimas sobre `SubPageSkeleton`, espejo de `SubPage`) | Skeletons por ruta armados sobre el **mismo shell** que la página real (`SlideCarousel`, `.panel`, mismos gaps y alturas de línea de 24 px), así que al llegar la página nada se mueve. Títulos estáticos reales, el resto placeholders; el proyecto toma slug, título, etiquetas y cantidad de puntos de `data/proyectos`. Ver `loading.js` de cada ruta. |
| `SubPage` | `names`, `pages`, `children` | **El layout de toda subpágina** (proyecto, Sobre mí, Contacto). Móvil: páginas planas a alto completo, con los márgenes del header, que se deslizan y encajan enteras; cada una scrollea sola sin barra visible; con más de una aparecen el paginador y los botones ← / → del final (`NextSectionButton`). Escritorio: una sola card (`panel-sm`) con las páginas apiladas a 32 px. `pages = [{ key, node, id?, mobileOnly? }]`; `children` es contenido extra de escritorio tras la card (el panel de cierre de un proyecto). Para una subpágina nueva solo se pasan sus páginas. |
| `AboutView` | `pins` | Página Sobre mí: enfoque, dos formas de trabajar, proceso, datos rápidos, preguntas frecuentes (mismo texto que el `FAQPage`), mapa de términos, Pinterest y Spotify. Un único `h1`. |
| `ConceptMap` | — | Mapa conceptual de términos (`data/universo.js`): hover/foco/tap resalta conexiones, cada término es arrastrable, su descripción sale en el cartel del mouse (`data-cursor-tip`) y bajo el mapa. En mobile es un canvas vertical con scroll. |
| `PinterestPanel` | `pins` | Masonry de los pines del tablero (RSS, `lib/pinterest.js`); cada imagen enlaza a su pin y lleva `alt` descriptivo. |
| `SpotifyPanel` | — | Carrusel horizontal de reproductores de artistas (`data/artistas.js`), con flechas en desktop. |

## Contextos y datos

- `i18n/LanguageContext` — `useLanguage()` → `{ lang, toggleLang, localize, t }`. El idioma sale de la URL (`/es`, `/en`); `localize("/contacto")` devuelve la ruta con prefijo (usarla en todos los links internos). `toggleLang` cambia la URL con `history.replaceState` y guarda la cookie `language`.
- `i18n/config` — `locales`, `defaultLocale`, `hasLocale`, `splitLocale`, `localizePath`.
- `prefs/CursorTagContext` — `useCursorTagSetting()` → `{ enabled, setEnabled }`; persiste en `localStorage` (`cursorTag`). Si está apagado, `CursorTag` no se monta y los `Tooltip` solo aparecen con teclado/táctil.
- `lib/seo` — copy y metadatos SEO por idioma, `pageMetadata`, `alternatesFor`, `personJsonLd`. Ver [SEO.md](SEO.md).
- `theme/ThemeContext` — `useTheme()` → `{ theme, toggleTheme }`; persiste en `localStorage`.
- `lib/contact.js` — reglas compartidas del formulario (front y back): constantes (`MIN_DESCRIPTION` 80, `MAX_DESCRIPTION` 2000, `MAX_NAME` 80, `MAX_EMAIL` 120, `BUDGETS`) y `validateContact(input)` → `{ values, invalid }`, que normaliza (NFKC), elimina caracteres de control / ancho cero / bidi y valida nombre, mail, descripción y presupuesto.
- `data/proyectos.js` — estructura de cada proyecto (`slug`, `title`, `tags`, `image`, `oneLiner`, `role`, `stack`, `scope`, `description`, `sections[]` —cada una con `items[]` y, opcional, `documents[]`—, `links[]`) y helpers (`getProyectoBySlug`, `getAnchors`, `getAnchorLabel`).

## Rutas

- `/` — redirige (`proxy.js`) a `/es` o `/en`.
- `/[lang]` — `HomeCarousel`.
- `/[lang]/contacto` — `ContactView`.
- `/ui-kit` (reescrito a `/es/ui-kit` por `proxy.js`) — `UiKitView` (documentación del sistema de diseño, sin `IntroPanel`).
- `POST /api/contact` — `app/api/contact/route.js`: envía el mail con Resend. Ver "API de contacto" más abajo.
- `/[lang]/proyectos/[slug]` — `ProjectView`. `app/template.js` anima la entrada del contenido en cada navegación.

## API de contacto

`POST /api/contact` (`app/api/contact/route.js`), body JSON
`{ name, email, description, budget, website }`.

Medidas de seguridad e higiene:

- Solo mismo origen (cabecera `Origin` = `Host`, si no 403) y `Content-Type: application/json` (415).
- Cuerpo máximo 10 KB (413) y JSON objeto válido (400).
- Límite de 5 envíos por IP cada 10 min (429). Es en memoria por instancia; para un límite estricto en serverless usar un store compartido (Upstash / Vercel KV).
- Honeypot `website`: si viene relleno responde `ok` sin enviar.
- `validateContact` (`lib/contact.js`) re-valida y sanea todo: elimina caracteres de control (evita inyección de cabeceras), longitudes máximas, nombre solo letras/espacios/`.'-`, mail con regex estricta, presupuesto dentro de la lista.
- El HTML del mail escapa todos los valores; el timeout hacia Resend es de 10 s; `reply_to` es el mail del visitante.

Variables de entorno (`.env`, no se commitea):

| Variable | Descripción |
| --- | --- |
| `RESEND_API_KEY` | Obligatoria. Sin ella la API responde 500 `not_configured`. |
| `CONTACT_FROM` | Opcional. Remitente, p. ej. `Portfolio <hola@tudominio.com>` (requiere dominio verificado en Resend). Por defecto `onboarding@resend.dev`, que solo entrega al mail dueño de la cuenta. |

# Changelog

Formato basado en [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/);
versionado semántico del sistema de diseño y del sitio.

## [Sin publicar]

### Limpieza, orden y seguridad

- Se quitaron 16 componentes y módulos sin uso, con su CSS y sus textos.
- Chat dividido en vistas y hooks; un archivo por proyecto, por idioma y por tema de estilos.
- Arreglo: en inglés faltaban textos del cartel del cursor y podía fallar.
- Mails con acentos, espacios o punto final se corrigen solos.
- Seguridad: entradas que no son texto, `script-src-attr 'none'`, enlaces de Pinterest verificados, `security.txt` y [docs/security.md](docs/security.md).

### Graffo: pruebas de usabilidad

- Pruebas a cargo de @kattarsis.dsg en la galería y el caso de estudio, aclarando que la interfaz es una versión anterior a la final.
- Galería de Graffo con cuadros más chicos en escritorio.

### Mobile y chat de contacto

- Chat: micrófono/avión como en WhatsApp (mantener para grabar, soltar para pausar), fotos como mensajes, dictado que vuelve a funcionar en cada mensaje y proyectos al terminar el formulario.
- Mobile: opciones del chat de borde a borde, cards de proyecto unificadas y botones de 48 px.
- Header fijo, redes en el menú hamburguesa y mail del footer al tamaño del resto.

### Hero, errores y video de Graffo

- Hero: foto con anillo animado dentro de la tarjeta, íconos bajo el titular, CTA imantado y botón 📦.
- Cards con caja blanca al hover; páginas de error y 404, aviso sin conexión.
- Graffo: video demo comprimido (`graffo-demo.mp4`) con `VideoObject` y sitemap; galería desde el punto 3.

### Contacto, header y perfil

- Chat: guarda el mail como contacto incompleto, adjunta imágenes, links y audio con transcripción, botón de envío animado y redes al terminar.
- Header con isotipo, Sobre mí, Contacto y CV (activo cuando exista `public/cv/julian-lipari-cv-es.pdf` o `-en.pdf`).
- Foto con anillo de historias; visor a pantalla completa para Pinterest; redes en `app/lib/socials.js` (falta la URL de Spotify).
- Se permite el micrófono en el propio sitio (`Permissions-Policy`).

### Rediseño en una columna

- Nuevo enfoque en textos y SEO: partner creativo y estratégico para startups.
- Índice de proyecto con scroll animado, galería a todo el ancho e íconos en color con su nombre.
- Home: nombre, título, presentación, stack y proyectos como imágenes con título y chips al pasar el mouse (en táctil, debajo).
- Proyectos, Sobre mí y Contacto en la misma columna, sin paneles ni carrusel de páginas.
- Fondo blanco con acentos en azul de marca; se quitó el modo oscuro y la etiqueta del cursor.
- Los componentes del diseño anterior quedan en el repo sin uso. `refs/backup/pre-rediseno` guarda el estado previo.

### Proyecto nuevo: Graffo
- Caso de estudio en `/proyectos/graffo` (es y en): prototipo de graffiti en realidad
  aumentada y concepto de app social con mapa geolocalizado. Mockups conceptuales,
  diagramas y capturas del prototipo en `public/projects/graffo/`. Tag nuevo
  "Realidad Aumentada".

### Tipografía
- **Stack Sans Headline en local** (`app/fonts/`): deja de usar `next/font/google`,
  que no tiene métricas para esta fuente y avisaba "Failed to find font override
  values" en cada arranque. Sin pedidos a Google en build ni en ejecución.

### Pantallas hasta abajo (móvil)
- Se quitó el recorte de 32 px al pie: el área de scroll llega al borde inferior en
  home, proyectos, Sobre mí y Contacto, y el aire queda al final del contenido.

### Home móvil: llamados finales
- Entre los proyectos y el pie: **"💬 Charlemos"** (degradado de colores animado,
  va al chat de contacto) y **"Sobre mí"** (botón primario) (`HomeActions`).

### Contacto como chat
- La página de contacto es ahora una **conversación**: Julián saluda al abrir, pide
  nombre y apellido, mail, el proyecto y el presupuesto de a uno, con indicador de
  escritura y hora de entrega en cada mensaje (doble check en los tuyos). Valida
  con las mismas reglas que el servidor, resume para confirmar o corregir y envía a
  `/api/contact`; maneja fallo y reintento. `ContactChat`; reemplaza al formulario
  (ver `docs/retirado.md`).

### Desplazamientos y paginador
- **Hero en móvil:** el mail y el CTA vuelven a estar dentro de la card del hero,
  el mail arriba y el botón debajo, a todo el ancho (en escritorio, uno al lado
  del otro). Skeleton idéntico.
- **Hero en escritorio:** se quitó el botón "Sobre mí" (con su tooltip y la bio
  desplegable); el CTA y el mail van uno al lado del otro con la misma tipografía
  que los botones (16 px). Skeleton ajustado.
- **Proyectos de la home simplificados:** sin filtro de chips ni paginador de
  proyectos; en móvil todas las cards en una sola columna, sin scroll entre ellas y sin
  panel; en escritorio, un panel con una fila de cards y flechas. La página nunca es más ancha que la
  pantalla (`overflow-x: clip` en `html`/`body`, `overscroll-x-contain` en los
  carruseles de páginas): no se puede panear de costado.
- **Home:** Proyectos pasa a ser una sección común, sin panel; en móvil el pie del
  hero (ubicación, disponibilidad, mate) cierra el body. **Mail:** en móvil el
  texto se adapta siempre al ancho total (`.email-fit`); en escritorio la barra
  mide lo que su contenido (`w-fit`) y el texto es de 18 px.
- **Borde superior difuminado (móvil):** al scrollear, el contenido se funde con el
  fondo bajo el header en vez de cortarse (`mask-image` sobre el hueco de 16 px;
  24 px en la home). El espacio bajo el header pasó a ser de cada página.
- **Header móvil como barra:** píldora con fondo de superficie y 8 px de padding
  interno que contiene logo, paginador y menú (56 px de alto); el contenido
  arranca 8 px más abajo que antes y los skeletons se ajustaron.
- **Un solo módulo de desplazamiento horizontal** (`lib/hScroll.js`): páginas,
  cards de proyectos, galería, Spotify, "otros proyectos" y chips comparten snap,
  deslizamiento suave por ítem, estado de flechas y la red de seguridad para no
  quedar entre dos ítems. Se conservan los comportamientos anteriores (swipe de
  páginas, una card/imagen por clic, arrastre de chips). Spotify pasó a 16 px de
  separación.
- **El paginador es parte del header** (móvil): píldora de ancho fijo (160 px, sin
  pisar logo ni menú; los puntos se deslizan dentro si no entran) con fondo de
  superficie (blanca en claro) centrada entre el logo y el menú, siempre por delante del
  contenido (ya no queda detrás en la home) y oculta con el menú abierto. Sin fila
  propia, el contenido de todas las páginas arranca 20 px más arriba y a la misma
  altura; skeletons ajustados.

### Subpáginas normalizadas
- **Cards del UI kit (proyectos):** la card ya no es un link entero. Tocarla abre
  la imagen a pantalla completa (zoom y pan); el UI kit en vivo se abre solo con
  el botón "UI Kit ↗" (`UiKitCard`).
- **Un solo layout para toda subpágina** (`SubPage`): proyecto, Sobre mí y
  Contacto comparten móvil (páginas planas que encajan enteras, sin barra, con
  paginador y ← / →) y escritorio (una card con las secciones apiladas). Contacto
  también perdió su card y su scroll con barra. Skeletons sobre `SubPageSkeleton`.
- **Sobre mí → "Resumen"** (antes "Datos rápidos"): suma título secundario
  (Técnico Electrónico), certificación (B2 First, Cambridge), idioma nativo
  (español) y un botón "Descargar CV" que aparece cuando existe
  `public/cv/julian-lipari-cv-{es,en}.pdf` (`lib/cv.js`).
- **Retirado** lo que ya no se usaba (`SkeletonLayout`, su demo del UI kit y cuatro
  claves de traducción); queda documentado en `docs/retirado.md`.

### Espaciado y navegación entre páginas
- **Preguntas frecuentes animadas:** la card completa responde al toque (se
  encoge entera, no solo el texto; `TapFeedback` acepta `data-tap-host`) y el
  cambio de tamaño se anima al abrir y cerrar (`FaqItem` + `Collapse`, antes
  `<details>` que cambiaba de golpe).
- **Home con un solo gap:** card del hero, su pie, CTA + mail y proyectos son
  hijos directos de un mismo contenedor con `gap-8`; en móvil todos los huecos
  miden 32 px (antes 16 y 32 mezclados). Skeleton idéntico.
- **Sobre mí igual que un proyecto:** en móvil son páginas planas (sin cards,
  alineadas con el header, sin barra de scroll visible) con los botones ← / →
al final de cada una (Enfoque, Universo, Inspiración, Música); en escritorio,
  una sola card con las secciones apiladas a 32 px. Skeleton equivalente.
- **Home en móvil, dos páginas:** la primera es un scroll vertical con la card del
  hero, el CTA y el mail justo debajo (fuera de las cards) y, más abajo, la
  sección de proyectos a pantalla completa; al deslizar a la derecha está "Sobre
  mí". El CTA ahora baja (↓) hasta Proyectos con scroll suave. Se quitó la barra
  inferior fija y la tercera página. Skeleton equivalente.
- **Escala de espaciado única** (`--space-1…8`: 4, 8, 12, 16, 24, 32 px; ver
  STYLES.md → Espaciado). Se unificó: separación entre páginas del carrusel
  móvil 28 → 32 px, entre panel lateral y contenido 16 → 32 px, secciones de
  proyecto 40 → 32 px, campos del formulario 20 → 24 px, `ProjectCta` 20 → 16 px,
  y el pie del hero en móvil a 32 px de su card.
- **Las páginas del carrusel nunca quedan a medias:** `snap-always` y una red de
  seguridad que completa el desplazamiento al nearest página si el scroll se
  detiene entre dos (con la separación de 32 px la siguiente ya no asoma).

### Navegación y estados de carga
- **Títulos de sección cortos:** sin paréntesis y de 1–2 palabras (Problema
  detectado, Solución, Arquitectura, Identidad; en inglés Problem detected,
  Solution, Architecture, Identity). Se ven en el paginador, el menú lateral,
  los botones de navegación y el encabezado de cada sección.
- **Separador "/" en todo el sitio** en lugar de "·": etiquetas de proyectos,
  stack, disponibilidad del hero, tarjetas OG y UI kit.
- **Navegación al final de cada página de proyecto (móvil):** botón con el nombre
  de la siguiente (p. ej. "1. Problema detectado →", estilo del CTA del hero, 80 %) y,
  desde la Galería, un botón ← de 20 % para volver (`NextSectionButton`). Si el
  texto no entra, se anima en una sola línea para leerlo completo.
- **Proyectos en móvil sin cards:** cada slide es una página plana, sin fondo ni
  padding propio, alineada con el header (márgenes de 32 px) y sin barra de
  scroll visible al deslizar entre páginas; el paginador funciona igual.
  Skeleton ajustado.
- **CTA y mail fuera de las cards en móvil:** "Mirá mis proyectos"
  (`ViewProjectsButton`) y el mail con copiar van debajo de la card del hero; en
  escritorio siguen dentro del hero.
- **Header móvil persistente:** `MobileHeader` pasó de cada página a `AppShell`:
  queda en pantalla al navegar y solo se anima lo que cambia (`lib/homeHeaderStore`
  le informa la slide activa de home).
- **Skeletons por ruta** (`PageSkeletons`): mismo shell y medidas que la página
  real en móvil y escritorio, con títulos estáticos reales y la cantidad exacta
  de puntos del paginador; reemplazan los `SkeletonLayout` genéricos de los
  `loading.js`.
- **Feedback al clickear:** `LinkPending` pone un velo gris con spinner centrado
  sobre las cards de proyecto (deshabilitadas mientras cargan, sin filtro en
  blanco y negro) y atenúa el logo del header móvil y el link "Volver".
- **Visor de galería:** títulos cortos y descriptivos (`title` en cada ítem);
  en móvil ocupan 2 renglones como máximo y, si se cortan, un toque despliega el
  header sobre la imagen sin mover flechas ni el resto del layout.
- **Chips de proyectos:** arrancan alineados con el título y se recortan en el
  borde de la card, no en el padding de la sección.

### Accesibilidad y seguridad (auditoría con modern-web-guidance)
- **Contraste:** nuevo token `--suave` para texto secundario (antes `--gris`,
  1,6:1) y `--campo` para bordes de inputs; `--success` más oscuro en modo claro.
- **Formulario de contacto:** errores accesibles (`aria-invalid`,
  `aria-describedby`, foco al primer campo inválido) con el mensaje en un tooltip
  junto a un `*` rojo a la derecha del label (hover, foco o toque), sin
  `aria-live` en el contador, y pistas de teclado en nombre y mail.
- **Foco** visible en Forced Colors; **modales** sin `overflow:hidden` en el
  body (`overscroll-behavior`); link **"Saltar al contenido"**.
- **Copiar mail:** maneja el fallo del portapapeles y no apila timers.
- **CSP** en producción (`next.config.mjs`); `NEXT_DIST_DIR` permite compilar
  en paralelo a `next dev`.

### Cambiado
- **Botones unificados:** todos miden `h-10` (40 px) y son `rounded-full`:
  texto, ícono, chips y el bloque de email (ahora una píldora entera con
  tipografía que se adapta al ancho disponible y ícono de 18 px).
- **CTA del hero:** ahora invita a ver los proyectos ("Mirá mis proyectos" /
  "See my work") y dispara un scroll con ease-in-out hasta la sección
  (horizontal en móvil, vertical en desktop; `app/lib/animateScroll.js`).
- **"Contame tu proyecto"** pasa al final de cada proyecto (`ProjectCta`,
  antes de "Otros proyectos").
- **Feedback táctil** (`TapFeedback`): cualquier elemento clickeable se achica
  un 5 % y vuelve (solo touch/lápiz).
- Chips de rango del formulario en verde al seleccionarse; foco interno en los
  campos del formulario; la galería avanza de a una imagen por click.
- Barra de scroll vertical más gruesa (6px) y con aire arriba y abajo.
- Se eliminaron los degradés de borde del panel izquierdo y de los chips.

## [1.0.0] — 2026-11-12

### Agregado
- **Sobre mí:** enfoque (equipos/empresas y emprendimientos), mapa conceptual
  interactivo de términos (arrastrable, con descripción en el cartel del mouse),
  tablero de Pinterest con enlace a cada pin, carrusel de artistas de Spotify,
  datos rápidos y preguntas frecuentes.
- **Contenido bilingüe completo** de los proyectos (`proyectos.en.js`).
- **SEO + GEO:** un `h1` por página, JSON-LD (WebSite, Person,
  ProfessionalService, CollectionPage, AboutPage, FAQPage, ContactPage,
  CreativeWork, BreadcrumbList), tarjetas OG por idioma y proyecto,
  `llms.txt`/`llms-full.txt`, `robots` con bots de IA, sitemap con imágenes,
  `manifest`, ícono Apple, cabeceras de seguridad y caché.
- **Skeleton** (`Skeleton`, `SkeletonLayout`, `.img-skel`) y `loading.js` por ruta.
- **Textos alternativos** descriptivos y traducidos en todas las imágenes.
- **UI kit** (`/ui-kit`): sección de documentación, componentes de carga,
  índice de componentes y changelog del sistema.
- **Documentación:** README, `docs/`, ADR, CONTRIBUTING y este changelog.
- Botón `btn-brand` (azul con degradé rojo/naranja al hover) y `.focus-ring-inset`.
- Editor de presupuestos en PDF (`docs/presupuestos/editor.html`).

### Cambiado
- Menú ☰ con navegación completa, sin hover; cierra al navegar.
- Header mobile: paginador en su propia fila; ajustes tras un botón "+".
- Hero mobile: tarjeta y footer independientes, altura del contenido; título sin
  parpadeo (espera a las fuentes) y palabras rotativas sin "asomar".
- Tipografía mobile ajustada y `text-wrap: balance` en títulos.
- Imágenes y videos optimizados (207 MB → ~16 MB) y `public/` reorganizado.
- Fuente Stack Sans Headline autoalojada con `next/font`.
- Sin carteles emergentes al tocar en mobile.

### Corregido
- Foco recortado en la galería (`.focus-ring-inset`).
- Zoom de la galería por encima del paginador.
- Barra de scroll fuera de la card (regla de scrollbars documentada).
- Tags del proyecto que causaban scroll horizontal en mobile.

## [0.1.0] — 2026-10
- Versión inicial: home, proyectos (Butaca, Barrial), contacto, tema claro/oscuro
  y sistema de diseño base.

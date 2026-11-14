# Changelog

Formato basado en [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/);
versionado semántico del sistema de diseño y del sitio.

## [Sin publicar]

### Cambiado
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

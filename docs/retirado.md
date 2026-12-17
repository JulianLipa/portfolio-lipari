# Código retirado

Todo lo que se sacó del proyecto por no usarse, con lo necesario para entender qué
era y recuperarlo (el código completo está en el historial de git, por la ruta).

## `organisms/SkeletonLayout.jsx` (layout universal de carga)

- **Qué era:** un layout de carga genérico sin hooks ni i18n, pensado para cualquier
  `loading.js`. `preset` (`home` | `project` | `page`) o `panels` (arrays de bloques
  por nombre: `title`, `text`, `text:n`, `image`, `chips`, `cards:n`, `tags`); cada
  panel era un `.panel`. Servía en `[lang]/loading.js`, `sobre-mi`, `contacto` y
  `proyectos/[slug]`, y tenía una demo en el UI kit.
- **Por qué se retiró:** sus bloques no coincidían con las páginas reales (saltos de
  layout al llegar el contenido). Lo reemplazan los skeletons por ruta
  (`PageSkeletons`), armados sobre el mismo shell que cada página.
- **Si hiciera falta uno genérico:** recrearlo con `Skeleton` + `.panel`; no hay
  nada más que el listado de bloques de arriba.

## `atoms/FilterChip.jsx` y el filtro de proyectos (home)

- **Qué era:** chip de filtro (`label`, `active`, `onClick`, `joinLeft`, `joinRight`):
  los chips activos contiguos se unían (bordes redondeados que se fundían), con
  tooltip "Filtrar por / Quitar filtro". La fila de chips de la home permitía
  filtrar los proyectos por etiqueta (multi-selección, "Todos" para limpiar), se
  arrastraba con el mouse y arrancaba alineada con el título.
- **Qué lo acompañaba:** un paginador vertical de puntos junto a las cards en móvil
  (una card a la vez con scroll vertical con snap), la demo "Chips unidos" del UI
  kit, y `useDragScroll` en `lib/hScroll.js` (arrastre con mouse para filas sin
  snap).
- **Por qué se retiró:** con pocos proyectos el filtro no aportaba; en móvil se
  prefirió ver todas las cards en una columna.
- **Claves de traducción retiradas:** `projects.all`, `projects.filterGroupAriaLabel`,
  `projects.filterBy`, `projects.removeFilter`, `projects.carouselAriaLabel`,
  `projects.goToProject`. Las etiquetas (`tags`) siguen: las usan las cards.
- **Si vuelve:** recrear el chip con `choiceChipClass` (`atoms/formStyles.js`) y el
  arrastre con pointer events (4 px de umbral, solo mouse).

## Botón "Sobre mí" del hero (escritorio)

- **Qué era:** un botón con 🙋 junto al CTA. Abría con animación la bio corta y el
  link "Conocé más sobre mí" (`btn-brand`); con el cartel del cursor apagado se
  ensanchaba al pasar el mouse para mostrar "Sobre mí". Tenía su tooltip y su
  mensaje del cursor (`data-cursor="about"`).
- **Por qué se retiró:** el hero queda con el CTA y el mail uno al lado del otro; el
  acceso a Sobre mí está en el menú. La bio corta sigue en la última página móvil.
- **Claves de traducción retiradas:** `intro.aboutMe` y `cursor.about`
  (`intro.bio` y `intro.aboutMore` se usan todavía en el panel de presentación).

## Formulario de contacto (reemplazado por el chat)

- **Qué era:** `ContactView` con un formulario clásico: nombre y apellido, mail,
  descripción con contador (mín. 80), rango de presupuesto en chips radio y botón
  "Mandar brief". Errores accesibles con un `*` rojo y tooltip junto a cada label,
  label que vibraba (`.animate-label-shake`) y confeti al enviar. Una copia del
  código quedó en el historial de git (`components/organisms/ContactView.jsx`).
- **Por qué se retiró:** el contacto pasó a ser una conversación (`ContactChat`),
  que pide lo mismo y envía lo mismo a `/api/contact`.
- **También retirado:** `choiceChipClass` (chip de opción con `peer`, tokens
  `--choice` / `--choice-bg`), la animación `label-shake`, sus demos del UI kit y
  las claves `contact.lead`, `name`, `email`, `description`,
  `descriptionPlaceholder`, `budget` y `subject`. Se conservan `contact.errors`,
  `send`, `sent` y `error`, que usa el chat.

## Claves de traducción sin uso

- `intro.languageLabel`, `projects.openInNewTab`: etiquetas que ningún componente
  leía.
- `contact.budgetRequired`: mensaje del presupuesto, reemplazado por
  `contact.errors.budget`.
- `home.slideNames` (3 nombres: "Sobre mi trabajo", "Proyectos", "Presentación"):
  eran las tres páginas móviles de la home; ahora son dos (`home.mobileSlideNames`).

## Comportamientos anteriores ya reemplazados (documentados en el CHANGELOG)

- Cards de página en móvil (`slide-panel` por slide, scroll interno con barra
  fina `.scroll-thin`) en proyecto, Sobre mí y Contacto: ahora páginas planas
  (`SubPage`). `.scroll-thin` solo sigue en el panel lateral de escritorio.
- Barra inferior fija con el CTA y el mail en la home móvil, y la tercera página
  móvil de la home.
- `<details>` de las preguntas frecuentes (cambiaban de tamaño de golpe): ahora
  `FaqItem`.

## No se retiró (parece sin uso pero es contenido)

- `tags.Naming` y `tags.Packaging` en `i18n/translations.js`: vocabulario de
  etiquetas para proyectos futuros; ningún proyecto actual las usa todavía.

## Carrusel móvil de la home, paginador y skeletons por ruta

- **Qué era:** `organisms/HomeCarousel`, `organisms/MobileHeader`,
  `molecules/NextSectionButton`, `organisms/PageSkeletons` y
  `atoms/ArrowUpRightIcon`.
- **Por qué se retiró:** el sitio pasó a una sola columna con header fijo y ya
  ningún archivo los importaba.

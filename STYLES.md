# Estilos

Guía de los estilos compartidos del portfolio. La fuente de verdad es
`app/globals.css`; los componentes usan utilidades de Tailwind sobre estos tokens.

## Tokens de color

Definidos en `:root` y redefinidos en `:root[data-theme="dark"]`. En Tailwind se
usan como `text-(--negro)`, `bg-(--surface)`, `border-(--gris)`, etc.

| Token | Claro | Oscuro | Uso |
| --- | --- | --- | --- |
| `--negro` | `#212121` | `#f2f2f2` | Texto principal, bordes en hover/activo |
| `--gris` | `#cfcfcf` | `#4b4b4f` | Bordes decorativos en reposo (**nunca texto**: 1,6:1) |
| `--suave` | `#6b6b6b` | `#a0a0a5` | Texto secundario (5,3:1 / 6,9:1) |
| `--campo` | `#767676` | `#8e8e93` | Borde de inputs (contraste no textual ≥ 3:1) |
| `--azul` | `#0000ff` | `#0000ff` | Acento (nombre, links de marca) |
| `--bg` | `#ffffff` | `#121212` | Fondo del body |
| `--surface` | `#ffffff` | `#1c1c1e` | Paneles, cards, chips |
| `--surface-muted` | `#f3f3f3` | `#232326` | Placeholder de imágenes, código inline |
| `--error` | `#d92d20` | `#f97066` | Errores de validación, número bajo el mínimo |
| `--success` | `#15803d` | `#4ade80` | Confirmaciones, contador completo |
| `--shadow-color` | `rgba(0,0,0,.2)` | `rgba(0,0,0,.6)` | Sombra de paneles |
| `--tooltip-bg` / `--tooltip-fg` | invertidos respecto al tema | | Tooltip |

El tema se guarda en `localStorage` y se aplica antes del primer render con un
script inline en `layout.js` (`data-theme` en `<html>`).

## Tipografía

- `.titulo` — Stack Sans Headline (archivo local `app/fonts/StackSansHeadline-Variable.woff2`, subset Latin de Google Fonts). Títulos y nombre.
- `.txt` — 42dot Sans (local, `--font-42dot-sans`). Todo el texto corrido.

Todo el sistema, con ejemplos vivos, está en la ruta `/ui-kit`.

Escala usada: `text-4xl` (h1 / nombre), `text-2xl` (h2 de sección), `text-xl`
(h3 de card, bajada del proyecto), `text-sm` (chips), `text-[.85em]` (tags).

## Superficies

| Clase | Comportamiento |
| --- | --- |
| `.panel` | Card flotante siempre (padding 2rem, radio 1.5rem, sombra). |
| `.slide-panel` | Card en móvil (una por slide del carrusel); plana desde `sm`. |
| `.panel-sm` | Plana en móvil; card desde `sm` (envuelve las slides apiladas). |

Las tres comparten el mismo bloque base en `globals.css`; cambiar el aspecto de
los paneles se hace ahí una sola vez. Breakpoint: `40rem` (= `sm` de Tailwind).

### Card de proyecto

`ProjectCard` (`components/molecules/ProjectCard.jsx`): imagen 16:9, título
(`.titulo text-xl`) y tags (`.txt text-[.85em] text-(--suave)`), con borde
`--gris` que pasa a `--negro` en hover (solo `sm+`). Se usa en el carrusel de la
home y en "Otros proyectos" de cada proyecto; no crear variantes. El ancho
(100% en móvil, 60% de la fila desde `sm`) lo define `ProjectCardItem`, no la card.
Catálogo completo de componentes en [COMPONENTS.md](COMPONENTS.md).

### Controles de formulario

`fieldClass` (`components/atoms/formStyles.js`): inputs y textarea, `rounded-xl`,
borde `--campo` → `--negro` en hover/foco. En el chat de contacto la caja es
redondeada (`rounded-3xl`).

### Chat de contacto

`ContactChat`: burbujas de 85 % de ancho máximo (la de Julián a la izquierda en
`--surface-muted`; la tuya a la derecha en `--negro` con doble check), hora de
entrega en cada una, "escribiendo…" (`.typing-dot`) antes de cada mensaje, y
respuestas rápidas como botones píldora (40 px). La conversación se pega al borde
inferior, junto a la caja. Enter envía, Shift+Enter salta de línea (sin enviar
mientras un IME compone). Con movimiento reducido no hay pausas ni rebote.

### Botones

Todos los botones miden **40 px de alto (`h-10`)** y son píldoras `rounded-full`
(los de ícono, `h-10 w-10`): primario, secundario, de marca, chips de filtro y
de rango, interruptores del header y el bloque de email con copiar (`EmailCopy`,
píldora partida: texto + botón). No usar `py-*` para dar altura: usar `h-10` con
`inline-flex items-center justify-center`. Quedan fuera los puntos del
paginador (indicadores, no botones). Borde 1px. Primario: `bg-(--negro) text-(--surface)`.
Secundario: borde `--gris` → `--negro` en hover. Texto con `RollText` dentro de
un elemento `roll-host`. Deshabilitado: `opacity-40 cursor-not-allowed`.

## Subpáginas (proyecto, Sobre mí, Contacto)

Todas se arman con `SubPage` y funcionan igual; no hay otra forma de maquetarlas.
- **Móvil:** páginas planas (sin fondo, sombra ni padding propio) que respetan los
  mismos márgenes que el header (32 px). El header es una **barra** (píldora con fondo de superficie, blanca en claro,
  sombra de panel) con 8 px de padding interno que contiene el logo, el paginador
  y el menú (56 px de alto). El paginador está centrado entre el logo y el menú, de **ancho fijo** (`w-40`, nunca más que el espacio libre entre ambos) sin
  importar cuántas páginas haya; si los puntos no entran, se deslizan dentro de la
  píldora para mantener centrado el activo. Se oculta mientras el menú está abierto. Como no ocupa una fila propia,
  el contenido de todas las páginas arranca a la misma altura. Se deslizan horizontalmente y encajan
  siempre enteras (`snap-mandatory`, `snap-always`); el scroll vertical de cada
  una no muestra barra. Si hay más de una: paginador y, al final de cada página,
  ← (20 %) y → (80 %) con el nombre de la vecina (`NextSectionButton`).
- **Escritorio:** una card (`panel-sm`) con todas las páginas apiladas a 32 px.
- Una subpágina de una sola página (Contacto) no muestra paginador ni botones.
- La home es aparte: su primera página es un scroll vertical de paneles y
  secciones bajo un único `gap-8` (ver Espaciado).

## Hasta el borde inferior (móvil)

Ninguna pantalla se recorta abajo: el área que scrollea llega a **bottom 0** (el
`main` y el carrusel no tienen padding inferior en móvil, y cada página ocupa
todo el alto). El aire va **dentro** del scroll, al final del contenido: 32 px
(`pb-8`), o 16 px en el chat de contacto, que llena la pantalla.

## Borde superior suavizado (móvil)

Cuando una página scrollea por debajo del header, su borde superior no se corta de
golpe: se difumina con el fondo. El hueco de 16 px entre el header y el contenido
es la zona de degradado (`mask-image` de transparente a opaco en el scroller, con
`-mt-4 pt-4` para que ese hueco pertenezca al scroller; en la home, 24 px porque
también cubre el margen de las sombras). En reposo no se nota: el contenido
empieza justo debajo de la zona. El header no lleva `margin-bottom`: ese espacio
es de cada página (`pt-4` de la slide).

## Desplazamientos horizontales

Todas las listas que se desplazan comparten **un solo módulo**, `lib/hScroll.js`
(más `lib/animateScroll.js` para el movimiento). No se escribe scroll a mano.
- **Clases:** `overflow-x-auto snap-x snap-mandatory no-scrollbar`, con
  `snap-start` en los ítems de una fila de cards y `snap-center` en las páginas
  de un carrusel. Separación entre ítems: 16 px (`gap-4`); 32 px entre páginas.
- **Botones y flechas:** `stepItem` mueve **un ítem por clic** con el mismo
  deslizamiento suave (ease-in-out, 900 ms) que el CTA del hero; `scrollToItem`
  lleva a uno concreto (puntos del paginador, botones ← / →).
- **Estado:** `useScrollEdges` entrega si se puede ir atrás/adelante (flechas
  deshabilitadas) y en qué ítem está (puntos del paginador).
- **Nunca a medias:** `useSnapSettle` completa el movimiento hasta el ítem más
  cercano si el scroll se detiene entre dos (sin dedo apoyado, 140 ms).
- Quien lo usa: `SlideCarousel` (páginas, centradas), `ProjectsCarousel` (cards;
  fila en escritorio, columna en móvil), `GalleryCarousel`, `SpotifyPanel`,
  `OtherProjects`.

## Espaciado

Una sola escala, de 6 pasos. No se usan valores intermedios (`gap-5`, `p-5`,
`gap-7`, `gap-10`) en la maquetación: `--space-*` en `globals.css`, mismos pasos
que `gap-1/2/3/4/6/8` de Tailwind.

| Paso | px | Tailwind | Se usa para |
|---|---|---|---|
| `--space-1` | 4 | `gap-1` | Etiqueta ↔ campo, título ↔ subtítulo |
| `--space-2` | 8 | `gap-2` | Elementos muy relacionados: líneas de texto, chips, botones contiguos |
| `--space-3` | 12 | `gap-3` | Elementos de un mismo grupo: listas, botón ↔ ayuda |
| `--space-4` | 16 | `gap-4` | Componentes dentro de un bloque: header ↔ paginador ↔ contenido, tarjetas de una lista, barra inferior |
| `--space-6` | 24 | `gap-6` | Bloques dentro de una card o de un formulario |
| `--space-8` | 32 | `gap-8` / `p-8` | Marco de la pantalla: margen de página, padding de las cards, **separación entre páginas o paneles** (móvil y escritorio), entre el panel lateral y el contenido |

Reglas que salen de ahí:
- **Entre páginas del carrusel móvil: 32 px**, igual al margen de la pantalla. La
  página siguiente nunca asoma al costado y un deslizado termina siempre en una
  página entera (`snap-mandatory` + `snap-always`, y `SlideCarousel` completa el
  movimiento si el scroll se detiene en el medio).
- **Entre cards y secciones apiladas: 32 px, siempre del mismo contenedor.** La
  home es un solo contenedor con un solo `gap-8`: en móvil la card del hero (con el mail y el CTA
  adentro), la sección de proyectos (común, sin panel en móvil) y, al final del body, el
  pie del hero son hijos directos (el hero cede sus dos cards con `display:
  contents` y el pie va con `order-last`); en escritorio, el hero (con el pie
  dentro, a 16 px) y el panel de proyectos (`panel-sm`: plano en móvil, card desde `sm`).
- **Cuanto más grande el contenedor, más grande el espacio**: 4 → 8 → 12 → 16 →
  24 → 32. Un espacio nunca es mayor que el del nivel superior.
- Padding interno de botones, chips y tooltips (`px-4`, `py-1.5`…) es del
  componente y no entra en la escala.

## Interacción

- **Foco en modo de alto contraste:** `.focus-ring` dibuja con `box-shadow`, que
  Forced Colors ignora; un `@media (forced-colors: active)` lo reemplaza por un
  `outline` real.
- **Modales:** los `<dialog>` no bloquean el scroll con `body { overflow: hidden }`
  (quita la barra y mueve el layout). `dialog:modal` y `dialog::backdrop` llevan
  `overscroll-behavior: contain` (Safari no lo soporta aún sin contenido
  scrolleable: mejora progresiva).
- **Errores en el chat:** la respuesta inválida queda en la conversación y Julián
  contesta con el motivo; el foco sigue en la caja. La conversación es
  `role="log"`.
- **Saltar al contenido:** primer elemento enfocable de `AppShell`; apunta a
  `#contenido`, un ancla `absolute` antes de la página.

- `.focus-ring` — anillo de foco por teclado (2px de separación + 2px `--negro`).
  Usar en todo control interactivo propio (chips, botones de ícono).
- Transiciones: `duration-300 ease-out` para color/borde/opacidad; `duration-500`
  con `cubic-bezier(0.22, 1, 0.36, 1)` para movimiento (colapso, entrada).
- Hover solo en `sm+` (`sm:hover:`) para no dejar estados pegados en táctil.

### Sin botones subrayados

No existen botones o links-botón con `underline`. Toda acción es una píldora del UI kit (primario, secundario, primario de marca) o un botón de ícono; el único enlace sin píldora es el de volver con chevron.

### Botón primario de marca

`.btn-brand`: píldora azul (`--azul`) con texto blanco. En hover (solo con mouse) aparece con fade un degradé animado rojo → naranja de la marca (`#ff0000` / `#ff6e00`, los del isologo) que sigue fluyendo; con `prefers-reduced-motion` solo hace el fade. Agregar padding y `focus-ring` en el componente (`btn-brand roll-host txt px-4 py-2 focus-ring`). Uso: "Conocé más sobre mí" en `HeroPanel`.

## Paginadores

Todos los paginadores (slides móvil, lista de proyectos, modal de la galería) comparten medidas: grosor `h-1` (horizontal) / `w-1` (vertical); largo **seleccionado `w-6` / `h-6`** (`bg-(--negro)`), **no seleccionado `w-3` / `h-3`** (`bg-(--gris)`). Transición `transition-all duration-300`.

## Scrollbars

Solo hay dos tipos; no escribir estilos de scrollbar a mano en los componentes.

| Clase | Uso |
| --- | --- |
| `.scroll-thin` | Región con scroll vertical visible: barra en `--gris` de `--indicator` (6px) de grosor, con aire arriba y abajo para no pegarse a las esquinas redondeadas. La caja se extiende 1rem hacia el padding del contenedor (`margin-right: -1rem; padding-right: 1rem`, sin cambiar el layout neto) y reserva el gutter (`scrollbar-gutter: stable`), así la barra queda en ese padding y nunca se superpone al contenido ni mueve nada al aparecer. El contenedor necesita al menos 1rem de padding a la derecha (los paneles tienen 2rem). |
| `.no-scrollbar` | Scrollea pero sin barra visible: carruseles, filas de chips, listas horizontales. |

### Regla: la barra vive dentro de la card, sin tocar el contenido

Vale para **todas** las cards (`.panel`, `.slide-panel`, `.panel-sm`) y cualquier región con scroll vertical del sitio:

1. **Nunca** poner `.scroll-thin` (ni `overflow-y-auto`) en la card misma. `.scroll-thin` tiene `margin-right: -1rem; padding-right: 1rem`: sobre la card se comería su padding y la barra quedaría pegada al borde, afuera del contenido y de la curva del radio.
2. La card conserva su padding (2rem) y el scroller es un **hijo directo** que ocupa el espacio útil: `<section class="panel flex h-full flex-col sm:h-auto"><div class="min-h-0 flex-1 overflow-y-auto scroll-thin sm:overflow-visible">…contenido…</div></section>`. La barra cae en el padding derecho de la card (dentro de ella, respetando el radio) y el contenido nunca se superpone con ella.
3. Elementos `sticky` o fijos dentro del scroller (p. ej. el texto del mapa de términos) van dentro del scroller, no fuera, para quedar a la izquierda de la barra.
4. El scroll vertical se activa solo en mobile (`overflow-y-auto`) y se apaga en `sm+` (`sm:overflow-visible`), donde la página scrollea completa.
5. No escribir `scrollbar-*` ni `::-webkit-scrollbar` a mano en componentes.

Ejemplos que cumplen la regla: `IntroPanel`, `ProjectView`, `AboutView`, `ConceptMap`.

### Foco dentro de contenedores que recortan

`.focus-ring` dibuja el aro **afuera** del elemento (box-shadow de 4px), así que si el padre tiene `overflow-hidden/auto` (carruseles, galerías) el aro se corta. En esos casos agregar también `.focus-ring-inset`, que lo dibuja adentro (`outline-offset: -2px`). Ejemplo: los botones de `GalleryCarousel`; al cerrar el modal el foco vuelve al botón y por eso aparece el aro.

## Animaciones

| Clase | Dónde | Qué hace |
| --- | --- | --- |
| `.animate-char-sweep` | `TransitionText` | Cada carácter entra con blur + subida. |
| `.animate-page-enter` | `app/template.js` | Fade + subida de 1rem al cambiar de ruta. |
| `.roll-host` / `.roll-char` | `RollText`, `TransitionText` | Rodillo por carácter en hover: `.roll-host:hover` desplaza `.roll-char-inner` (0,7 s, retardo escalonado por carácter) y su `::after` (`data-char`) entra desde abajo. Solo `(hover: hover)` y `sm+`. |
| `Confetti` (componente) | `ContactChat`, `/ui-kit` | Canvas a pantalla completa, ~3,5 s. |
| `Collapse` (componente) | `IntroPanel` | Altura 0↔contenido con `grid-template-rows`. |

Todas respetan `prefers-reduced-motion` donde son keyframes.

## Layout

- `AppShell` (en `layout.js`) aloja el `IntroPanel` persistente: columna
  `1fr` a la izquierda y contenido `2fr` a la derecha desde `sm`.
- `SlideCarousel` es el carrusel horizontal de móvil (snap + puntos en el
  header); en desktop apila los slides. Lo usan la home y las páginas de proyecto.
- `/ui-kit` renderiza sin `IntroPanel` (`AppShell` lo omite en esa ruta).
- `/contacto` mantiene el `IntroPanel` sin la foto.
- Datos de proyecto en `app/data/proyectos.js`; textos de UI en
  `app/i18n/translations.js` (es/en).

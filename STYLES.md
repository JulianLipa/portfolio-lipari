# Estilos

Guía de los estilos compartidos del portfolio. La fuente de verdad es
`app/globals.css`; los componentes usan utilidades de Tailwind sobre estos tokens.

## Tokens de color

Definidos en `:root` y redefinidos en `:root[data-theme="dark"]`. En Tailwind se
usan como `text-(--negro)`, `bg-(--surface)`, `border-(--gris)`, etc.

| Token | Claro | Oscuro | Uso |
| --- | --- | --- | --- |
| `--negro` | `#212121` | `#f2f2f2` | Texto principal, bordes en hover/activo |
| `--gris` | `#cfcfcf` | `#4b4b4f` | Texto secundario, bordes en reposo |
| `--azul` | `#0000ff` | `#0000ff` | Acento (nombre, links de marca) |
| `--bg` | `#ffffff` | `#121212` | Fondo del body |
| `--surface` | `#ffffff` | `#1c1c1e` | Paneles, cards, chips |
| `--surface-muted` | `#f3f3f3` | `#232326` | Placeholder de imágenes, código inline |
| `--error` | `#d92d20` | `#f97066` | Errores de validación, número bajo el mínimo |
| `--success` | `#16a34a` | `#4ade80` | Confirmaciones, contador completo |
| `--shadow-color` | `rgba(0,0,0,.2)` | `rgba(0,0,0,.6)` | Sombra de paneles |
| `--tooltip-bg` / `--tooltip-fg` | invertidos respecto al tema | | Tooltip |

El tema se guarda en `localStorage` y se aplica antes del primer render con un
script inline en `layout.js` (`data-theme` en `<html>`).

## Tipografía

- `.titulo` — Stack Sans Headline (Google Fonts). Títulos y nombre.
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
(`.titulo text-xl`) y tags (`.txt text-[.85em] text-(--gris)`), con borde
`--gris` que pasa a `--negro` en hover (solo `sm+`). Se usa en el carrusel de la
home y en "Otros proyectos" de cada proyecto; no crear variantes. El ancho
(100% en móvil, 60% de la fila desde `sm`) lo define `ProjectCardItem`, no la card.
Catálogo completo de componentes en [COMPONENTS.md](COMPONENTS.md).

### Controles de formulario

Clases en `components/atoms/formStyles.js`: `fieldClass` (inputs y textarea:
`rounded-xl`, borde `--gris` → `--negro` en hover/foco) y `choiceChipClass`
(chips de opción sobre un `<input type="radio" class="peer sr-only">`; el
estado checked usa `peer-checked:`). Labels como `<span class="inline-block
self-start">` para poder animarlos sin tocar el layout. Contador de caracteres:
número en `--error` (o `--success` al cumplir el mínimo) y `/N` en `--gris`
(`--success` al cumplir).

### Botones

Pastillas `rounded-full`, borde 1px. Primario: `bg-(--negro) text-(--surface)`.
Secundario: borde `--gris` → `--negro` en hover. Texto con `RollText` dentro de
un elemento `roll-host`. Deshabilitado: `opacity-40 cursor-not-allowed`.

## Interacción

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
| `.animate-label-shake` | `ContactView` | Vibración horizontal lenta (1,2 s × 2) del label de un campo inválido; solo `transform`, no mueve el layout. Reiniciar cambiando la `key` del elemento. |
| `.roll-host` / `.roll-char` | `RollText`, `TransitionText` | Rodillo por carácter en hover: `.roll-host:hover` desplaza `.roll-char-inner` (0,7 s, retardo escalonado por carácter) y su `::after` (`data-char`) entra desde abajo. Solo `(hover: hover)` y `sm+`. |
| `Confetti` (componente) | `ContactView`, `/ui-kit` | Canvas a pantalla completa, ~3,5 s. |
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

# Sistema de diseño

> Versión navegable y con ejemplos vivos: **`/ui-kit`**. Esta guía describe el
> *por qué* y las reglas de gobierno; los *valores* están en
> [STYLES.md](../STYLES.md) y el *catálogo* en [COMPONENTS.md](../COMPONENTS.md).

## Objetivo

Garantizar que cada pantalla del sitio se vea y se comporte como parte de **una
sola marca**, sin rehacer decisiones: un lenguaje visual único, componentes
reutilizables, accesibles y rápidos, documentados lo suficiente para que
cualquier persona (o agente) pueda construir una pantalla nueva sin inventar.

## Principios

1. **Claridad antes que ornamento.** Jerarquía tipográfica y espacio, no efectos.
2. **Un token, una decisión.** Colores, radios y sombras salen de variables CSS.
3. **Dos modos de primera clase.** Todo funciona en claro y oscuro.
4. **Accesible por defecto.** Foco visible, teclado completo, contraste, `alt`.
5. **Movimiento con propósito.** Anima para orientar; respeta `prefers-reduced-motion`.
6. **Rápido.** Sin dependencias de UI externas; CSS antes que JS; imágenes optimizadas.
7. **Bilingüe.** Cada texto existe en es y en.

## Qué incluye

| Capa | Dónde | Estado |
| --- | --- | --- |
| Tokens (color, tipografía, radios, sombras) | `app/globals.css` · [STYLES.md](../STYLES.md) | Estable |
| Superficies (`.panel`, `.slide-panel`, `.panel-sm`) | `globals.css` | Estable |
| Componentes (atoms/molecules/organisms) | `app/components` · [COMPONENTS.md](../COMPONENTS.md) | Estable |
| Patrones (scrollbars, foco en contenedores que recortan, sin botones subrayados) | [STYLES.md](../STYLES.md) | Estable |
| Estados de carga (`Skeleton`, `SkeletonLayout`, `.img-skel`) | `atoms/Skeleton`, `organisms/SkeletonLayout` | Estable |
| Documentación viva | `/ui-kit` | Estable |

## Gobierno

- **Responsable:** Julián Lipari.
- **Cambios** al sistema se hacen por PR e incluyen: implementación, ejemplo en
  `/ui-kit`, fila en `COMPONENTS.md`/`STYLES.md`, traducciones y entrada en el
  [CHANGELOG](../CHANGELOG.md).
- **Versionado semántico del kit:** *major* = cambio visual o de API que rompe
  usos existentes; *minor* = componente o variante nueva; *patch* = corrección.
  La versión vigente se muestra en `/ui-kit`.

## Cómo agregar un componente

1. ¿Existe algo parecido? Reutilizar o extender antes de crear.
2. Elegir nivel (atom / molecule / organism) y crear `app/components/<nivel>/Nombre.jsx`.
3. Solo tokens y utilidades Tailwind; sin colores literales (salvo marca).
4. Estados: reposo, hover (`sm:`), foco (`.focus-ring`), activo, deshabilitado, carga.
5. Accesibilidad: rol/etiqueta, teclado, `aria-*`, `alt` si hay imágenes.
6. Textos en `translations.js` (es + en).
7. Ejemplo en `/ui-kit` y fila en `COMPONENTS.md`.
8. Probar en claro/oscuro, mobile y desktop, con teclado.

## Anti-patrones

- Colores o tamaños "a ojo" fuera de los tokens.
- Scrollbars estilizadas a mano (usar `.scroll-thin` / `.no-scrollbar`).
- `.scroll-thin` sobre la card: va en un hijo interno (ver [STYLES.md](../STYLES.md)).
- Botones subrayados: toda acción es una píldora del kit o un botón de ícono.
- `h1` dentro de componentes compartidos.

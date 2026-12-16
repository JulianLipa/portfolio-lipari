# 0004 · Estados de carga solo con CSS

**Estado:** Aceptada · **Fecha:** 2026-11

## Contexto
Se quieren estados de carga en todo el sitio sin sumar tiempo de carga ni
re-renders.

## Decisión
`.skeleton` y `.img-skel` son fondos CSS animados (una banda gris más oscura que
cruza una base gris). `Skeleton` y los skeletons por ruta (`PageSkeletons`) son componentes (el layout genérico `SkeletonLayout` original se retiró: ver docs/retirado.md)
sin hooks. En imágenes, la clase se quita en `onLoad` directamente del DOM
(`lib/skel.js`), sin estado de React. El título del hero espera a las fuentes y
muestra un skeleton que reserva su espacio (CLS ≈ 0).

## Consecuencias
- (+) Costo prácticamente nulo; funciona con SSR y caché.
- (+) Respeta `prefers-reduced-motion`.
- (−) El skeleton no se aplica a imágenes con transparencia (el fondo se vería
  siempre); esas quedan sin él por diseño.

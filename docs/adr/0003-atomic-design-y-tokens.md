# 0003 · Atomic Design + tokens CSS, sin librería de UI

**Estado:** Aceptada · **Fecha:** 2026-10

## Contexto
El portfolio es una pieza de diseño: necesita una identidad propia, ligera y
controlada, con tema claro/oscuro.

## Decisión
Componentes propios en `atoms / molecules / organisms`, estilados con Tailwind v4
y variables CSS (`--negro`, `--gris`, `--surface`…) redefinidas para el tema
oscuro. Superficies (`.panel`, `.slide-panel`, `.panel-sm`) y utilidades de
sistema (`.scroll-thin`, `.focus-ring`, `.btn-brand`, `.skeleton`) en
`globals.css`. Documentación viva en `/ui-kit`.

## Consecuencias
- (+) Sin peso de librerías; control total de la estética y la accesibilidad.
- (+) Cambiar de tema es cambiar variables.
- (−) Hay que mantener el catálogo y el UI kit al día (ver
  [design-system.md](../design-system.md)).

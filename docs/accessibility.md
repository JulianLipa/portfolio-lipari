# Accesibilidad

**Objetivo:** WCAG 2.2 nivel AA en todas las páginas, en ambos idiomas y ambos
temas.

## Reglas en la práctica

| Tema | Regla |
| --- | --- |
| Foco | Todo control interactivo lleva `.focus-ring`. En contenedores que recortan (`overflow`) se suma `.focus-ring-inset` ([STYLES.md](../STYLES.md)). |
| Teclado | Todo es operable con teclado: carruseles, modales (`<dialog>`), menú, mapa de términos. Esc cierra overlays. |
| Estructura | Un `<h1>` por página, jerarquía sin saltos, `<nav>`/`<main>`/`<section aria-label>`. |
| Contenido oculto | `inert` en paneles colapsados (no entran al orden de tabulación ni al árbol de accesibilidad). |
| Movimiento | `prefers-reduced-motion` desactiva roll, sweep, skeleton y transiciones largas. |
| Color | No se comunica estado solo con color; contraste de texto ≥ 4.5:1 con los tokens. |
| Touch | No hay carteles emergentes al tocar; el hover es solo `sm+` con mouse. |
| Formularios | `label` asociado, errores anunciados, `aria-live` para confirmaciones, honeypot oculto a ATs. |
| Idioma | `<html lang>` sigue la URL; los términos en otro idioma no se marcan aparte (el contenido es consistente por idioma). |

## Textos alternativos

Política para **todas** las imágenes del sitio:

1. **Informativa** → describir *qué muestra* y *en qué contexto*, con las
   palabras clave que corresponden de forma natural (SEO), en 80–150 caracteres
   aprox. No empezar con "Imagen de…" ni "Foto de…".
2. **Funcional** (logo que enlaza) → describir la función o la marca.
3. **Decorativa** (solo adorna) → `alt=""` y, si hace falta, `aria-hidden`.
   Hoy no hay imágenes puramente decorativas: hasta los íconos de herramientas
   y de copiar llevan un `alt` descriptivo.
4. **Video** → `aria-label` con la misma regla que el `alt`.
5. **Traducción:** cada `alt` existe en es y en.

Dónde se define cada uno:

| Imagen | Fuente |
| --- | --- |
| Imagen principal de proyecto | `proyecto.imageAlt` (`data/proyectos.js` + overlay en) |
| Galería, figuras, logos | `alt` de cada ítem en `data/proyectos*.js` |
| Documentos (user flow, sitemap…) | `documents[].alt` |
| Tarjetas del UI kit de un proyecto | `uiKit.items[].alt` |
| Retrato e isologo | `translations.intro.photoAlt` / `.logoAlt` |
| Íconos de herramientas | `translations.techIconAlt(nombre)` |
| Pines de Pinterest | `translations.pinterest.pinAlt(título)` |

**Ejemplo:** ✗ `alt="Mockups"` · ✓ `alt="Mockups de la plataforma Cineclub Butaca en una laptop y un celular, con una escena de película en pantalla"`.

## Checklist de revisión

- [ ] Recorrer la página solo con teclado (Tab, Shift+Tab, Enter, Esc, flechas).
- [ ] Foco siempre visible y no recortado.
- [ ] Un solo `h1`; títulos en orden.
- [ ] Todas las imágenes con `alt` útil (revisar el HTML: `alt=""` solo si es decorativa).
- [ ] Probar con `prefers-reduced-motion: reduce`.
- [ ] Contraste en claro y oscuro.
- [ ] Zoom 200 % sin pérdida de contenido ni scroll horizontal.
- [ ] Lector de pantalla (VoiceOver) en home, proyecto y contacto.

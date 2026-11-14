# 0001 · El idioma vive en la URL

**Estado:** Aceptada · **Fecha:** 2026-10

## Contexto
El sitio es bilingüe y debe posicionar en español e inglés. Un idioma resuelto
solo por cookie o por JavaScript no es indexable por separado y rompe el
compartir enlaces.

## Decisión
Rutas `/es/...` y `/en/...` (segmento dinámico `[lang]`). `proxy.js` redirige las
rutas sin prefijo (cookie → `Accept-Language` → `es`). Cada página declara
`canonical` y `hreflang` (con `x-default` → `/es`). El toggle de idioma
reemplaza la URL con `history.replaceState` para no desmontar el shell.

## Consecuencias
- (+) Una URL por idioma: indexación, enlaces y caché correctos.
- (+) Contenido en el idioma de la URL ya en el HTML del servidor.
- (−) Todas las rutas y enlaces deben pasar por `localize()`.
- (−) La raíz `/` responde con una redirección 307 dependiente del visitante.

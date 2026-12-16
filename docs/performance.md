# Rendimiento

## Presupuesto (objetivos)

| Métrica | Objetivo |
| --- | --- |
| LCP | ≤ 2.5 s (4G, móvil) |
| INP | ≤ 200 ms |
| CLS | ≤ 0.1 (hoy ≈ 0) |
| Peso de `public/` | ≤ 20 MB (hoy ≈ 16 MB tras optimizar) |
| Imagen individual | ≤ 400 KB (SVG con raster embebido ≤ 1 MB) |

## Pipeline de imágenes

1. **Origen:** exportar desde Figma/Photoshop a PNG/SVG/MP4.
2. **Raster:** convertir a **WebP** (calidad ≈ 80–82), ancho máx. 2400 px
   (hero 2000 px). `next/image` sirve AVIF/WebP según el navegador y ajusta el
   tamaño con `sizes`.
3. **SVG con fotos embebidas:** recomprimir las fotos internas a WebP y pasar
   por `svgo` (los SVG de Figma pesaban 20 MB → ~2 MB).
4. **Video:** MP4 H.264, sin audio, ancho ≤ 1080 px, `-crf 29`, `+faststart`.
5. **Ubicación:** `public/projects/<slug>/<sección>/` (ver
   [content-guide.md](content-guide.md)). Nombres en minúsculas con guiones.
6. **Siempre** con `width`/`height` (o contenedor con proporción) para evitar saltos.

## Carga

- **Fuentes:** autoalojadas con `next/font` (sin requests a Google Fonts); `display: swap`.
- **LCP:** la imagen principal usa `priority`; el resto, carga diferida.
- **Skeleton:** `Skeleton`, `PageSkeletons` y `.img-skel` (solo CSS, opacidad y
  posición de fondo; la clase se quita al cargar, sin estado de React).
- **Hero sin parpadeo:** el título espera a que las fuentes estén cargadas y un
  skeleton reserva su lugar (CLS ≈ 0).
- **Caché:** `/projects`, `/profile`, `/brand`, `/icons` con
  `max-age=30d, stale-while-revalidate`; imágenes optimizadas con TTL de 1 año.
- **Iframes (Spotify):** `loading="lazy"`.

## Medición

```bash
npm run build && npm start     # medir siempre contra el build, no contra dev
```

Medir con PageSpeed Insights / Lighthouse (móvil) en home, `/sobre-mi` y un
proyecto. Registrar resultados en el [CHANGELOG](../CHANGELOG.md) cuando cambien
de forma relevante.

# Despliegue

Recomendado: **Vercel** (zero-config para Next.js). Cualquier host Node que
ejecute `next build && next start` también sirve.

## Pasos

1. Importar el repositorio en Vercel (framework: Next.js; comando y salida por defecto).
2. Cargar las variables de entorno ([README](../README.md#variables-de-entorno)):
   `RESEND_API_KEY`, `NEXT_PUBLIC_SITE_URL` y, si aplica, `CONTACT_FROM` y los
   tokens de verificación.
3. Asignar el dominio y forzar HTTPS (el sitio envía HSTS).
4. Desplegar y revisar el checklist.

## Checklist posterior al despliegue

- [ ] `/es` y `/en` cargan; `/` redirige según idioma.
- [ ] `https://dominio/robots.txt`, `/sitemap.xml`, `/llms.txt`, `/manifest.webmanifest` responden 200.
- [ ] `view-source:` muestra `canonical` y `hreflang` con el dominio real (no `localhost`).
- [ ] Compartir una URL en LinkedIn/X/WhatsApp muestra la tarjeta (validar con el depurador de cada red).
- [ ] Formulario de contacto: envío de prueba y recepción del mail.
- [ ] Rich Results Test sin errores en home, `/sobre-mi` (FAQ) y un proyecto.
- [ ] Search Console y Bing: propiedad verificada y sitemap enviado.
- [ ] PageSpeed (móvil) dentro del [presupuesto](performance.md).
- [ ] `/ui-kit` responde y no está indexado (`noindex`, excluido de robots/sitemap).

## Rollback

Con Vercel: promover un despliegue anterior desde el panel. Los cambios de
contenido son solo archivos: revertir el commit y redeplegar.

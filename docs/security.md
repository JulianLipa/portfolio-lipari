# Seguridad

El sitio no tiene base de datos ni cuentas de usuario: no hay consultas SQL que
inyectar. La única entrada es `POST /api/contact`.

## Endpoint de contacto

- Solo peticiones del mismo origen y en JSON; cuerpo limitado a 4,4 MB.
- Todo texto pasa por `lib/contact.js`: descarta lo que no es texto, quita
  caracteres de control e invisibles y aplica largos máximos.
- El mail se normaliza (sin acentos, espacios ni punto final) y se valida; no
  admite saltos de línea, así que no permite inyectar cabeceras.
- Adjuntos: tipo permitido, firma del archivo verificada y extensión puesta por
  el servidor.
- El HTML del correo se escapa. Honeypot y límite de envíos por IP y global.
  El límite vive en memoria de cada instancia: para algo firme, sumar una regla
  en el firewall del hosting.

## Navegador

Cabeceras en `next.config.mjs`: CSP, HSTS, `nosniff`, política de permisos y de
referencia. La CSP admite scripts inline para mantener las páginas estáticas.

## Secretos y datos

- `RESEND_API_KEY` vive en `.env` (ignorado por git) y en el hosting. Nunca con
  el prefijo `NEXT_PUBLIC_`.
- El repositorio es público: no subir presupuestos, datos de clientes ni
  documentos personales.
- El chat guarda el mail como contacto incompleto antes del envío final.
- Contacto para reportar problemas: `/.well-known/security.txt` (vence el
  17/12/2027; renovarlo).

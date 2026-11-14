# Contribuir

Aplica a cambios propios y de colaboradores/agentes.

## Flujo

1. Crear una rama desde `main`: `feat/…`, `fix/…`, `docs/…`, `chore/…`.
2. Cambios pequeños y enfocados; un tema por PR.
3. Commits en formato **Conventional Commits** (`feat: …`, `fix: …`, `docs: …`,
   `refactor: …`, `perf: …`, `chore: …`).
4. `npm run lint` y `npm run build` sin errores nuevos.
5. Abrir PR con: qué cambia, por qué, capturas (claro/oscuro, mobile/desktop) si
   hay UI, y qué se verificó.

## Definición de "hecho"

Un cambio está terminado cuando cumple **todo** lo que aplique:

- [ ] Funciona en **claro y oscuro**, **mobile y desktop**, **es y en**.
- [ ] Usa tokens y componentes del sistema; no introduce estilos sueltos.
- [ ] Accesible: foco visible, teclado, `alt` en imágenes
      ([accessibility.md](docs/accessibility.md)), un solo `h1`.
- [ ] Textos nuevos en `translations.js` / `data` en **ambos** idiomas.
- [ ] Imágenes optimizadas y con dimensiones ([performance.md](docs/performance.md)).
- [ ] Sin saltos de layout (CLS) ni scroll horizontal no deseado.
- [ ] Documentación actualizada (`COMPONENTS.md`, `STYLES.md`, `/ui-kit`, docs/).
- [ ] Entrada en el [CHANGELOG](CHANGELOG.md) si afecta a usuarios o al sistema.
- [ ] `npm run lint` y `npm run build` limpios (no sumar errores).

## Revisión de PR (checklist para quien revisa)

- ¿Reutiliza lo existente o duplica?
- ¿Los estados (hover, foco, activo, deshabilitado, carga, error) están cubiertos?
- ¿Se ve bien con `prefers-reduced-motion` y con zoom 200 %?
- ¿El HTML resultante es semántico y el contenido útil para SEO/GEO?
- ¿Los cambios de datos mantienen los arreglos en el mismo orden en `.en.js`?

## Reglas del código

- Componentes en `app/components/<nivel>/`; nombres en PascalCase.
- Sin textos hardcodeados; sin rutas hardcodeadas (usar `localize`).
- `"use client"` solo cuando hace falta estado/efectos/eventos.
- Comentarios para el *por qué*, no para el *qué*.
- Seguir las convenciones de esta versión de Next.js (ver `AGENTS.md`).

## Reportar problemas

Abrir un issue con pasos para reproducir, resultado esperado/obtenido, navegador
y tamaño de pantalla.

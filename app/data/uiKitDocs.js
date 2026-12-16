// Content of the "Documentación" block of /ui-kit. Kept here (not in the view)
// so the page stays readable and the docs can be reviewed like any other data.
export const UI_KIT_VERSION = "1.0.0";
export const UI_KIT_UPDATED = "2026-11-12";

export const OBJECTIVE =
  "Que cada pantalla del sitio se vea y se comporte como parte de una sola marca, sin rehacer decisiones: un lenguaje visual único y componentes reutilizables, accesibles y rápidos, documentados lo suficiente para que cualquier persona o agente construya una pantalla nueva sin inventar.";

export const AUDIENCE = [
  ["Quien diseña", "Tokens, tipografía, superficies, estados y reglas de uso."],
  ["Quien desarrolla", "API de cada componente, convenciones y definición de “hecho”."],
  ["Quien revisa", "Checklists de accesibilidad, rendimiento, SEO y traducciones."],
  ["Quien edita contenido", "Guía para agregar proyectos, imágenes y textos en ambos idiomas."],
];

export const PRINCIPLES = [
  ["Claridad antes que ornamento", "Jerarquía y espacio, no efectos."],
  ["Un token, una decisión", "Color, radios y sombras salen de variables CSS."],
  ["Dos modos de primera clase", "Todo funciona en claro y oscuro."],
  ["Accesible por defecto", "Foco visible, teclado completo, contraste y textos alternativos."],
  ["Movimiento con propósito", "Anima para orientar y respeta prefers-reduced-motion."],
  ["Rápido", "Sin librerías de UI; CSS antes que JS; imágenes optimizadas."],
  ["Bilingüe", "Cada texto existe en español y en inglés."],
];

export const SUPPORT = [
  ["Chrome / Edge", "Últimas 2 versiones", "Soportado"],
  ["Safari (macOS / iOS)", "Últimas 2 versiones", "Soportado"],
  ["Firefox", "Últimas 2 versiones", "Soportado"],
  ["Anchos", "320 px en adelante; punto de quiebre `sm` = 640 px", "Soportado"],
  ["Temas", "Claro y oscuro (preferencia del sistema + selector)", "Soportado"],
  ["Idiomas", "es (por defecto) y en", "Soportado"],
];

export const CONTRIBUTE = [
  "¿Existe algo parecido? Reutilizar o extender antes de crear.",
  "Elegir nivel (atom, molecule u organism) y crear el archivo en app/components.",
  "Usar solo tokens y utilidades Tailwind; sin colores sueltos.",
  "Cubrir los estados: reposo, hover (sm+), foco, activo, deshabilitado, carga y error.",
  "Accesibilidad: rol y etiqueta, teclado, aria-*, alt en imágenes.",
  "Textos en translations.js (es + en).",
  "Agregar el ejemplo en /ui-kit y la fila en COMPONENTS.md.",
  "Probar en claro/oscuro, mobile/desktop y con teclado; anotar en el CHANGELOG.",
];

export const DONE = [
  "Claro y oscuro, mobile y desktop, es y en.",
  "Tokens y componentes del sistema, sin estilos sueltos.",
  "Foco visible, teclado, alt y un solo h1.",
  "Imágenes optimizadas, con dimensiones y sin saltos de layout.",
  "Documentación y changelog actualizados.",
  "npm run lint y npm run build sin errores nuevos.",
];

export const VERSIONING = [
  ["Major", "Cambio visual o de API que rompe usos existentes."],
  ["Minor", "Componente o variante nueva compatible."],
  ["Patch", "Corrección sin cambio de API."],
];

// [name, level, purpose, accessibility / notes]
export const COMPONENT_INDEX = [
  ["Tooltip", "Átomo", "Etiqueta de un control (cartel del mouse o foco de teclado).", "Solo teclado/mouse; nunca al tocar."],
  ["IconButton", "Átomo", "Botón circular con ícono.", "Requiere label."],
  ["RollText", "Átomo", "Texto con efecto slot al hover.", "Copia accesible con sr-only."],
  ["TransitionText", "Átomo", "Entrada carácter a carácter.", "Respeta reduced-motion."],
  ["Collapse", "Átomo", "Altura animada con inert al cerrar.", "Contenido oculto fuera del orden de tab."],
  ["Skeleton", "Átomo", "Bloque de carga.", "aria-hidden."],
  ["JsonLd", "Átomo", "Datos estructurados (servidor).", "Escapa < para seguridad."],
  ["CursorTag", "Átomo", "Cartel que sigue al mouse.", "Solo mouse; desactivable."],
  ["ThemeSwitcher / LanguageSwitcher", "Átomo", "Cambio de tema e idioma.", "Etiquetas traducidas."],
  ["CarouselArrows", "Molécula", "Flechas de carrusel.", "Deshabilitadas en los extremos."],
  ["EmailCopy", "Molécula", "Email con copiar.", "Anuncia el resultado (aria-live)."],
  ["ProjectCard", "Molécula", "Tarjeta de proyecto.", "alt por proyecto (imageAlt)."],
  ["DocumentCard / UiKitCard", "Molécula", "Documento o tarjeta ampliable.", "alt por documento."],
  ["GalleryCarousel / ZoomableImage", "Molécula", "Galería con modal y zoom.", "dialog nativo, Esc y flechas."],
  ["RotatingWords", "Molécula", "Palabras rotativas.", "Versión estática para lectores."],
  ["SiteMenu", "Molécula", "Menú ☰ con navegación y ajustes.", "aria-expanded, inert al cerrar."],
  ["TechStack", "Molécula", "Íconos de herramientas.", "alt con el nombre de la herramienta."],
  ["SlideCarousel / MobileHeader", "Organismo", "Carrusel mobile con paginador; el header vive en AppShell.", "Pestañas con aria-selected."],
  ["HeroPanel / IntroPanel", "Organismo", "Presentación y panel persistente.", "El h1 no vive aquí."],
  ["ProjectsCarousel / ProjectView", "Organismo", "Listado y caso de estudio.", "Un h1 por página."],
  ["AboutView / ConceptMap", "Organismo", "Sobre mí y mapa de términos.", "Teclado y aria-pressed."],
  ["PinterestPanel / SpotifyPanel", "Organismo", "Referencias y música.", "alt por pin; iframes con title."],
  ["ContactView / ContactChat", "Organismo", "Contacto como chat conversacional.", "role=log, Enter seguro con IME, honeypot."],
  ["PageSkeletons", "Organismo", "Skeletons por ruta sobre el mismo shell que la página.", "role=status, sin saltos de layout."],
  ["LinkPending", "Átomo", "Atenúa un link mientras navega.", "Anuncia \"Cargando…\"."],
];

export const CHANGELOG = [
  {
    version: "1.0.0",
    date: "2026-11-12",
    notes: [
      "Documentación del sistema, índice de componentes y estados de carga.",
      "Botón de marca (btn-brand), .focus-ring-inset y regla de scrollbars.",
      "Textos alternativos descriptivos en todas las imágenes.",
      "Sobre mí: mapa de términos, Pinterest, Spotify, datos y FAQ.",
    ],
  },
  {
    version: "0.1.0",
    date: "2026-10",
    notes: ["Versión inicial del sistema: tokens, superficies y componentes base."],
  },
];

export const LINKS = [
  ["README", "README.md"],
  ["Arquitectura", "docs/architecture.md"],
  ["Sistema de diseño", "docs/design-system.md"],
  ["Estilos (STYLES.md)", "STYLES.md"],
  ["Componentes (COMPONENTS.md)", "COMPONENTS.md"],
  ["i18n", "docs/i18n.md"],
  ["Accesibilidad", "docs/accessibility.md"],
  ["Rendimiento", "docs/performance.md"],
  ["SEO + GEO", "SEO.md"],
  ["Contribuir", "CONTRIBUTING.md"],
];

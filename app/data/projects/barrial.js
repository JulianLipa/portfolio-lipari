// barrial: all the content of the case study (Spanish, source of truth).
const barrial = {
  slug: "barrial",
  title: "Barrial",
  tags: [
    "UX/UI",
    "Branding",
    "Business Pitch",
    "Motion Design",
    "Video presentation",
  ],
  image: "/projects/barrial/hero.webp",
  imageAlt:
    "Celular apoyado sobre una superficie de hormigón mostrando la pantalla de inicio de Barrial, la app para descubrir planes culturales y gastronómicos en Buenos Aires",
  oneLiner:
    "Aplicación móvil que centraliza la oferta cultural, gastronómica y de ocio barrial en Buenos Aires mediante geolocalización, filtros contextuales y curaduría local.",
  role: "Diseñador UX/UI (proyecto en equipo con Karen Schnaider y Augusto Lupo)",
  stack: ["Figma", "Material Design", "FigJam"],
  scope:
    "UX Research integral, arquetipos de persona, user persona, mapa de empatía, entrevistas en profundidad, POV, storyboard, storytelling, definición de MVP, card sorting, dendrograma, matriz de similitud, arquitectura de información, task flow, evolución de wireframes y pantallas, pruebas de usabilidad, diseño de identidad y UI kit.",
  description:
    "Barrial surge a partir de una investigación sobre cómo las personas descubren y eligen actividades en la Ciudad de Buenos Aires. La oferta actual de salidas se encuentra dispersa entre redes sociales y buscadores genéricos sin criterio de cercanía real. A través de un proceso integral de diseño estratégico centrado en las personas, el proyecto traduce hallazgos cualitativos y cuantitativos en una experiencia orientada a resolver una decisión cotidiana: encontrar un plan accesible, cercano y relevante en menos de diez minutos, con datos verificados de horarios, precios y rutas directas de llegada.",
  // Horizontal carousel (vertical on mobile). Files: public/projects/barrial/<section>/
  gallery: [
    {
      src: "/projects/barrial/solution/pantalla-alta.webp",
      title: "Home en alta fidelidad",
      alt: "Home en alta fidelidad, versión iOS y Android",
      width: 2208,
      height: 2504,
    },
    {
      src: "/projects/barrial/identity/moodboard.svg",
      title: "Moodboard de la identidad visual",
      alt: "Moodboard de la identidad visual de Barrial con referencias, colores y texturas",
    },
    {
      src: "/projects/barrial/identity/grilla-logotipo.svg",
      title: "Isotipo sobre grilla modular",
      alt: "Construcción del isotipo sobre grilla modular",
    },
    {
      src: "/projects/barrial/identity/isotipo.svg",
      title: "Isotipo de Barrial",
      alt: "Isotipo de Barrial: símbolo de geometría orgánica que representa el tejido barrial",
    },
    {
      src: "/projects/barrial/solution/banners.webp",
      title: "Eventos destacados y promociones",
      alt: "Módulos de eventos destacados y promociones",
      width: 938,
      height: 1378,
    },
    {
      src: "/projects/barrial/architecture/pantallas-alta.svg",
      title: "Pantallas funcionales en alta fidelidad",
      alt: "Pantallas funcionales en alta fidelidad",
    },
    {
      src: "/projects/barrial/architecture/grilla.svg",
      title: "Grilla de 4 columnas",
      alt: "Grilla de 4 columnas, márgenes de 16 px y gutter de 8 px",
    },
  ],
  sections: [
    {
      slug: "problema",
      title: "Problema detectado",
      items: [
        {
          label: "Información fragmentada y parálisis de elección",
          text: "Los usuarios saltan entre redes sociales, mapas y chats grupales para coordinar una salida. Esta dispersión genera frustración, pérdida de tiempo y cancelación de planes por falta de claridad en costos o cupos.",
        },
        {
          label: "Validación en arquetipos y user persona",
          text: "A través de perfiles como Tito (60 años, foco en seguridad y sencillez) y la selección de Flor (30 años, barista urbana) como User Persona central, se mapearon las tensiones reales de la vida cotidiana. El mapa de empatía evidenció la carga mental tras la jornada laboral, el temor a gastar de más y el descarte de salidas por falta de información confiable.",
          figureColumns: 1,
          figures: [
            {
              src: "/projects/barrial/research/protopersona.svg",
              alt: "Arquetipos Tito y Flor",
              caption: "Arquetipos: Tito (60 años) y Flor (30 años).",
              width: 1744,
              height: 727,
              large: true,
              background: "#fff",
            },
            {
              src: "/projects/barrial/research/user-persona.webp",
              alt: "User persona de Barrial",
              caption: "User Persona central: Flor.",
              width: 1468,
              height: 1540,
              maxWidth: "24rem",
              large: true,
              background: "#fff",
            },
            {
              src: "/projects/barrial/research/mapa-de-empatia.svg",
              alt: "Mapa de empatía de Flor",
              caption: "Mapa de empatía de Flor.",
              width: 1848,
              height: 833,
              large: true,
              background: "#fff",
            },
          ],
        },
        {
          label: "Evidencia en entrevistas y benchmark",
          text: "Las entrevistas a usuarios clave (Agustina, Carolina, Alejandra y Daniel) confirmaron la frustración por la dispersión entre canales. En paralelo, el análisis de plataformas como TripAdvisor, Civitatis y Google Maps demostró que ninguna combina curaduría barrial local con navegación ágil y reserva directa.",
          figureColumns: 1,
          figures: [
            {
              src: "/projects/barrial/research/entrevistas.svg",
              alt: "Entrevistas en profundidad",
              caption: "Entrevistas en profundidad: hallazgos.",
              width: 1724,
              height: 698,
              large: true,
              background: "#fff",
            },
            {
              src: "/projects/barrial/research/benchmark-1.svg",
              alt: "Benchmark de plataformas, parte 1",
              caption: "Benchmark: análisis comparativo (1 de 3).",
              width: 1797,
              height: 856,
              large: true,
              background: "#fff",
            },
            {
              src: "/projects/barrial/research/benchmark-2.webp",
              alt: "Benchmark de plataformas, parte 2",
              caption: "Benchmark: análisis comparativo (2 de 3).",
              width: 3499,
              height: 1470,
              large: true,
              background: "#fff",
            },
            {
              src: "/projects/barrial/research/benchmark-3.webp",
              alt: "Benchmark de plataformas, parte 3",
              caption: "Benchmark: análisis comparativo (3 de 3).",
              width: 2910,
              height: 1328,
              large: true,
              background: "#fff",
            },
          ],
        },
        {
          label: "Punto de vista (POV), storytelling y storyboard",
          text: "Se formuló el POV centrado en Flor, ilustrando en un storyboard de seis viñetas cómo un viernes cualquiera termina en frustración al intentar coordinar planes costosos, lejanos o con reservas agotadas. Esto permitió delimitar un MVP con foco en lo imprescindible: validar que una persona pueda descubrir y definir una salida barrial en menos de diez minutos.",
          figureColumns: 1,
          figures: [
            {
              src: "/projects/barrial/research/pov-storytelling.svg",
              alt: "POV, storytelling y storyboard",
              caption: "POV y storyboard de seis viñetas.",
              width: 1901,
              height: 967,
              large: true,
              background: "#fff",
            },
            {
              src: "/projects/barrial/research/mvp.svg",
              alt: "Definición del MVP",
              caption: "Definición del MVP.",
              width: 1488,
              height: 628,
              large: true,
              background: "#fff",
            },
          ],
        },
        {
          label: "Fricciones detectadas en pruebas de usabilidad",
          text: "En las pruebas con usuarios (U1 a U4), consultar ubicación y guardar en favoritos tomó solo un paso, mientras que los formularios extensos de registro generaron demoras de hasta siete minutos. La oportunidad radicó en reducir pasos iniciales y asegurar filtros directos.",
          figureColumns: 1,
          figures: [
            {
              src: "/projects/barrial/research/usabilidad.svg",
              alt: "Pruebas de usabilidad",
              caption: "Pruebas de usabilidad (U1 a U4).",
              width: 1934,
              height: 897,
              large: true,
              background: "#fff",
            },
          ],
        },
      ],
    },
    {
      slug: "solucion",
      title: "Solución",
      intro:
        "Una interfaz optimizada para el ciclo directo: descubrir, evaluar, decidir y llegar:",
      items: [
        {
          label: "Home con acceso contextual rápido",
          text: 'Barra de exploración abierta ("¿Qué querés hacer hoy?"), accesos directos por rubro (teatros, bares, museos, parques) y módulos dinámicos con eventos destacados del día y promociones.',
          figureColumns: 2,
          figures: [
            {
              src: "/projects/barrial/solution/pantalla-alta.webp",
              alt: "Home de Barrial en iOS y Android",
              caption: "Home en alta fidelidad, versión iOS y Android.",
              width: 2208,
              height: 2504,
              large: true,
              background: "#f2f4ff",
            },
            {
              src: "/projects/barrial/solution/banners.webp",
              alt: "Módulos de eventos destacados y promociones",
              caption: "Módulos de eventos destacados y promociones.",
              width: 938,
              height: 1378,
              large: true,
              background: "#fff",
            },
          ],
        },
        {
          label: "Filtros por contexto de uso",
          text: "Segmentación por presupuesto (opciones gratuitas o de bajo costo), distancia a pie, transporte público y franjas horarias.",
        },
        {
          label: "Ficha de actividad centralizada",
          text: "Vista estructurada que reúne datos críticos en una sola pantalla: precios en moneda local (ARS), horarios de apertura, accesibilidad motriz, reseñas cortas y llamada a la acción prioritaria para trazar la ruta con un toque.",
        },
      ],
    },
    {
      slug: "arquitectura",
      title: "Arquitectura",
      items: [
        {
          label: "Task Flow y User Flow",
          text: 'Mapeo de la ruta crítica desde el ingreso a la aplicación y la selección de filtros contextuales hasta el trazado de ruta con el botón "Cómo llegar" y la asistencia presencial.',
          figureColumns: 1,
          figures: [
            {
              src: "/projects/barrial/architecture/task-flow.svg",
              alt: "Task Flow de Barrial",
              caption: "Task Flow: ruta crítica.",
              width: 1838,
              height: 264,
              large: true,
              background: "#fff",
            },
            {
              src: "/projects/barrial/architecture/user-flow.svg",
              alt: "User Flow de Barrial",
              caption: "User Flow.",
              width: 3914,
              height: 1440,
              large: true,
              background: "#fff",
            },
          ],
        },
        {
          label: "Card sorting, dendrograma y matriz de similitud",
          text: "El ejercicio de card sorting abierto y cerrado permitió estructurar la información en tres capas claramente diferenciadas.",
          figureColumns: 1,
          figures: [
            {
              src: "/projects/barrial/architecture/card-sorting.svg",
              alt: "Resultados del card sorting abierto y cerrado de Barrial",
              caption: "Card sorting abierto y cerrado.",
              width: 1180,
              height: 646,
              large: true,
              background: "#fff",
            },
            {
              src: "/projects/barrial/architecture/dendograma.svg",
              alt: "Dendrograma de agrupación de contenidos de Barrial",
              caption: "Dendrograma.",
              width: 1716,
              height: 798,
              large: true,
              background: "#fff",
            },
            {
              src: "/projects/barrial/architecture/matriz-similitud.svg",
              alt: "Matriz de similitud entre tarjetas del card sorting de Barrial",
              caption: "Matriz de similitud.",
              width: 1701,
              height: 850,
              large: true,
              background: "#fff",
            },
            {
              src: "/projects/barrial/architecture/sitemap.webp",
              alt: "Sitemap de Barrial",
              caption:
                "Sitemap resultante de la arquitectura de información.",
              width: 2672,
              height: 1900,
              large: true,
              background: "#fff",
            },
          ],
        },
        {
          label: "Capa de información crítica (70% a 80% de afinidad)",
          text: "Descripción, horarios, accesibilidad, precios y reservas unificados en la ficha de actividad.",
        },
        {
          label: "Capa de exploración inicial (50% a 60% de afinidad)",
          text: "Mapa interactivo, buscador y filtros de contexto.",
        },
        {
          label: "Capa de gestión personal (10% a 30% de afinidad)",
          text: "Listas de favoritos, historial de visitas y notificaciones.",
        },
        {
          label: "Evolución iterativa de wireframes y pantallas",
          text: "Documentación del paso a paso proyectual, comenzando por bocetos analógicos a mano alzada, pasando por wireframes digitales en baja fidelidad, wireframes estructurados con patrones de diseño y finalmente pantallas funcionales en alta fidelidad.",
          figureColumns: 1,
          figures: [
            {
              src: "/projects/barrial/architecture/wireframe-baja.svg",
              alt: "Wireframes en baja fidelidad",
              caption: "Wireframes en baja fidelidad (bocetos a mano).",
              width: 1839,
              height: 703,
              large: true,
              background: "#fff",
            },
            {
              src: "/projects/barrial/architecture/wireframe-media.svg",
              alt: "Wireframes digitales estructurados",
              caption: "Wireframes digitales con patrones de diseño.",
              width: 1838,
              height: 703,
              large: true,
              background: "#fff",
            },
            {
              src: "/projects/barrial/architecture/wireframe-digital.svg",
              alt: "Wireframes digitales con color",
              caption: "Wireframes digitales con color.",
              width: 1838,
              height: 703,
              large: true,
              background: "#fff",
            },
            {
              src: "/projects/barrial/architecture/pantallas-alta.svg",
              alt: "Pantallas en alta fidelidad",
              caption: "Pantallas funcionales en alta fidelidad.",
              width: 1838,
              height: 724,
              large: true,
              background: "#fff",
            },
          ],
        },
        {
          label: "Estructura de grilla móvil",
          text: "Sistema de 4 columnas basado en estándares de Material Design para Android, con márgenes laterales de 16 px y medianil (gutter) de 8 px para garantizar áreas táctiles precisas.",
          figureColumns: 1,
          figures: [
            {
              src: "/projects/barrial/architecture/grilla.svg",
              alt: "Grilla móvil de 4 columnas",
              caption:
                "Grilla de 4 columnas, márgenes de 16 px y gutter de 8 px.",
              width: 1280,
              height: 855,
              large: true,
              background: "#fff",
            },
          ],
        },
      ],
    },
    {
      slug: "identidad",
      title: "Identidad",
      items: [
        {
          label: "Concepto visual y Logotipo",
          text: "Isotipo abstracto de geometría orgánica que representa el tejido barrial y los puntos de encuentro sobre el trazado urbano. Diseñado sobre grilla modular con áreas de resguardo, radios de curvatura analizados y escalabilidad para subsedes o extensiones comunales.",
          figureColumns: 1,
          figures: [
            {
              src: "/projects/barrial/identity/moodboard.svg",
              alt: "Moodboard de Barrial",
              caption: "Moodboard.",
              width: 1476,
              height: 971,
              large: true,
              background: "#fff",
            },
            {
              src: "/projects/barrial/identity/grilla-logotipo.svg",
              alt: "Construcción del isotipo sobre grilla",
              caption: "Construcción del isotipo sobre grilla modular.",
              width: 1938,
              height: 1473,
              large: true,
              background: "#fff",
            },
            {
              src: "/projects/barrial/identity/isotipo.svg",
              alt: "Isotipo de Barrial",
              caption: "Isotipo.",
              width: 1792,
              height: 905,
              large: true,
              background: "#fff",
            },
          ],
        },
        {
          label: "Paleta cromática",
          text: "Esquema funcional 60-30-10 para asegurar contraste en exteriores. Verde petróleo profundo (`#225056`) como base institucional, celeste suave (`#C3E2E5`) para fondos secundarios de lectura y amarillo ocre (`#EFBB47`) reservado exclusivamente para botones principales e indicadores de acento.",
          palettes: [
            {
              colors: [
                {
                  name: "Primario (Verde petróleo)",
                  role: "Base institucional (60%)",
                  value: "#225056",
                },
                {
                  name: "Secundario (Celeste)",
                  role: "Fondos secundarios de lectura (30%)",
                  value: "#C3E2E5",
                },
                {
                  name: "Acento (Amarillo ocre)",
                  role: "Botones principales e indicadores (10%)",
                  value: "#EFBB47",
                },
              ],
            },
          ],
        },
        {
          label: "Tipografía y Componentes UI",
          text: "Uso de Manrope para comunicación editorial y Roboto para la interfaz nativa en Android en escalas definidas (H1 32px Semibold hasta textos de detalle en 12px). UI kit documentado con estados de interacción (default, pressed, selected), componentes modulares, chips de filtrado y barras de navegación inferior.",
          figureColumns: 1,
          figures: [
            {
              src: "/projects/barrial/identity/tipografia.svg",
              alt: "Tipografía de Barrial",
              caption: "Escala tipográfica.",
              width: 1991,
              height: 1160,
              large: true,
              background: "#fff",
            },
            {
              src: "/projects/barrial/identity/iconografia.webp",
              alt: "UI kit de Barrial",
              caption: "UI kit: componentes y estados de interacción.",
              width: 2725,
              height: 1720,
              large: true,
              background: "#fff",
            },
          ],
        },
      ],
    },
  ],
  // Add an `href` to make each link show up.
  links: [
    { label: "Prototipo Figma", href: null },
    { label: "Presentación del pitch", href: null },
  ],
};

export default barrial;

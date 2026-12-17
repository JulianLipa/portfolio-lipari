import overrides from "./proyectos.en";

export const OTHERS_ANCHOR = "otros-proyectos";

// Anchor ids for the project page: the top ("overview"), one per section and
// the closing "other projects" banner.
export const getAnchors = (proyecto) => [
  "overview",
  ...(proyecto.sections ?? []).map((section) => section.slug),
  OTHERS_ANCHOR,
];

export const proyectos = [
  {
    slug: "cineclub-butaca",
    title: "Cineclub Butaca",
    tags: ["UX/UI", "Branding", "Website Developing", "SEO", "Prototipado"],
    image: "/projects/butaca/hero.webp",
    imageAlt:
      "Mano sosteniendo una entrada impresa del Cineclub Butaca para una función de cine, frente a un grupo de personas en una noche en Buenos Aires",
    oneLiner:
      "Plataforma híbrida (digital + presencial) que transforma el consumo individual en streaming en un espacio de debate, curaduría humana y encuentro comunitario en CABA.",
    role: "Lead Product Designer and Frontend Developer",
    stack: ["Figma", "Next.js 14", "Tailwind CSS", "TypeScript", "TMDB API"],
    scope:
      "UX Research, Arquitectura de Información, UI Design, Design System y Desarrollo Frontend.",
    description:
      "Butaca nace como respuesta a la transformación del consumo cinematográfico contemporáneo, donde el streaming individualizado desplazó la experiencia colectiva de la sala. El proyecto propone un cineclub moderno que no compite con las plataformas, sino que toma las herramientas del ecosistema digital para reactivar la curaduría comunitaria, el archivo de debates y el encuentro presencial en el circuito independiente de CABA.",
    // Horizontal carousel, all images at the same height. Files: public/projects/butaca/gallery/
    gallery: [
      {
        src: "/projects/butaca/gallery/mockups.webp",
        title: "Mockups de la plataforma",
        alt: "Mockups de la plataforma Cineclub Butaca en una laptop y un celular, con una escena de película en pantalla",
        width: 1024,
        height: 768,
      },
      {
        src: "/projects/butaca/gallery/home.mp4",
        title: "Pantalla de inicio en uso",
        alt: "Grabación de la pantalla de inicio de Cineclub Butaca",
      },
      {
        src: "/projects/butaca/gallery/movie.mp4",
        title: "Ficha de película en uso",
        alt: "Grabación de la ficha de una película en Cineclub Butaca",
      },
      {
        src: "/projects/butaca/gallery/feed.webp",
        title: "Perfil de Instagram de Butaca",
        alt: "Perfil de Instagram de Butaca, comunidad cinéfila, con la grilla de publicaciones de la marca",
        width: 2575,
        height: 5292,
      },
      {
        src: "/projects/butaca/gallery/feed-1.webp",
        title: "Redes: «Vamo' a butaquear»",
        alt: "Pieza gráfica de Butaca para redes con jóvenes dentro de un auto y el lema «Vamo' a butaquear»",
        width: 1709,
        height: 2136,
      },
      {
        src: "/projects/butaca/gallery/feed-2.webp",
        title: "Redes: «Sí, somos»",
        alt: "Pieza gráfica de Butaca para redes con una entrada de cine en la mano y el texto «Sí, somos»",
        width: 1709,
        height: 2134,
      },
      {
        src: "/projects/butaca/gallery/feed-3.webp",
        title: "Redes: «Copa + Butaca»",
        alt: "Pieza gráfica de Butaca para redes con un grupo de personas conversando y el texto «Copa + Butaca»",
        width: 1709,
        height: 2134,
      },
      {
        src: "/projects/butaca/gallery/post.webp",
        title: "Programación semanal: Carrie",
        alt: "Publicación de Instagram de Butaca con la programación semanal y el afiche de la película Carrie (1976)",
        width: 1080,
        height: 1683,
      },
      {
        src: "/projects/butaca/gallery/entrada.svg",
        title: "Diseño de la entrada de cine",
        alt: "Diseño de la entrada de cine de Cineclub Butaca",
      },
      {
        src: "/projects/butaca/gallery/carnet-socio-frente.svg",
        title: "Carnet de socio, frente",
        alt: "Carnet de socio de Cineclub Butaca, frente",
      },
      {
        src: "/projects/butaca/gallery/carnet-socio-dorso.svg",
        title: "Carnet de socio, dorso",
        alt: "Carnet de socio de Cineclub Butaca, dorso",
      },
    ],
    sections: [
      {
        slug: "problema",
        title: "Problema detectado",
        items: [
          {
            label: "Consumo atomizado",
            text: "El 65% consume cine por streaming en soledad, mientras las salas tradicionales perdieron más del 50% de concurrencia.",
          },
          {
            label: "La paradoja",
            text: "El 16% de los espectadores decide qué ver por recomendación entre pares frente al 8% que sigue sugerencias algorítmicas.",
          },
          {
            label: "Oportunidad detectada",
            text: "La conversación y el debate sobre cine siguen vivos pero atomizados en redes y foros; falta un canal unificado que use lo digital como puente hacia el encuentro presencial.",
          },
        ],
      },
      {
        slug: "solucion",
        title: "Solución",
        intro:
          "Una plataforma híbrida estructurada sobre tres dimensiones de acción:",
        items: [
          {
            label: "Ámbito presencial",
            text: "Cartelera de ciclos temáticos con curaduría editorial, programación votada por la comunidad y debates moderados post-función.",
          },
          {
            label: "Ecosistema digital",
            text: "Mediateca con archivo de debates (audio/video), mapa geolocalizado de salas indie en CABA y sistema de recomendación social anti-algorítmico basado en afinidad cinéfila real.",
          },
          {
            label: "Activaciones fígitales",
            text: "Contenido de análisis y discusión en redes pensado como vehículo de convocatoria hacia la sala, no como métrica de retención pasiva.",
          },
        ],
      },
      {
        slug: "arquitectura",
        title: "Arquitectura",
        items: [
          {
            label: "User Flow principal",
            text: "`Descubrimiento de ciclo / función` → `Reserva de entrada como socio` → `Asistencia y debate presencial` → `Consulta de archivo / Publicación de reseña`.",
          },
          {
            label: "Estructura navegacional",
            text: "Arquitectura clara en 5 secciones nucleares: Home (carrusel y ciclos), Funciones, Comunidad (debates y reseñas), Archivo histórico y Perfil de usuario con historial interactivo.",
          },
          {
            label: "Viabilidad frontend",
            text: "Sistema de diseño en Figma traducido a componentes de React modulares con Server Components (Next.js 14), integración segura de endpoints vía API de TMDB, tipado estático con TypeScript y autenticación persistente con MongoDB.",
          },
        ],
        documents: [
          {
            title: "User Flow",
            alt: "Diagrama del user flow principal de Cineclub Butaca: descubrimiento de ciclo, reserva de entrada, asistencia y debate, y consulta del archivo",
            image: "/projects/butaca/architecture/userflow.svg",
            background: "#fff8f2",
          },
          {
            title: "Sitemap",
            alt: "Mapa del sitio de Cineclub Butaca con sus cinco secciones: Home, Funciones, Comunidad, Archivo histórico y Perfil",
            image: "/projects/butaca/architecture/sitemap.svg",
            background: "#fff8f2",
          },
          {
            title: "Task Flow",
            alt: "Task flow de Cineclub Butaca: pasos para reservar una entrada como socio",
            image: "/projects/butaca/architecture/taskflow.svg",
            background: "#fff8f2",
            wide: true,
          },
        ],
      },
      {
        slug: "identidad",
        title: "Identidad",
        items: [
          {
            label: "Concepto visual y Branding",
            text: "El isotipo toma el arco de medio punto como metáfora estructural: conecta la arquitectura de las primeras salas de cine con las fachadas clásicas y la silueta de la butaca tradicional.",
            figures: [
              {
                src: "/projects/butaca/identity/imagotipo.svg",
                alt: "Imagotipo de Butaca",
                caption: "Imagotipo: símbolo y logotipo combinados.",
                width: 103,
                height: 87,
              },
              {
                src: "/projects/butaca/identity/logotipo.svg",
                alt: "Logotipo de Butaca",
                caption: "Logotipo: versión tipográfica del nombre.",
                width: 89,
                height: 20,
              },
              {
                src: "/projects/butaca/identity/isologo.svg",
                alt: "Isologo de Butaca",
                caption:
                  "Isologo (reducción): versión compacta para tamaños chicos.",
                width: 103,
                height: 87,
              },
            ],
          },
          {
            label: "Tokens y Paleta",
            text: "Paleta cálida y sobria inspirada en la materialidad de la sala (marrón cuero `#48250b`, blanco cálido `#fff8f2` y azul de acción `#0445af`), evitando la estética oscura genérica de los servicios OTT.",
            // Rendered as HTML swatches. `value` is any CSS color.
            palettes: [
              {
                colors: [
                  {
                    name: "Primario (Marrón)",
                    role: "Texto y bordes",
                    value: "#48250b",
                  },
                  {
                    name: "Secundario (Blanco)",
                    role: "Fondo base",
                    value: "#fff8f2",
                  },
                  {
                    name: "Apoyo (Celeste)",
                    role: "Fondos de apoyo",
                    value: "#cad7e8",
                  },
                ],
              },
            ],
          },
          {
            label: "Criterio tipográfico",
            text: "Se eligió Inter, una sans serif neutra y muy legible en pantalla, para que la interfaz no compita con los afiches y las carátulas. La jerarquía se resuelve con el peso más que con el tamaño: títulos en 600, cuerpo de 14px con interlineado 1.5 y detalles secundarios en 300.",
            figures: [
              {
                src: "/projects/butaca/identity/tipografia.webp",
                alt: "Tipografía de Butaca",
                caption:
                  "Escala tipográfica: títulos, subtítulos y texto de cuerpo en Inter.",
                width: 2048,
                height: 1536,
                large: true,
                background: "#fff8f2",
              },
            ],
          },
          {
            label: "Componentes y Adaptabilidad",
            text: "Construcción bajo Atomic Design (átomos accesibles, moléculas de cards dinámicas y organismos de navegación) con layout responsivo optimizado a partir de breakpoints móviles (600px).",
          },
          {
            label: "Iconografía",
            text: "Íconos diseñados desde cero utilizando como referencia la corriente del Art Decó, presente en la cartelería clásica del cine.",
            figures: [
              {
                src: "/projects/butaca/identity/iconografia.svg",
                alt: "Iconografía de Butaca",
                caption:
                  "Set de íconos en sus tres estados: inactivo, hover y activo.",
                width: 956,
                height: 479,
                large: true,
                background: "#ccb9a8",
              },
            ],
          },
        ],
        // Groups of the live UI kit. Images: public/projects/butaca/ui-kit/<name>.webp
        uiKit: {
          url: "https://cineclub-butaca.vercel.app/ui-kit",
          items: [
            {
              title: "MovieCard",
              alt: "Componente MovieCard del UI kit de Cineclub Butaca: tarjeta de película con fecha, sala, ciclo y botones para comprar entradas",
              image: "/projects/butaca/ui-kit/movieCard.webp",
              anchor: "cards",
            },
            {
              title: "Calendario",
              alt: "Componente de calendario del UI kit de Cineclub Butaca con las funciones de septiembre y octubre",
              image: "/projects/butaca/ui-kit/calendario.webp",
              anchor: "calendario",
            },
            {
              title: "Botones",
              alt: "Botones del UI kit de Cineclub Butaca: acción principal, secundaria, enlaces e indicadores de reseñas",
              image: "/projects/butaca/ui-kit/botones.webp",
              anchor: "botones",
            },
            {
              title: "Cards",
              alt: "Tarjetas de película del UI kit de Cineclub Butaca en estado normal y seleccionado",
              image: "/projects/butaca/ui-kit/cards.webp",
              anchor: "cards",
            },
          ],
        },
      },
    ],
    // Add an `href` to make each link show up.
    links: [
      { label: "Ver sitio", href: "https://cineclub-butaca.vercel.app/" },
      { label: "Prototipo Figma", href: null },
      {
        label: "Repositorio",
        href: "https://github.com/JulianLipa/cineclub-butaca",
      },
    ],
  },
  {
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
  },
  {
    slug: "graffo",
    title: "Graffo",
    tags: ["Realidad Aumentada", "UX/UI", "Prototipado", "Website Developing"],
    image: "/projects/graffo/hero.webp",
    imageAlt:
      "Base del Obelisco de Buenos Aires cubierta de graffitis, con dos policías y vallas caídas adelante",
    oneLiner:
      "Un side project sobre cómo se pinta con el cuerpo en realidad aumentada: la distancia define el trazo y el difuminado, y cada graffo imagina un lugar en una red que une la ciudad con su comunidad artística.",
    role: "Diseñador de producto y desarrollador frontend (proyecto individual)",
    stack: [
      "A-Frame",
      "AR.js",
      "Three.js",
      "Canvas API",
      "JavaScript",
      "Astro",
      "ngrok",
    ],
    scope:
      "Exploración de RA en la web, experimentos de trazo, distancia y difuminado, prototipo de pintura probado en el celular y concepto de una red social de graffos.",
    description:
      "Graffo empezó en Programación IV (Universidad Maimónides, 2025) como una búsqueda alrededor del graffiti: qué pasa con el gesto de pintar cuando la pared es digital. El centro de la exploración fue el trazo, cómo la distancia entre el celular y el muro cambia el grosor y el difuminado, como con un aerosol. A partir de ahí imaginé la ciudad y su comunidad artística como una misma red social, donde cada graffo vive en un lugar y se puede visitar, comentar y continuar.",
    // Horizontal carousel. Files: public/projects/graffo/<section>/
    // Opens the case study. Compressed from the original screen recording.
    video: {
      src: "/projects/graffo/graffo-demo.mp4",
      poster: "/projects/graffo/graffo-demo-poster.jpg",
      width: 720,
      height: 1556,
      duration: "PT2M34S",
      uploadDate: "2026-12-16",
      title: "Demo del prototipo: pintar en realidad aumentada",
      description:
        "Grabación de pantalla en un iPhone: se pinta en realidad aumentada sobre un marcador pegado en la pared, se cambia de color y de pincel y se guarda el graffo.",
    },
    gallery: [
      {
        src: "/projects/graffo/prototype/usability-marker.webp",
        title: "Versión de prueba: el marcador",
        alt: "El prototipo en el celular apuntando a un marcador apoyado en una mesa. Prueba de usabilidad a cargo de @kattarsis.dsg",
        width: 900,
        height: 1527,
      },
      {
        src: "/projects/graffo/prototype/usability-painting.webp",
        title: "Versión de prueba: pintando",
        alt: "Una flor pintada en realidad aumentada con el prototipo. Prueba de usabilidad a cargo de @kattarsis.dsg",
        width: 900,
        height: 1527,
      },
      {
        src: "/projects/graffo/prototype/pipeline-limpio.svg",
        title: "Pipeline del prototipo",
        alt: "Pipeline del prototipo: cámara, tracking del marcador, raycast, coordenada UV, trazo, pincel, canvas y textura 3D",
        width: 1190,
        height: 368,
      },
      {
        src: "/projects/graffo/prototype/iphone.webp",
        title: "Prototipo real en el iPhone",
        alt: "Captura del prototipo funcional en un iPhone: un dibujo pintado en realidad aumentada sobre un marcador Hiro pegado en la pared",
        width: 888,
        height: 1920,
      },
      {
        src: "/projects/graffo/prototype/marker.png",
        title: "Marcador Hiro",
        alt: "Marcador Hiro de AR.js, el ancla del lienzo virtual",
        width: 472,
        height: 475,
      },
      {
        src: "/projects/graffo/prototype/brushes-limpio.webp",
        title: "Pinceles",
        alt: "Comparación de los pinceles Default, Fatcap y Outliner a distancia cercana, media y lejana",
        width: 1150,
        height: 757,
      },
      {
        src: "/projects/graffo/architecture/userflow-limpio.svg",
        title: "User flow",
        alt: "User flow de Graffo: abrir el mapa, elegir un graffo, verlo en realidad aumentada, sumar una capa y publicar",
        width: 1180,
        height: 468,
      },
      {
        src: "/projects/graffo/architecture/sitemap-limpio.svg",
        title: "Sitemap",
        alt: "Mapa del sitio de Graffo con cinco secciones: Mapa, Explorar, Pintar, Actividad y Perfil",
        width: 1180,
        height: 485,
      },
      {
        src: "/projects/graffo/architecture/data-model-limpio.svg",
        title: "Modelo de datos",
        alt: "Modelo de datos de Graffo: Usuario, Graffo, Capa, Trazo, Seguimiento y Reacción",
        width: 1180,
        height: 524,
      },
      {
        src: "/projects/graffo/identity/wordmark-limpio.webp",
        title: "Marca",
        alt: "Variantes de la marca Graffo: wordmark, ícono de app y etiquetas",
        width: 1600,
        height: 800,
      },
      {
        src: "/projects/graffo/prototype/roadmap-limpio.webp",
        title: "Mejoras a futuro",
        alt: "Lámina de mejoras a futuro de Graffo: mapa, red social, historial público y detección sin marcadores",
        width: 1600,
        height: 740,
      },
    ],
    sections: [
      {
        slug: "busqueda",
        title: "La búsqueda",
        items: [
          {
            label: "El gesto",
            text: "Pintar un graffiti se hace con todo el cuerpo: acercarse, alejarse, mover el brazo. Quise ver cuánto de eso se podía llevar a la pantalla de un teléfono.",
          },
          {
            label: "El lugar",
            text: "Un graffiti dialoga con la pared, la esquina y lo que ya estaba pintado. La realidad aumentada permite ensayar ese diálogo sin tocar el muro.",
          },
          {
            label: "La comunidad",
            text: "La pregunta conceptual: ¿qué pasaría si la ciudad y sus artistas compartieran una misma red, hecha de obras que se visitan caminando?",
          },
        ],
      },
      {
        slug: "solucion",
        title: "La ciudad como red social",
        intro:
          "Un concepto que nace del prototipo: la calle es el feed, los graffos son las publicaciones y quienes pintan son la comunidad.",
        items: [
          {
            label: "Mapa de graffos",
            text: "La ciudad se vuelve el lugar de encuentro: cada graffo aparece donde fue pintado, y recorrer el mapa es recorrer lo que la comunidad está haciendo.",
          },
          {
            label: "Pintar en realidad aumentada",
            text: "Pintar es la acción central de la barra. Hereda los controles del prototipo (pinceles, color, deshacer, borrar) y agrega una mira visible, la ubicación fijada y el botón Publicar.",
          },
          {
            label: "Quienes pintan",
            text: "Cada persona arma su identidad con su handle, su crew y sus graffos. Seguir a alguien es seguir por dónde va pintando.",
          },
          {
            label: "Pintar en conjunto",
            text: "En vez de tapar, se suma una capa. La obra queda abierta y su historial cuenta quién aportó qué.",
          },
          {
            label: "Dinámica social",
            text: "Reacciones, comentarios y avisos cuando alguien suma una capa a tu obra, te sigue o publica cerca: el motivo para volver es salir a la calle.",
          },
          {
            label: "Convivencia y privacidad",
            text: "Una red geolocalizada necesita reglas desde el diseño: denunciar contenido, excluir lugares sensibles, elegir quién ve cada graffo y no mostrar nunca la ubicación en vivo de las personas.",
          },
        ],
      },
      {
        slug: "prototipo",
        title: "Experimentos con la pintura",
        intro:
          "Lo construido es la pintura en realidad aumentada en el navegador del teléfono. Se empezó por la pregunta que podía volver inviable todo lo demás: si se puede pintar sobre una superficie real sin instalar nada. Por eso se probó primero la tecnología (Three.js con AR.js y luego A-Frame, en Next.js) y, cuando el renderizado en servidor falló, se pasó a HTML y JavaScript puro para aislar el problema. Con un marcador Hiro como ancla se resolvió lo esencial: apuntar con un raycaster desde el centro de la cámara y dibujar sobre un canvas usado como textura. Recién después se sumaron la distancia, los pinceles y guardar los trazos como datos, siempre probando en el teléfono con ngrok, y al final se migró a Astro. Quedaron afuera la detección sin marcador, el mapa y las cuentas: dependen de GPS, anclas visuales y un backend que un prototipo de navegador no resuelve, así que se diseñaron como concepto en lugar de simularlos.",
        items: [
          {
            label: "Dos pruebas en Next.js",
            text: "Primero se probó Three.js con AR.js desde CDN y después A-Frame con acceso a la cámara. Estas librerías necesitan `window` y `document` desde el arranque, y el renderizado en servidor terminaba en errores de referencia y de hidratación.",
          },
          {
            label: "HTML y JavaScript puro",
            text: "Sacar el framework permitió aislar el problema de RA. A-Frame y AR.js detectan un marcador Hiro y sobre él se apoya un plano cuya textura es un `canvas` oculto de 2048 px.",
            figureColumns: 1,
            figures: [
              {
                src: "/projects/graffo/prototype/pipeline-limpio.svg",
                alt: "Pipeline del prototipo: cámara, tracking del marcador, raycast, coordenada UV, trazo, pincel, canvas y textura 3D",
                caption:
                  "Del video de la cámara al trazo anclado sobre el marcador.",
                width: 1190,
                height: 368,
                large: true,
                background: "#fff",
              },
            ],
          },
          {
            label: "Apuntar como con un aerosol",
            text: "No se dibuja con el dedo sobre la pantalla: un `Raycaster` sale del centro de la cámara, la coordenada UV del impacto se traduce al canvas y se pinta mientras se mantiene apretado el botón. El gesto es mover el cuerpo, como frente a una pared.",
            figureColumns: 2,
            figures: [
              {
                src: "/projects/graffo/prototype/iphone.webp",
                alt: "Prototipo funcionando en un iPhone sobre un marcador pegado en la pared",
                caption:
                  "Prueba real en iPhone, servida por un túnel de ngrok.",
                width: 888,
                height: 1920,
                large: true,
                background: "#fff",
              },
              {
                src: "/projects/graffo/prototype/marker.png",
                alt: "Marcador Hiro de AR.js",
                caption: "Marcador Hiro: el ancla del lienzo virtual.",
                width: 472,
                height: 475,
                large: true,
                background: "#fff",
              },
            ],
          },
          {
            label: "Distancia y difuminado",
            text: "Es el corazón de la exploración. El grosor sigue `size = max((distancia + 1)² − 60, 5)` y el difuminado una curva similar: de cerca el trazo sale concentrado y de lejos se abre en una nube. Sobre esa regla probé tres pinceles: Default, Fatcap y Outliner.",
            figureColumns: 1,
            figures: [
              {
                src: "/projects/graffo/prototype/brushes-limpio.webp",
                alt: "Comparación de los pinceles Default, Fatcap y Outliner a distancia cercana, media y lejana",
                caption:
                  "Salida del código de pinceles del prototipo a tres distancias.",
                width: 1150,
                height: 757,
                large: true,
                background: "#fff",
              },
            ],
          },
          {
            label: "Trazos guardados como datos",
            text: "Cada trazo es una lista de puntos con posición, color, tamaño, difuminado y pincel, en una grilla independiente de la resolución. Deshacer quita el último y vuelve a dibujar el resto. Es la base para guardar capas y atribuirlas en la versión social.",
          },
          {
            label: "Probar en el teléfono",
            text: "El navegador solo entrega la cámara en un contexto seguro y el `localhost` de la computadora no se puede abrir desde el celular. `ngrok` dio una URL HTTPS temporal para probar cada cambio en el dispositivo.",
          },
          {
            label: "Migración a Astro",
            text: "La página se genera como HTML estático y A-Frame, AR.js y el motor de pintura corren como scripts solo en el navegador, sin el conflicto de renderizado en servidor.",
          },
          {
            label: "Última iteración",
            text: 'Se sumaron el pincel Outliner, una confirmación antes de guardar o borrar y la vista previa del graffo guardado. Un parpadeo al redibujar se corrigió con `globalCompositeOperation = "copy"`.',
          },
          {
            label: "Pruebas de usabilidad",
            text: "Estuvieron a cargo de [@kattarsis.dsg](https://www.instagram.com/kattarsis.dsg/), que probó el prototipo en un celular: apuntar al marcador y pintar sobre él. La interfaz que se ve es una versión anterior a la final: fueron pruebas y testeos para validar el funcionamiento y la interfaz.",
            figureColumns: 2,
            figures: [
              {
                src: "/projects/graffo/prototype/usability-marker.webp",
                alt: "El prototipo apuntando a un marcador sobre una mesa",
                caption: "La cámara busca el marcador.",
                width: 900,
                height: 1527,
                large: true,
                background: "#fff",
              },
              {
                src: "/projects/graffo/prototype/usability-painting.webp",
                alt: "Una flor pintada en realidad aumentada",
                caption: "Resultado pintado durante la prueba.",
                width: 900,
                height: 1527,
                large: true,
                background: "#fff",
              },
            ],
          },
        ],
      },
      {
        slug: "arquitectura",
        title: "Cómo podría funcionar",
        intro: "Un ejercicio para imaginar el recorrido completo, desde el prototipo hasta la red.",
        items: [
          {
            label: "Ciclo principal",
            text: "`Abrir el mapa` → `Caminar hasta un graffo` → `Verlo en RA` → `Sumar una capa o pintar uno nuevo` → `Publicar` → `Notificar a quienes siguen`.",
          },
          {
            label: "De marcador a ciudad",
            text: "El marcador sirve para validar la pintura, pero la calle pide RA sin marcadores. La propuesta es en dos etapas: el GPS lista los graffos cercanos y un ancla visual ubica cada uno sobre la superficie exacta. Hay que evaluar ARCore Geospatial API y ARKit, porque Safari en iOS hoy no ofrece RA con WebXR.",
          },
          {
            label: "Datos",
            text: "Usuario, Graffo, Capa, Seguimiento y Reacción. La ubicación y la orientación pertenecen al graffo; los trazos, a cada capa.",
          },
        ],
        documents: [
          {
            title: "User Flow",
            alt: "User flow de Graffo: abrir el mapa, elegir un graffo, caminar, verlo en realidad aumentada, interactuar, sumar una capa, publicar y notificar",
            image: "/projects/graffo/architecture/userflow-limpio.svg",
            background: "#fff",
          },
          {
            title: "Sitemap",
            alt: "Mapa del sitio de Graffo con cinco secciones: Mapa, Explorar, Pintar, Actividad y Perfil",
            image: "/projects/graffo/architecture/sitemap-limpio.svg",
            background: "#fff",
          },
          {
            title: "Modelo de datos",
            alt: "Modelo de datos de Graffo con las entidades Usuario, Graffo, Capa, Trazo, Seguimiento y Reacción y sus relaciones",
            image: "/projects/graffo/architecture/data-model-limpio.svg",
            background: "#fff",
            wide: true,
          },
        ],
      },
      {
        slug: "identidad",
        title: "Identidad",
        items: [
          {
            label: "El chip como sticker",
            text: "El nombre vive dentro de una etiqueta redondeada, como un sticker pegado en la calle. Las etiquetas apiladas y apenas inclinadas ordenan conceptos sin competir con las obras.",
            figureColumns: 1,
            figures: [
              {
                src: "/projects/graffo/identity/wordmark-limpio.webp",
                alt: "Variantes de la marca Graffo: wordmark sobre chip verde, sobre negro, en contorno, ícono de app y etiquetas apiladas",
                caption: "Wordmark, variantes y etiquetas.",
                width: 1600,
                height: 800,
                large: true,
                background: "#fff",
              },
            ],
          },
          {
            label: "Color",
            text: "El verde nace del prototipo, donde un plano translúcido marcaba el área pintable. En la marca pasa a señalar la acción principal, siempre con texto negro.",
            palettes: [
              {
                colors: [
                  {
                    name: "Verde Graffo",
                    role: "Marca y acción principal",
                    value: "#7EFB61",
                  },
                  { name: "Negro", role: "Texto y bordes", value: "#0B0B0B" },
                  { name: "Blanco", role: "Superficies", value: "#FFFFFF" },
                  { name: "Gris", role: "Fondos de apoyo", value: "#ECECEC" },
                ],
              },
            ],
          },
          {
            label: "Tipografía e interfaz",
            text: "Inter, con pesos altos en títulos. La interfaz es blanca, con bordes negros y botones grandes para usarla de pie y con una mano; el color queda para las obras.",
          },
        ],
      },
      {
        slug: "proximos-pasos",
        title: "Hasta dónde llegó",
        items: [
          {
            label: "Probado",
            text: "Pintura en RA sobre un marcador, trazo que responde a la distancia, tres pinceles, color, deshacer, borrar y vista previa del graffo.",
          },
          {
            label: "Imaginado",
            text: "La red social: mapa de graffos, perfiles, capas colaborativas, actividad, flujos y modelo de datos.",
          },
          {
            label: "Para seguir explorando",
            text: "Pintar sin marcadores, una mira visible, nuevos comportamientos de spray y pruebas con personas que pintan en la calle.",
            figureColumns: 1,
            figures: [
              {
                src: "/projects/graffo/prototype/roadmap-limpio.webp",
                alt: "Lámina de mejoras a futuro de Graffo: mapa de graffos, red social, historial público, edición, raycaster visible y detección sin marcadores",
                caption: "Mejoras a futuro, de la presentación del proyecto.",
                width: 1600,
                height: 740,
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
      {
        label: "Repositorio",
        href: "https://github.com/JulianLipa/graffo-astro",
      },
      {
        label: "Primeros prototipos",
        href: "https://github.com/JulianLipa/graffity_ar",
      },
    ],
  },
];

// Spanish is the source; other locales overlay their copy (objects by key,
// arrays by index) so non-text fields (paths, sizes, colors) are shared.
const merge = (base, over) => {
  if (over === undefined) return base;
  if (Array.isArray(base)) return base.map((item, i) => merge(item, over[i]));
  if (base && typeof base === "object")
    return Object.fromEntries(
      Object.entries(base).map(([k, v]) => [k, merge(v, over[k])]),
    );
  return over;
};

const overlays = { en: overrides };
const cache = new Map();

// Projects in `lang`. Results are cached so references stay stable.
export const getProyectos = (lang = "es") => {
  if (!overlays[lang]) return proyectos;
  if (!cache.has(lang))
    cache.set(
      lang,
      proyectos.map((p) => merge(p, overlays[lang][p.slug])),
    );
  return cache.get(lang);
};

export const getProyectoBySlug = (slug, lang = "es") =>
  getProyectos(lang).find((p) => p.slug === slug);

// Label for an anchor id; the caller supplies the translated fixed labels.
export const getAnchorLabel = (proyecto, id, labels) => {
  if (id === "overview") return labels.overview;
  if (id === OTHERS_ANCHOR) return labels.others;
  const i = proyecto.sections.findIndex((s) => s.slug === id);
  return `${i + 1}. ${proyecto.sections[i].title}`;
};

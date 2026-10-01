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
    image: "/butaca-hero.png",
    oneLiner:
      "Plataforma híbrida (digital + presencial) que transforma el consumo individual en streaming en un espacio de debate, curaduría humana y encuentro comunitario en CABA.",
    role: "Lead Product Designer & Frontend Developer",
    stack: ["Figma", "Next.js 14", "Tailwind CSS", "TypeScript", "TMDB API"],
    scope:
      "UX Research, Arquitectura de Información, UI Design, Design System y Desarrollo Frontend.",
    description:
      "Butaca nace como respuesta a la transformación del consumo cinematográfico contemporáneo, donde el streaming individualizado desplazó la experiencia colectiva de la sala. El proyecto propone un cineclub moderno que no compite con las plataformas, sino que toma las herramientas del ecosistema digital para reactivar la curaduría comunitaria, el archivo de debates y el encuentro presencial en el circuito independiente de CABA.",
    // Horizontal carousel, all images at the same height. Files: public/projects/butaca/galeria/
    gallery: [
      { src: "/projects/butaca/galeria/mockups.png", alt: "Mockups" },
      { src: "/projects/butaca/galeria/home.mp4", alt: "Home" },
      { src: "/projects/butaca/galeria/movie.mp4", alt: "Movie" },
      { src: "/projects/butaca/galeria/feed.png", alt: "Feed" },
      { src: "/projects/butaca/galeria/feed-1.png", alt: "Feed · 1" },
      { src: "/projects/butaca/galeria/feed-2.png", alt: "Feed · 2" },
      { src: "/projects/butaca/galeria/feed-3.png", alt: "Feed · 3" },
      { src: "/projects/butaca/galeria/post.png", alt: "Post" },
      { src: "/projects/butaca/galeria/entrada.svg", alt: "Entrada" },
      {
        src: "/projects/butaca/galeria/carnet-socio-frente.svg",
        alt: "Carnet de socio · frente",
      },
      {
        src: "/projects/butaca/galeria/carnet-socio-dorso.svg",
        alt: "Carnet de socio · dorso",
      },
    ],
    sections: [
      {
        slug: "problema",
        title: "El Problema (The Insight)",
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
        title: "La Solución (Core Features)",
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
        title: "Arquitectura & Hand-off Técnico",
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
            image: "/projects/butaca/userflow.svg",
            background: "#fff8f2",
          },
          {
            title: "Sitemap",
            image: "/projects/butaca/sitemap.svg",
            background: "#fff8f2",
          },
          {
            title: "Task Flow",
            image: "/projects/butaca/taskflow.svg",
            background: "#fff8f2",
            wide: true,
          },
        ],
      },
      {
        slug: "identidad",
        title: "Identidad y Sistema de Diseño",
        items: [
          {
            label: "Concepto visual & Branding",
            text: "El isotipo toma el arco de medio punto como metáfora estructural: conecta la arquitectura de las primeras salas de cine con las fachadas clásicas y la silueta de la butaca tradicional.",
            figures: [
              {
                src: "/projects/butaca/imagotipo.svg",
                alt: "Imagotipo de Butaca",
                caption: "Imagotipo: símbolo y logotipo combinados.",
                width: 103,
                height: 87,
              },
              {
                src: "/projects/butaca/logotipo.svg",
                alt: "Logotipo de Butaca",
                caption: "Logotipo: versión tipográfica del nombre.",
                width: 89,
                height: 20,
              },
              {
                src: "/projects/butaca/isologo.svg",
                alt: "Isologo de Butaca",
                caption:
                  "Isologo (reducción): versión compacta para tamaños chicos.",
                width: 103,
                height: 87,
              },
            ],
          },
          {
            label: "Tokens & Paleta",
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
                src: "/projects/butaca/tipografia.png",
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
            label: "Componentes & Adaptabilidad",
            text: "Construcción bajo Atomic Design (átomos accesibles, moléculas de cards dinámicas y organismos de navegación) con layout responsivo optimizado a partir de breakpoints móviles (600px).",
          },
          {
            label: "Iconografía",
            text: "Íconos diseñados desde cero utilizando como referencia la corriente del Art Decó, presente en la cartelería clásica del cine.",
            figures: [
              {
                src: "/projects/butaca/iconografia.svg",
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
        // Groups of the live UI kit. Images: public/projects/butaca/uikit/<name>.png
        uiKit: {
          url: "https://cineclub-butaca.vercel.app/ui-kit",
          items: [
            {
              title: "MovieCard",
              image: "/projects/butaca/uikit/movieCard.png",
              anchor: "cards",
            },
            {
              title: "Calendario",
              image: "/projects/butaca/uikit/calendario.png",
              anchor: "calendario",
            },
            {
              title: "Botones",
              image: "/projects/butaca/uikit/botones.png",
              anchor: "botones",
            },
            {
              title: "Cards",
              image: "/projects/butaca/uikit/cards.png",
              anchor: "cards",
            },
          ],
        },
      },
    ],
    // Add an `href` to make each link show up.
    links: [
      { label: "Ver demo en vivo en Vercel", href: null },
      { label: "Prototipo Figma", href: null },
      { label: "Repositorio GitHub", href: null },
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
    image: "/barrial-hero.png",
  },
];

export const getProyectoBySlug = (slug) =>
  proyectos.find((p) => p.slug === slug);

// Label for an anchor id; the caller supplies the translated fixed labels.
export const getAnchorLabel = (proyecto, id, labels) => {
  if (id === "overview") return labels.overview;
  if (id === OTHERS_ANCHOR) return labels.others;
  const i = proyecto.sections.findIndex((s) => s.slug === id);
  return `${i + 1}. ${proyecto.sections[i].title}`;
};

// cineclub-butaca: all the content of the case study (Spanish, source of truth).
const butaca = {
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
};

export default butaca;

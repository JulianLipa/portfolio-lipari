// graffo: all the content of the case study (Spanish, source of truth).
const graffo = {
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
};

export default graffo;

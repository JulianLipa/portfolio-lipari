// English copy for the projects in ./proyectos.js. Only translatable fields
// live here; everything else (paths, sizes, colors, urls) comes from the Spanish
// source. Objects are merged key by key and arrays index by index, so keep each
// array the same length and order as its Spanish counterpart.
const en = {
  "cineclub-butaca": {
    imageAlt:
      "A hand holding a printed Cineclub Butaca movie ticket in front of a group of people on a night out in Buenos Aires",
    oneLiner:
      "A hybrid (digital + in-person) platform that turns solitary streaming into a space for debate, human curation and community gatherings in Buenos Aires.",
    scope:
      "UX Research, Information Architecture, UI Design, Design System and Frontend Development.",
    description:
      "Butaca was born in response to the transformation of film consumption, where individual streaming displaced the collective experience of the movie theater. The project proposes a modern film club that does not compete with the platforms but borrows the tools of the digital ecosystem to revive community curation, the archive of debates and in-person gatherings in Buenos Aires' independent circuit.",
    gallery: [
      { title: "Platform mockups", alt: "Mockups of the Cineclub Butaca platform on a laptop and a phone, with a movie scene on screen" },
      { title: "Home screen in use", alt: "Screen recording of the Cineclub Butaca home screen" },
      { title: "Movie page in use", alt: "Screen recording of a movie page on Cineclub Butaca" },
      { title: "Butaca's Instagram profile", alt: "Butaca's Instagram profile, a film-lover community, with the brand's post grid" },
      { title: "Social: «Vamo' a butaquear»", alt: "Butaca social media graphic with young people inside a car and the slogan «Vamo' a butaquear»" },
      { title: "Social: «Sí, somos»", alt: "Butaca social media graphic with a movie ticket in a hand and the text «Sí, somos»" },
      { title: "Social: «Copa + Butaca»", alt: "Butaca social media graphic with a group of people chatting and the text «Copa + Butaca»" },
      { title: "Weekly schedule: Carrie", alt: "Butaca Instagram post with the weekly schedule and the poster for the film Carrie (1976)" },
      { title: "Movie ticket design", alt: "Design of the Cineclub Butaca movie ticket" },
      { title: "Membership card, front", alt: "Cineclub Butaca membership card, front" },
      { title: "Membership card, back", alt: "Cineclub Butaca membership card, back" },
    ],
    sections: [
      {
        title: "Problem detected",
        items: [
          {
            label: "Atomized consumption",
            text: "65% watch films by streaming alone, while traditional theaters have lost more than 50% of their attendance.",
          },
          {
            label: "The paradox",
            text: "16% of viewers decide what to watch based on peer recommendations, versus 8% who follow algorithmic suggestions.",
          },
          {
            label: "Detected opportunity",
            text: "Conversation and debate about film are still alive but scattered across social networks and forums; there is no unified channel that uses digital as a bridge to in-person gatherings.",
          },
        ],
      },
      {
        title: "Solution",
        intro: "A hybrid platform built on three dimensions of action:",
        items: [
          {
            label: "In-person",
            text: "A schedule of themed cycles with editorial curation, community-voted programming and moderated post-screening debates.",
          },
          {
            label: "Digital ecosystem",
            text: "A media library with an archive of debates (audio/video), a geolocated map of indie theaters in Buenos Aires and an anti-algorithmic social recommendation system based on real cinephile affinity.",
          },
          {
            label: "Phygital activations",
            text: "Analysis and discussion content on social media designed as a vehicle to draw people to the theater, not as a passive retention metric.",
          },
        ],
      },
      {
        title: "Architecture",
        items: [
          {
            label: "Main User Flow",
            text: "`Cycle / screening discovery` → `Ticket booking as a member` → `In-person attendance and debate` → `Archive lookup / Review publishing`.",
          },
          {
            label: "Navigation structure",
            text: "A clear architecture in 5 core sections: Home (carousel and cycles), Screenings, Community (debates and reviews), Historical archive and a User profile with an interactive history.",
          },
          {
            label: "Frontend feasibility",
            text: "A Figma design system translated into modular React components with Server Components (Next.js 14), secure endpoint integration via the TMDB API, static typing with TypeScript and persistent authentication with MongoDB.",
          },
        ],
        documents: [
          { title: "User Flow", alt: "Cineclub Butaca main user flow diagram: cycle discovery, ticket booking, attendance and debate, and archive lookup" },
          { title: "Sitemap", alt: "Cineclub Butaca sitemap with its five sections: Home, Screenings, Community, Historical archive and Profile" },
          { title: "Task Flow", alt: "Cineclub Butaca task flow: steps to book a ticket as a member" },
        ],
      },
      {
        title: "Identity",
        items: [
          {
            label: "Visual concept and Branding",
            text: "The isotype takes the round arch as a structural metaphor: it connects the architecture of the first movie theaters with classic façades and the silhouette of the traditional theater seat.",
            figures: [
              {
                alt: "Butaca imagotype",
                caption: "Imagotype: symbol and wordmark combined.",
              },
              {
                alt: "Butaca wordmark",
                caption: "Wordmark: the typographic version of the name.",
              },
              {
                alt: "Butaca isologo",
                caption: "Isologo (reduction): a compact version for small sizes.",
              },
            ],
          },
          {
            label: "Tokens and Palette",
            text: "A warm, sober palette inspired by the materiality of the theater (leather brown `#48250b`, warm white `#fff8f2` and action blue `#0445af`), avoiding the generic dark aesthetic of OTT services.",
            palettes: [
              {
                colors: [
                  { name: "Primary (Brown)", role: "Text and borders" },
                  { name: "Secondary (White)", role: "Base background" },
                  { name: "Support (Light blue)", role: "Support backgrounds" },
                ],
              },
            ],
          },
          {
            label: "Typographic approach",
            text: "Inter was chosen: a neutral sans serif that is very legible on screen, so the interface does not compete with posters and covers. Hierarchy is solved with weight rather than size: titles at 600, 14px body text with 1.5 line height and secondary details at 300.",
            figures: [
              {
                alt: "Butaca typography",
                caption:
                  "Type scale: titles, subtitles and body text in Inter.",
              },
            ],
          },
          {
            label: "Components and Adaptability",
            text: "Built under Atomic Design (accessible atoms, dynamic card molecules and navigation organisms) with a responsive layout optimized from mobile breakpoints (600px).",
          },
          {
            label: "Iconography",
            text: "Icons designed from scratch using Art Deco, present in classic cinema posters, as a reference.",
            figures: [
              {
                alt: "Butaca iconography",
                caption: "Icon set in its three states: inactive, hover and active.",
              },
            ],
          },
        ],
        uiKit: {
          items: [
            { title: "MovieCard", alt: "MovieCard component from the Cineclub Butaca UI kit: a movie card with date, venue, cycle and buttons to buy tickets" },
            { title: "Calendar", alt: "Calendar component from the Cineclub Butaca UI kit showing September and October screenings" },
            { title: "Buttons", alt: "Cineclub Butaca UI kit buttons: primary and secondary actions, links and review indicators" },
            { title: "Cards", alt: "Movie cards from the Cineclub Butaca UI kit in default and selected states" },
          ],
        },
      },
    ],
    links: [
      { label: "View live demo on Vercel" },
      { label: "Figma prototype" },
      { label: "GitHub repository" },
    ],
  },

  barrial: {
    imageAlt:
      "A phone resting on a concrete surface showing the Barrial home screen, the app for discovering cultural and food plans in Buenos Aires",
    oneLiner:
      "A mobile app that brings together neighborhood culture, food and leisure options in Buenos Aires through geolocation, contextual filters and local curation.",
    role: "UX/UI Designer (team project with Karen Schnaider and Augusto Lupo)",
    scope:
      "End-to-end UX Research, persona archetypes, user persona, empathy map, in-depth interviews, POV, storyboard, storytelling, MVP definition, card sorting, dendrogram, similarity matrix, information architecture, task flow, wireframe and screen evolution, usability testing, identity design and UI kit.",
    description:
      "Barrial grew out of research into how people discover and choose activities in Buenos Aires. Today's outing options are scattered across social networks and generic search engines with no real sense of proximity. Through a comprehensive people-centered strategic design process, the project turns qualitative and quantitative findings into an experience built to solve an everyday decision: finding an affordable, nearby and relevant plan in under ten minutes, with verified opening hours, prices and direct routes to get there.",
    gallery: [
      { title: "High-fidelity home", alt: "High-fidelity home, iOS and Android version" },
      { title: "Visual identity moodboard", alt: "Moodboard of Barrial's visual identity with references, colors and textures" },
      { title: "Isotype on a modular grid", alt: "Isotype construction on a modular grid" },
      { title: "Barrial isotype", alt: "Barrial isotype: an organic-geometry symbol that represents the neighborhood fabric" },
      { title: "Featured events and promotions", alt: "Featured event and promotion modules" },
      { title: "High-fidelity functional screens", alt: "Functional screens in high fidelity" },
      { title: "4-column grid", alt: "4-column grid, 16 px margins and 8 px gutter" },
    ],
    sections: [
      {
        title: "Problem detected",
        items: [
          {
            label: "Fragmented information and choice paralysis",
            text: "Users jump between social networks, maps and group chats to arrange an outing. This scattering causes frustration, wasted time and canceled plans due to unclear costs or availability.",
          },
          {
            label: "Validation through archetypes and user persona",
            text: "Through profiles such as Tito (60 years old, focused on safety and simplicity) and the selection of Flor (30 years old, urban barista) as the central User Persona, the real tensions of everyday life were mapped. The empathy map revealed the mental load after the workday, the fear of overspending and the dismissal of outings for lack of reliable information.",
            figures: [
              {
                alt: "Archetypes Tito and Flor",
                caption: "Archetypes: Tito (60 years old) and Flor (30 years old).",
              },
              {
                alt: "Barrial user persona",
                caption: "Central User Persona: Flor.",
              },
              {
                alt: "Flor's empathy map",
                caption: "Flor's empathy map.",
              },
            ],
          },
          {
            label: "Evidence from interviews and benchmark",
            text: "Interviews with key users (Agustina, Carolina, Alejandra and Daniel) confirmed the frustration with scattered channels. In parallel, the analysis of platforms such as TripAdvisor, Civitatis and Google Maps showed that none of them combines local neighborhood curation with smooth navigation and direct booking.",
            figures: [
              {
                alt: "In-depth interviews",
                caption: "In-depth interviews: findings.",
              },
              {
                alt: "Platform benchmark, part 1",
                caption: "Benchmark: comparative analysis (1 of 3).",
              },
              {
                alt: "Platform benchmark, part 2",
                caption: "Benchmark: comparative analysis (2 of 3).",
              },
              {
                alt: "Platform benchmark, part 3",
                caption: "Benchmark: comparative analysis (3 of 3).",
              },
            ],
          },
          {
            label: "Point of view (POV), storytelling and storyboard",
            text: "The POV was framed around Flor, illustrating in a six-panel storyboard how an ordinary Friday ends in frustration when trying to arrange plans that are expensive, far away or fully booked. This made it possible to define an MVP focused on the essentials: validating that a person can discover and settle on a neighborhood outing in under ten minutes.",
            figures: [
              {
                alt: "POV, storytelling and storyboard",
                caption: "POV and six-panel storyboard.",
              },
              {
                alt: "MVP definition",
                caption: "MVP definition.",
              },
            ],
          },
          {
            label: "Frictions detected in usability tests",
            text: "In the tests with users (U1 to U4), checking a location and saving to favorites took only one step, while lengthy sign-up forms caused delays of up to seven minutes. The opportunity lay in reducing initial steps and ensuring direct filters.",
            figures: [
              {
                alt: "Usability tests",
                caption: "Usability tests (U1 to U4).",
              },
            ],
          },
        ],
      },
      {
        title: "Solution",
        intro:
          "An interface optimized for the direct cycle: discover, evaluate, decide and arrive:",
        items: [
          {
            label: "Home with quick contextual access",
            text: "An open exploration bar (\"What do you feel like doing today?\"), shortcuts by category (theaters, bars, museums, parks) and dynamic modules with the day's featured events and promotions.",
            figures: [
              {
                alt: "Barrial home on iOS and Android",
                caption: "High-fidelity home, iOS and Android version.",
              },
              {
                alt: "Featured event and promotion modules",
                caption: "Featured event and promotion modules.",
              },
            ],
          },
          {
            label: "Filters by context of use",
            text: "Segmentation by budget (free or low-cost options), walking distance, public transport and time slots.",
          },
          {
            label: "Centralized activity page",
            text: "A structured view that gathers critical data on a single screen: prices in local currency (ARS), opening hours, motor accessibility, short reviews and a priority call to action to plot the route with one tap.",
          },
        ],
      },
      {
        title: "Architecture",
        items: [
          {
            label: "Task Flow and User Flow",
            text: "Mapping of the critical path from entering the app and selecting contextual filters to plotting the route with the \"How to get there\" button and attending in person.",
            figures: [
              {
                alt: "Barrial Task Flow",
                caption: "Task Flow: critical path.",
              },
              {
                alt: "Barrial User Flow",
                caption: "User Flow.",
              },
            ],
          },
          {
            label: "Card sorting, dendrogram and similarity matrix",
            text: "The open and closed card sorting exercise made it possible to structure the information in three clearly differentiated layers.",
            figures: [
              {
                alt: "Open and closed card sorting results for Barrial",
                caption: "Open and closed card sorting.",
              },
              {
                alt: "Dendrogram grouping Barrial's content",
                caption: "Dendrogram.",
              },
              {
                alt: "Similarity matrix between Barrial card sorting cards",
                caption: "Similarity matrix.",
              },
              {
                alt: "Barrial sitemap",
                caption: "Sitemap resulting from the information architecture.",
              },
            ],
          },
          {
            label: "Critical information layer (70% to 80% affinity)",
            text: "Description, hours, accessibility, prices and bookings unified in the activity page.",
          },
          {
            label: "Initial exploration layer (50% to 60% affinity)",
            text: "Interactive map, search and context filters.",
          },
          {
            label: "Personal management layer (10% to 30% affinity)",
            text: "Favorites lists, visit history and notifications.",
          },
          {
            label: "Iterative evolution of wireframes and screens",
            text: "Documentation of the project step by step, starting with analog freehand sketches, moving through low-fidelity digital wireframes and wireframes structured with design patterns, and finally to functional high-fidelity screens.",
            figures: [
              {
                alt: "Low-fidelity wireframes",
                caption: "Low-fidelity wireframes (hand sketches).",
              },
              {
                alt: "Structured digital wireframes",
                caption: "Digital wireframes with design patterns.",
              },
              {
                alt: "Digital wireframes with color",
                caption: "Digital wireframes with color.",
              },
              {
                alt: "High-fidelity screens",
                caption: "Functional screens in high fidelity.",
              },
            ],
          },
          {
            label: "Mobile grid structure",
            text: "A 4-column system based on Material Design standards for Android, with 16 px side margins and an 8 px gutter to guarantee precise touch areas.",
            figures: [
              {
                alt: "4-column mobile grid",
                caption: "4-column grid, 16 px margins and 8 px gutter.",
              },
            ],
          },
        ],
      },
      {
        title: "Identity",
        items: [
          {
            label: "Visual concept and Logotype",
            text: "An abstract isotype with organic geometry that represents the neighborhood fabric and meeting points over the urban layout. Designed on a modular grid with clear space, analyzed curvature radii and scalability for branches or community extensions.",
            figures: [
              {
                alt: "Barrial moodboard",
                caption: "Moodboard.",
              },
              {
                alt: "Isotype construction on a grid",
                caption: "Isotype construction on a modular grid.",
              },
              {
                alt: "Barrial isotype",
                caption: "Isotype.",
              },
            ],
          },
          {
            label: "Color palette",
            text: "A functional 60-30-10 scheme to ensure contrast outdoors. Deep petrol green (`#225056`) as the institutional base, soft light blue (`#C3E2E5`) for secondary reading backgrounds and ochre yellow (`#EFBB47`) reserved exclusively for primary buttons and accent indicators.",
            palettes: [
              {
                colors: [
                  {
                    name: "Primary (Petrol green)",
                    role: "Institutional base (60%)",
                  },
                  {
                    name: "Secondary (Light blue)",
                    role: "Secondary reading backgrounds (30%)",
                  },
                  {
                    name: "Accent (Ochre yellow)",
                    role: "Primary buttons and indicators (10%)",
                  },
                ],
              },
            ],
          },
          {
            label: "Typography and UI Components",
            text: "Manrope for editorial communication and Roboto for the native Android interface, on defined scales (H1 32px Semibold down to detail text at 12px). UI kit documented with interaction states (default, pressed, selected), modular components, filter chips and bottom navigation bars.",
            figures: [
              {
                alt: "Barrial typography",
                caption: "Type scale.",
              },
              {
                alt: "Barrial UI kit",
                caption: "UI kit: components and interaction states.",
              },
            ],
          },
        ],
      },
    ],
    links: [
      { label: "Figma prototype" },
      { label: "Pitch presentation" },
    ],
  },
  graffo: {
    imageAlt:
      "Base of the Buenos Aires Obelisk covered in graffiti, with two police officers and fallen barriers in front",
    oneLiner:
      "A side project about painting with your body in augmented reality: distance shapes the stroke and its blur, and every graffo imagines a place in a network that joins the city with its art community.",
    role: "Product designer and frontend developer (solo project)",
    scope:
      "Web AR exploration, experiments with stroke, distance and blur, a painting prototype tested on the phone and a concept for a social network of graffos.",
    description:
      "Graffo started in a programming course (Programming IV, Universidad Maimónides, 2025) as a search around graffiti: what happens to the gesture of painting when the wall is digital. The core of the exploration was the stroke, how the distance between phone and wall changes its width and blur, like a spray can. From there I imagined the city and its art community as a single social network, where every graffo lives in a place and can be visited, commented on and continued.",
    video: {
      title: "Prototype demo: painting in augmented reality",
      description:
        "iPhone screen recording: painting in augmented reality over a marker on the wall, switching color and brush and saving the graffo.",
    },
    gallery: [
      { title: "Test version: the marker", alt: "The prototype on a phone pointing at a marker standing on a table. Usability test run by @kattarsis.dsg" },
      { title: "Test version: painting", alt: "A flower painted in augmented reality with the prototype. Usability test run by @kattarsis.dsg" },
      { title: "Prototype pipeline", alt: "Prototype pipeline: camera, marker tracking, raycast, UV coordinate, stroke, brush, canvas and 3D texture" },
      { title: "Working prototype on iPhone", alt: "The working prototype on an iPhone: a drawing painted in augmented reality over a Hiro marker on the wall" },
      { title: "Hiro marker", alt: "AR.js Hiro marker, the anchor of the virtual canvas" },
      { title: "Brushes", alt: "The Default, Fatcap and Outliner brushes compared at near, medium and far distance" },
      { title: "User flow", alt: "Graffo user flow: open the map, pick a graffo, see it in augmented reality, add a layer and publish" },
      { title: "Sitemap", alt: "Graffo sitemap with five sections: Map, Explore, Paint, Activity and Profile" },
      { title: "Data model", alt: "Graffo data model: User, Graffo, Layer, Stroke, Follow and Reaction" },
      { title: "Brand", alt: "Graffo brand variants: wordmark, app icon and labels" },
      { title: "Next steps", alt: "Graffo next steps slide: map, social network, public history and markerless detection" },
    ],
    sections: [
      {
        title: "The search",
        items: [
          {
            label: "The gesture",
            text: "Painting graffiti takes the whole body: stepping in, stepping back, swinging the arm. I wanted to see how much of that could fit in a phone screen.",
          },
          {
            label: "The place",
            text: "A piece talks to the wall, the corner and what was already painted. Augmented reality lets you rehearse that conversation without touching the wall.",
          },
          {
            label: "The community",
            text: "The conceptual question: what if the city and its artists shared one network, made of works you visit on foot?",
          },
        ],
      },
      {
        title: "The city as a social network",
        intro:
          "A concept born from the prototype: the street is the feed, graffos are the posts and the people who paint are the community.",
        items: [
          {
            label: "Map of graffos",
            text: "The city becomes the meeting place: each graffo shows up where it was painted, and walking the map is walking through what the community is making.",
          },
          {
            label: "Painting in augmented reality",
            text: "Painting is the central action of the tab bar. It keeps the prototype's controls (brushes, color, undo, clear) and adds a visible crosshair, a locked location and a Publish button.",
          },
          {
            label: "The people who paint",
            text: "Everyone builds an identity with a handle, a crew and their graffos. Following someone means following where they paint.",
          },
          {
            label: "Painting together",
            text: "Instead of covering, you add a layer. The piece stays open and its history tells who added what.",
          },
          {
            label: "Social loop",
            text: "Reactions, comments and alerts when someone adds a layer to your piece, follows you or publishes nearby: the reason to come back is to go outside.",
          },
          {
            label: "Coexistence and privacy",
            text: "A geolocated network needs rules built into the design: reporting content, excluding sensitive places, choosing who sees each graffo and never showing anyone's live location.",
          },
        ],
      },
      {
        title: "Experiments with paint",
        intro:
          "What is built is augmented reality painting in the phone's browser. The work started with the question that could make everything else unviable: can you paint on a real surface without installing anything? So the technology was tested first (Three.js with AR.js, then A-Frame, in Next.js) and, when server rendering failed, the project moved to plain HTML and JavaScript to isolate the problem. With a Hiro marker as an anchor, the essentials were solved: aiming a raycaster from the center of the camera and drawing on a canvas used as a texture. Only then came distance, brushes and saving strokes as data, always testing on the phone through ngrok, and finally the move to Astro. Markerless detection, the map and accounts were left out: they depend on GPS, visual anchors and a backend that a browser prototype cannot solve, so they were designed as a concept instead of being faked.",
        items: [
          {
            label: "Two attempts in Next.js",
            text: "First Three.js with AR.js from a CDN, then A-Frame with camera access. These libraries need `window` and `document` from the start, and server-side rendering ended in reference and hydration errors.",
          },
          {
            label: "Plain HTML and JavaScript",
            text: "Dropping the framework isolated the AR problem. A-Frame and AR.js detect a Hiro marker, and on it sits a plane whose texture is a hidden 2048 px `canvas`.",
            figures: [
              { alt: "Prototype pipeline: camera, marker tracking, raycast, UV coordinate, stroke, brush, canvas and 3D texture", caption: "From the camera feed to the stroke anchored on the marker (diagram in Spanish)." },
            ],
          },
          {
            label: "Aiming like a spray can",
            text: "You don't draw on the screen with a finger: a `Raycaster` leaves the center of the camera, the UV coordinate of the hit is mapped to the canvas and paint flows while the button is held. The gesture is moving your body, as in front of a wall.",
            figures: [
              { alt: "Prototype running on an iPhone over a marker stuck on a wall", caption: "Real test on iPhone, served through an ngrok tunnel." },
              { alt: "AR.js Hiro marker", caption: "Hiro marker: the anchor of the virtual canvas." },
            ],
          },
          {
            label: "Distance and blur",
            text: "This is the heart of the exploration. Width follows `size = max((distance + 1)² − 60, 5)` and blur a similar curve: up close the stroke is concentrated, from far away it opens into a cloud. I tried three brushes on that rule: Default, Fatcap and Outliner.",
            figures: [
              { alt: "Default, Fatcap and Outliner brushes compared at near, medium and far distance", caption: "Output of the prototype's brush code at three distances." },
            ],
          },
          {
            label: "Strokes stored as data",
            text: "Each stroke is a list of points with position, color, size, blur and brush, on a resolution-independent grid. Undo removes the last one and redraws the rest. It is the basis for saving and crediting layers in the social version.",
          },
          {
            label: "Testing on the phone",
            text: "Browsers only hand over the camera in a secure context, and the computer's `localhost` can't be opened from the phone. `ngrok` provided a temporary HTTPS URL to test every change on the device.",
          },
          {
            label: "Move to Astro",
            text: "The page is generated as static HTML, and A-Frame, AR.js and the painting engine run as browser-only scripts, avoiding the server rendering conflict.",
          },
          {
            label: "Latest iteration",
            text: "Added the Outliner brush, a confirmation before saving or clearing and a preview of the saved graffo. A flicker on redraw was fixed with `globalCompositeOperation = \"copy\"`.",
          },
          {
            label: "Usability testing",
            text: "Run by [@kattarsis.dsg](https://www.instagram.com/kattarsis.dsg/), who tried the prototype on a phone: aiming at the marker and painting on it. The interface shown is an earlier version, not the final one: these were tests to validate how it worked and its interface.",
            figures: [
              { alt: "The prototype pointing at a marker on a table", caption: "The camera looks for the marker." },
              { alt: "A flower painted in augmented reality", caption: "What was painted during the test." },
            ],
          },
        ],
      },
      {
        title: "How it could work",
        intro: "An exercise in imagining the whole journey, from the prototype to the network.",
        items: [
          {
            label: "Core loop",
            text: "`Open the map` → `Walk to a graffo` → `See it in AR` → `Add a layer or paint a new one` → `Publish` → `Notify followers`.",
          },
          {
            label: "From marker to city",
            text: "The marker validates the painting, but the street calls for markerless AR. The proposal has two stages: GPS lists nearby graffos and a visual anchor places each one on the exact surface. ARCore Geospatial API and ARKit need evaluating, since Safari on iOS does not currently offer AR through WebXR.",
          },
          {
            label: "Data",
            text: "User, Graffo, Layer, Follow and Reaction. Location and orientation belong to the graffo; strokes belong to each layer.",
          },
        ],
        documents: [
          { title: "User Flow", alt: "Graffo user flow: open the map, pick a graffo, walk there, see it in augmented reality, interact, add a layer, publish and notify" },
          { title: "Sitemap", alt: "Graffo sitemap with five sections: Map, Explore, Paint, Activity and Profile" },
          { title: "Data model", alt: "Graffo data model with the User, Graffo, Layer, Stroke, Follow and Reaction entities and their relationships" },
        ],
      },
      {
        title: "Identity",
        items: [
          {
            label: "The chip as a sticker",
            text: "The name lives inside a rounded label, like a sticker stuck in the street. Stacked, slightly tilted labels organize concepts without competing with the artwork.",
            figures: [
              { alt: "Graffo brand variants: wordmark on a green chip, on black, outlined, app icon and stacked labels", caption: "Wordmark, variants and labels." },
            ],
          },
          {
            label: "Color",
            text: "The green comes from the prototype, where a translucent plane marked the paintable area. In the brand it signals the main action, always with black text.",
            palettes: [
              {
                colors: [
                  { name: "Graffo green", role: "Brand and main action" },
                  { name: "Black", role: "Text and borders" },
                  { name: "White", role: "Surfaces" },
                  { name: "Grey", role: "Support backgrounds" },
                ],
              },
            ],
          },
          {
            label: "Type and interface",
            text: "Inter, with heavy weights for headings. The interface is white, with black borders and large buttons meant for one-handed use while standing; color is left to the artwork.",
          },
        ],
      },
      {
        title: "How far it got",
        items: [
          {
            label: "Tried out",
            text: "AR painting on a marker, a stroke that reacts to distance, three brushes, color, undo, clear and a preview of the graffo.",
          },
          {
            label: "Imagined",
            text: "The social network: map of graffos, profiles, collaborative layers, activity, flows and data model.",
          },
          {
            label: "Still to explore",
            text: "Painting without markers, a visible crosshair, new spray behaviors and tests with people who paint in the street.",
            figures: [
              { alt: "Graffo future improvements slide: map of graffos, social network, public history, editing, visible raycaster and markerless detection", caption: "Future improvements, from the project presentation (in Spanish)." },
            ],
          },
        ],
      },
    ],
    links: [{ label: "Repository" }, { label: "Early prototypes" }],
  },
};

export default en;

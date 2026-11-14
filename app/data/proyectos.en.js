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
      { alt: "Mockups of the Cineclub Butaca platform on a laptop and a phone, with a movie scene on screen" },
      { alt: "Screen recording of the Cineclub Butaca home screen" },
      { alt: "Screen recording of a movie page on Cineclub Butaca" },
      { alt: "Butaca's Instagram profile, a film-lover community, with the brand's post grid" },
      { alt: "Butaca social media graphic with young people inside a car and the slogan «Vamo' a butaquear»" },
      { alt: "Butaca social media graphic with a movie ticket in a hand and the text «Sí, somos»" },
      { alt: "Butaca social media graphic with a group of people chatting and the text «Copa + Butaca»" },
      { alt: "Butaca Instagram post with the weekly schedule and the poster for the film Carrie (1976)" },
      { alt: "Design of the Cineclub Butaca movie ticket" },
      { alt: "Cineclub Butaca membership card, front" },
      { alt: "Cineclub Butaca membership card, back" },
    ],
    sections: [
      {
        title: "The Problem (The Insight)",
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
        title: "The Solution (Core Features)",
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
        title: "Architecture and Technical Hand-off",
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
        title: "Identity and Design System",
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
      { alt: "High-fidelity home, iOS and Android version" },
      { alt: "Moodboard of Barrial's visual identity with references, colors and textures" },
      { alt: "Isotype construction on a modular grid" },
      { alt: "Barrial isotype: an organic-geometry symbol that represents the neighborhood fabric" },
      { alt: "Featured event and promotion modules" },
      { alt: "Functional screens in high fidelity" },
      { alt: "4-column grid, 16 px margins and 8 px gutter" },
    ],
    sections: [
      {
        title: "The Problem (The Insight)",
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
        title: "The Solution (Core Features)",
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
        title: "Architecture and Technical Hand-off",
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
        title: "Identity and Design System",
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
};

export default en;

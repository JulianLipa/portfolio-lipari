// cineclub-butaca: English copy. Only translatable fields; merged over butaca.js key by
// key and index by index, so arrays keep the same length and order.
const butaca = {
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
};

export default butaca;

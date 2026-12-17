// graffo: English copy. Only translatable fields; merged over graffo.js key by
// key and index by index, so arrays keep the same length and order.
const graffo = {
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
};

export default graffo;

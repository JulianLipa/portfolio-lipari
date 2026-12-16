// The one list of profiles (footer, contact chat and SocialLinks read it).
// An entry with an empty `href` is not shown: paste the Spotify profile URL
// (open.spotify.com/user/…) to turn its button on.
export const SOCIAL_LINKS = [
  { name: "Instagram", href: "https://www.instagram.com/julian.lipari" },
  { name: "Twitter", href: "https://twitter.com/julianlipari" },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/julianlipari" },
  { name: "GitHub", href: "https://github.com/JulianLipa" },
  { name: "Spotify", href: "" },
];

export const INSTAGRAM_URL = SOCIAL_LINKS[0].href;
export const SPOTIFY_URL =
  SOCIAL_LINKS.find((s) => s.name === "Spotify").href;

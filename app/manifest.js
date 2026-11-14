import { SITE_NAME } from "./lib/seo";

export default function manifest() {
  return {
    name: `${SITE_NAME} — UX/UI & Web`,
    short_name: SITE_NAME,
    description: "UX/UI designer and frontend developer in Buenos Aires.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#0000ff",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}

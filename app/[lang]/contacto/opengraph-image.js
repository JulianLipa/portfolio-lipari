// Same social card as the home page (a page-level `openGraph` replaces the
// inherited images, so each route re-exports it).
import { locales } from "../../i18n/config";

export { default } from "../opengraph-image";
export const generateStaticParams = () => locales.map((lang) => ({ lang }));

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Julián Lipari — UX/UI / Web";

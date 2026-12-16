import { ogCard, OG_SIZE } from "../lib/ogCard";
import { seo } from "../lib/seo";
import { locales } from "../i18n/config";

export const size = OG_SIZE;
export const contentType = "image/png";
export const generateStaticParams = () => locales.map((lang) => ({ lang }));
export const alt = "Julián Lipari — UX/UI / Web";

const COPY = {
  es: ["Diseño UX/UI y desarrollo web", "Buenos Aires / Diseño de producto, branding y código"],
  en: ["UX/UI design and web development", "Buenos Aires / Product design, branding and code"],
};

export default async function Image({ params }) {
  const { lang } = await params;
  const [title, subtitle] = COPY[lang] ?? COPY.es;
  return ogCard({ eyebrow: seo[lang]?.role ?? "", title, subtitle });
}

import HomeCarousel from "../components/organisms/HomeCarousel";
import JsonLd from "../components/atoms/JsonLd";
import { homeJsonLd, pageMetadata, seo } from "../lib/seo";

export async function generateMetadata({ params }) {
  const { lang } = await params;
  return pageMetadata(lang, "/", seo[lang]);
}

export default async function Home({ params }) {
  const { lang } = await params;
  return (
    <>
      {/* The page's single <h1>: keyword-rich, read by crawlers and screen readers. */}
      <h1 className="sr-only">{seo[lang].title.replace("|", "—")}</h1>
      <JsonLd data={homeJsonLd(lang)} />
      <HomeCarousel />
    </>
  );
}

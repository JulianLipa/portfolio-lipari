import HomeView from "../components/organisms/HomeView";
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
      <JsonLd data={homeJsonLd(lang)} />
      <HomeView />
    </>
  );
}

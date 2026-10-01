import HomeCarousel from "../components/organisms/HomeCarousel";
import { pageMetadata, seo } from "../lib/seo";

export async function generateMetadata({ params }) {
  const { lang } = await params;
  return pageMetadata(lang, "/", seo[lang]);
}

export default function Home() {
  return <HomeCarousel />;
}

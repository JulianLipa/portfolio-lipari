import AboutView from "../../components/organisms/AboutView";
import { pageMetadata, seo } from "../../lib/seo";
import { getPins } from "../../lib/pinterest";

export async function generateMetadata({ params }) {
  const { lang } = await params;
  return pageMetadata(lang, "/sobre-mi", seo[lang].about);
}

export default async function SobreMiPage() {
  return <AboutView pins={await getPins()} />;
}

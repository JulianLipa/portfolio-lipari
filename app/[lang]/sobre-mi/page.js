import AboutView from "../../components/organisms/AboutView";
import JsonLd from "../../components/atoms/JsonLd";
import { aboutJsonLd, pageMetadata, seo } from "../../lib/seo";
import { getPins } from "../../lib/pinterest";
import { getCvHref } from "../../lib/cv";

export async function generateMetadata({ params }) {
  const { lang } = await params;
  return pageMetadata(lang, "/sobre-mi", seo[lang].about);
}

export default async function SobreMiPage({ params }) {
  const { lang } = await params;
  return (
    <>
      <JsonLd data={aboutJsonLd(lang)} />
      <AboutView pins={await getPins()} cvHref={getCvHref(lang)} />
    </>
  );
}

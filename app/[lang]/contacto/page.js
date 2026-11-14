import ContactView from "../../components/organisms/ContactView";
import JsonLd from "../../components/atoms/JsonLd";
import { contactJsonLd, pageMetadata, seo } from "../../lib/seo";

export async function generateMetadata({ params }) {
  const { lang } = await params;
  return pageMetadata(lang, "/contacto", seo[lang].contact);
}

export default async function ContactoPage({ params }) {
  const { lang } = await params;
  return (
    <>
      <JsonLd data={contactJsonLd(lang)} />
      <ContactView />
    </>
  );
}

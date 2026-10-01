import ContactView from "../../components/organisms/ContactView";
import { pageMetadata, seo } from "../../lib/seo";

export async function generateMetadata({ params }) {
  const { lang } = await params;
  return pageMetadata(lang, "/contacto", seo[lang].contact);
}

export default function ContactoPage() {
  return <ContactView />;
}

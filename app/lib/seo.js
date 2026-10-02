import { locales, localizePath } from "../i18n/config";
import { proyectos } from "../data/proyectos";
import { getTranslations } from "../i18n/translations";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
).replace(/\/$/, "");

export const SITE_NAME = "Julián Lipari";
const OG_LOCALE = { es: "es_AR", en: "en_US" };
export const toOgLocale = (lang) => OG_LOCALE[lang];

// Niche keywords live here, in one place, per language. Visible copy and
// metadata read from this so they stay consistent.
export const seo = {
  es: {
    title: "Julián Lipari | Diseñador UX/UI y desarrollador web en Buenos Aires",
    description:
      "Diseñador UX/UI, de branding y desarrollador frontend en Buenos Aires. Diseño y construyo sitios web, productos digitales e identidades de marca con foco en las metas de tu negocio.",
    keywords: [
      "diseñador UX/UI Buenos Aires",
      "diseñador de productos digitales",
      "diseño web Buenos Aires",
      "desarrollador frontend Buenos Aires",
      "diseño de branding",
      "diseño de sitios web con SEO",
      "desarrollo web Next.js",
      "diseñador freelance Argentina",
    ],
    role: "Diseñador UX/UI y desarrollador web en Buenos Aires",
    services: [
      "Diseño UX/UI",
      "Branding e identidad de marca",
      "Diseño y desarrollo web",
      "SEO",
      "Prototipado",
      "Motion design",
    ],
    about: {
      title:
        "Sobre mí | Diseñador UX/UI y desarrollador web en Buenos Aires — Julián Lipari",
      description:
        "Cómo trabajo: diseño de producto, desarrollo a medida, SaaS y B2B para empresas, startups y negocios locales. Mi enfoque, mis referencias y mi universo de términos.",
    },
    contact: {
      title:
        "Contacto | Diseñador UX/UI y desarrollador web en Buenos Aires — Julián Lipari",
      description:
        "Contame tu proyecto: diseño UX/UI, branding, sitios web y productos digitales en Buenos Aires. Respondo con una propuesta a tu medida.",
    },
    projects: {
      "cineclub-butaca": {
        title: "Cineclub Butaca: diseño UX/UI, branding y desarrollo web",
        description:
          "Caso de estudio: plataforma híbrida para un cineclub en Buenos Aires. UX research, diseño UX/UI, branding, design system y desarrollo frontend con Next.js.",
      },
      barrial: {
        title: "Barrial: UX/UI, branding y motion design",
        description:
          "Caso de estudio: identidad de marca, diseño UX/UI, business pitch y motion design para Barrial, un proyecto de Buenos Aires.",
      },
    },
  },
  en: {
    title: "Julián Lipari | UX/UI Designer and Web Developer in Buenos Aires",
    description:
      "UX/UI designer, brand designer and frontend developer in Buenos Aires. I design and build websites, digital products and brand identities focused on your business goals.",
    keywords: [
      "UX/UI designer Buenos Aires",
      "digital product designer",
      "web design Buenos Aires",
      "frontend developer Buenos Aires",
      "branding designer",
      "SEO web design",
      "Next.js web development",
      "freelance designer Argentina",
    ],
    role: "UX/UI designer and web developer in Buenos Aires",
    services: [
      "UX/UI design",
      "Branding and brand identity",
      "Web design and development",
      "SEO",
      "Prototyping",
      "Motion design",
    ],
    about: {
      title:
        "About me | UX/UI Designer and Web Developer in Buenos Aires — Julián Lipari",
      description:
        "How I work: product design, custom development, SaaS and B2B for companies, startups and local businesses. My approach, my references and my universe of terms.",
    },
    contact: {
      title:
        "Contact | UX/UI Designer and Web Developer in Buenos Aires — Julián Lipari",
      description:
        "Tell me about your project: UX/UI design, branding, websites and digital products in Buenos Aires. I'll reply with a proposal tailored to you.",
    },
    projects: {
      "cineclub-butaca": {
        title: "Cineclub Butaca: UX/UI design, branding and web development",
        description:
          "Case study: a hybrid platform for a film club in Buenos Aires. UX research, UX/UI design, branding, design system and Next.js frontend development.",
      },
      barrial: {
        title: "Barrial: UX/UI, branding and motion design",
        description:
          "Case study: brand identity, UX/UI design, business pitch and motion design for Barrial, a Buenos Aires project.",
      },
    },
  },
};

// Canonical + hreflang for a locale-less `path` ("/", "/contacto", …).
export function alternatesFor(lang, path = "/") {
  return {
    canonical: localizePath(lang, path),
    languages: {
      ...Object.fromEntries(locales.map((l) => [l, localizePath(l, path)])),
      "x-default": localizePath("es", path),
    },
  };
}

export function pageMetadata(lang, path, { title, description }) {
  return {
    title: { absolute: title },
    description,
    alternates: alternatesFor(lang, path),
    openGraph: {
      title,
      description,
      url: localizePath(lang, path),
      siteName: SITE_NAME,
      locale: toOgLocale(lang),
      alternateLocale: locales.filter((l) => l !== lang).map(toOgLocale),
      type: "website",
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

// The service chips in the Projects section (the project tags) are the site's
// service list; they feed the structured data so both stay in sync.
const chipServices = (lang) => {
  const tags = getTranslations(lang).tags;
  return [...new Set(proyectos.flatMap((p) => p.tags))].map(
    (tag) => tags[tag] ?? tag,
  );
};

export function personJsonLd(lang) {
  const s = seo[lang];
  const services = [...new Set([...s.services, ...chipServices(lang)])];
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${SITE_URL}/#person`,
        name: SITE_NAME,
        url: SITE_URL,
        jobTitle: s.role,
        image: `${SITE_URL}/profile/portrait.webp`,
        email: "mailto:julianlipari1@gmail.com",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Buenos Aires",
          addressCountry: "AR",
        },
        alumniOf: "Universidad Maimónides",
        knowsAbout: services,
        sameAs: [],
      },
      {
        "@type": "ProfessionalService",
        "@id": `${SITE_URL}/#service`,
        name: `${SITE_NAME} — ${s.role}`,
        url: SITE_URL,
        description: s.description,
        areaServed: { "@type": "City", name: "Buenos Aires" },
        provider: { "@id": `${SITE_URL}/#person` },
        serviceType: services,
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: lang === "es" ? "Servicios" : "Services",
          itemListElement: services.map((name) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name, areaServed: "Buenos Aires" },
          })),
        },
        inLanguage: ["es", "en"],
      },
    ],
  };
}

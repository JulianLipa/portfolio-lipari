import { locales, localizePath } from "../i18n/config";
import { proyectos, getProyectos } from "../data/proyectos";
import { getTranslations } from "../i18n/translations";

// Production domain by default; set NEXT_PUBLIC_SITE_URL to override it (and to
// http://localhost:3000 in local development if you want absolute URLs there).
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.julianlipari.com"
).replace(/\/$/, "");

// Bump when content changes meaningfully: feeds sitemap `lastModified`.
export const LAST_UPDATED = "2026-12-16";

// Public profiles (entity signals for Google and AI engines: `sameAs`).
export const SOCIALS = [
  "https://www.instagram.com/julian.lipari",
  "https://github.com/JulianLipa",
  "https://www.pinterest.com/julianLipari/",
];
export const CONTACT_EMAIL = "julianlipari1@gmail.com";

export const SITE_NAME = "Julián Lipari";
const OG_LOCALE = { es: "es_AR", en: "en_US" };
export const toOgLocale = (lang) => OG_LOCALE[lang];

// Niche keywords live here, in one place, per language. Visible copy and
// metadata read from this so they stay consistent.
export const seo = {
  es: {
    title: "Julián Lipari | Diseño y marketing para startups, Buenos Aires",
    description:
      "Tu partner creativo en Buenos Aires: estrategia, marketing y diseño para que tu startup o app consiga usuarios, clientes y leads.",
    keywords: [
      "marketing para startups Buenos Aires",
      "estrategia de comunicación para apps",
      "diseñador UX/UI Buenos Aires",
      "diseñador de productos digitales",
      "diseño web Buenos Aires",
      "desarrollador frontend Buenos Aires",
      "diseño de branding",
      "diseño de sitios web con SEO",
      "desarrollo web Next.js",
      "diseñador freelance Argentina",
    ],
    role: "Licenciado en Diseño y desarrollador creativo en Buenos Aires",
    services: [
      "Estrategia de comunicación y marketing",
      "Diseño UX/UI",
      "Branding e identidad de marca",
      "Diseño y desarrollo web",
      "SEO",
      "Prototipado",
      "Motion design",
    ],
    about: {
      title: "Sobre mí | Julián Lipari — Diseño UX/UI y desarrollo web",
      description:
        "Quién soy y cómo trabajo: diseño de producto, desarrollo a medida, SaaS y B2B para empresas, startups y negocios locales en Buenos Aires.",
    },
    contact: {
      title: "Contacto | Julián Lipari — Diseño y desarrollo web",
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
      graffo: {
        title: "Graffo: exploración de graffiti en realidad aumentada",
        description:
          "Side project sobre graffiti en realidad aumentada: trazo, distancia y difuminado, y el concepto de una red social que une la ciudad y sus artistas.",
      },
    },
  },
  en: {
    title: "Julián Lipari | Design & marketing for startups, Buenos Aires",
    description:
      "Your creative partner in Buenos Aires: strategy, marketing and design so your startup or app wins users, customers and leads.",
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
    role: "Design graduate and creative developer in Buenos Aires",
    services: [
      "Communication and marketing strategy",
      "UX/UI design",
      "Branding and brand identity",
      "Web design and development",
      "SEO",
      "Prototyping",
      "Motion design",
    ],
    about: {
      title: "About me | Julián Lipari — UX/UI and web development",
      description:
        "Who I am and how I work: product design, custom development, SaaS and B2B for companies, startups and local businesses in Buenos Aires.",
    },
    contact: {
      title: "Contact | Julián Lipari — Design and web development",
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
      graffo: {
        title: "Graffo: an augmented reality graffiti exploration",
        description:
          "A side project on AR graffiti: stroke, distance and blur, and a concept for a social network joining the city and its artists.",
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
    // Machine-readable summary for AI assistants (app/llms.txt/route.js).
    types: { "text/plain": [{ url: "/llms.txt", title: "llms.txt" }] },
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

const abs = (path) => `${SITE_URL}${path}`;
const PERSON_ID = `${SITE_URL}/#person`;
const WEBSITE_ID = `${SITE_URL}/#website`;

export function personJsonLd(lang) {
  const s = seo[lang];
  const services = [...new Set([...s.services, ...chipServices(lang)])];
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        url: SITE_URL,
        name: SITE_NAME,
        description: s.description,
        inLanguage: ["es", "en"],
        publisher: { "@id": PERSON_ID },
      },
      {
        "@type": "Person",
        "@id": PERSON_ID,
        name: SITE_NAME,
        url: SITE_URL,
        mainEntityOfPage: abs(localizePath(lang, "/sobre-mi")),
        jobTitle: s.role,
        description: s.description,
        image: abs("/profile/portrait.webp"),
        email: `mailto:${CONTACT_EMAIL}`,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Buenos Aires",
          addressCountry: "AR",
        },
        homeLocation: { "@type": "City", name: "Buenos Aires" },
        alumniOf: {
          "@type": "CollegeOrUniversity",
          name: "Universidad Maimónides",
        },
        knowsAbout: services,
        knowsLanguage: ["es", "en"],
        sameAs: SOCIALS,
      },
      {
        "@type": "ProfessionalService",
        "@id": `${SITE_URL}/#service`,
        name: `${SITE_NAME} — ${s.role}`,
        url: SITE_URL,
        image: abs("/profile/portrait.webp"),
        description: s.description,
        areaServed: [
          { "@type": "City", name: "Buenos Aires" },
          { "@type": "Country", name: "Argentina" },
        ],
        address: {
          "@type": "PostalAddress",
          addressLocality: "Buenos Aires",
          addressCountry: "AR",
        },
        email: CONTACT_EMAIL,
        provider: { "@id": PERSON_ID },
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

const crumbs = (lang, items) => ({
  "@type": "BreadcrumbList",
  itemListElement: items.map(([name, path], i) => ({
    "@type": "ListItem",
    position: i + 1,
    name,
    item: abs(localizePath(lang, path)),
  })),
});

const home = (lang) => (lang === "es" ? "Inicio" : "Home");

// Page-level structured data. Each returns one JSON-LD object.
export function homeJsonLd(lang) {
  const list = getProyectos(lang);
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${abs(localizePath(lang, "/"))}#page`,
    url: abs(localizePath(lang, "/")),
    name: seo[lang].title,
    description: seo[lang].description,
    inLanguage: lang,
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": PERSON_ID },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: list.map((p, i) => ({
        "@type": "ListItem",
        position: i + 1,
        url: abs(localizePath(lang, `/proyectos/${p.slug}`)),
        name: p.title,
      })),
    },
  };
}

export function aboutJsonLd(lang) {
  const a = getTranslations(lang).about;
  const url = abs(localizePath(lang, "/sobre-mi"));
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "AboutPage",
        "@id": `${url}#page`,
        url,
        name: seo[lang].about.title,
        description: seo[lang].about.description,
        inLanguage: lang,
        isPartOf: { "@id": WEBSITE_ID },
        about: { "@id": PERSON_ID },
        breadcrumb: crumbs(lang, [
          [home(lang), "/"],
          [lang === "es" ? "Sobre mí" : "About me", "/sobre-mi"],
        ]),
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        inLanguage: lang,
        mainEntity: a.faq.map(({ q, a: answer }) => ({
          "@type": "Question",
          name: q,
          acceptedAnswer: { "@type": "Answer", text: answer },
        })),
      },
    ],
  };
}

export function contactJsonLd(lang) {
  const url = abs(localizePath(lang, "/contacto"));
  return {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "@id": `${url}#page`,
    url,
    name: seo[lang].contact.title,
    description: seo[lang].contact.description,
    inLanguage: lang,
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": PERSON_ID },
    breadcrumb: crumbs(lang, [
      [home(lang), "/"],
      [lang === "es" ? "Contacto" : "Contact", "/contacto"],
    ]),
  };
}

export function projectJsonLd(lang, project) {
  const url = abs(localizePath(lang, `/proyectos/${project.slug}`));
  const tags = getTranslations(lang).tags;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CreativeWork",
        "@id": `${url}#work`,
        url,
        name: project.title,
        headline: seo[lang].projects[project.slug]?.title ?? project.title,
        description: project.oneLiner,
        image: abs(project.image),
        inLanguage: lang,
        keywords: project.tags.map((t) => tags[t] ?? t).join(", "),
        genre: project.tags.map((t) => tags[t] ?? t),
        creator: { "@id": PERSON_ID },
        author: { "@id": PERSON_ID },
        isPartOf: { "@id": WEBSITE_ID },
        locationCreated: { "@type": "City", name: "Buenos Aires" },
      },
      ...(project.video
        ? [
            {
              "@type": "VideoObject",
              "@id": `${url}#video`,
              name: project.video.title,
              description: project.video.description,
              thumbnailUrl: abs(project.video.poster),
              contentUrl: abs(project.video.src),
              uploadDate: `${project.video.uploadDate}T00:00:00-03:00`,
              duration: project.video.duration,
              width: project.video.width,
              height: project.video.height,
              creator: { "@id": PERSON_ID },
              about: { "@id": `${url}#work` },
            },
          ]
        : []),
      crumbs(lang, [
        [home(lang), "/"],
        [lang === "es" ? "Proyectos" : "Projects", "/"],
        [project.title, `/proyectos/${project.slug}`],
      ]),
    ],
  };
}

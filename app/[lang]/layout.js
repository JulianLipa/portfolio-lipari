import localFont from "next/font/local";
import { notFound } from "next/navigation";
import "../globals.css";
import { LanguageProvider } from "../i18n/LanguageContext";
import { ThemeProvider } from "../theme/ThemeContext";
import { CursorTagProvider } from "../prefs/CursorTagContext";
import AppShell from "../components/organisms/AppShell";
import { getCvHref } from "../lib/cv";
import JsonLd from "../components/atoms/JsonLd";
import { hasLocale, locales } from "../i18n/config";
import {
  SITE_NAME,
  SITE_URL,
  personJsonLd,
  seo,
} from "../lib/seo";

const dotSans = localFont({
  src: "../fonts/42dotSans-Variable.ttf",
  variable: "--font-42dot-sans",
  weight: "100 900",
  display: "swap",
});

// Headings: Stack Sans Headline (OFL), self-hosted. It is a local file, not
// next/font/google, because next/font has no fallback-font metrics for this
// family and Turbopack prints "Failed to find font override values" on every
// start. The file is Google Fonts' own Latin subset (variable, weight 200-700):
// it covers Spanish and English text, accents, ¿¡, «», · and the ellipsis.
const stackSans = localFont({
  src: "../fonts/StackSansHeadline-Variable.woff2",
  variable: "--font-stack-sans",
  weight: "200 700",
  display: "swap",
});

// Only /es and /en exist: anything else (a stray /favicon.svg, a typo) is a
// plain 404 and never renders the pages with an undefined language.
export const dynamicParams = false;

export const generateStaticParams = () => locales.map((lang) => ({ lang }));

export async function generateMetadata({ params }) {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const s = seo[lang];
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: s.title, template: `%s | ${SITE_NAME}` },
    keywords: s.keywords,
    authors: [{ name: SITE_NAME, url: SITE_URL }],
    creator: SITE_NAME,
    applicationName: SITE_NAME,
    category: "design",
    referrer: "origin-when-cross-origin",
    formatDetection: { telephone: false, address: false, email: false },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    // Search Console / Bing verification tokens come from the environment.
    verification: {
      google: process.env.GOOGLE_SITE_VERIFICATION,
      other: process.env.BING_SITE_VERIFICATION
        ? { "msvalidate.01": process.env.BING_SITE_VERIFICATION }
        : undefined,
    },
  };
}

export const viewport = {
  width: "device-width",
  initialScale: 1,
  // The on-screen keyboard resizes the page (Android), so the chat's text box
  // stays above it.
  interactiveWidget: "resizes-content",
  colorScheme: "light",
  themeColor: "#ffffff",
};

export default async function RootLayout({ children, params }) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  return (
    <html
      lang={lang}
      data-theme="light"
      className={`h-full antialiased ${dotSans.variable} ${stackSans.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col">
        <JsonLd data={personJsonLd(lang)} />
        <ThemeProvider>
          <LanguageProvider initialLang={lang}>
            <CursorTagProvider>
              <AppShell cvHrefs={{ es: getCvHref("es"), en: getCvHref("en") }}>
                {children}
              </AppShell>
            </CursorTagProvider>
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}

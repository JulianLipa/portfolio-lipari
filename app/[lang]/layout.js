import localFont from "next/font/local";
import { Stack_Sans_Headline } from "next/font/google";
import { notFound } from "next/navigation";
import "../globals.css";
import { LanguageProvider } from "../i18n/LanguageContext";
import { ThemeProvider } from "../theme/ThemeContext";
import { CursorTagProvider } from "../prefs/CursorTagContext";
import AppShell from "../components/organisms/AppShell";
import Script from "next/script";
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

// Headings. Self-hosted by next/font: no request to fonts.googleapis.com.
const stackSans = Stack_Sans_Headline({
  subsets: ["latin", "latin-ext"],
  variable: "--font-stack-sans",
  display: "swap",
  // next/font has no size-adjust metrics for this family. Turbopack still
  // prints "Failed to find font override values" (harmless: it only skips the
  // automatic fallback-font tuning); webpack honours this flag and stays quiet.
  adjustFontFallback: false,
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
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#121212" },
  ],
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
        {/* Sets the saved theme before hydration to avoid a flash. */}
        <Script id="theme-init" strategy="beforeInteractive">
          {`(function(){try{var t=localStorage.getItem('theme');if(t!=='light'&&t!=='dark'){t=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';}document.documentElement.dataset.theme=t;}catch(e){}})();`}
        </Script>
        <JsonLd data={personJsonLd(lang)} />
        <ThemeProvider>
          <LanguageProvider initialLang={lang}>
            <CursorTagProvider>
              <AppShell>{children}</AppShell>
            </CursorTagProvider>
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}

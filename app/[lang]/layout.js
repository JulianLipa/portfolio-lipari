import localFont from "next/font/local";
import { notFound } from "next/navigation";
import "../globals.css";
import { LanguageProvider } from "../i18n/LanguageContext";
import { ThemeProvider } from "../theme/ThemeContext";
import { CursorTagProvider } from "../prefs/CursorTagContext";
import AppShell from "../components/organisms/AppShell";
import Script from "next/script";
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
    robots: { index: true, follow: true },
  };
}

export default async function RootLayout({ children, params }) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  return (
    <html
      lang={lang}
      data-theme="light"
      className={`h-full antialiased ${dotSans.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col">
        {/* Sets the saved theme before hydration to avoid a flash. */}
        <Script id="theme-init" strategy="beforeInteractive">
          {`(function(){try{var t=localStorage.getItem('theme');if(t!=='light'&&t!=='dark'){t=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';}document.documentElement.dataset.theme=t;}catch(e){}})();`}
        </Script>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(personJsonLd(lang)).replace(/</g, "\\u003c"),
          }}
        />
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

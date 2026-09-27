import localFont from "next/font/local";
import "./globals.css";
import { LanguageProvider } from "./i18n/LanguageContext";

const dotSans = localFont({
  src: "./fonts/42dotSans-Variable.ttf",
  variable: "--font-42dot-sans",
  weight: "100 900",
  display: "swap",
});

export const metadata = {
  title: "Julián Lipari | Diseño de productos digitales",
  description:
    "Licenciado en Diseño Multimedia. Diseño y construyo productos digitales con foco en las metas de tu negocio.",
  keywords: [
    "Julián Lipari",
    "diseño UX/UI",
    "branding",
    "diseño de productos digitales",
    "diseño multimedia",
    "portfolio de diseño",
  ],
  authors: [{ name: "Julián Lipari" }],
  robots: { index: true, follow: true },
  openGraph: {
    title: "Julián Lipari | Diseño de productos digitales",
    description:
      "Licenciado en Diseño Multimedia. Diseño y construyo productos digitales con foco en las metas de tu negocio.",
    locale: "es_AR",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="es" className={`h-full antialiased ${dotSans.variable}`}>
      <body className="min-h-full flex flex-col">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}

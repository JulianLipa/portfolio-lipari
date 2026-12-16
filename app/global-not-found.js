import "./globals.css";
import ErrorScreen from "./components/organisms/ErrorScreen";

export const metadata = { title: "404 | Julián Lipari" };

export default function GlobalNotFound() {
  return (
    <html lang="es">
      <body className="px-6">
        <ErrorScreen lang="es" notFound />
      </body>
    </html>
  );
}

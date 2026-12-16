"use client";

import "./globals.css";
import ErrorScreen from "./components/organisms/ErrorScreen";

export default function GlobalError({ retry }) {
  return (
    <html lang="es">
      <body className="px-6">
        <ErrorScreen lang="es" onRetry={() => retry()} />
      </body>
    </html>
  );
}

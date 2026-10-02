import { ImageResponse } from "next/og";

export const alt = "Julián Lipari — UX/UI Designer and Web Developer · Buenos Aires";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#ffffff",
          color: "#212121",
          padding: 80,
        }}
      >
        <div style={{ fontSize: 40, color: "#0000ff", fontWeight: 800 }}>
          JULIÁN LIPARI
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div style={{ fontSize: 84, fontWeight: 800, lineHeight: 1.05 }}>
            Diseño UX/UI y desarrollo web
          </div>
          <div style={{ fontSize: 40, color: "#6b6b6b" }}>
            UX/UI design and web development · Buenos Aires
          </div>
        </div>
      </div>
    ),
    size,
  );
}

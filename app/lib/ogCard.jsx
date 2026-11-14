import { ImageResponse } from "next/og";

export const OG_SIZE = { width: 1200, height: 630 };

// Branded 1200×630 social card (text only: no fonts or images to fetch).
export function ogCard({ eyebrow, title, subtitle }) {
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
          padding: 72,
          borderLeft: "24px solid #0000ff",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <div style={{ fontSize: 38, color: "#0000ff", fontWeight: 800 }}>
            JULIÁN LIPARI
          </div>
          <div style={{ fontSize: 30, color: "#6b6b6b" }}>{eyebrow}</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div
            style={{
              fontSize: title.length > 40 ? 68 : 84,
              fontWeight: 800,
              lineHeight: 1.05,
            }}
          >
            {title}
          </div>
          <div style={{ fontSize: 36, color: "#6b6b6b" }}>{subtitle}</div>
        </div>
        <div
          style={{
            height: 10,
            width: 280,
            background: "linear-gradient(90deg, #ff0000, #ff6e00)",
          }}
        />
      </div>
    ),
    OG_SIZE,
  );
}

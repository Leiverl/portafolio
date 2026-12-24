import { ImageResponse } from "next/og";

export const alt = "Leiver Lazo · Full-stack developer";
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
          padding: 72,
          background: "#0e2b25",
          color: "#eef2e8",
        }}
      >
        <div style={{ display: "flex", alignItems: "baseline", gap: 12 }}>
          <div style={{ fontSize: 34, fontWeight: 700, letterSpacing: -1 }}>
            Leiver Lazo
          </div>
          <div style={{ fontSize: 34, fontWeight: 700, color: "#ff8a65" }}>.</div>
          <div style={{ fontSize: 22, color: "#a9c0b5", marginLeft: 8 }}>
            Full-stack developer
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            fontSize: 82,
            lineHeight: 1.02,
            fontWeight: 700,
            letterSpacing: -3.5,
          }}
        >
          <div>Software completo,</div>
          <div style={{ color: "#ff8a65" }}>del backend al móvil.</div>
        </div>

        <div style={{ display: "flex", fontSize: 24, color: "#a9c0b5" }}>
          El Oro, Ecuador · TypeScript · NestJS · Next.js · PostgreSQL
        </div>
      </div>
    ),
    size,
  );
}

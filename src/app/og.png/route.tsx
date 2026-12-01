import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const dynamic = "force-static";
const size = { width: 1200, height: 630 };

const bars = [
  { left: 0, width: 92, color: "#ecebe6" },
  { left: 8, width: 58, color: "#86a2d0" },
  { left: 14, width: 18, color: "#d9ae62" },
  { left: 34, width: 30, color: "#86a2d0" },
  { left: 70, width: 8, color: "#8dbd9f" },
];

// Served as /og.png. Generated at build time, so it always matches site content.
export function GET() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "72px 80px",
        background: "radial-gradient(circle at 0% 0%, #1d1a14 0%, #0d0f13 55%)",
        color: "#ecebe6",
        fontFamily: "sans-serif",
      }}
    >
      <div style={{ display: "flex", fontSize: 30, color: "#959ba5" }}>{site.name}</div>
      <div style={{ display: "flex", fontSize: 76, lineHeight: 1.05, letterSpacing: -2, maxWidth: 900 }}>
        {site.headline}
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 12, width: 620 }}>
        {bars.map((b, i) => (
          <div key={i} style={{ display: "flex", height: 12, width: "100%" }}>
            <div style={{ width: `${b.left}%` }} />
            <div style={{ width: `${b.width}%`, background: b.color, borderRadius: 4, opacity: 0.9 }} />
          </div>
        ))}
      </div>
    </div>,
    size,
  );
}

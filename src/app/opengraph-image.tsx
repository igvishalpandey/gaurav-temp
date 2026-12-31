import { ImageResponse } from "next/og";
import { brand } from "@/data/site";

export const alt = `${brand} — digital marketing, technology and AI automation`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", width: "100%", height: "100%", padding: 90, color: "#ffffff", background: "#111111" }}>
      <span style={{ fontSize: 34, color: "#ff5265" }}>{brand}</span>
      <span style={{ display: "flex", fontSize: 84, fontWeight: 700, lineHeight: 1.08, maxWidth: 900, marginTop: 40 }}>Digital marketing, technology and AI automation.</span>
    </div>,
    size,
  );
}

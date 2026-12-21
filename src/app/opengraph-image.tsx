import { ImageResponse } from "next/og";
import { brand } from "@/data/site";

export const alt = "Codexure — websites, apps and automation";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", width: "100%", height: "100%", padding: 90, color: "#e8f1ec", background: "#103a30" }}>
      <span style={{ fontSize: 28 }}>{brand}</span>
      <span style={{ display: "flex", fontSize: 84, fontWeight: 700, lineHeight: 1.08, maxWidth: 900, marginTop: 40 }}>Websites, apps and business automation.</span>
    </div>,
    size,
  );
}

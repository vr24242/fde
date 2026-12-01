import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const alt = `${site.name}: ${site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Share card: black and white, the tagline and the wordmark. */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#ffffff", padding: 80, fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div style={{ width: 64, height: 64, borderRadius: 18, background: "#0a0a0a", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 34, fontWeight: 700 }}>[•]</div>
          <div style={{ fontSize: 36, fontWeight: 700, letterSpacing: -1.5 }}>{site.wordmark}</div>
        </div>
        <div style={{ fontSize: 76, fontWeight: 700, letterSpacing: -3.5, lineHeight: 1.02, maxWidth: 1000 }}>{site.tagline}</div>
        <div style={{ fontSize: 28, color: "#63636b" }}>Hire an FDE · Join as an engineer</div>
      </div>
    ),
    size,
  );
}

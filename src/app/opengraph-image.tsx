import { ImageResponse } from "next/og";
import { homepageSeo } from "@/lib/seo/constants";

export const alt = "PromptBazaar AI prompt marketplace";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 72,
          background: "#0f172a",
          color: "white",
          fontFamily: "Arial",
        }}
      >
        <div style={{ fontSize: 34, color: "#7dd3fc", marginBottom: 24 }}>PromptBazaar</div>
        <div style={{ fontSize: 64, fontWeight: 800, lineHeight: 1.05, maxWidth: 960 }}>{homepageSeo.h1}</div>
        <div style={{ fontSize: 28, marginTop: 32, color: "#cbd5e1" }}>Free samples. Premium vault for ₹199. Built for India.</div>
      </div>
    ),
    size,
  );
}

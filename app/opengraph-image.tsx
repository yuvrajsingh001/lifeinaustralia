import { ImageResponse } from "next/og";
import { SITE_NAME } from "@/lib/site";

export const alt = `${SITE_NAME} — official links for students and new migrants in Australia`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#f3efe4",
          color: "#1c2824",
          padding: "72px",
        }}
      >
        <div style={{ display: "flex", fontSize: 22, letterSpacing: 4, textTransform: "uppercase", color: "#0c6a52" }}>
          Australia
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 108, fontStyle: "italic", fontFamily: "Georgia", lineHeight: 1 }}>{SITE_NAME}</div>
          <div style={{ marginTop: 20, fontSize: 34, maxWidth: 820, lineHeight: 1.3 }}>
            Official links for international students and new migrants.
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}

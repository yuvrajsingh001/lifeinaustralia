import { ImageResponse } from "next/og";
import { SITE_NAME } from "@/lib/site";

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

export function ogImage(title: string, kicker: string) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#2144D8",
          color: "#FFFFFF",
          padding: "72px",
        }}
      >
        <div style={{ display: "flex", fontSize: 28, letterSpacing: 2, color: "#FFE44D" }}>{kicker}</div>
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 1000 }}>
          <div style={{ fontSize: 64, fontFamily: "Georgia", lineHeight: 1.05 }}>{title}</div>
          <div style={{ marginTop: 28, fontSize: 36, fontStyle: "italic", fontFamily: "Georgia" }}>{SITE_NAME}</div>
        </div>
      </div>
    ),
    { ...ogSize },
  );
}

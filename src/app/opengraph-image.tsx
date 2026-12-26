import { ImageResponse } from "next/og";
import { profile, themes } from "@/content/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = `${profile.name}. ${profile.line}`;

export default function OpengraphImage() {
  const { bg, fg, b } = themes.night;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: bg, color: fg, padding: 72 }}>
        <div style={{ display: "flex", fontSize: 190, fontWeight: 900, letterSpacing: -9, lineHeight: 0.9, color: b }}>{profile.name}</div>
        <div style={{ display: "flex", fontSize: 46, lineHeight: 1.2, maxWidth: 950 }}>{profile.line}</div>
      </div>
    ),
    size,
  );
}

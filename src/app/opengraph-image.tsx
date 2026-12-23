import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const alt = "OnlineWorks. Be the business they find first.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const block = (left: number, w: number, h: number) => (
  <div style={{ position: "absolute", bottom: 60, left, width: w, height: h, background: "#1b3052" }} />
);

export default function Image() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", background: "linear-gradient(#050917, #17396e)", color: "#f4f6fa" }}>
      <div style={{ position: "absolute", top: 54, left: 64, fontSize: 30, display: "flex" }}>{site.name}</div>
      <div style={{ position: "absolute", top: 128, left: 64, fontSize: 92, letterSpacing: -4, lineHeight: 1.02, display: "flex", flexDirection: "column" }}>
        <span>Be the business</span>
        <span>they find first.</span>
      </div>
      {block(60, 130, 170)}
      {block(200, 180, 110)}
      {block(400, 150, 200)}
      {block(1000, 150, 210)}
      <div style={{ position: "absolute", bottom: 60, left: 620, width: 340, height: 230, background: "#f1f4f9", display: "flex" }}>
        <div style={{ position: "absolute", top: 22, left: 30, width: 280, height: 52, borderRadius: 10, background: "#101b30", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28 }}>Your business</div>
        <div style={{ position: "absolute", left: 30, top: 104, width: 150, height: 90, background: "#ffd894" }} />
        <div style={{ position: "absolute", left: 220, top: 104, width: 80, height: 126, background: "#ffe6b8" }} />
      </div>
      <div style={{ position: "absolute", bottom: 0, left: 0, width: 1200, height: 60, background: "#0a1224" }} />
    </div>,
    size,
  );
}

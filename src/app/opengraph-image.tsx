import { ImageResponse } from "next/og";
import { profile } from "@/data/portfolio";

export const alt = `${profile.name} — ${profile.role}`;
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
          padding: "80px",
          background: "#f4efe6",
          color: "#17140f",
          fontFamily: "serif",
          borderBottom: "24px solid #b4532a",
        }}
      >
        <div style={{ display: "flex", fontSize: 26, color: "#b4532a", letterSpacing: 6, fontFamily: "monospace" }}>
          PORTFOLIO
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 110, fontWeight: 400, letterSpacing: -3 }}>{profile.name}</div>
          <div style={{ fontSize: 38, color: "#3d372e", marginTop: 16, fontFamily: "sans-serif" }}>
            {`${profile.role} · .NET · Angular · React · Azure`}
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 24, color: "#6b6357", fontFamily: "monospace" }}>{profile.location}</div>
      </div>
    ),
    size,
  );
}

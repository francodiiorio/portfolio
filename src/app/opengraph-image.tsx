import { ImageResponse } from "next/og";
import { profile } from "@/data/portfolio";

export const alt = `${profile.name}, ${profile.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#ffffff", color: "#161314" }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: 840, padding: 72 }}>
          <div style={{ display: "flex", fontSize: 28, color: "#6f686b" }}>{profile.location}</div>
          <div style={{ display: "flex", flexDirection: "column", fontSize: 84, letterSpacing: -3, lineHeight: 1.04 }}>
            <div style={{ display: "flex" }}>{profile.name}</div>
            <div style={{ display: "flex", color: "#6f686b" }}>{profile.role}</div>
          </div>
          <div style={{ display: "flex", fontSize: 32 }}>.NET, Angular, React y Azure</div>
        </div>
        <div style={{ display: "flex", flex: 1, background: "#5a1827" }} />
      </div>
    ),
    size,
  );
}

import { ImageResponse } from "next/og";
import { profile } from "@/data/portfolio";

export const alt = `${profile.name} — ${profile.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Hoja de cuaderno: renglones azules y margen rojo.
const rules = Array.from({ length: 19 }, (_, index) => index);

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          background: "#faf7f0",
          color: "#181b26",
          fontFamily: "sans-serif",
        }}
      >
        {rules.map((index) => (
          <div
            key={index}
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: 32 + index * 32,
              height: 2,
              background: "rgba(36, 68, 170, 0.12)",
            }}
          />
        ))}
        <div style={{ position: "absolute", top: 0, bottom: 0, left: 96, width: 4, background: "rgba(222, 96, 88, 0.6)" }} />
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            paddingLeft: 150,
            paddingRight: 80,
          }}
        >
          <div style={{ display: "flex", fontSize: 40, color: "#2444aa", fontStyle: "italic" }}>¡hola! soy</div>
          <div style={{ display: "flex", fontSize: 120, fontWeight: 800, letterSpacing: -5, lineHeight: 1 }}>
            {profile.name}
          </div>
          <div style={{ display: "flex", marginTop: 8, width: 560, height: 8, borderRadius: 8, background: "#de6058" }} />
          <div style={{ display: "flex", fontSize: 38, color: "#3a3e4c", marginTop: 36 }}>
            {`${profile.role} · .NET · Angular · React · Azure`}
          </div>
        </div>
      </div>
    ),
    size,
  );
}

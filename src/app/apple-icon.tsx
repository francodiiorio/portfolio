import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#5a1827" }}>
        <svg width="180" height="180" viewBox="0 0 64 64">
          <path d="M21 16h25v7H29v8h14v7H29v11h-8z" fill="#fff" />
        </svg>
      </div>
    ),
    size,
  );
}

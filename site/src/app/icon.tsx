import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

/** Icono de la pestaña: el mismo dibujo del logotipo. */
export default function Icon() {
  return new ImageResponse(
    (
      <div style={{ width: 64, height: 64, display: "flex", background: "#1d1b18", borderRadius: 14, alignItems: "center", justifyContent: "center" }}>
        <svg width="40" height="38" viewBox="300 300 512 480"><rect x="300" y="300" width="420" height="96" fill="#fbf8f2" /><rect x="420" y="300" width="100" height="480" fill="#fbf8f2" /><path d="M560 396 h80 a192 192 0 0 1 0 384 h-80 v-96 h80 a96 96 0 0 0 0 -192 h-80 z" fill="#d9531e" /></svg>
      </div>
    ),
    size,
  );
}

import { ImageResponse } from "next/og"

export const size = { width: 32, height: 32 }
export const contentType = "image/png"

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          fontSize: 16,
          fontWeight: 700,
          width: 32,
          height: 32,
          background: "#18181b",
          borderRadius: 7,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "white",
          letterSpacing: "-0.5px",
          fontFamily: "sans-serif",
        }}
      >
        CD
      </div>
    ),
    { ...size },
  )
}

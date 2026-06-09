import { ImageResponse } from "next/og"

export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

const STATS = [
  { value: "28+", label: "Colleges" },
  { value: "100+", label: "Courses" },
  { value: "4.3 / 5", label: "Avg Rating" },
]

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: 1200,
          height: 630,
          backgroundColor: "#09090b",
          display: "flex",
          flexDirection: "column",
          padding: "72px 80px",
          fontFamily: "sans-serif",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Decorative grid — right half */}
        <div
          style={{
            position: "absolute",
            top: 0,
            right: 0,
            width: 560,
            height: 630,
            backgroundImage:
              "linear-gradient(#27272a 1px, transparent 1px), linear-gradient(to right, #27272a 1px, transparent 1px)",
            backgroundSize: "56px 56px",
            maskImage:
              "linear-gradient(to left, rgba(0,0,0,0.35) 0%, transparent 100%)",
            WebkitMaskImage:
              "linear-gradient(to left, rgba(0,0,0,0.35) 0%, transparent 100%)",
            display: "flex",
          }}
        />

        {/* Brand */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
            marginBottom: 52,
          }}
        >
          <div
            style={{
              width: 46,
              height: 46,
              backgroundColor: "#fafafa",
              borderRadius: 10,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: 800,
              fontSize: 17,
              color: "#09090b",
              letterSpacing: "-0.5px",
            }}
          >
            CD
          </div>
          <span
            style={{
              color: "#a1a1aa",
              fontSize: 19,
              fontWeight: 500,
              letterSpacing: "-0.2px",
            }}
          >
            College Discovery Platform
          </span>
        </div>

        {/* Headline */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            marginBottom: 20,
          }}
        >
          <span
            style={{
              fontSize: 76,
              fontWeight: 800,
              color: "#fafafa",
              lineHeight: 1.0,
              letterSpacing: "-3px",
            }}
          >
            Find Your
          </span>
          <span
            style={{
              fontSize: 76,
              fontWeight: 800,
              color: "#71717a",
              lineHeight: 1.1,
              letterSpacing: "-3px",
            }}
          >
            Perfect College
          </span>
        </div>

        {/* Tagline */}
        <p
          style={{
            fontSize: 21,
            color: "#52525b",
            margin: 0,
            marginBottom: 52,
            letterSpacing: "-0.2px",
          }}
        >
          Discover · Compare · Save · Predict
        </p>

        {/* Stat cards */}
        <div style={{ display: "flex", gap: 14 }}>
          {STATS.map((stat) => (
            <div
              key={stat.label}
              style={{
                display: "flex",
                flexDirection: "column",
                backgroundColor: "#18181b",
                border: "1px solid #27272a",
                borderRadius: 12,
                padding: "18px 26px",
                gap: 5,
              }}
            >
              <span
                style={{
                  fontSize: 30,
                  fontWeight: 700,
                  color: "#fafafa",
                  lineHeight: 1,
                  letterSpacing: "-0.5px",
                }}
              >
                {stat.value}
              </span>
              <span style={{ fontSize: 13, color: "#71717a" }}>
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size },
  )
}

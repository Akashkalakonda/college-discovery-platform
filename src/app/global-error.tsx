"use client"

import { useEffect } from "react"
import Link from "next/link"

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: "100dvh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "system-ui, sans-serif",
          backgroundColor: "#09090b",
          color: "#fafafa",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "12px",
            padding: "24px",
            textAlign: "center",
            maxWidth: "400px",
          }}
        >
          <p
            style={{ fontSize: "13px", color: "#71717a", margin: 0 }}
          >
            Error
          </p>
          <h1
            style={{
              fontSize: "22px",
              fontWeight: 600,
              margin: 0,
              letterSpacing: "-0.3px",
            }}
          >
            Something went wrong
          </h1>
          <p
            style={{
              fontSize: "14px",
              color: "#a1a1aa",
              margin: 0,
              lineHeight: 1.6,
            }}
          >
            A critical error occurred. Please try reloading the page.
          </p>
          <div style={{ display: "flex", gap: "10px", marginTop: "4px" }}>
            <button
              onClick={reset}
              style={{
                padding: "6px 14px",
                fontSize: "13px",
                fontWeight: 500,
                borderRadius: "6px",
                border: "none",
                backgroundColor: "#fafafa",
                color: "#09090b",
                cursor: "pointer",
              }}
            >
              Try again
            </button>
            <Link
              href="/"
              style={{
                padding: "6px 14px",
                fontSize: "13px",
                fontWeight: 500,
                borderRadius: "6px",
                border: "1px solid #27272a",
                backgroundColor: "transparent",
                color: "#fafafa",
                textDecoration: "none",
                cursor: "pointer",
              }}
            >
              Go home
            </Link>
          </div>
        </div>
      </body>
    </html>
  )
}

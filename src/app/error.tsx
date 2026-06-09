"use client"

import { useEffect } from "react"
import Link from "next/link"

import { buttonVariants } from "@/components/ui/button"

export default function RootError({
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
    <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col items-center justify-center gap-3 px-6 py-24 text-center">
      <p className="text-muted-foreground text-sm font-medium">Error</p>
      <h1 className="text-2xl font-semibold tracking-tight">
        Something went wrong
      </h1>
      <p className="text-muted-foreground max-w-sm text-sm">
        An unexpected error occurred. Please try again.
      </p>
      <div className="mt-1 flex gap-3">
        <button onClick={reset} className={buttonVariants({ size: "sm" })}>
          Try again
        </button>
        <Link
          href="/"
          className={buttonVariants({ variant: "outline", size: "sm" })}
        >
          Go home
        </Link>
      </div>
    </main>
  )
}

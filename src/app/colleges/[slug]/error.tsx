"use client"

import { useEffect } from "react"

import { Button } from "@/components/ui/button"

type CollegeDetailErrorProps = {
  error: Error & { digest?: string }
  reset: () => void
}

export default function CollegeDetailError({
  error,
  reset,
}: CollegeDetailErrorProps) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col items-center justify-center gap-3 px-6 py-12 text-center">
      <h1 className="text-xl font-semibold tracking-tight">
        Couldn&apos;t load this college
      </h1>
      <p className="text-muted-foreground max-w-sm text-sm">
        Something went wrong while fetching the college details. Please try
        again.
      </p>
      <Button variant="outline" size="sm" onClick={reset}>
        Try again
      </Button>
    </main>
  )
}

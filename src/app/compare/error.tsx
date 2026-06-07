"use client"

import { useEffect } from "react"

import { Button } from "@/components/ui/button"

type CompareErrorProps = {
  error: Error & { digest?: string }
  reset: () => void
}

export default function CompareError({ error, reset }: CompareErrorProps) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col items-center justify-center gap-3 px-6 py-12 text-center">
      <h1 className="text-xl font-semibold tracking-tight">
        Couldn&apos;t load comparison
      </h1>
      <p className="text-muted-foreground max-w-sm text-sm">
        Something went wrong while loading the college comparison. Please try
        again.
      </p>
      <Button variant="outline" size="sm" onClick={reset}>
        Try again
      </Button>
    </main>
  )
}

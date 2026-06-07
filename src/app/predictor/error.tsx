"use client"

import { useEffect } from "react"
import { AlertTriangleIcon } from "lucide-react"

import { Button } from "@/components/ui/button"

export default function PredictorError({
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
    <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-12">
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <AlertTriangleIcon className="text-muted-foreground size-12" />
        <h2 className="mt-4 text-xl font-semibold">Something went wrong</h2>
        <p className="text-muted-foreground mt-2 text-sm">
          Unable to load predictor results. Please try again.
        </p>
        <Button variant="outline" size="sm" onClick={reset} className="mt-6">
          Try again
        </Button>
      </div>
    </main>
  )
}

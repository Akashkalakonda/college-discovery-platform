import Link from "next/link"
import type { Metadata } from "next"

import { buttonVariants } from "@/components/ui/button"

export const metadata: Metadata = {
  title: "Page Not Found",
}

export default function NotFound() {
  return (
    <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col items-center justify-center gap-3 px-6 py-24 text-center">
      <p className="text-muted-foreground text-sm font-medium">404</p>
      <h1 className="text-2xl font-semibold tracking-tight">Page not found</h1>
      <p className="text-muted-foreground max-w-sm text-sm">
        The page you&apos;re looking for doesn&apos;t exist or may have been
        moved.
      </p>
      <div className="mt-1 flex gap-3">
        <Link
          href="/"
          className={buttonVariants({ variant: "outline", size: "sm" })}
        >
          Go home
        </Link>
        <Link href="/colleges" className={buttonVariants({ size: "sm" })}>
          Browse colleges
        </Link>
      </div>
    </main>
  )
}

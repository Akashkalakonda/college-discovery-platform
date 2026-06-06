import Link from "next/link"

import { buttonVariants } from "@/components/ui/button"

export default function CollegeNotFound() {
  return (
    <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col items-center justify-center gap-3 px-6 py-12 text-center">
      <h1 className="text-xl font-semibold tracking-tight">
        College not found
      </h1>
      <p className="text-muted-foreground max-w-sm text-sm">
        This college doesn&apos;t exist or may have been removed.
      </p>
      <Link
        href="/colleges"
        className={buttonVariants({ variant: "outline", size: "sm" })}
      >
        Browse all colleges
      </Link>
    </main>
  )
}

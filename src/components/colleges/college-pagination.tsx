import Link from "next/link"

import { Button, buttonVariants } from "@/components/ui/button"

export type SearchParams = Record<string, string | string[] | undefined>

type CollegePaginationProps = {
  currentPage: number
  totalPages: number
  searchParams: SearchParams
}

export function buildPageHref(searchParams: SearchParams, page: number) {
  const params = new URLSearchParams()

  for (const [key, value] of Object.entries(searchParams)) {
    if (key === "page" || value === undefined) continue
    if (Array.isArray(value)) {
      value.forEach((entry) => params.append(key, entry))
    } else {
      params.set(key, value)
    }
  }

  if (page > 1) {
    params.set("page", String(page))
  }

  const query = params.toString()
  return query ? `/colleges?${query}` : "/colleges"
}

export function CollegePagination({
  currentPage,
  totalPages,
  searchParams,
}: CollegePaginationProps) {
  if (totalPages <= 1) return null

  const hasPrevious = currentPage > 1
  const hasNext = currentPage < totalPages

  return (
    <nav
      aria-label="Pagination"
      className="mt-10 flex items-center justify-between gap-4"
    >
      {hasPrevious ? (
        <Link
          href={buildPageHref(searchParams, currentPage - 1)}
          aria-label="Previous page"
          className={buttonVariants({ variant: "outline", size: "sm" })}
        >
          Previous
        </Link>
      ) : (
        <Button variant="outline" size="sm" disabled aria-label="Previous page">
          Previous
        </Button>
      )}

      <p className="text-muted-foreground text-sm">
        Page {currentPage} of {totalPages}
      </p>

      {hasNext ? (
        <Link
          href={buildPageHref(searchParams, currentPage + 1)}
          aria-label="Next page"
          className={buttonVariants({ variant: "outline", size: "sm" })}
        >
          Next
        </Link>
      ) : (
        <Button variant="outline" size="sm" disabled aria-label="Next page">
          Next
        </Button>
      )}
    </nav>
  )
}

import Link from "next/link"
import type { Metadata } from "next"

import { auth } from "@/auth"
import { collegeListSearchParamsSchema } from "@/lib/validations"
import { getCollegeListPage, getCollegeStates } from "@/server/colleges/queries"
import { getSavedCollegeIds } from "@/server/saved/queries"
import { Button } from "@/components/ui/button"
import { CollegeFilterBar } from "@/components/colleges/college-filter-bar"
import { CollegeGrid } from "@/components/colleges/college-grid"
import { CollegePagination } from "@/components/colleges/college-pagination"
import type { SearchParams } from "@/components/colleges/college-pagination"

export const metadata: Metadata = {
  title: "Colleges | College Discovery Platform",
  description: "Browse colleges on the College Discovery Platform.",
}

type CollegesPageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>
}

function buildClearCompareHref(searchParams: SearchParams): string {
  const params = new URLSearchParams()
  for (const [key, value] of Object.entries(searchParams)) {
    if (key === "compare" || value === undefined) continue
    if (Array.isArray(value)) value.forEach((v) => params.append(key, v))
    else params.set(key, value)
  }
  const qs = params.toString()
  return qs ? `/colleges?${qs}` : "/colleges"
}

export default async function CollegesPage({
  searchParams,
}: CollegesPageProps) {
  const rawSearchParams = await searchParams
  const { compare: compareIds, ...listFilters } =
    collegeListSearchParamsSchema.parse(rawSearchParams)

  const [{ colleges, currentPage, totalPages, totalCount }, states, session] =
    await Promise.all([
      getCollegeListPage(listFilters),
      getCollegeStates(),
      auth(),
    ])

  const userId = session?.user?.id ?? null
  const savedIds = userId ? await getSavedCollegeIds(userId) : new Set<number>()

  const hasActiveFilters = Boolean(
    listFilters.q ||
    listFilters.state ||
    listFilters.ratingMin !== undefined ||
    listFilters.feesMin !== undefined ||
    listFilters.feesMax !== undefined ||
    listFilters.sort
  )

  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-12">
      <div className="mb-8">
        <p className="text-muted-foreground text-sm font-medium">Explore</p>
        <h1 className="mt-1 text-3xl font-semibold tracking-tight">Colleges</h1>
      </div>

      <CollegeFilterBar states={states} />

      {compareIds.length > 0 && (
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-lg border px-4 py-3">
          <p className="text-sm">
            <span className="font-medium">
              {compareIds.length}{" "}
              {compareIds.length === 1 ? "college" : "colleges"}
            </span>{" "}
            selected for comparison
            {compareIds.length < 2 && (
              <span className="text-muted-foreground">
                {" "}
                — select {2 - compareIds.length} more to compare
              </span>
            )}
          </p>
          <div className="flex items-center gap-2">
            {compareIds.length >= 2 && (
              <Button
                variant="default"
                size="sm"
                render={<Link href={`/compare?ids=${compareIds.join(",")}`} />}
              >
                View Comparison
              </Button>
            )}
            <Button
              variant="outline"
              size="sm"
              render={<Link href={buildClearCompareHref(rawSearchParams)} />}
            >
              Clear
            </Button>
          </div>
        </div>
      )}

      {(totalCount > 0 || hasActiveFilters) && (
        <p className="text-muted-foreground mt-6 text-sm">
          {totalCount === 0
            ? "No colleges match your search"
            : `${totalCount} ${totalCount === 1 ? "college" : "colleges"} found`}
        </p>
      )}

      <div className="mt-4">
        <CollegeGrid
          colleges={colleges}
          currentPage={currentPage}
          totalCount={totalCount}
          hasActiveFilters={hasActiveFilters}
          searchParams={rawSearchParams}
          savedIds={savedIds}
          userId={userId}
          compareIds={compareIds}
        />
      </div>

      <CollegePagination
        currentPage={currentPage}
        totalPages={totalPages}
        searchParams={rawSearchParams}
      />
    </main>
  )
}

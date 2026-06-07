import type { Metadata } from "next"

import { auth } from "@/auth"
import { collegeListSearchParamsSchema } from "@/lib/validations"
import { getCollegeListPage, getCollegeStates } from "@/server/colleges/queries"
import { getSavedCollegeIds } from "@/server/saved/queries"
import { CollegeFilterBar } from "@/components/colleges/college-filter-bar"
import { CollegeGrid } from "@/components/colleges/college-grid"
import { CollegePagination } from "@/components/colleges/college-pagination"

export const metadata: Metadata = {
  title: "Colleges | College Discovery Platform",
  description: "Browse colleges on the College Discovery Platform.",
}

type CollegesPageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>
}

export default async function CollegesPage({
  searchParams,
}: CollegesPageProps) {
  const rawSearchParams = await searchParams
  const params = collegeListSearchParamsSchema.parse(rawSearchParams)

  const [{ colleges, currentPage, totalPages, totalCount }, states, session] =
    await Promise.all([getCollegeListPage(params), getCollegeStates(), auth()])

  const userId = session?.user?.id ?? null
  const savedIds = userId ? await getSavedCollegeIds(userId) : new Set<number>()

  const hasActiveFilters = Boolean(
    params.q ||
    params.state ||
    params.ratingMin !== undefined ||
    params.feesMin !== undefined ||
    params.feesMax !== undefined ||
    params.sort
  )

  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-12">
      <div className="mb-8">
        <p className="text-muted-foreground text-sm font-medium">Explore</p>
        <h1 className="mt-1 text-3xl font-semibold tracking-tight">Colleges</h1>
      </div>

      <CollegeFilterBar states={states} />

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

import type { Metadata } from "next"

import { collegeListSearchParamsSchema } from "@/lib/validations"
import { getCollegeListPage } from "@/server/colleges/queries"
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
  const { page } = collegeListSearchParamsSchema.parse(rawSearchParams)

  const { colleges, currentPage, totalPages, totalCount } =
    await getCollegeListPage(page)

  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-12">
      <div className="mb-8">
        <p className="text-muted-foreground text-sm font-medium">Explore</p>
        <h1 className="mt-1 text-3xl font-semibold tracking-tight">Colleges</h1>
        <p className="text-muted-foreground mt-2 text-sm">
          {totalCount} {totalCount === 1 ? "college" : "colleges"} found
        </p>
      </div>

      <CollegeGrid
        colleges={colleges}
        currentPage={currentPage}
        totalCount={totalCount}
      />

      <CollegePagination
        currentPage={currentPage}
        totalPages={totalPages}
        searchParams={rawSearchParams}
      />
    </main>
  )
}

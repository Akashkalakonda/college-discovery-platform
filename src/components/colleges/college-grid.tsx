import Link from "next/link"
import type { College } from "@prisma/client"

import { Button } from "@/components/ui/button"
import {
  buildPageHref,
  type SearchParams,
} from "@/components/colleges/college-pagination"
import { CollegeCard } from "@/components/colleges/college-card"
import { EmptyState } from "@/components/colleges/empty-state"
import { SaveButton } from "@/components/saved/save-button"
import { CompareButton } from "@/components/compare/compare-button"

// Includes "compare" so it is preserved in the ?from= back-link
const LIST_PARAM_KEYS = new Set([
  "page",
  "q",
  "state",
  "ratingMin",
  "feesMin",
  "feesMax",
  "sort",
  "compare",
])

function buildListQueryString(searchParams: SearchParams): string {
  const params = new URLSearchParams()
  for (const [key, value] of Object.entries(searchParams)) {
    if (!LIST_PARAM_KEYS.has(key) || value === undefined) continue
    if (Array.isArray(value)) {
      value.forEach((v) => params.append(key, v))
    } else {
      params.set(key, value)
    }
  }
  return params.toString()
}

function buildCompareToggleHref(
  searchParams: SearchParams,
  compareIds: number[],
  collegeId: number
): string | null {
  const isInCompare = compareIds.includes(collegeId)
  if (!isInCompare && compareIds.length >= 3) return null

  const newIds = isInCompare
    ? compareIds.filter((id) => id !== collegeId)
    : [...compareIds, collegeId]

  const params = new URLSearchParams()
  for (const [key, value] of Object.entries(searchParams)) {
    if (key === "compare" || value === undefined) continue
    if (Array.isArray(value)) value.forEach((v) => params.append(key, v))
    else params.set(key, value)
  }

  if (newIds.length > 0) params.set("compare", newIds.join(","))

  const qs = params.toString()
  return qs ? `/colleges?${qs}` : "/colleges"
}

type CollegeGridProps = {
  colleges: College[]
  currentPage: number
  totalCount: number
  hasActiveFilters: boolean
  searchParams: SearchParams
  savedIds?: Set<number>
  userId?: string | null
  compareIds?: number[]
}

export function CollegeGrid({
  colleges,
  currentPage,
  totalCount,
  hasActiveFilters,
  searchParams,
  savedIds,
  userId,
  compareIds = [],
}: CollegeGridProps) {
  if (colleges.length === 0) {
    if (totalCount === 0) {
      if (hasActiveFilters) {
        return (
          <EmptyState
            title="No colleges match your search"
            description="Try a different name, or adjust your filters to see more results."
            action={
              <Button
                variant="outline"
                size="sm"
                render={<Link href="/colleges" />}
              >
                Clear filters
              </Button>
            }
          />
        )
      }

      return (
        <EmptyState
          title="No colleges yet"
          description="Check back soon — colleges will appear here once they've been added."
        />
      )
    }

    return (
      <EmptyState
        title={`Page ${currentPage} is empty`}
        description="That page is past the end of the list. Head back to the first page to keep browsing."
        action={
          <Button
            variant="outline"
            size="sm"
            render={<Link href={buildPageHref(searchParams, 1)} />}
          >
            Back to page 1
          </Button>
        }
      />
    )
  }

  const listQuery = buildListQueryString(searchParams)

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {colleges.map((college) => {
        const compareHref = buildCompareToggleHref(
          searchParams,
          compareIds,
          college.id
        )
        const isInCompare = compareIds.includes(college.id)

        return (
          <CollegeCard
            key={college.id}
            college={college}
            listQuery={listQuery}
            actions={
              <div className="flex flex-col gap-1">
                <SaveButton
                  collegeId={college.id}
                  isSaved={savedIds?.has(college.id) ?? false}
                  userId={userId ?? null}
                />
                <CompareButton href={compareHref} isActive={isInCompare} />
              </div>
            }
          />
        )
      })}
    </div>
  )
}

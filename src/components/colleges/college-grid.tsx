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

const LIST_PARAM_KEYS = new Set([
  "page",
  "q",
  "state",
  "ratingMin",
  "feesMin",
  "feesMax",
  "sort",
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

type CollegeGridProps = {
  colleges: College[]
  currentPage: number
  totalCount: number
  hasActiveFilters: boolean
  searchParams: SearchParams
  savedIds?: Set<number>
  userId?: string | null
}

export function CollegeGrid({
  colleges,
  currentPage,
  totalCount,
  hasActiveFilters,
  searchParams,
  savedIds,
  userId,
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
      {colleges.map((college) => (
        <CollegeCard
          key={college.id}
          college={college}
          listQuery={listQuery}
          actions={
            <SaveButton
              collegeId={college.id}
              isSaved={savedIds?.has(college.id) ?? false}
              userId={userId ?? null}
            />
          }
        />
      ))}
    </div>
  )
}

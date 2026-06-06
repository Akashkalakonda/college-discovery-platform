import Link from "next/link"
import type { College } from "@prisma/client"

import { Button } from "@/components/ui/button"
import { CollegeCard } from "@/components/colleges/college-card"
import { EmptyState } from "@/components/colleges/empty-state"

type CollegeGridProps = {
  colleges: College[]
  currentPage: number
  totalCount: number
}

export function CollegeGrid({
  colleges,
  currentPage,
  totalCount,
}: CollegeGridProps) {
  if (colleges.length === 0) {
    if (totalCount === 0) {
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
            render={<Link href="/colleges" />}
          >
            Back to page 1
          </Button>
        }
      />
    )
  }

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {colleges.map((college) => (
        <CollegeCard key={college.id} college={college} />
      ))}
    </div>
  )
}

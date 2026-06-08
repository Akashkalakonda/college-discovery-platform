import Link from "next/link"
import { ArrowLeftIcon } from "lucide-react"
import type { Metadata } from "next"

import {
  getCollegesForCompare,
  getComparableColleges,
} from "@/server/compare/queries"
import { ComparisonTable } from "@/components/compare/comparison-table"
import { CompareButton } from "@/components/compare/compare-button"
import { CollegeCard } from "@/components/colleges/college-card"
import { EmptyState } from "@/components/colleges/empty-state"
import { Separator } from "@/components/ui/separator"
import { buttonVariants } from "@/components/ui/button"

export const metadata: Metadata = {
  title: "Compare Colleges",
  description:
    "Compare up to 3 colleges side-by-side on fees, rating, courses, and placement rate.",
}

type ComparePageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>
}

function parseIds(raw: string | string[] | undefined): number[] {
  const str = Array.isArray(raw) ? raw[0] : raw
  if (!str) return []
  return [
    ...new Set(
      str
        .split(",")
        .map((s) => parseInt(s.trim(), 10))
        .filter((n) => Number.isInteger(n) && n > 0)
    ),
  ].slice(0, 3)
}

export default async function ComparePage({ searchParams }: ComparePageProps) {
  const { ids } = await searchParams
  const requestedIds = parseIds(ids)

  const fetched = await getCollegesForCompare(requestedIds)

  // Preserve URL order, drop IDs that don't exist in the database
  const colleges = requestedIds.flatMap((id) => {
    const found = fetched.find((c) => c.id === id)
    return found ? [found] : []
  })

  const currentIds = colleges.map((c) => c.id)
  const canAddMore = colleges.length < 3

  const availableColleges = canAddMore
    ? await getComparableColleges(currentIds)
    : []

  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-12">
      <div className="mb-8">
        <Link
          href="/colleges"
          className={buttonVariants({ variant: "ghost", size: "sm" })}
        >
          <ArrowLeftIcon className="size-4" />
          Back to colleges
        </Link>
        <div className="mt-4">
          <p className="text-muted-foreground text-sm font-medium">Explore</p>
          <h1 className="mt-1 text-3xl font-semibold tracking-tight">
            Compare Colleges
          </h1>
          {colleges.length >= 2 && (
            <p className="text-muted-foreground mt-1 text-sm">
              Comparing {colleges.length} college{colleges.length !== 1 && "s"}
            </p>
          )}
        </div>
      </div>

      {colleges.length < 2 ? (
        <EmptyState
          title={
            colleges.length === 0
              ? "No colleges selected"
              : "One more college needed"
          }
          description={
            colleges.length === 0
              ? "Browse colleges and use the Compare button to build a side-by-side comparison."
              : "You have 1 college selected. Add at least one more to see the comparison."
          }
          action={
            <Link
              href="/colleges"
              className={buttonVariants({ variant: "outline", size: "sm" })}
            >
              Browse colleges
            </Link>
          }
        />
      ) : (
        <ComparisonTable colleges={colleges} currentIds={currentIds} />
      )}

      {canAddMore && colleges.length > 0 && availableColleges.length > 0 && (
        <>
          <Separator className="my-10" />
          <section>
            <div className="flex items-end justify-between gap-4">
              <div>
                <h2 className="text-xl font-semibold tracking-tight">
                  Add another college
                </h2>
                <p className="text-muted-foreground mt-1 text-sm">
                  Select up to {3 - colleges.length} more college
                  {3 - colleges.length !== 1 && "s"} to compare
                </p>
              </div>
              <Link
                href="/colleges"
                className={buttonVariants({ variant: "ghost", size: "sm" })}
              >
                Browse all
              </Link>
            </div>
            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {availableColleges.map((college) => (
                <CollegeCard
                  key={college.id}
                  college={college}
                  actions={
                    <CompareButton
                      href={`/compare?ids=${[...currentIds, college.id].join(",")}`}
                      isActive={false}
                    />
                  }
                />
              ))}
            </div>
          </section>
        </>
      )}
    </main>
  )
}

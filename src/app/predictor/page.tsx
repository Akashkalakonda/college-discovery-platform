import Link from "next/link"
import type { Metadata } from "next"
import { ArrowLeftIcon } from "lucide-react"

import { predictorSearchParamsSchema } from "@/lib/validations"
import { computeMatchScore } from "@/lib/predictor"
import { getCollegeStates } from "@/server/colleges/queries"
import { getPredictorResults } from "@/server/predictor/queries"
import { CollegeCard } from "@/components/colleges/college-card"
import { EmptyState } from "@/components/colleges/empty-state"
import { PredictorForm } from "@/components/predictor/predictor-form"
import { buttonVariants } from "@/components/ui/button"

export const metadata: Metadata = {
  title: "College Predictor | College Discovery Platform",
  description:
    "Find colleges that match your preferences with our rule-based recommendation system.",
}

type PredictorPageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>
}

export default async function PredictorPage({
  searchParams,
}: PredictorPageProps) {
  const raw = await searchParams
  const filters = predictorSearchParamsSchema.parse(raw)

  const hasFilters = Object.values(filters).some((v) => v !== undefined)

  const [states, results] = await Promise.all([
    getCollegeStates(),
    hasFilters ? getPredictorResults(filters) : Promise.resolve([]),
  ])

  const scored = results
    .map((college) => ({
      college,
      score: computeMatchScore(college, filters.budget),
    }))
    .sort((a, b) => b.score - a.score)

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
            College Predictor
          </h1>
          <p className="text-muted-foreground mt-1 text-sm">
            Tell us your preferences and we&apos;ll find the best matching
            colleges for you.
          </p>
        </div>
      </div>

      <PredictorForm
        key={`${filters.state ?? ""}-${filters.budget ?? ""}-${filters.rating ?? ""}-${filters.placement ?? ""}`}
        states={states}
        initialValues={filters}
      />

      {hasFilters && (
        <section className="mt-10">
          {scored.length === 0 ? (
            <EmptyState
              title="No colleges match your criteria"
              description="Try increasing your budget, lowering the minimum rating or placement threshold, or removing the state filter."
              action={
                <Link
                  href="/predictor"
                  className={buttonVariants({ variant: "outline", size: "sm" })}
                >
                  Reset filters
                </Link>
              }
            />
          ) : (
            <>
              <p className="text-muted-foreground text-sm">
                {scored.length} {scored.length === 1 ? "college" : "colleges"}{" "}
                match your criteria
              </p>
              <div className="mt-4 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {scored.map(({ college, score }) => (
                  <CollegeCard
                    key={college.id}
                    college={college}
                    matchScore={score}
                  />
                ))}
              </div>
              <p className="text-muted-foreground mt-6 text-xs">
                Match score: rating (40%) + placements (35%) + budget fit (25%)
              </p>
            </>
          )}
        </section>
      )}
    </main>
  )
}

import { notFound } from "next/navigation"
import type { Metadata } from "next"

import { auth } from "@/auth"
import { prisma } from "@/lib/prisma"
import { getCollegeBySlug, getRelatedColleges } from "@/server/colleges/queries"
import { getSavedCollegeIds } from "@/server/saved/queries"
import { Separator } from "@/components/ui/separator"
import { CollegeDetailHeader } from "@/components/colleges/college-detail-header"
import { CollegeCourseList } from "@/components/colleges/college-course-list"
import { CollegeReviewList } from "@/components/colleges/college-review-list"
import { CollegeCard } from "@/components/colleges/college-card"
import { SaveButton } from "@/components/saved/save-button"
import { CompareButton } from "@/components/compare/compare-button"

export const dynamicParams = false

export async function generateStaticParams() {
  const colleges = await prisma.college.findMany({
    select: { slug: true },
  })
  return colleges.map((c) => ({ slug: c.slug }))
}

type Props = {
  params: Promise<{ slug: string }>
  searchParams: Promise<Record<string, string | string[] | undefined>>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const college = await getCollegeBySlug(slug)
  if (!college) {
    return { title: "College not found" }
  }
  return {
    title: college.name,
    description: college.description,
    openGraph: {
      title: college.name,
      description: college.description,
    },
  }
}

const ALLOWED_LIST_PARAM_KEYS = new Set([
  "page",
  "q",
  "state",
  "ratingMin",
  "feesMin",
  "feesMax",
  "sort",
  "compare",
])

function buildBackHref(from: string | string[] | undefined): string {
  const raw = Array.isArray(from) ? from[0] : from
  if (!raw) return "/colleges"
  if (raw === "saved") return "/saved"
  const incoming = new URLSearchParams(raw)
  const clean = new URLSearchParams()
  for (const [key, value] of incoming) {
    if (ALLOWED_LIST_PARAM_KEYS.has(key)) clean.append(key, value)
  }
  const qs = clean.toString()
  return qs ? `/colleges?${qs}` : "/colleges"
}

export default async function CollegeDetailPage({
  params,
  searchParams,
}: Props) {
  const { slug } = await params
  const { from } = await searchParams

  const college = await getCollegeBySlug(slug)
  if (!college) notFound()

  const [relatedColleges, session] = await Promise.all([
    getRelatedColleges(slug, college.state),
    auth(),
  ])

  const userId = session?.user?.id ?? null
  const savedIds = userId ? await getSavedCollegeIds(userId) : new Set<number>()

  const backHref = buildBackHref(from)
  const backLabel = backHref === "/saved" ? "Back to saved" : "Back to results"

  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-12">
      <CollegeDetailHeader
        college={college}
        backHref={backHref}
        backLabel={backLabel}
        saveButton={
          <div className="flex items-center gap-2">
            <SaveButton
              collegeId={college.id}
              isSaved={savedIds.has(college.id)}
              userId={userId}
            />
            <CompareButton href={`/compare?ids=${college.id}`} />
          </div>
        }
      />

      <Separator className="my-10" />

      <CollegeCourseList courses={college.courses} />

      <Separator className="my-10" />

      <CollegeReviewList reviews={college.reviews} />

      {relatedColleges.length > 0 && (
        <>
          <Separator className="my-10" />
          <section>
            <h2 className="text-xl font-semibold tracking-tight">
              Related Colleges
            </h2>
            <p className="text-muted-foreground mt-1 text-sm">
              Other colleges in {college.state}
            </p>
            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {relatedColleges.map((related) => (
                <CollegeCard
                  key={related.id}
                  college={related}
                  actions={
                    <SaveButton
                      collegeId={related.id}
                      isSaved={savedIds.has(related.id)}
                      userId={userId}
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

import { Skeleton } from "@/components/ui/skeleton"

const SKELETON_CARD_COUNT = 9

export default function CollegesLoading() {
  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-12">
      <div className="mb-8">
        <Skeleton className="h-4 w-16" />
        <Skeleton className="mt-3 h-9 w-32" />
      </div>

      {/* Filter bar skeleton */}
      <div className="space-y-4 rounded-xl border p-4">
        <div className="flex gap-3">
          <Skeleton className="h-9 max-w-sm flex-1" />
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="flex flex-col gap-1.5">
              <Skeleton className="h-4 w-14" />
              <Skeleton className="h-9 w-full" />
            </div>
          ))}
        </div>
      </div>

      <Skeleton className="mt-6 h-4 w-32" />

      <div className="mt-4 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: SKELETON_CARD_COUNT }).map((_, index) => (
          <div key={index} className="ring-foreground/10 rounded-xl ring-1">
            <Skeleton className="aspect-video w-full rounded-b-none rounded-t-xl" />
            <div className="space-y-3 p-4">
              <Skeleton className="h-5 w-3/4" />
              <Skeleton className="h-4 w-1/2" />
              <div className="flex gap-2">
                <Skeleton className="h-5 w-16" />
                <Skeleton className="h-5 w-20" />
                <Skeleton className="h-5 w-24" />
              </div>
              <Skeleton className="h-4 w-full" />
            </div>
          </div>
        ))}
      </div>
    </main>
  )
}

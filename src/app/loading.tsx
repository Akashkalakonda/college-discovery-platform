import { Skeleton } from "@/components/ui/skeleton"

const SKELETON_CARD_COUNT = 3

export default function HomeLoading() {
  return (
    <main className="flex flex-1 flex-col">
      {/* Hero skeleton */}
      <section className="bg-muted/30 border-b px-6 py-20">
        <div className="mx-auto flex max-w-2xl flex-col items-center gap-4 text-center">
          <Skeleton className="h-12 w-2/3" />
          <Skeleton className="h-5 w-full max-w-md" />
          <Skeleton className="mt-4 h-10 w-full max-w-md" />
          <div className="flex gap-3">
            <Skeleton className="h-8 w-28" />
            <Skeleton className="h-8 w-28" />
          </div>
        </div>
      </section>

      {/* Stats skeleton */}
      <section className="px-6 py-14">
        <div className="mx-auto max-w-6xl">
          <div className="grid grid-cols-3 gap-6 text-center">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex flex-col items-center gap-2">
                <Skeleton className="h-10 w-16" />
                <Skeleton className="h-4 w-20" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured colleges skeleton */}
      <section className="px-6 py-16">
        <div className="mx-auto max-w-6xl">
          <div className="flex items-end justify-between">
            <div className="space-y-2">
              <Skeleton className="h-7 w-40" />
              <Skeleton className="h-4 w-52" />
            </div>
            <Skeleton className="h-8 w-16" />
          </div>
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: SKELETON_CARD_COUNT }).map((_, i) => (
              <div key={i} className="ring-foreground/10 rounded-xl ring-1">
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
        </div>
      </section>
    </main>
  )
}

import { Skeleton } from "@/components/ui/skeleton"

export default function CollegeDetailLoading() {
  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-12">
      <Skeleton className="h-8 w-32" />

      <Skeleton className="mt-6 aspect-video w-full rounded-xl" />

      <div className="mt-6 space-y-3">
        <Skeleton className="h-4 w-40" />
        <Skeleton className="h-9 w-2/3" />
        <div className="flex gap-2">
          <Skeleton className="h-5 w-16" />
          <Skeleton className="h-5 w-28" />
          <Skeleton className="h-5 w-24" />
        </div>
        <Skeleton className="h-4 w-full max-w-2xl" />
        <Skeleton className="h-4 w-4/5 max-w-2xl" />
      </div>

      <div className="bg-border my-10 h-px" />

      <Skeleton className="h-7 w-24" />
      <div className="mt-6 space-y-3">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="ring-foreground/10 flex items-center justify-between rounded-xl p-4 ring-1"
          >
            <div className="space-y-2">
              <Skeleton className="h-4 w-48" />
              <Skeleton className="h-3 w-20" />
            </div>
            <Skeleton className="h-5 w-24" />
          </div>
        ))}
      </div>

      <div className="bg-border my-10 h-px" />

      <Skeleton className="h-7 w-20" />
      <div className="mt-6 space-y-4">
        {[1, 2].map((i) => (
          <div key={i} className="ring-foreground/10 rounded-xl p-4 ring-1">
            <div className="flex gap-3">
              <Skeleton className="size-8 shrink-0 rounded-full" />
              <div className="flex-1 space-y-2">
                <Skeleton className="h-4 w-32" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-4/5" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </main>
  )
}

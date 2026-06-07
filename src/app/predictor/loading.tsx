import { Skeleton } from "@/components/ui/skeleton"

export default function PredictorLoading() {
  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-12">
      <Skeleton className="h-8 w-36" />
      <div className="mt-4 space-y-2">
        <Skeleton className="h-4 w-16" />
        <Skeleton className="h-9 w-52" />
        <Skeleton className="h-4 w-80" />
      </div>

      <Skeleton className="mt-8 h-36 w-full rounded-xl" />

      <div className="mt-10">
        <Skeleton className="h-4 w-40" />
        <div className="mt-4 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="ring-foreground/10 rounded-xl ring-1">
              <Skeleton className="aspect-video w-full rounded-t-xl rounded-b-none" />
              <div className="space-y-3 p-4">
                <Skeleton className="h-5 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
                <div className="flex gap-2">
                  <Skeleton className="h-5 w-20" />
                  <Skeleton className="h-5 w-20" />
                  <Skeleton className="h-5 w-24" />
                </div>
                <Skeleton className="h-8 w-full" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  )
}

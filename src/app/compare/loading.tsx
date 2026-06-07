import { Skeleton } from "@/components/ui/skeleton"

export default function CompareLoading() {
  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-12">
      <Skeleton className="h-8 w-36" />

      <div className="mt-4 space-y-2">
        <Skeleton className="h-4 w-16" />
        <Skeleton className="h-9 w-52" />
      </div>

      <div className="mt-8 overflow-hidden rounded-xl border">
        {/* Header row */}
        <div className="bg-muted/40 border-b p-4">
          <div className="flex gap-4">
            <Skeleton className="h-5 w-36 shrink-0" />
            <Skeleton className="h-5 flex-1" />
            <Skeleton className="h-5 flex-1" />
            <Skeleton className="h-5 flex-1" />
          </div>
        </div>
        {/* Data rows */}
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="flex gap-4 border-b p-4 last:border-0">
            <Skeleton className="h-4 w-36 shrink-0" />
            <Skeleton className="h-4 flex-1" />
            <Skeleton className="h-4 flex-1" />
            <Skeleton className="h-4 flex-1" />
          </div>
        ))}
      </div>
    </main>
  )
}

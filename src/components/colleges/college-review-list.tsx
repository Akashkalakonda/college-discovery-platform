import type { Review } from "@prisma/client"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { EmptyState } from "@/components/colleges/empty-state"

const dateFormatter = new Intl.DateTimeFormat("en-IN", {
  year: "numeric",
  month: "long",
})

function getInitials(name: string): string {
  const initials = name
    .split(" ")
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase()
  return initials || "?"
}

type CollegeReviewListProps = {
  reviews: Review[]
}

export function CollegeReviewList({ reviews }: CollegeReviewListProps) {
  return (
    <section>
      <h2 className="text-xl font-semibold tracking-tight">Reviews</h2>
      {reviews.length === 0 ? (
        <div className="mt-6">
          <EmptyState
            title="No reviews yet"
            description="Be the first to share your experience."
          />
        </div>
      ) : (
        <div className="mt-6 space-y-4">
          {reviews.map((review) => (
            <div
              key={review.id}
              className="ring-foreground/10 rounded-xl p-4 ring-1"
            >
              <div className="flex items-start gap-3">
                <Avatar>
                  <AvatarFallback>
                    {getInitials(review.userName)}
                  </AvatarFallback>
                </Avatar>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="text-sm font-medium">{review.userName}</p>
                    <Badge variant="secondary" className="text-xs">
                      ★ {review.rating.toFixed(1)}
                    </Badge>
                    <p className="text-muted-foreground text-xs">
                      {dateFormatter.format(review.createdAt)}
                    </p>
                  </div>
                  <p className="text-muted-foreground mt-2 text-sm leading-relaxed">
                    {review.comment}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  )
}

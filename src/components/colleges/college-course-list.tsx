import type { Course } from "@prisma/client"

import { Badge } from "@/components/ui/badge"
import { EmptyState } from "@/components/colleges/empty-state"

const feesFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
})

type CollegeCourseListProps = {
  courses: Course[]
}

export function CollegeCourseList({ courses }: CollegeCourseListProps) {
  return (
    <section>
      <h2 className="text-xl font-semibold tracking-tight">Courses</h2>
      {courses.length === 0 ? (
        <div className="mt-6">
          <EmptyState
            title="No courses listed yet"
            description="Course information will appear here once it has been added."
          />
        </div>
      ) : (
        <div className="mt-6 space-y-3">
          {courses.map((course) => (
            <div
              key={course.id}
              className="ring-foreground/10 flex flex-col gap-2 rounded-xl p-4 ring-1 sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <p className="text-sm font-medium">{course.name}</p>
                <p className="text-muted-foreground text-sm">
                  {course.duration}
                </p>
              </div>
              <Badge variant="outline" className="w-fit shrink-0">
                {feesFormatter.format(course.fees)}/yr
              </Badge>
            </div>
          ))}
        </div>
      )}
    </section>
  )
}

import Link from "next/link"
import { XIcon } from "lucide-react"
import type { ReactNode } from "react"

import type { CompareCollege } from "@/server/compare/queries"
import { Badge } from "@/components/ui/badge"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const feesFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
})

type Row = {
  label: string
  render: (college: CompareCollege) => ReactNode
}

const ROWS: Row[] = [
  {
    label: "Location",
    render: (c) => `${c.location}, ${c.state}`,
  },
  {
    label: "Rating",
    render: (c) => (
      <Badge variant="secondary">★ {c.rating.toFixed(1)} / 5.0</Badge>
    ),
  },
  {
    label: "Annual Fees",
    render: (c) => (
      <span className="font-medium">{feesFormatter.format(c.fees)} / yr</span>
    ),
  },
  {
    label: "Placement Rate",
    render: (c) => `${c.placements.toFixed(0)}%`,
  },
  {
    label: "Courses Offered",
    render: (c) =>
      c.courses.length > 0 ? (
        <ul className="space-y-0.5">
          {c.courses.map((course) => (
            <li key={course.id} className="text-sm">
              {course.name}
            </li>
          ))}
        </ul>
      ) : (
        <span className="text-muted-foreground text-sm">No courses listed</span>
      ),
  },
  {
    label: "Description",
    render: (c) => (
      <p className="text-muted-foreground text-sm leading-relaxed">
        {c.description}
      </p>
    ),
  },
]

function getRemoveHref(id: number, currentIds: number[]): string {
  const remaining = currentIds.filter((i) => i !== id)
  return remaining.length > 0
    ? `/compare?ids=${remaining.join(",")}`
    : "/compare"
}

type ComparisonTableProps = {
  colleges: CompareCollege[]
  currentIds: number[]
}

export function ComparisonTable({
  colleges,
  currentIds,
}: ComparisonTableProps) {
  return (
    <div className="overflow-x-auto rounded-xl border">
      <table className="w-full border-collapse">
        <thead>
          <tr className="border-b">
            <th className="bg-muted/40 w-36 shrink-0 p-4 text-left text-sm font-medium" />
            {colleges.map((college) => (
              <th
                key={college.id}
                className="min-w-[200px] p-4 text-left align-top"
              >
                <div className="flex items-start justify-between gap-2">
                  <Link
                    href={`/colleges/${college.slug}`}
                    className="text-sm leading-snug font-semibold hover:underline"
                  >
                    {college.name}
                  </Link>
                  <Link
                    href={getRemoveHref(college.id, currentIds)}
                    aria-label={`Remove ${college.name} from comparison`}
                    className={cn(
                      buttonVariants({ variant: "ghost", size: "icon-sm" }),
                      "text-muted-foreground hover:text-foreground shrink-0"
                    )}
                  >
                    <XIcon className="size-3.5" />
                  </Link>
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {ROWS.map(({ label, render }) => (
            <tr key={label} className="border-b last:border-0">
              <th
                scope="row"
                className="bg-muted/40 p-4 text-left text-sm font-medium text-nowrap"
              >
                {label}
              </th>
              {colleges.map((college) => (
                <td key={college.id} className="p-4 align-top text-sm">
                  {render(college)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

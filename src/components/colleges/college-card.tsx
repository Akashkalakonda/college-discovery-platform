import type { ReactNode } from "react"
import Image from "next/image"
import Link from "next/link"
import type { College } from "@prisma/client"

import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

const feesFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
})

type CollegeCardProps = {
  college: College
  listQuery?: string
  actions?: ReactNode
  matchScore?: number
}

export function CollegeCard({
  college,
  listQuery,
  actions,
  matchScore,
}: CollegeCardProps) {
  const href = listQuery
    ? `/colleges/${college.slug}?from=${encodeURIComponent(listQuery)}`
    : `/colleges/${college.slug}`

  return (
    <Card className="h-full transition-shadow hover:shadow-md">
      <div className="relative aspect-video w-full overflow-hidden">
        <Link
          href={href}
          tabIndex={-1}
          aria-hidden="true"
          className="block h-full w-full"
        >
          <Image
            src={college.imageUrl}
            alt={college.name}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-300 hover:scale-105"
          />
        </Link>
        {actions && (
          <div className="absolute top-2 right-2 z-10">{actions}</div>
        )}
      </div>
      <CardHeader>
        <CardTitle>
          <Link href={href} className="hover:underline">
            {college.name}
          </Link>
        </CardTitle>
        <CardDescription>
          {college.location}, {college.state}
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {matchScore !== undefined && (
            <Badge variant="default">{matchScore}% Match</Badge>
          )}
          <Badge variant="secondary">★ {college.rating.toFixed(1)}</Badge>
          <Badge variant="outline">
            {college.placements.toFixed(0)}% placed
          </Badge>
          <Badge variant="outline">
            {feesFormatter.format(college.fees)}/yr
          </Badge>
        </div>
        <p className="text-muted-foreground line-clamp-2 text-sm">
          {college.description}
        </p>
      </CardContent>
    </Card>
  )
}

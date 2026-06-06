import Image from "next/image"
import Link from "next/link"
import { ArrowLeftIcon } from "lucide-react"
import type { College } from "@prisma/client"

import { Badge } from "@/components/ui/badge"
import { buttonVariants } from "@/components/ui/button"

const feesFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
})

type CollegeDetailHeaderProps = {
  college: College
  backHref: string
}

export function CollegeDetailHeader({
  college,
  backHref,
}: CollegeDetailHeaderProps) {
  return (
    <div>
      <Link
        href={backHref}
        className={buttonVariants({ variant: "ghost", size: "sm" })}
      >
        <ArrowLeftIcon className="size-4" />
        Back to results
      </Link>

      <div className="relative mt-6 aspect-video w-full overflow-hidden rounded-xl">
        <Image
          src={college.imageUrl}
          alt={college.name}
          fill
          priority
          sizes="(min-width: 1200px) 1104px, calc(100vw - 3rem)"
          className="object-cover"
        />
      </div>

      <div className="mt-6">
        <p className="text-muted-foreground text-sm font-medium">
          {college.location}, {college.state}
        </p>
        <h1 className="mt-1 text-3xl font-semibold tracking-tight">
          {college.name}
        </h1>
        <div className="mt-3 flex flex-wrap gap-2">
          <Badge variant="secondary">★ {college.rating.toFixed(1)}</Badge>
          <Badge variant="outline">
            {college.placements.toFixed(0)}% placements
          </Badge>
          <Badge variant="outline">
            {feesFormatter.format(college.fees)}/yr
          </Badge>
        </div>
        <p className="text-muted-foreground mt-4 max-w-2xl text-sm leading-relaxed">
          {college.description}
        </p>
      </div>
    </div>
  )
}

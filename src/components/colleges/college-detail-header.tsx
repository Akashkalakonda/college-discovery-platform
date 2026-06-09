import type { ReactNode } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowLeftIcon, ExternalLinkIcon } from "lucide-react"
import type { College } from "@prisma/client"

import { Badge } from "@/components/ui/badge"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const feesFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
})

type CollegeDetailHeaderProps = {
  college: College
  backHref: string
  backLabel?: string
  saveButton?: ReactNode
}

export function CollegeDetailHeader({
  college,
  backHref,
  backLabel = "Back to results",
  saveButton,
}: CollegeDetailHeaderProps) {
  return (
    <div>
      <Link
        href={backHref}
        className={buttonVariants({ variant: "ghost", size: "sm" })}
      >
        <ArrowLeftIcon className="size-4" />
        {backLabel}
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
        <div className="mt-1 flex items-start justify-between gap-4">
          <h1 className="text-3xl font-semibold tracking-tight">
            {college.name}
          </h1>
          {saveButton && <div className="shrink-0 pt-1">{saveButton}</div>}
        </div>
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
        {college.website &&
          /^https?:\/\//.test(college.website) && (
            <a
              href={college.website}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                buttonVariants({ variant: "outline", size: "sm" }),
                "mt-4 w-fit",
              )}
            >
              Visit website
              <ExternalLinkIcon className="size-3.5" />
            </a>
          )}
      </div>
    </div>
  )
}

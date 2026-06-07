import Link from "next/link"
import { Columns2Icon } from "lucide-react"

import { cn } from "@/lib/utils"
import { buttonVariants } from "@/components/ui/button"

type CompareButtonProps = {
  href: string | null
  isActive?: boolean
}

export function CompareButton({ href, isActive = false }: CompareButtonProps) {
  const label = isActive ? "In Compare" : "Compare"

  if (!href) {
    return (
      <span
        className={cn(
          buttonVariants({ variant: "outline", size: "sm" }),
          "cursor-not-allowed opacity-50"
        )}
        title="Maximum 3 colleges can be compared at once"
      >
        <Columns2Icon className="size-4" />
        {label}
      </span>
    )
  }

  return (
    <Link
      href={href}
      className={buttonVariants({
        variant: isActive ? "secondary" : "outline",
        size: "sm",
      })}
    >
      <Columns2Icon className="size-4" />
      {label}
    </Link>
  )
}

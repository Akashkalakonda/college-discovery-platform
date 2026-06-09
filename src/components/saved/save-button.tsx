"use client"

import { useTransition } from "react"
import { usePathname, useRouter, useSearchParams } from "next/navigation"
import { BookmarkIcon, Loader2Icon } from "lucide-react"
import { toast } from "sonner"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { toggleSaveCollege } from "@/server/saved/actions"

type SaveButtonProps = {
  collegeId: number
  isSaved: boolean
  userId: string | null
}

export function SaveButton({ collegeId, isSaved, userId }: SaveButtonProps) {
  const [isPending, startTransition] = useTransition()
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  function handleClick() {
    if (!userId) {
      const qs = searchParams.toString()
      const callbackUrl = qs ? `${pathname}?${qs}` : pathname
      router.push(
        `/api/auth/signin?callbackUrl=${encodeURIComponent(callbackUrl)}`
      )
      return
    }

    startTransition(async () => {
      try {
        const result = await toggleSaveCollege(collegeId)
        router.refresh()
        if (result.isSaved) {
          toast.success("College saved", {
            action: {
              label: "View saved",
              onClick: () => router.push("/saved"),
            },
          })
        } else {
          toast("Removed from saved")
        }
      } catch {
        toast.error("Something went wrong. Please try again.")
      }
    })
  }

  return (
    <Button
      variant={isSaved ? "default" : "outline"}
      size="sm"
      onClick={handleClick}
      disabled={isPending}
      aria-label={isSaved ? "Remove from saved colleges" : "Save college"}
    >
      {isPending ? (
        <Loader2Icon className="size-4 animate-spin" />
      ) : (
        <BookmarkIcon className={cn("size-4", isSaved && "fill-current")} />
      )}
      {isPending ? "Saving…" : isSaved ? "Saved" : "Save"}
    </Button>
  )
}

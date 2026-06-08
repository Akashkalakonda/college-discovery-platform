import Link from "next/link"
import { redirect } from "next/navigation"
import type { Metadata } from "next"

import { auth } from "@/auth"
import { getSavedColleges } from "@/server/saved/queries"
import { CollegeCard } from "@/components/colleges/college-card"
import { EmptyState } from "@/components/colleges/empty-state"
import { SaveButton } from "@/components/saved/save-button"
import { Button } from "@/components/ui/button"

export const metadata: Metadata = {
  title: "Saved Colleges",
  description: "View and manage the colleges you've saved to your profile.",
  robots: { index: false },
}

export default async function SavedPage() {
  const session = await auth()
  const userId = session?.user?.id
  if (!userId) redirect("/api/auth/signin?callbackUrl=/saved")

  const savedColleges = await getSavedColleges(userId)

  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-12">
      <div className="mb-8">
        <p className="text-muted-foreground text-sm font-medium">
          Your account
        </p>
        <h1 className="mt-1 text-3xl font-semibold tracking-tight">
          My Saved Colleges
          {savedColleges.length > 0 && ` (${savedColleges.length})`}
        </h1>
      </div>

      {savedColleges.length === 0 ? (
        <EmptyState
          title="No saved colleges yet"
          description="Browse colleges and save the ones you're interested in to find them here."
          action={
            <Button
              variant="outline"
              size="sm"
              render={<Link href="/colleges" />}
            >
              Browse colleges
            </Button>
          }
        />
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {savedColleges.map(({ college }) => (
            <CollegeCard
              key={college.id}
              college={college}
              listQuery="saved"
              actions={
                <SaveButton
                  collegeId={college.id}
                  isSaved={true}
                  userId={userId}
                />
              }
            />
          ))}
        </div>
      )}
    </main>
  )
}

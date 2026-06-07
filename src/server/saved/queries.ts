import { cache } from "react"

import { prisma } from "@/lib/prisma"

export type SavedCollegeWithCollege = Awaited<
  ReturnType<typeof getSavedColleges>
>[number]

export const getSavedCollegeIds = cache(async (userId: string) => {
  const rows = await prisma.savedCollege.findMany({
    where: { userId },
    select: { collegeId: true },
  })
  return new Set(rows.map((r) => r.collegeId))
})

export const getSavedColleges = cache(async (userId: string) => {
  return prisma.savedCollege.findMany({
    where: { userId },
    include: { college: true },
    orderBy: { createdAt: "desc" },
  })
})

export const isCollegeSaved = cache(
  async (userId: string, collegeId: number) => {
    const row = await prisma.savedCollege.findUnique({
      where: { userId_collegeId: { userId, collegeId } },
      select: { id: true },
    })
    return !!row
  }
)

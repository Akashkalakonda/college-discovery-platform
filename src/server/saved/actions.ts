"use server"

import { revalidatePath } from "next/cache"
import { Prisma } from "@prisma/client"

import { auth } from "@/auth"
import { prisma } from "@/lib/prisma"

export async function toggleSaveCollege(
  collegeId: number
): Promise<{ isSaved: boolean }> {
  const session = await auth()
  if (!session?.user?.id) {
    throw new Error("Unauthorized")
  }

  const userId = session.user.id

  const existing = await prisma.savedCollege.findUnique({
    where: { userId_collegeId: { userId, collegeId } },
    select: { id: true },
  })

  if (existing) {
    try {
      await prisma.savedCollege.delete({
        where: { userId_collegeId: { userId, collegeId } },
      })
    } catch (e) {
      // P2025 = record not found — already deleted concurrently, treat as success
      if (
        !(
          e instanceof Prisma.PrismaClientKnownRequestError &&
          e.code === "P2025"
        )
      ) {
        throw e
      }
    }
    revalidatePath("/saved")
    return { isSaved: false }
  }

  try {
    await prisma.savedCollege.create({ data: { userId, collegeId } })
  } catch (e) {
    // P2002 = unique constraint — already saved concurrently, treat as success
    if (
      !(e instanceof Prisma.PrismaClientKnownRequestError && e.code === "P2002")
    ) {
      throw e
    }
  }
  revalidatePath("/saved")
  return { isSaved: true }
}

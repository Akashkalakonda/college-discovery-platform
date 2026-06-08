import { prisma } from "@/lib/prisma"

export type CompareCollege = Awaited<
  ReturnType<typeof getCollegesForCompare>
>[number]

export async function getCollegesForCompare(ids: number[]) {
  if (ids.length === 0) return []
  return prisma.college.findMany({
    where: { id: { in: ids } },
    include: { courses: { orderBy: { id: "asc" } } },
    orderBy: { id: "asc" },
  })
}

export async function getComparableColleges(excludeIds: number[]) {
  return prisma.college.findMany({
    where: excludeIds.length > 0 ? { id: { notIn: excludeIds } } : undefined,
    orderBy: [{ rating: "desc" }, { id: "asc" }],
    take: 9,
  })
}

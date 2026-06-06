import { prisma } from "@/lib/prisma"

const PAGE_SIZE = 9

export type CollegeListPage = Awaited<ReturnType<typeof getCollegeListPage>>

export async function getCollegeListPage(page: number) {
  const skip = (page - 1) * PAGE_SIZE

  const [totalCount, colleges] = await prisma.$transaction([
    prisma.college.count(),
    prisma.college.findMany({
      orderBy: [{ rating: "desc" }, { id: "asc" }],
      skip,
      take: PAGE_SIZE,
    }),
  ])

  return {
    colleges,
    currentPage: page,
    totalPages: Math.max(1, Math.ceil(totalCount / PAGE_SIZE)),
    totalCount,
  }
}

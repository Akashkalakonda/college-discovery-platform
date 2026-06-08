import { cache } from "react"

import { Prisma } from "@prisma/client"

import { prisma } from "@/lib/prisma"
import type { CollegeSortOption } from "@/lib/validations"

const PAGE_SIZE = 9

const SORT_TO_ORDER_BY: Record<
  CollegeSortOption,
  Prisma.CollegeOrderByWithRelationInput[]
> = {
  "rating-desc": [{ rating: "desc" }, { id: "asc" }],
  "fees-asc": [{ fees: "asc" }, { id: "asc" }],
  "fees-desc": [{ fees: "desc" }, { id: "asc" }],
  "name-asc": [{ name: "asc" }, { id: "asc" }],
}

export type CollegeListFilters = {
  page: number
  q?: string
  state?: string
  ratingMin?: number
  feesMin?: number
  feesMax?: number
  sort?: CollegeSortOption
}

export type CollegeListPage = Awaited<ReturnType<typeof getCollegeListPage>>

export async function getCollegeListPage(filters: CollegeListFilters) {
  const { page, q, state, ratingMin, feesMin, feesMax, sort } = filters
  const skip = (page - 1) * PAGE_SIZE

  const where: Prisma.CollegeWhereInput = {
    ...(q && { name: { contains: q, mode: "insensitive" } }),
    ...(state && { state }),
    ...(ratingMin !== undefined && { rating: { gte: ratingMin } }),
    ...((feesMin !== undefined || feesMax !== undefined) && {
      fees: { gte: feesMin, lte: feesMax },
    }),
  }

  const [totalCount, colleges] = await prisma.$transaction([
    prisma.college.count({ where }),
    prisma.college.findMany({
      where,
      orderBy: SORT_TO_ORDER_BY[sort ?? "rating-desc"],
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

export type CollegeDetail = NonNullable<
  Awaited<ReturnType<typeof getCollegeBySlug>>
>

export const getCollegeBySlug = cache(async (slug: string) => {
  return prisma.college.findUnique({
    where: { slug },
    include: {
      courses: { orderBy: { id: "asc" } },
      reviews: { orderBy: { createdAt: "desc" } },
    },
  })
})

export async function getRelatedColleges(currentSlug: string, state: string) {
  return prisma.college.findMany({
    where: { state, slug: { not: currentSlug } },
    orderBy: [{ rating: "desc" }, { id: "asc" }],
    take: 3,
  })
}

export async function getCollegeStates() {
  const rows = await prisma.college.findMany({
    distinct: ["state"],
    select: { state: true },
    orderBy: { state: "asc" },
  })

  return rows.map((row) => row.state)
}

export async function getHomepageStats() {
  const [collegeCount, courseCount, ratingAgg] = await prisma.$transaction([
    prisma.college.count(),
    prisma.course.count(),
    prisma.college.aggregate({ _avg: { rating: true } }),
  ])
  return {
    collegeCount,
    courseCount,
    avgRating: ratingAgg._avg.rating ?? 0,
  }
}

export async function getFeaturedColleges() {
  return prisma.college.findMany({
    orderBy: [{ rating: "desc" }, { id: "asc" }],
    take: 3,
  })
}

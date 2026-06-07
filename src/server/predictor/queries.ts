import type { Prisma } from "@prisma/client"

import { prisma } from "@/lib/prisma"
import type { PredictorSearchParams } from "@/lib/validations"

const MAX_RESULTS = 12

export async function getPredictorResults(filters: PredictorSearchParams) {
  const { state, budget, rating, placement } = filters

  const where: Prisma.CollegeWhereInput = {
    ...(state && { state }),
    ...(budget !== undefined && { fees: { lte: budget } }),
    ...(rating !== undefined && { rating: { gte: rating } }),
    ...(placement !== undefined && { placements: { gte: placement } }),
  }

  return prisma.college.findMany({
    where,
    orderBy: [{ rating: "desc" }, { placements: "desc" }, { fees: "asc" }],
    take: MAX_RESULTS,
  })
}

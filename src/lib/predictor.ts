import type { College } from "@prisma/client"

/**
 * Score components (sum to 100):
 *   Rating     (0–40 pts): (rating / 5) × 40
 *   Placements (0–35 pts): (placements / 100) × 35
 *   Budget fit (0–25 pts): (1 – fees / budget) × 25; full 25 when no budget
 */
export function computeMatchScore(
  college: Pick<College, "rating" | "placements" | "fees">,
  budget: number | undefined
): number {
  const ratingScore = (college.rating / 5) * 40
  const placementScore = (college.placements / 100) * 35
  const budgetScore = budget ? Math.max(0, 1 - college.fees / budget) * 25 : 25
  return Math.round(ratingScore + placementScore + budgetScore)
}

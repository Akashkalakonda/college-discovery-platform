import { z } from "zod"

export const COLLEGE_SORT_OPTIONS = [
  "rating-desc",
  "fees-asc",
  "fees-desc",
  "name-asc",
] as const

export type CollegeSortOption = (typeof COLLEGE_SORT_OPTIONS)[number]

/**
 * `feesMin`/`feesMax` are normalized post-parse: an inverted range (min > max)
 * is dropped rather than rejected, keeping with this schema's parse-and-recover
 * approach (see `.catch()` below) so a malformed URL never throws — it just
 * falls back to "no filter" for that field.
 */
export const collegeListSearchParamsSchema = z
  .object({
    page: z.coerce.number().int().min(1).catch(1),
    q: z.string().trim().min(1).max(200).optional().catch(undefined),
    state: z.string().trim().min(1).max(100).optional().catch(undefined),
    ratingMin: z.coerce.number().min(0).max(5).optional().catch(undefined),
    feesMin: z.coerce.number().int().min(0).optional().catch(undefined),
    feesMax: z.coerce.number().int().min(0).optional().catch(undefined),
    sort: z.enum(COLLEGE_SORT_OPTIONS).optional().catch(undefined),
    compare: z
      .string()
      .optional()
      .catch(undefined)
      .transform((v) => {
        if (!v) return [] as number[]
        return [
          ...new Set(
            v
              .split(",")
              .map((s) => parseInt(s.trim(), 10))
              .filter((n) => Number.isInteger(n) && n > 0)
          ),
        ].slice(0, 3)
      }),
  })
  .transform(({ feesMin, feesMax, ...rest }) => {
    const feesRangeIsValid =
      feesMin === undefined || feesMax === undefined || feesMin <= feesMax

    return {
      ...rest,
      feesMin: feesRangeIsValid ? feesMin : undefined,
      feesMax: feesRangeIsValid ? feesMax : undefined,
    }
  })

export type CollegeListSearchParams = z.infer<
  typeof collegeListSearchParamsSchema
>

export const predictorSearchParamsSchema = z.object({
  state: z.string().trim().min(1).max(100).optional().catch(undefined),
  budget: z.coerce.number().int().min(0).optional().catch(undefined),
  rating: z.coerce.number().min(0).max(5).optional().catch(undefined),
  placement: z.coerce.number().min(0).max(100).optional().catch(undefined),
})

export type PredictorSearchParams = z.infer<typeof predictorSearchParamsSchema>

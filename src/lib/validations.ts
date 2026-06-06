import { z } from "zod"

/**
 * Shape reserves `q`, `state`, and `sort` for future search/filter/sort work
 * so the listing route's URL contract won't need to change later — only
 * `page` is read by the listing query today, the rest parse-and-ignore.
 */
export const collegeListSearchParamsSchema = z.object({
  page: z.coerce.number().int().min(1).catch(1),
  q: z.string().trim().min(1).max(200).optional().catch(undefined),
  state: z.string().trim().min(1).max(100).optional().catch(undefined),
  sort: z.string().trim().min(1).max(50).optional().catch(undefined),
})

export type CollegeListSearchParams = z.infer<
  typeof collegeListSearchParamsSchema
>

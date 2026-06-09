import type { MetadataRoute } from "next"

import { prisma } from "@/lib/prisma"

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl =
    process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000"

  let colleges: { slug: string; updatedAt: Date }[] = []
  try {
    colleges = await prisma.college.findMany({
      select: { slug: true, updatedAt: true },
      orderBy: { id: "asc" },
    })
  } catch {
    // If DB is unavailable, serve static routes only
  }

  const now = new Date()

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: baseUrl, lastModified: now, changeFrequency: "weekly", priority: 1 },
    {
      url: `${baseUrl}/colleges`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/predictor`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/compare`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.6,
    },
  ]

  const collegeRoutes: MetadataRoute.Sitemap = colleges.map((college) => ({
    url: `${baseUrl}/colleges/${college.slug}`,
    lastModified: college.updatedAt,
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }))

  return [...staticRoutes, ...collegeRoutes]
}

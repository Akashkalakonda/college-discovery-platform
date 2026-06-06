import { PrismaClient } from "@prisma/client"

import { colleges } from "./seed-data/colleges"

const prisma = new PrismaClient()

async function main() {
  for (const college of colleges) {
    await prisma.college.upsert({
      where: {
        slug: college.slug,
      },
      update: {
        name: college.name,
        description: college.description,
        location: college.location,
        state: college.state,
        fees: college.fees,
        rating: college.rating,
        placements: college.placements,
        website: college.website,
        imageUrl: college.imageUrl,
        courses: {
          deleteMany: {},
          create: college.courses,
        },
        reviews: {
          deleteMany: {},
          create: college.reviews,
        },
      },
      create: {
        slug: college.slug,
        name: college.name,
        description: college.description,
        location: college.location,
        state: college.state,
        fees: college.fees,
        rating: college.rating,
        placements: college.placements,
        website: college.website,
        imageUrl: college.imageUrl,
        courses: {
          create: college.courses,
        },
        reviews: {
          create: college.reviews,
        },
      },
    })
  }
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (error) => {
    console.error(error)
    await prisma.$disconnect()
    process.exit(1)
  })

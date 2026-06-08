import Link from "next/link"
import type { Metadata } from "next"
import {
  BookmarkIcon,
  Columns2Icon,
  SearchIcon,
  SlidersHorizontalIcon,
  SparklesIcon,
} from "lucide-react"

import {
  getFeaturedColleges,
  getHomepageStats,
} from "@/server/colleges/queries"
import { CollegeCard } from "@/components/colleges/college-card"
import { HomeSearch } from "@/components/home/home-search"
import { buttonVariants } from "@/components/ui/button"

export const metadata: Metadata = {
  title: "Find Your Perfect College",
  description:
    "Discover colleges, compare options, save your favorites, and use our predictor to find the best match for your goals.",
  openGraph: {
    title: "College Discovery Platform",
    description:
      "Discover, compare, and save colleges that match your goals and budget.",
  },
}

const FEATURES = [
  {
    icon: SearchIcon,
    title: "Search & Filters",
    description:
      "Find colleges by name, state, rating, fees, and placement rate with real-time filtering.",
    href: "/colleges",
  },
  {
    icon: Columns2Icon,
    title: "Compare Colleges",
    description:
      "Select up to 3 colleges and compare them side-by-side on fees, rating, courses, and more.",
    href: "/compare",
  },
  {
    icon: BookmarkIcon,
    title: "Save Favorites",
    description:
      "Sign in to save colleges you're interested in and revisit them anytime from your profile.",
    href: "/saved",
  },
  {
    icon: SlidersHorizontalIcon,
    title: "College Predictor",
    description:
      "Get personalized recommendations based on your budget, preferred state, and target rating.",
    href: "/predictor",
  },
]

export default async function HomePage() {
  const [stats, featuredColleges] = await Promise.all([
    getHomepageStats(),
    getFeaturedColleges(),
  ])

  return (
    <main className="flex flex-1 flex-col">
      {/* Hero */}
      <section className="bg-muted/30 border-b px-6 py-20">
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
            Find Your Perfect College
          </h1>
          <p className="text-muted-foreground mt-4 text-base sm:text-lg">
            Discover colleges, compare options, save your favorites, and use our
            predictor to find the best match for your goals.
          </p>
          <div className="mt-8">
            <HomeSearch />
          </div>
          <div className="mt-4 flex items-center justify-center gap-3">
            <Link
              href="/colleges"
              className={buttonVariants({ variant: "outline", size: "sm" })}
            >
              Browse Colleges
            </Link>
            <Link href="/predictor" className={buttonVariants({ size: "sm" })}>
              Try Predictor
            </Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="px-6 py-14">
        <div className="mx-auto max-w-6xl">
          <div className="grid grid-cols-3 gap-6 text-center">
            <div>
              <p className="text-3xl font-semibold tracking-tight sm:text-4xl">
                {stats.collegeCount}
              </p>
              <p className="text-muted-foreground mt-1 text-sm">Colleges</p>
            </div>
            <div>
              <p className="text-3xl font-semibold tracking-tight sm:text-4xl">
                {stats.courseCount}
              </p>
              <p className="text-muted-foreground mt-1 text-sm">Courses</p>
            </div>
            <div>
              <p className="text-3xl font-semibold tracking-tight sm:text-4xl">
                {stats.avgRating.toFixed(1)}
              </p>
              <p className="text-muted-foreground mt-1 text-sm">Avg Rating</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="bg-muted/20 border-y px-6 py-16">
        <div className="mx-auto max-w-6xl">
          <div className="text-center">
            <h2 className="text-2xl font-semibold tracking-tight">
              Everything You Need
            </h2>
            <p className="text-muted-foreground mt-2 text-sm">
              Tools to help you make the right college decision
            </p>
          </div>
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURES.map((feature) => {
              const Icon = feature.icon
              return (
                <Link
                  key={feature.href}
                  href={feature.href}
                  className="group hover:bg-accent rounded-xl border p-6 transition-colors"
                >
                  <Icon className="text-muted-foreground group-hover:text-foreground size-7 transition-colors" />
                  <h3 className="mt-4 text-sm font-semibold">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground mt-1 text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* Featured Colleges */}
      <section className="px-6 py-16">
        <div className="mx-auto max-w-6xl">
          <div className="flex items-end justify-between">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight">
                Top Rated Colleges
              </h2>
              <p className="text-muted-foreground mt-1 text-sm">
                Highest-rated colleges on the platform
              </p>
            </div>
            <Link
              href="/colleges"
              className={buttonVariants({ variant: "outline", size: "sm" })}
            >
              View all
            </Link>
          </div>
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredColleges.map((college) => (
              <CollegeCard key={college.id} college={college} />
            ))}
          </div>
        </div>
      </section>

      {/* Predictor CTA */}
      <section className="bg-muted/30 border-t px-6 py-16">
        <div className="mx-auto max-w-2xl text-center">
          <SparklesIcon className="text-muted-foreground mx-auto size-10" />
          <h2 className="mt-4 text-2xl font-semibold tracking-tight">
            Not Sure Where to Apply?
          </h2>
          <p className="text-muted-foreground mt-3 text-sm leading-relaxed sm:text-base">
            Tell us your budget, preferred state, and target rating — our
            predictor will show you the best matching colleges with a
            transparent match score.
          </p>
          <div className="mt-6">
            <Link href="/predictor" className={buttonVariants()}>
              Try the Predictor
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}

import Link from "next/link"

import { Button } from "@/components/ui/button"

export default function Home() {
  return (
    <main className="flex min-h-dvh flex-1 items-center justify-center px-6">
      <div className="max-w-xl text-center">
        <p className="text-muted-foreground text-sm font-medium">
          College Discovery Platform
        </p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight">
          Project foundation is ready.
        </h1>
        <p className="text-muted-foreground mt-4">
          Next.js, Prisma, Auth.js, shadcn/ui, environment configuration, and
          seed infrastructure are configured. Feature pages and business APIs
          are intentionally not implemented yet.
        </p>
        <Button className="mt-6" render={<Link href="/colleges" />}>
          Browse colleges
        </Button>
      </div>
    </main>
  )
}

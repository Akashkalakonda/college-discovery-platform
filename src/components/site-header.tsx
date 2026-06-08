import Link from "next/link"

import { auth } from "@/auth"
import { NavLinks } from "@/components/nav-links"
import { ThemeToggle } from "@/components/theme-toggle"
import { UserMenu } from "@/components/user-menu"
import { MobileNav } from "@/components/mobile-nav"

export async function SiteHeader() {
  const session = await auth()
  const user = session?.user ?? null

  return (
    <header className="border-b">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-6">
        <div className="flex items-center gap-6">
          <Link href="/" className="text-sm font-semibold tracking-tight">
            College Discovery
          </Link>
          <NavLinks />
        </div>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <UserMenu user={user} />
          <MobileNav />
        </div>
      </div>
    </header>
  )
}

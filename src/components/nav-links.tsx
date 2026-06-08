"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

import { cn } from "@/lib/utils"

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/colleges", label: "Colleges" },
  { href: "/predictor", label: "Predictor" },
  { href: "/compare", label: "Compare" },
]

function isActive(href: string, pathname: string): boolean {
  if (href === "/") return pathname === "/"
  return pathname === href || pathname.startsWith(href + "/")
}

export function NavLinks() {
  const pathname = usePathname()

  return (
    <nav className="hidden items-center gap-0.5 md:flex">
      {NAV_LINKS.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className={cn(
            "rounded-md px-3 py-1.5 text-sm transition-colors",
            isActive(link.href, pathname)
              ? "bg-accent text-accent-foreground font-medium"
              : "text-muted-foreground hover:bg-accent/60 hover:text-accent-foreground"
          )}
        >
          {link.label}
        </Link>
      ))}
    </nav>
  )
}

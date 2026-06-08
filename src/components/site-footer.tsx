import Link from "next/link"

const QUICK_LINKS = [
  { href: "/", label: "Home" },
  { href: "/colleges", label: "Colleges" },
  { href: "/compare", label: "Compare" },
  { href: "/predictor", label: "Predictor" },
  { href: "/saved", label: "Saved Colleges" },
]

const TECH_STACK = [
  "Next.js 15 App Router",
  "Prisma + Neon Postgres",
  "Tailwind CSS v4",
  "shadcn/ui",
  "Auth.js v5",
]

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t">
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
          <div>
            <p className="font-semibold">College Discovery</p>
            <p className="text-muted-foreground mt-1.5 text-sm leading-relaxed">
              Find, compare, and save colleges that match your goals and budget.
            </p>
          </div>
          <div>
            <p className="text-sm font-medium">Quick Links</p>
            <ul className="mt-3 space-y-2">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-muted-foreground hover:text-foreground text-sm transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-sm font-medium">Built with</p>
            <ul className="text-muted-foreground mt-3 space-y-1.5 text-sm">
              {TECH_STACK.map((tech) => (
                <li key={tech}>{tech}</li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-10 border-t pt-6">
          <p className="text-muted-foreground text-sm">
            &copy; {new Date().getFullYear()} College Discovery Platform. All
            rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

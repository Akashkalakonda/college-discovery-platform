"use client"

import { useEffect, useState } from "react"
import { useTheme } from "next-themes"
import { MonitorIcon, MoonIcon, SunIcon } from "lucide-react"

import { Button } from "@/components/ui/button"

const CYCLE = ["system", "light", "dark"] as const
type Theme = (typeof CYCLE)[number]

const ICONS: Record<Theme, typeof SunIcon> = {
  light: SunIcon,
  dark: MoonIcon,
  system: MonitorIcon,
}

const NEXT_LABEL: Record<Theme, string> = {
  system: "Switch to light mode",
  light: "Switch to dark mode",
  dark: "Switch to system theme",
}

export function ThemeToggle() {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => setMounted(true), [])

  if (!mounted) {
    return (
      <Button variant="ghost" size="icon-sm" aria-label="Toggle theme" disabled>
        <MonitorIcon className="size-4" />
      </Button>
    )
  }

  const current: Theme = CYCLE.includes(theme as Theme)
    ? (theme as Theme)
    : "system"
  const next = CYCLE[(CYCLE.indexOf(current) + 1) % CYCLE.length]
  const Icon = ICONS[current]

  return (
    <Button
      variant="ghost"
      size="icon-sm"
      onClick={() => setTheme(next)}
      aria-label={NEXT_LABEL[current]}
    >
      <Icon className="size-4" />
    </Button>
  )
}

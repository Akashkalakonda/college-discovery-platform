"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { SearchIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export function HomeSearch() {
  const router = useRouter()
  const [value, setValue] = useState("")

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const query = value.trim()
    if (query) {
      router.push(`/colleges?q=${encodeURIComponent(query)}`)
    } else {
      router.push("/colleges")
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-auto flex max-w-md gap-2"
      role="search"
    >
      <div className="relative flex-1">
        <SearchIcon className="text-muted-foreground pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2" />
        <Input
          type="search"
          placeholder="Search colleges by name…"
          className="pl-9"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          aria-label="Search colleges"
        />
      </div>
      <Button type="submit">Search</Button>
    </form>
  )
}

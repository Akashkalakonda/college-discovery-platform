"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { usePathname, useRouter, useSearchParams } from "next/navigation"
import { SearchIcon } from "lucide-react"

import { COLLEGE_SORT_OPTIONS, type CollegeSortOption } from "@/lib/validations"
import { buttonVariants } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

const FILTER_DEBOUNCE_MS = 400
const ALL_STATES_VALUE = "all"
const ANY_RATING_VALUE = "any"
const DEFAULT_SORT: CollegeSortOption = "rating-desc"

const FILTER_PARAM_KEYS = [
  "q",
  "state",
  "ratingMin",
  "feesMin",
  "feesMax",
  "sort",
] as const

const RATING_FILTER_OPTIONS = [
  { value: ANY_RATING_VALUE, label: "Any rating" },
  { value: "4.5", label: "4.5 & up" },
  { value: "4", label: "4.0 & up" },
  { value: "3.5", label: "3.5 & up" },
]

const SORT_OPTION_LABELS: Record<CollegeSortOption, string> = {
  "rating-desc": "Rating: high to low",
  "fees-asc": "Fees: low to high",
  "fees-desc": "Fees: high to low",
  "name-asc": "Name: A-Z",
}

type CollegeFilterBarProps = {
  states: string[]
}

function debounce(
  timeoutRef: React.MutableRefObject<ReturnType<typeof setTimeout> | undefined>,
  run: () => void
) {
  clearTimeout(timeoutRef.current)
  timeoutRef.current = setTimeout(run, FILTER_DEBOUNCE_MS)
}

export function CollegeFilterBar({ states }: CollegeFilterBarProps) {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  const currentQuery = searchParams.get("q") ?? ""
  const currentFeesMin = searchParams.get("feesMin") ?? ""
  const currentFeesMax = searchParams.get("feesMax") ?? ""

  const [searchValue, setSearchValue] = useState(currentQuery)
  const [feesMinValue, setFeesMinValue] = useState(currentFeesMin)
  const [feesMaxValue, setFeesMaxValue] = useState(currentFeesMax)

  const searchTimeout = useRef<ReturnType<typeof setTimeout>>(undefined)
  const feesMinTimeout = useRef<ReturnType<typeof setTimeout>>(undefined)
  const feesMaxTimeout = useRef<ReturnType<typeof setTimeout>>(undefined)

  // Re-sync local input state when the URL changes from outside these inputs
  // (Clear filters, browser back/forward) — debounced commits below feed the
  // same value back in, so this never fights the user mid-keystroke.
  useEffect(() => setSearchValue(currentQuery), [currentQuery])
  useEffect(() => setFeesMinValue(currentFeesMin), [currentFeesMin])
  useEffect(() => setFeesMaxValue(currentFeesMax), [currentFeesMax])

  useEffect(() => {
    // Intentionally read `.current` at cleanup time (not a captured snapshot):
    // these refs hold debounce timer ids, which `debounce()` keeps reassigning,
    // and unmount cleanup must clear whichever timer is pending right now.
    return () => {
      // eslint-disable-next-line react-hooks/exhaustive-deps
      clearTimeout(searchTimeout.current)
      // eslint-disable-next-line react-hooks/exhaustive-deps
      clearTimeout(feesMinTimeout.current)
      // eslint-disable-next-line react-hooks/exhaustive-deps
      clearTimeout(feesMaxTimeout.current)
    }
  }, [])

  function updateParams(changes: Record<string, string | undefined>) {
    const params = new URLSearchParams(searchParams.toString())

    for (const [key, value] of Object.entries(changes)) {
      if (value) {
        params.set(key, value)
      } else {
        params.delete(key)
      }
    }
    params.delete("page")

    const query = params.toString()
    router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false })
  }

  function handleSearchChange(value: string) {
    setSearchValue(value)
    debounce(searchTimeout, () =>
      updateParams({ q: value.trim() || undefined })
    )
  }

  function handleFeesMinChange(value: string) {
    setFeesMinValue(value)
    debounce(feesMinTimeout, () =>
      updateParams({ feesMin: value.trim() || undefined })
    )
  }

  function handleFeesMaxChange(value: string) {
    setFeesMaxValue(value)
    debounce(feesMaxTimeout, () =>
      updateParams({ feesMax: value.trim() || undefined })
    )
  }

  const hasActiveFilters = FILTER_PARAM_KEYS.some((key) =>
    searchParams.has(key)
  )

  return (
    <div className="space-y-4 rounded-xl border p-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative sm:max-w-sm sm:flex-1">
          <SearchIcon className="text-muted-foreground pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2" />
          <Label htmlFor="college-search" className="sr-only">
            Search colleges by name
          </Label>
          <Input
            id="college-search"
            type="search"
            placeholder="Search colleges by name…"
            className="pl-8"
            value={searchValue}
            onChange={(event) => handleSearchChange(event.target.value)}
          />
        </div>

        {hasActiveFilters && (
          <Link
            href="/colleges"
            className={buttonVariants({ variant: "ghost", size: "sm" })}
          >
            Clear filters
          </Link>
        )}
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="college-filter-state">State</Label>
          <Select
            value={searchParams.get("state") ?? ALL_STATES_VALUE}
            onValueChange={(value) =>
              updateParams({
                state:
                  value === ALL_STATES_VALUE ? undefined : (value ?? undefined),
              })
            }
          >
            <SelectTrigger id="college-filter-state" className="w-full">
              <SelectValue>
                {(value: string) =>
                  value === ALL_STATES_VALUE ? "All states" : value
                }
              </SelectValue>
            </SelectTrigger>
            <SelectContent>
              <SelectItem value={ALL_STATES_VALUE}>All states</SelectItem>
              {states.map((state) => (
                <SelectItem key={state} value={state}>
                  {state}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="flex flex-col gap-1.5">
          <Label htmlFor="college-filter-rating">Rating</Label>
          <Select
            value={searchParams.get("ratingMin") ?? ANY_RATING_VALUE}
            onValueChange={(value) =>
              updateParams({
                ratingMin:
                  value === ANY_RATING_VALUE ? undefined : (value ?? undefined),
              })
            }
          >
            <SelectTrigger id="college-filter-rating" className="w-full">
              <SelectValue>
                {(value: string) =>
                  RATING_FILTER_OPTIONS.find((option) => option.value === value)
                    ?.label ?? value
                }
              </SelectValue>
            </SelectTrigger>
            <SelectContent>
              {RATING_FILTER_OPTIONS.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="flex flex-col gap-1.5">
          <Label htmlFor="college-filter-fees-min">Min fees (₹/yr)</Label>
          <Input
            id="college-filter-fees-min"
            type="number"
            inputMode="numeric"
            min={0}
            placeholder="No min"
            value={feesMinValue}
            onChange={(event) => handleFeesMinChange(event.target.value)}
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <Label htmlFor="college-filter-fees-max">Max fees (₹/yr)</Label>
          <Input
            id="college-filter-fees-max"
            type="number"
            inputMode="numeric"
            min={0}
            placeholder="No max"
            value={feesMaxValue}
            onChange={(event) => handleFeesMaxChange(event.target.value)}
          />
        </div>

        <div className="col-span-2 flex flex-col gap-1.5 sm:col-span-1 lg:col-span-2">
          <Label htmlFor="college-filter-sort">Sort by</Label>
          <Select
            value={
              (searchParams.get("sort") as CollegeSortOption | null) ??
              DEFAULT_SORT
            }
            onValueChange={(value) =>
              updateParams({
                sort: value === DEFAULT_SORT ? undefined : (value ?? undefined),
              })
            }
          >
            <SelectTrigger id="college-filter-sort" className="w-full">
              <SelectValue>
                {(value: CollegeSortOption) =>
                  SORT_OPTION_LABELS[value] ?? value
                }
              </SelectValue>
            </SelectTrigger>
            <SelectContent>
              {COLLEGE_SORT_OPTIONS.map((option) => (
                <SelectItem key={option} value={option}>
                  {SORT_OPTION_LABELS[option]}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
    </div>
  )
}

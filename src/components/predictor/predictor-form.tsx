"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"

import type { PredictorSearchParams } from "@/lib/validations"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

const ANY_STATE_VALUE = "any"
const ANY_RATING_VALUE = "any"

const RATING_OPTIONS = [
  { value: ANY_RATING_VALUE, label: "Any rating" },
  { value: "4.5", label: "4.5 & above" },
  { value: "4", label: "4.0 & above" },
  { value: "3.5", label: "3.5 & above" },
  { value: "3", label: "3.0 & above" },
]

type PredictorFormProps = {
  states: string[]
  initialValues: PredictorSearchParams
}

export function PredictorForm({ states, initialValues }: PredictorFormProps) {
  const router = useRouter()

  const [state, setState] = useState(initialValues.state ?? ANY_STATE_VALUE)
  const [budget, setBudget] = useState(initialValues.budget?.toString() ?? "")
  const [rating, setRating] = useState(
    initialValues.rating?.toString() ?? ANY_RATING_VALUE
  )
  const [placement, setPlacement] = useState(
    initialValues.placement?.toString() ?? ""
  )

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const params = new URLSearchParams()
    if (state && state !== ANY_STATE_VALUE) params.set("state", state)
    if (budget.trim()) params.set("budget", budget.trim())
    if (rating && rating !== ANY_RATING_VALUE) params.set("rating", rating)
    if (placement.trim()) params.set("placement", placement.trim())
    const qs = params.toString()
    router.push(qs ? `/predictor?${qs}` : "/predictor")
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-xl border p-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="predictor-state">Preferred State</Label>
          <Select
            value={state}
            onValueChange={(v) => setState(v ?? ANY_STATE_VALUE)}
          >
            <SelectTrigger id="predictor-state" className="w-full">
              <SelectValue>
                {(value: string) =>
                  value === ANY_STATE_VALUE ? "Any state" : value
                }
              </SelectValue>
            </SelectTrigger>
            <SelectContent>
              <SelectItem value={ANY_STATE_VALUE}>Any state</SelectItem>
              {states.map((s) => (
                <SelectItem key={s} value={s}>
                  {s}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="flex flex-col gap-1.5">
          <Label htmlFor="predictor-budget">
            Max Budget (₹/yr){" "}
            <span className="text-destructive" aria-hidden="true">
              *
            </span>
          </Label>
          <Input
            id="predictor-budget"
            type="number"
            inputMode="numeric"
            min={0}
            required
            placeholder="e.g. 500000"
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <Label htmlFor="predictor-rating">Min Rating</Label>
          <Select
            value={rating}
            onValueChange={(v) => setRating(v ?? ANY_RATING_VALUE)}
          >
            <SelectTrigger id="predictor-rating" className="w-full">
              <SelectValue>
                {(value: string) =>
                  RATING_OPTIONS.find((o) => o.value === value)?.label ?? value
                }
              </SelectValue>
            </SelectTrigger>
            <SelectContent>
              {RATING_OPTIONS.map((o) => (
                <SelectItem key={o.value} value={o.value}>
                  {o.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="flex flex-col gap-1.5">
          <Label htmlFor="predictor-placement">Min Placement %</Label>
          <Input
            id="predictor-placement"
            type="number"
            inputMode="numeric"
            min={0}
            max={100}
            placeholder="e.g. 80"
            value={placement}
            onChange={(e) => setPlacement(e.target.value)}
          />
        </div>
      </div>

      <div className="mt-4 flex items-center gap-3">
        <Button type="submit">Find Colleges</Button>
        <p className="text-muted-foreground text-xs">
          <span className="text-destructive">*</span> required
        </p>
      </div>
    </form>
  )
}

"use client"

import { useId, useState } from "react"
import { estimate, price, type Bond } from "@/lib/demos/bond"

const BOND: Bond = { face: 1000, coupon: 0.04, years: 20 }
/** Where the estimate starts from, and where the slider starts out. */
const KNOWN_YIELD = 0.04
const MAX_YIELD = 0.1
const STEP = 0.001

// The plot is drawn in percent of its box, so it stretches to any width.
const PRICE_TOP = 1850
const PRICE_BOTTOM = 100
const x = (rate: number) => (rate / MAX_YIELD) * 100
const y = (value: number) => ((PRICE_TOP - value) / (PRICE_TOP - PRICE_BOTTOM)) * 100

const curve = Array.from({ length: 61 }, (_, i) => {
  const rate = (i / 60) * MAX_YIELD
  return `${x(rate).toFixed(2)},${y(price(BOND, rate)).toFixed(2)}`
}).join(" ")

const dollars = (value: number) => `$${Math.round(value).toLocaleString("en-US")}`

function Swatch({ dashed }: { dashed?: boolean }) {
  return (
    <svg aria-hidden width="24" height="4" className="shrink-0">
      <line x1="0" y1="2" x2="24" y2="2" stroke="currentColor" strokeWidth="2" strokeDasharray={dashed ? "5 4" : undefined} />
    </svg>
  )
}

export function BondDemo() {
  const sliderId = useId()
  const [rate, setRate] = useState(0.08)
  const real = price(BOND, rate)
  const guess = estimate(BOND, KNOWN_YIELD, rate)
  const percent = `${(rate * 100).toFixed(1)}%`

  return (
    <div className="flex h-full flex-col gap-5">
      {/* Half a slider thumb of padding, so the markers line up with it. */}
      <div className="min-h-52 flex-1 px-3">
        <div className="relative h-full min-h-52">
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            role="img"
            aria-label="Bond price falling along a curve as the yield rises, with a straight dashed estimate that drops below it"
            className="absolute inset-0 size-full overflow-visible"
          >
            <line x1={x(rate)} x2={x(rate)} y1="0" y2="100" className="stroke-muted" strokeWidth="2" vectorEffect="non-scaling-stroke" />
            <line x1="0" x2="100" y1="100" y2="100" className="stroke-border" strokeWidth="2" vectorEffect="non-scaling-stroke" />
            <line
              x1="0"
              y1={y(estimate(BOND, KNOWN_YIELD, 0))}
              x2="100"
              y2={y(estimate(BOND, KNOWN_YIELD, MAX_YIELD))}
              className="stroke-muted-foreground"
              strokeWidth="2"
              strokeDasharray="5 4"
              vectorEffect="non-scaling-stroke"
            />
            <polyline points={curve} fill="none" className="stroke-foreground" strokeWidth="2" vectorEffect="non-scaling-stroke" />
          </svg>
          <Marker rate={rate} value={guess} className="bg-card" />
          <Marker rate={rate} value={real} className="bg-accent" />
        </div>
      </div>

      <div className="flex flex-col">
        <div className="flex items-baseline justify-between gap-4 text-sm font-medium">
          <label htmlFor={sliderId}>Yield</label>
          <span className="tabular-nums">{percent}</span>
        </div>
        <input
          id={sliderId}
          type="range"
          min={0}
          max={MAX_YIELD}
          step={STEP}
          value={rate}
          aria-valuetext={`${percent}, price ${dollars(real)}, estimate ${dollars(guess)}`}
          onChange={(event) => setRate(Number(event.target.value))}
          className="wb-range"
        />
      </div>

      <dl className="grid grid-cols-2 gap-4">
        <Reading label="Price" value={real} />
        <Reading label="Estimate" value={guess} dashed />
      </dl>
    </div>
  )
}

function Marker({ rate, value, className }: { rate: number; value: number; className: string }) {
  return (
    <span
      aria-hidden
      className={`absolute size-3.5 -translate-x-1/2 -translate-y-1/2 border-2 border-border ${className}`}
      // Computed position; there is no class for it.
      style={{ left: `${x(rate)}%`, top: `${y(value)}%` }}
    />
  )
}

function Reading({ label, value, dashed }: { label: string; value: number; dashed?: boolean }) {
  return (
    <div className="flex flex-col gap-0.5">
      <dt className="flex items-center gap-2 text-sm text-muted-foreground">
        <Swatch dashed={dashed} />
        {label}
      </dt>
      <dd className="text-2xl font-semibold tabular-nums">{dollars(value)}</dd>
    </div>
  )
}

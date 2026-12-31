/**
 * The pricing math from Bond Visualizer: discount every payment, add them up.
 * Yields are compounded continuously and coupons are paid twice a year.
 *
 * Source: web/lib/finance.ts in github.com/NikolayValev/bondviz
 */
export interface Bond {
  face: number
  coupon: number
  years: number
}

const PAYMENTS_PER_YEAR = 2

function payments({ face, coupon, years }: Bond) {
  const count = years * PAYMENTS_PER_YEAR
  return Array.from({ length: count }, (_, i) => ({
    time: (i + 1) / PAYMENTS_PER_YEAR,
    amount: (face * coupon) / PAYMENTS_PER_YEAR + (i === count - 1 ? face : 0),
  }))
}

export function price(bond: Bond, rate: number): number {
  return payments(bond).reduce((sum, { time, amount }) => sum + amount * Math.exp(-rate * time), 0)
}

/** The average wait for the money, in years, weighted by what each payment is worth today. */
export function duration(bond: Bond, rate: number): number {
  const weighted = payments(bond).reduce(
    (sum, { time, amount }) => sum + time * amount * Math.exp(-rate * time),
    0,
  )
  return weighted / price(bond, rate)
}

/** The straight-line guess: start from a known price and follow the duration. */
export function estimate(bond: Bond, from: number, rate: number): number {
  return price(bond, from) * (1 - duration(bond, from) * (rate - from))
}

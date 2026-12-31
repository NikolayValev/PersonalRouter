/**
 * The character drawing from Idle Dungeon Life, cut down to what the
 * Engineering page needs: a healthy character with no traits and no gear.
 * Every choice comes from hashing the seed with the name of the body part, so
 * the same seed always draws the same character.
 *
 * Source: src/ui/avatar in github.com/NikolayValev/IdleDungeonLife
 */

export type Alignment = "holy" | "neutral" | "unholy"

interface Character {
  c0: string
  c1: string
  c2: string
  body: number
  head: number
  hoodHair: number
  torso: number
  arms: number
  legs: number
  eyes: number
  horns: number
  markings: number
}

const PALETTES: Record<Alignment, { c0: string; c1: string; c2: string }[]> = {
  holy: [
    { c0: "#d9c7a3", c1: "#3a4566", c2: "#f2d979" },
    { c0: "#cdb993", c1: "#424d70", c2: "#ffe79a" },
  ],
  neutral: [
    { c0: "#b3a48c", c1: "#33384a", c2: "#8fa6c9" },
    { c0: "#a89a86", c1: "#2e3340", c2: "#b58fd1" },
  ],
  unholy: [
    { c0: "#a18a93", c1: "#3a2230", c2: "#d86fb0" },
    { c0: "#94838f", c1: "#311d2a", c2: "#b56fd1" },
  ],
}

// ---------------------------------------------------------------- picking

function fnv1a32(input: string): number {
  let hash = 0x811c9dc5
  for (let i = 0; i < input.length; i += 1) {
    hash ^= input.charCodeAt(i)
    hash = Math.imul(hash, 0x01000193)
  }
  return hash >>> 0
}

const PCG_MULTIPLIER = BigInt("6364136223846793005")
const uint64 = (value: bigint) => BigInt.asUintN(64, value)

/** A PCG32 generator, seeded from the text of what is being picked. */
function pick(seed: string, slot: string, count: number, salt = ""): number {
  const base = `${seed}::${slot}::${salt}`
  const start = (BigInt(fnv1a32(base)) << BigInt(32)) | BigInt(fnv1a32(`${base}::state`))
  const increment = (BigInt(fnv1a32(`${base}::sequence`)) << BigInt(1)) | BigInt(1)

  let state = BigInt(0)
  const next = () => {
    const old = state
    state = uint64(old * PCG_MULTIPLIER + increment)
    const xorshifted = Number((((old >> BigInt(18)) ^ old) >> BigInt(27)) & BigInt(0xffffffff))
    const rotation = Number(old >> BigInt(59))
    return ((xorshifted >>> rotation) | (xorshifted << (-rotation & 31))) >>> 0
  }
  next()
  state = uint64(state + start)
  next()

  // Reroll the uneven tail so every option is equally likely.
  const bound = 2 ** 32 - (2 ** 32 % count)
  let value = next()
  while (value >= bound) value = next()
  return value % count
}

const pickFrom = (seed: string, slot: string, pool: number[]) => pool[pick(seed, slot, pool.length)]

const HORNS: Record<Alignment, number[]> = { holy: [0], neutral: [0, 0, 0, 1, 2], unholy: [0, 1, 1, 2, 2] }
const MARKINGS: Record<Alignment, number[]> = { holy: [0, 0, 0, 1], neutral: [0, 0, 1, 2, 3], unholy: [0, 1, 2, 3, 3] }

function characterFromSeed(seed: string, alignment: Alignment): Character {
  const torso = pick(seed, "torso", 3)
  const withTorso = `torso:${torso}`
  return {
    ...PALETTES[alignment][pick(seed, "palette", 2)],
    torso,
    body: pick(seed, "body", 2),
    head: pick(seed, "head", 2),
    hoodHair: torso === 2 ? 0 : pick(seed, "hoodHair", 3, withTorso),
    arms: torso === 1 ? 1 : pick(seed, "arms", 2, withTorso),
    legs: torso === 2 ? 1 : pick(seed, "legs", 2, withTorso),
    eyes: alignment === "holy" ? 2 : pick(seed, "eyes", 3, alignment),
    horns: pickFrom(seed, "horns", HORNS[alignment]),
    markings: pickFrom(seed, "markings", MARKINGS[alignment]),
  }
}

// ---------------------------------------------------------------- drawing

interface RenderContext {
  fillC0: string; // body / skin fill (gradient url ref)
  fillC1: string; // garment fill (gradient url ref)
  fillC2: string; // accent (flat)
  outline: string; // stroke color for outer-boundary layers
}

function strokeAttr(stroke?: string, strokeWidth = 3): string {
  return stroke
    ? ` stroke="${stroke}" stroke-width="${strokeWidth}" stroke-linejoin="round"`
    : ""
}

function rect(
  x: number,
  y: number,
  width: number,
  height: number,
  fill: string,
  stroke?: string
): string {
  return `<rect x="${x}" y="${y}" width="${width}" height="${height}" fill="${fill}"${strokeAttr(stroke)}/>`
}

function circle(cx: number, cy: number, radius: number, fill: string, stroke?: string): string {
  return `<circle cx="${cx}" cy="${cy}" r="${radius}" fill="${fill}"${strokeAttr(stroke)}/>`
}

function polygon(
  points: ReadonlyArray<readonly [number, number]>,
  fill: string,
  stroke?: string
): string {
  const serialized = points.map(([x, y]) => `${x},${y}`).join(" ")
  return `<polygon points="${serialized}" fill="${fill}"${strokeAttr(stroke)}/>`
}

function group(children: string): string {
  return `<g>${children}</g>`
}

function bodyMetrics(state: Character): {
  shoulderLeft: number
  shoulderRight: number
  waistLeft: number
  waistRight: number
  hipLeft: number
  hipRight: number
  armLeft: number
  armRight: number
  legLeft: number
  legRight: number
  legWidth: number
} {
  if (state.body === 0) {
    return {
      shoulderLeft: 200,
      shoulderRight: 312,
      waistLeft: 222,
      waistRight: 290,
      hipLeft: 206,
      hipRight: 306,
      armLeft: 170,
      armRight: 316,
      legLeft: 214,
      legRight: 264,
      legWidth: 34,
    }
  }

  return {
    shoulderLeft: 188,
    shoulderRight: 324,
    waistLeft: 212,
    waistRight: 300,
    hipLeft: 194,
    hipRight: 318,
    armLeft: 156,
    armRight: 312,
    legLeft: 204,
    legRight: 258,
    legWidth: 42,
  }
}

function renderBody(state: Character, ctx: RenderContext): string {
  if (state.body === 0) {
    return group(
      [
        rect(240, 184, 32, 20, ctx.fillC0, ctx.outline),
        polygon(
          [
            [206, 212],
            [306, 212],
            [292, 330],
            [220, 330],
          ],
          ctx.fillC0,
          ctx.outline
        ),
      ].join("")
    )
  }

  return group(
    [
      rect(232, 182, 48, 22, ctx.fillC0, ctx.outline),
      polygon(
        [
          [194, 210],
          [318, 210],
          [302, 338],
          [210, 338],
        ],
        ctx.fillC0,
        ctx.outline
      ),
    ].join("")
  )
}

function renderLegs(state: Character, ctx: RenderContext): string {
  const metrics = bodyMetrics(state)

  if (state.legs === 1) {
    return group(
      [
        polygon(
          [
            [metrics.hipLeft + 12, 332],
            [metrics.hipRight - 12, 332],
            [metrics.hipRight - 22, 430],
            [metrics.hipLeft + 22, 430],
          ],
          ctx.fillC0,
          ctx.outline
        ),
        rect(224, 430, 30, 20, ctx.fillC0, ctx.outline),
        rect(258, 430, 30, 20, ctx.fillC0, ctx.outline),
      ].join("")
    )
  }

  return group(
    [
      rect(metrics.legLeft, 334, metrics.legWidth, 108, ctx.fillC0, ctx.outline),
      rect(metrics.legRight, 334, metrics.legWidth, 108, ctx.fillC0, ctx.outline),
      rect(metrics.legLeft - 4, 438, metrics.legWidth + 8, 18, ctx.fillC0, ctx.outline),
      rect(metrics.legRight - 4, 438, metrics.legWidth + 8, 18, ctx.fillC0, ctx.outline),
    ].join("")
  )
}

function renderArms(state: Character, ctx: RenderContext): string {
  const metrics = bodyMetrics(state)
  const width = state.arms === 0 ? 26 : 40
  const leftX = state.arms === 0 ? metrics.armLeft : metrics.armLeft - 8
  const rightX = state.arms === 0 ? metrics.armRight : metrics.armRight - 2
  const bottomRadius = state.arms === 0 ? 12 : 16

  return group(
    [
      rect(leftX, 220, width, 118, ctx.fillC0, ctx.outline),
      rect(rightX, 220, width, 118, ctx.fillC0, ctx.outline),
      circle(leftX + (width / 2), 344, bottomRadius, ctx.fillC0, ctx.outline),
      circle(rightX + (width / 2), 344, bottomRadius, ctx.fillC0, ctx.outline),
    ].join("")
  )
}

function torsoTrim(metrics: ReturnType<typeof bodyMetrics>, ctx: RenderContext): string {
  const beltLeft = metrics.waistLeft - 6
  const beltWidth = metrics.waistRight - metrics.waistLeft + 12
  return [
    rect(beltLeft, 318, beltWidth, 16, ctx.fillC2, ctx.outline), // belt
    rect(
      metrics.shoulderLeft + 14,
      212,
      metrics.shoulderRight - metrics.shoulderLeft - 28,
      8,
      ctx.fillC2
    ), // collar accent
  ].join("")
}

function renderTorso(state: Character, ctx: RenderContext): string {
  const metrics = bodyMetrics(state)

  if (state.torso === 0) {
    return group(
      polygon(
        [
          [metrics.shoulderLeft, 210],
          [metrics.shoulderRight, 210],
          [metrics.waistRight, 300],
          [metrics.hipRight - 8, 392],
          [metrics.hipLeft + 8, 392],
          [metrics.waistLeft, 300],
        ],
        ctx.fillC1,
        ctx.outline
      ) + torsoTrim(metrics, ctx)
    )
  }

  if (state.torso === 1) {
    return group(
      [
        rect(metrics.waistLeft - 8, 216, metrics.waistRight - metrics.waistLeft + 16, 132, ctx.fillC1, ctx.outline),
        polygon(
          [
            [metrics.shoulderLeft, 220],
            [metrics.waistLeft - 8, 220],
            [metrics.waistLeft - 8, 256],
            [metrics.shoulderLeft + 12, 278],
          ],
          ctx.fillC1,
          ctx.outline
        ),
        polygon(
          [
            [metrics.shoulderRight, 220],
            [metrics.waistRight + 8, 220],
            [metrics.waistRight + 8, 256],
            [metrics.shoulderRight - 12, 278],
          ],
          ctx.fillC1,
          ctx.outline
        ),
        rect(metrics.waistLeft, 348, metrics.waistRight - metrics.waistLeft, 44, ctx.fillC1, ctx.outline),
      ].join("") + torsoTrim(metrics, ctx)
    )
  }

  return group(
    polygon(
      [
        [metrics.shoulderLeft - 8, 208],
        [metrics.shoulderRight + 8, 208],
        [metrics.hipRight + 12, 382],
        [metrics.hipLeft - 12, 382],
      ],
      ctx.fillC1,
      ctx.outline
    ) + torsoTrim(metrics, ctx)
  )
}

function renderHead(state: Character, ctx: RenderContext): string {
  if (state.head === 0) {
    return group(
      [
        circle(256, 148, 58, ctx.fillC0, ctx.outline),
        rect(226, 138, 60, 7, ctx.outline), // brow ridge
      ].join("")
    )
  }

  return group(
    [
      rect(204, 94, 104, 108, ctx.fillC0, ctx.outline),
      rect(214, 84, 84, 20, ctx.fillC0, ctx.outline),
      rect(220, 138, 72, 7, ctx.outline), // brow ridge
    ].join("")
  )
}

function renderHoodHair(state: Character, ctx: RenderContext): string {
  if (state.hoodHair === 2) {
    return group("")
  }

  if (state.hoodHair === 1) {
    return group(
      [
        rect(214, 90, 84, 18, ctx.fillC1, ctx.outline),
        rect(206, 104, 18, 38, ctx.fillC1, ctx.outline),
        rect(288, 104, 18, 38, ctx.fillC1, ctx.outline),
      ].join("")
    )
  }

  return group(
    [
      polygon(
        [
          [194, 188],
          [218, 104],
          [256, 74],
          [294, 104],
          [318, 188],
          [286, 212],
          [226, 212],
        ],
        ctx.fillC1,
        ctx.outline
      ),
      rect(208, 188, 96, 22, ctx.fillC1, ctx.outline),
    ].join("")
  )
}

function renderHorns(state: Character, ctx: RenderContext): string {
  if (state.horns === 0) {
    return group("")
  }

  if (state.horns === 1) {
    return group(
      [
        polygon(
          [
            [208, 110],
            [194, 76],
            [218, 92],
          ],
          ctx.fillC1,
          ctx.outline
        ),
        polygon(
          [
            [304, 110],
            [318, 76],
            [294, 92],
          ],
          ctx.fillC1,
          ctx.outline
        ),
      ].join("")
    )
  }

  return group(
    [
      polygon(
        [
          [210, 118],
          [178, 72],
          [184, 42],
          [204, 58],
          [220, 94],
        ],
        ctx.fillC1,
        ctx.outline
      ),
      polygon(
        [
          [302, 118],
          [334, 72],
          [328, 42],
          [308, 58],
          [292, 94],
        ],
        ctx.fillC1,
        ctx.outline
      ),
    ].join("")
  )
}

function renderEyes(state: Character, ctx: RenderContext): string {
  if (state.eyes === 0) {
    return group(
      [circle(232, 150, 8, ctx.fillC2), circle(280, 150, 8, ctx.fillC2)].join("")
    )
  }

  if (state.eyes === 1) {
    return group(
      [rect(222, 146, 20, 6, ctx.fillC2), rect(270, 146, 20, 6, ctx.fillC2)].join("")
    )
  }

  return group(
    [circle(228, 150, 10, ctx.fillC2), circle(284, 150, 10, ctx.fillC2)].join("")
  )
}

function renderMarkings(state: Character, ctx: RenderContext): string {
  if (state.markings === 0) {
    return group("")
  }

  if (state.markings === 1) {
    return group(
      [
        polygon(
          [
            [256, 252],
            [274, 270],
            [256, 288],
            [238, 270],
          ],
          ctx.fillC2
        ),
        rect(252, 286, 8, 34, ctx.fillC2),
      ].join("")
    )
  }

  if (state.markings === 2) {
    return group(
      [
        rect(252, 126, 8, 52, ctx.fillC2),
        rect(236, 146, 16, 8, ctx.fillC2),
      ].join("")
    )
  }

  return group(
    [
      rect(176, 228, 22, 40, ctx.fillC2),
      rect(314, 228, 22, 40, ctx.fillC2),
      rect(182, 238, 10, 20, ctx.fillC1),
      rect(320, 238, 10, 20, ctx.fillC1),
    ].join("")
  )
}

/** Mixes a hex color toward black (0) or white (255). */
function shade(hex: string, target: 0 | 255, amount: number): string {
  const channel = (at: number) => {
    const value = parseInt(hex.slice(at, at + 2), 16)
    return Math.round(value + (target - value) * amount)
      .toString(16)
      .padStart(2, "0")
  }
  return `#${channel(1)}${channel(3)}${channel(5)}`
}

/** The character's SVG markup, without the outer <svg>. */
export function drawCharacter(seed: number, alignment: Alignment): string {
  const state = characterFromSeed(String(seed), alignment)
  // Ids depend only on the colors, so two drawings can share one safely.
  const suffix = fnv1a32(`${state.c0}|${state.c1}|${state.c2}`).toString(36)
  const gradient = (id: string, base: string, light: number, dark: number) =>
    `<linearGradient id="${id}" x1="0" y1="80" x2="0" y2="456" gradientUnits="userSpaceOnUse">` +
    `<stop offset="0" stop-color="${shade(base, 255, light)}"/>` +
    `<stop offset="0.5" stop-color="${base}"/>` +
    `<stop offset="1" stop-color="${shade(base, 0, dark)}"/>` +
    `</linearGradient>`

  const ctx: RenderContext = {
    fillC0: `url(#g0_${suffix})`,
    fillC1: `url(#g1_${suffix})`,
    fillC2: state.c2,
    outline: shade(state.c1, 0, 0.6),
  }
  const layers = [
    renderBody,
    renderLegs,
    renderArms,
    renderTorso,
    renderHead,
    renderHoodHair,
    renderHorns,
    renderEyes,
    renderMarkings,
  ]
  return (
    `<defs>${gradient(`g0_${suffix}`, state.c0, 0.16, 0.24)}${gradient(`g1_${suffix}`, state.c1, 0.14, 0.22)}</defs>` +
    `<g>${layers.map((render) => render(state, ctx)).join("")}</g>`
  )
}

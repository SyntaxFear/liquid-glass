// The arithmetic of what stands in columns with lines between them (glass-sankey-chart.tsx,
// glass-flow-diagram.tsx): which column a thing belongs in, in which order things stand there so that few
// lines cross, and where, so that the lines run as straight as they can. Things are numbers from 0 on and a
// line is a pair of them. Numbers in, numbers out: no React, no DOM.
// The steps are Sugiyama's (1981). The order goes by the lines alone and not by any size, so new numbers
// change no order and everything only grows or slides.
// COPY VERBATIM. MIT, see LICENSE.

export type Pair = readonly [from: number, to: number]

/** The lines that close a circle, by their place in the list: without them everything goes one way. A thing that leads to itself is one too. */
export function circles(count: number, pairs: readonly Pair[]): Set<number> {
  const out: number[][] = Array.from({ length: count }, () => [])
  const heads = new Array<number>(count).fill(0)
  pairs.forEach(([from, to], i) => {
    out[from].push(i)
    if (from !== to) heads[to]++
  })
  const back = new Set<number>()
  /** 0: not seen, 1: on the way here, 2: done. */
  const state = new Uint8Array(count)
  const starts = [...Array(count).keys()]
  // (What nothing leads to goes first, or a circle would be cut in its middle.)
  for (const start of [...starts.filter((i) => !heads[i]), ...starts]) {
    if (state[start]) continue
    // (A list and not a call within a call: a chain of ten thousand is one, too.)
    const way: { at: number; next: number }[] = [{ at: start, next: 0 }]
    state[start] = 1
    while (way.length) {
      const step = way[way.length - 1]
      const line = out[step.at][step.next++]
      if (line === undefined) {
        state[step.at] = 2
        way.pop()
        continue
      }
      const to = pairs[line][1]
      if (state[to] === 1) back.add(line)
      else if (!state[to]) {
        state[to] = 1
        way.push({ at: to, next: 0 })
      }
    }
  }
  return back
}

/** The column of each: one after the last of those that lead to it. `pairs` have no circle in them. */
export function columnsOf(count: number, pairs: readonly Pair[]): number[] {
  const out: number[][] = Array.from({ length: count }, () => [])
  const waits = new Array<number>(count).fill(0)
  for (const [from, to] of pairs) {
    out[from].push(to)
    waits[to]++
  }
  const column = new Array<number>(count).fill(0)
  const ready = waits.flatMap((n, i) => (n ? [] : i))
  for (let i = 0; i < ready.length; i++)
    for (const to of out[ready[i]]) {
      column[to] = Math.max(column[to], column[ready[i]] + 1)
      if (--waits[to] === 0) ready.push(to)
    }
  return column
}

/** Past so many pairs of lines between two columns their crossings are not counted: nobody sees which is one less. */
const COUNTED = 90_000

/**
 * The same columns, each in the order in which few lines cross. `pairs` go from one column to the next only.
 * The order they come in is kept where no other is better.
 */
export function untangle(columns: readonly number[][], pairs: readonly Pair[]): number[][] {
  const column = new Map<number, number>()
  columns.forEach((list, c) => list.forEach((one) => column.set(one, c)))
  const before = new Map<number, number[]>()
  const after = new Map<number, number[]>()
  const gaps: Pair[][] = columns.map(() => [])
  for (const pair of pairs) {
    const [from, to] = pair
    before.set(to, [...(before.get(to) ?? []), from])
    after.set(from, [...(after.get(from) ?? []), to])
    gaps[column.get(from)!].push(pair)
  }
  const counts = gaps.every((some) => some.length ** 2 < COUNTED)
  const placesOf = (list: readonly number[]) => new Map(list.map((one, i) => [one, i]))
  const crossings = (all: readonly number[][]) => {
    let sum = 0
    gaps.forEach((some, c) => {
      if (some.length < 2) return
      const [left, right] = [placesOf(all[c]), placesOf(all[c + 1])]
      const ends = some.map(([from, to]) => [left.get(from)!, right.get(to)!])
      for (let i = 0; i < ends.length; i++) for (let j = 0; j < i; j++) if ((ends[i][0] - ends[j][0]) * (ends[i][1] - ends[j][1]) < 0) sum++
    })
    return sum
  }

  let now = columns.map((list) => [...list])
  let best = now
  let least = counts ? crossings(now) : Infinity
  for (let round = 0; round < 12 && least > 0; round++) {
    const down = round % 2 === 0
    const next = [...now]
    for (let k = 1; k < columns.length; k++) {
      const c = down ? k : columns.length - 1 - k
      const beside = placesOf(next[down ? c - 1 : c + 1])
      const lines = down ? before : after
      const pulled = next[c].flatMap((one, i) => {
        const ends = lines.get(one)
        return ends ? { one, i, at: ends.reduce((sum, end) => sum + beside.get(end)!, 0) / ends.length } : []
      })
      pulled.sort((a, b) => a.at - b.at || a.i - b.i)
      // (What has no line on that side stays where it is, and the others share the places between.)
      let k2 = 0
      next[c] = next[c].map((one) => (lines.has(one) ? pulled[k2++].one : one))
    }
    now = next
    const many = counts ? crossings(now) : -1
    if (many < least) {
      least = counts ? many : Infinity
      best = now
    }
  }
  if (!counts || least === 0) return best
  // Two neighbours that would cross less the other way round change places. (Only where that is soon tried.)
  if (pairs.length > 160) return best
  best = best.map((list) => [...list])
  for (let again = true, round = 0; again && round < 4; round++) {
    again = false
    for (const list of best)
      for (let i = 1; i < list.length; i++) {
        const swap = () => ([list[i - 1], list[i]] = [list[i], list[i - 1]])
        swap()
        const many = crossings(best)
        if (many < least) {
          least = many
          again = true
        } else swap()
      }
  }
  return best
}

/**
 * Where things of one column stand: each as near as can be to where it would like its upper edge (`wish`),
 * in this order, none on another, all between `from` and `to`. This is exact and not tried step by step (the
 * sum of the squares is least: isotonic regression), so a little more of one moves the others a little only.
 */
export function stand(wish: readonly number[], sizes: readonly number[], gap: number, from: number, to: number): number[] {
  // Without their sizes and gaps they only have to be in order.
  let run = 0
  const offsets = sizes.map((size) => {
    const at = run
    run += size + gap
    return at
  })
  const most = to - (run - gap)
  const blocks: { sum: number; count: number }[] = []
  wish.forEach((at, i) => {
    blocks.push({ sum: at - offsets[i], count: 1 })
    for (let k = blocks.length - 1; k > 0 && blocks[k - 1].sum / blocks[k - 1].count > blocks[k].sum / blocks[k].count; k--) {
      const last = blocks.pop()!
      blocks[k - 1].sum += last.sum
      blocks[k - 1].count += last.count
    }
  })
  // (Where they do not fit at all, they begin at `from`.)
  return blocks.flatMap(({ sum, count }) => Array<number>(count).fill(Math.max(from, Math.min(most, sum / count)))).map((at, i) => at + offsets[i])
}

/**
 * The first place of each on an even grid, when every thing is `size` places long and what only goes by (from
 * `count` on) is one. As near as can be to the middle of what it has lines to, whole numbers, none under 0.
 */
export function align(columns: readonly number[][], pairs: readonly Pair[], count: number, size: number): Map<number, number> {
  const long = (one: number) => (one < count ? size : 1)
  const column = new Map(columns.flatMap((list, c) => list.map((one) => [one, c] as const)))
  // (A line over many columns is to be straight on its way, before anything else is.)
  const steps = columns.map((): { a: number; b: number; weight: number }[] => [])
  for (const [a, b] of pairs) steps[column.get(a)!].push({ a, b, weight: a >= count && b >= count ? 8 : 1 })
  const at = new Map<number, number>()
  const put = (list: readonly number[], wish: (one: number) => number) =>
    stand(list.map((one) => wish(one) - long(one) / 2), list.map(long), 0, -Infinity, Infinity).forEach((top, i) => at.set(list[i], top))
  const middle = (one: number) => at.get(one)! + long(one) / 2
  for (const list of columns) {
    let run = -list.reduce((sum, one) => sum + long(one), 0) / 2
    for (const one of list) {
      at.set(one, run)
      run += long(one)
    }
  }
  for (let round = 0; round < 12; round++) {
    const down = round % 2 === 0
    for (let k = 1; k < columns.length; k++) {
      const c = down ? k : columns.length - 1 - k
      const wishes = new Map<number, [sum: number, weight: number]>()
      for (const { a, b, weight } of steps[down ? c - 1 : c]) {
        const [one, other] = down ? [b, a] : [a, b]
        const [sum, all] = wishes.get(one) ?? [0, 0]
        wishes.set(one, [sum + middle(other) * weight, all + weight])
      }
      put(columns[c], (one) => {
        const wish = wishes.get(one)
        return wish ? wish[0] / wish[1] : middle(one)
      })
    }
  }
  // (Their sizes are whole, so what is rounded lies on nothing that it did not lie on before.)
  let least = Infinity
  for (const top of at.values()) least = Math.min(least, Math.round(top))
  return new Map([...at].map(([one, top]) => [one, Math.round(top) - least]))
}

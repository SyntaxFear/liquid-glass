'use client'

// GlassSankeyChart — where an amount comes from and where it goes: bands as wide as what flows in them,
// from one column of things to the next, read with Chart's reading glass.
//
//   <GlassSankeyChart
//     aria-label="A month's money"
//     data={[
//       { from: 'Salary', to: 'Budget', value: 3200 },
//       { from: 'Budget', to: 'Rent', value: 1400 },
//       { from: 'Budget', to: 'Food', value: 620 },
//     ]}
//   />
//
// `data` are the flows. The things they go between are found in them by their names, each in the column
// after the last one that leads to it, and those that lead nowhere stand at the end. They stand in the order in
// which few bands cross, which goes by the flows alone, so new numbers move nothing past anything.
// Say more of a thing in `nodes`: another name to show, a colour. A flow has the colour of what it comes
// from, or, where only that has one, of what it goes to. All are blue if you say none.
// Point at a thing or a band, touch it or reach the chart with Tab: a pane of clear glass lies over it, and
// beside it stands how much it is. A flow that leads back to where it came from has no place in such a
// drawing: it is left out there, and is in the table for screen readers, which has every flow.
// The marks are SVG; the glass is there only while it is read with. Needs UI SDK's packages, as Chart does.
// Under reduced motion nothing travels: the drawing fades in, and the lens is in each place at once. Without
// WebGL2 the lens is a plain ring, and the pane a frosted one.
// COPY VERBATIM. MIT, see LICENSE.

import { useLayoutEffect, useMemo, useRef, useState, type HTMLAttributes, type ReactNode } from 'react'

import { getGlassEngine } from './engine'
import { DRAW, INK, inkOf, LENS, pictureAgain, ReadingGlass, real, RIM, Sheet, useAxis, useLinger, useMoves, useNumbers, usePercent, usePlace, useReading, useSame, useSeen, Value, widthOf, type GlassChartTone, type Spot, type Tracks, type Words } from './glass-chart'
import { usePageLocale } from './glass-dates'
import { GlassEmptyState } from './glass-empty-state'
import { circles, columnsOf, stand, untangle, type Pair } from './glass-graph'
import { fills, FOCUS, Glyph, still, useValue } from './glass-parts'

export type GlassSankeyFlow = {
  /** What it comes from: the name of a thing, or its `id` in `nodes`. */
  from: string
  /** What it goes to. */
  to: string
  /** How much; null where that is not known. */
  value: number | null | undefined
  /** Its colour. Default: that of what it comes from. */
  tone?: GlassChartTone
  /** A colour of your own, in place of a `tone`. */
  color?: string
}

export type GlassSankeyNode = {
  /** As `from` and `to` name it. */
  id: string
  /** The name that is shown. Default: the `id`. */
  label?: string
  /** Its colour, and that of what flows out of it. Default: that of the chart. */
  tone?: GlassChartTone
  /** A colour of your own, in place of a `tone`. */
  color?: string
}

export type GlassSankeyChartProps = {
  /** The flows. Two between the same things are two bands. */
  data: GlassSankeyFlow[]
  /** What is to be said of the things between them: a name, a colour, and, by their order here, which stands first where no other order is better. Those you leave out are there all the same. */
  nodes?: GlassSankeyNode[]
  /** The colour of whatever has none of its own. Default `blue`. */
  tone?: GlassChartTone
  /** A colour of your own, in place of a `tone`. */
  color?: string
  /** How tall it is, in px. Default 280. */
  height?: number
  /** The amounts beside the names, where there is room for all of them. Default true. */
  amounts?: boolean
  /** What flows into a thing, where that is not what flows out of it. Default `In`. */
  inLabel?: string
  /** What flows out of it. Default `Out`. */
  outLabel?: string
  /** What a flow's share of all that leaves the same thing is called. Default `Share`. */
  ofSourceLabel?: string
  /** Over the first column of the table a screen reader has, and before what a flow comes from. Default `From`. */
  fromLabel?: string
  /** Over its second, and before what it goes to. Default `To`. */
  toLabel?: string
  /** Over the amounts in it. Default `Value`. */
  valueLabel?: string
  /** What is said when there is nothing to draw. Default `Nothing here`. */
  empty?: ReactNode
  /** What is being read, yours to keep with `onActiveChange`: a thing by its name (or `id`), a flow by its place in `data`, or null for none. */
  active?: string | number | null
  /** What is being read at first. Default null. */
  defaultActive?: string | number | null
  /** Runs with it as the reading glass comes to it, and with null as it goes. */
  onActiveChange?: (active: string | number | null) => void
  /** On the whole: its width (that of its place by default). */
  className?: string
} & Words &
  Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'className' | 'color'>

/** A thing's bar, the room between two of them, and how much of the height that room may take. */
const BAR = { wide: 12, gap: 16, gaps: 0.45 }
/** Over the first and under the last, for half a name (px). */
const EDGE = 8
/** From a bar to its name: past the lens that lies over the bar. And between two names in one line. */
const NAME = { beside: LENS.slim / 2 - BAR.wide / 2 + 4, apart: 12, line: 16 }
/** How much of its colour a band has, and while it is read. */
const BAND = { rest: 0.22, read: 0.45 }

const px = (v: number) => Math.round(v * 100) / 100
/** From one height to another, level at both ends: a band's edge. `t` is how far along it is. */
const ease = (t: number) => t * t * (3 - 2 * t)

type Graph = ReturnType<typeof graphOf>
/** The things and the flows between them, their columns and their order. Nothing here goes by a value, but for whether there is one. */
function graphOf(flows: { from: string; to: string }[], first: string[]) {
  const ids = [...new Set([...first, ...flows.flatMap(({ from, to }) => [from, to])])]
  const at = new Map(ids.map((id, i) => [id, i]))
  const all = flows.map(({ from, to }): Pair => [at.get(from)!, at.get(to)!])
  const back = circles(ids.length, all)
  const drawn = all.flatMap((_, i) => (back.has(i) ? [] : i))
  const used = new Set(drawn.flatMap((i) => all[i]))
  const column = columnsOf(ids.length, drawn.map((i) => all[i]))
  const last = Math.max(0, ...column)
  const leads = new Set(drawn.map((i) => all[i][0]))
  ids.forEach((_, i) => {
    if (!leads.has(i)) column[i] = last
  })
  const columns: number[][] = Array.from({ length: last + 1 }, () => [])
  ids.forEach((_, i) => used.has(i) && columns[column[i]].push(i))
  // A flow over several columns keeps a place in each of them: a stop, which is numbered on from the things.
  let next = ids.length
  const pairs: Pair[] = []
  const ways = new Map<number, number[]>()
  for (const i of drawn) {
    const [from, to] = all[i]
    const way = [from]
    for (let c = column[from] + 1; c < column[to]; c++) {
      columns[c].push(next)
      way.push(next++)
    }
    way.push(to)
    for (let k = 1; k < way.length; k++) pairs.push([way[k - 1], way[k]])
    ways.set(i, way)
  }
  return { ids, pairs: all, drawn, ways, columns: untangle(columns, pairs) }
}

/** Where everything is, in px. `values` are the flows', NaN where there is none. */
function layOut({ ids, pairs, drawn, ways, columns }: Graph, values: number[], width: number, height: number, rtl: boolean) {
  const n = ids.length
  const sums = { in: new Array<number>(n).fill(0), out: new Array<number>(n).fill(0) }
  for (const i of drawn) {
    sums.out[pairs[i][0]] += values[i] || 0
    sums.in[pairs[i][1]] += values[i] || 0
  }
  const from = Math.min(EDGE, height / 4)
  const room = Math.max(1, height - 2 * from)
  /** A stop is as tall as its flow, a thing as the larger of what comes in and what goes out. */
  const flowOf = new Map([...ways].flatMap(([i, way]) => way.slice(1, -1).map((stop) => [stop, i] as const)))
  const amount = (one: number) => (one < n ? Math.max(sums.in[one], sums.out[one]) : values[flowOf.get(one)!] || 0)
  const gapOf = (count: number) => (count > 1 ? Math.min(BAR.gap, (room * BAR.gaps) / (count - 1)) : 0)
  const scale = Math.min(...columns.map((list) => (room - gapOf(list.length) * (list.length - 1)) / (list.reduce((sum, one) => sum + amount(one), 0) || 1)))
  // (What is not nothing is a px thick at the least.)
  const thick = values.map((v) => (v > 0 ? Math.max(1, v * scale) : 0))
  const tall = { in: new Array<number>(n).fill(0), out: new Array<number>(n).fill(0) }
  for (const i of drawn) {
    tall.out[pairs[i][0]] += thick[i]
    tall.in[pairs[i][1]] += thick[i]
  }
  const size = (one: number) => (one < n ? Math.max(tall.in[one], tall.out[one]) : thick[flowOf.get(one)!])

  // Where each flow leaves a thing and comes to one: in the order of where it goes to and comes from, under each other from its upper edge.
  const order = new Map(columns.flatMap((list) => list.map((one, i) => [one, i] as const)))
  const leaves = new Map<number, number>()
  const comes = new Map<number, number>()
  const share = (end: 'out' | 'in', into: Map<number, number>) => {
    const lists: number[][] = Array.from({ length: n }, () => [])
    for (const i of drawn) lists[pairs[i][end === 'out' ? 0 : 1]].push(i)
    const next = (i: number) => order.get(ways.get(i)!.at(end === 'out' ? 1 : -2)!)!
    for (const list of lists) {
      let run = 0
      for (const i of list.sort((a, b) => next(a) - next(b) || a - b)) {
        into.set(i, run)
        run += thick[i]
      }
    }
  }
  share('out', leaves)
  share('in', comes)

  // Every column goes to where its bands would be level with the one before, then with the one after, a few times over.
  const tops = new Map<number, number>()
  const steps = columns.slice(1).map((): { i: number; a: number; b: number; from: number; to: number }[] => [])
  const columnOf = new Map(columns.flatMap((list, c) => list.map((one) => [one, c] as const)))
  for (const i of drawn) {
    const way = ways.get(i)!
    for (let k = 1; k < way.length; k++) steps[columnOf.get(way[k - 1])!].push({ i, a: way[k - 1], b: way[k], from: k === 1 ? leaves.get(i)! : 0, to: k === way.length - 1 ? comes.get(i)! : 0 })
  }
  const put = (c: number, wish: (one: number, i: number) => number) => {
    const list = columns[c]
    const sizes = list.map(size)
    const free = list.length > 1 ? Math.max(0, (room - sizes.reduce((sum, v) => sum + v, 0)) / (list.length - 1)) : 0
    stand(list.map(wish), sizes, Math.min(BAR.gap, gapOf(list.length), free), from, from + room).forEach((top, i) => tops.set(list[i], top))
  }
  columns.forEach((list, c) => {
    const all = list.reduce((sum, one) => sum + size(one), 0) + gapOf(list.length) * (list.length - 1)
    let run = from + (room - all) / 2
    put(c, (one) => {
      const top = run
      run += size(one) + gapOf(list.length)
      return top
    })
  })
  for (let round = 0; round < 6; round++) {
    const down = round % 2 === 0
    for (let k = 1; k < columns.length; k++) {
      const c = down ? k : columns.length - 1 - k
      const wishes = new Map<number, [sum: number, weight: number]>()
      for (const step of steps[down ? c - 1 : c]) {
        const one = down ? step.b : step.a
        const at = down ? tops.get(step.a)! + step.from - step.to : tops.get(step.b)! + step.to - step.from
        const [sum, weight] = wishes.get(one) ?? [0, 0]
        const w = thick[step.i] || 0.01
        wishes.set(one, [sum + at * w, weight + w])
      }
      put(c, (one) => {
        const wish = wishes.get(one)
        return wish ? wish[0] / wish[1] : tops.get(one)!
      })
    }
  }

  const wide = Math.min(BAR.wide, (width / columns.length) * 0.4)
  const step = columns.length > 1 ? (width - wide) / (columns.length - 1) : 0
  // (A column's side its bands come to: on a page that is read from right to left, the right one.)
  const way = rtl ? -1 : 1
  const start = (c: number) => (rtl ? width - c * step : c * step)
  const bars = columns.flatMap((list, c) =>
    list.flatMap((one) => (one < n ? { one, c, x: rtl ? start(c) - wide : start(c), y: tops.get(one)!, h: size(one), in: sums.in[one], out: sums.out[one] } : [])),
  )
  const bands = drawn.map((i) => {
    const list = ways.get(i)!
    // (It comes out from under the middle of a bar, whose round ends would else show the page.)
    const points = list.map((one, k) => {
      const c = columnOf.get(one)!
      return [start(c) + way * (wide / 2), tops.get(one)! + (k === 0 ? leaves.get(i)! : k === list.length - 1 ? comes.get(i)! : 0)]
    })
    return { i, points, thick: thick[i] }
  })
  return { bars, bands, wide, step, n: columns.length }
}

/** How high a band's upper edge is at `x`; NaN beside it. */
function edgeAt(points: number[][], x: number) {
  for (let k = 1; k < points.length; k++) {
    const [[x0, y0], [x1, y1]] = [points[k - 1], points[k]]
    const t = (x - x0) / (x1 - x0)
    if (t >= 0 && t <= 1) {
      // (The curve's `x` runs as 1.5t(1 - t) + t³, for its handles stand in the middle: the way back is found by halving.)
      let [a, b] = [0, 1]
      for (let i = 0; i < 20; i++) {
        const m = (a + b) / 2
        if (1.5 * m * (1 - m) + m ** 3 < t) a = m
        else b = m
      }
      return y0 + (y1 - y0) * ease((a + b) / 2)
    }
  }
  return NaN
}

/** A band as an outline: `now` are the points of its upper edge, two numbers each, and at the end how thick it is. */
function bandPath(now: number[]) {
  const thick = now[now.length - 1]
  if (!(thick > 0)) return ''
  const points = Array.from({ length: (now.length - 1) / 2 }, (_, k) => [now[2 * k], now[2 * k + 1]])
  const edge = (list: number[][], more: number) =>
    list
      .slice(1)
      .map(([x, y], k) => {
        const middle = px((list[k][0] + x) / 2)
        return `C${middle} ${px(list[k][1] + more)} ${middle} ${px(y + more)} ${px(x)} ${px(y + more)}`
      })
      .join('')
  const back = [...points].reverse()
  return `M${px(points[0][0])} ${px(points[0][1])}${edge(points, 0)}L${px(back[0][0])} ${px(back[0][1] + thick)}${edge(back, thick)}Z`
}

export function GlassSankeyChart({
  data,
  nodes,
  tone = 'blue',
  color,
  height: ownHeight,
  amounts = true,
  inLabel = 'In',
  outLabel = 'Out',
  ofSourceLabel = 'Share',
  fromLabel = 'From',
  toLabel = 'To',
  valueLabel = 'Value',
  format,
  locale: ownLocale,
  empty = 'Nothing here',
  active: ownActive,
  defaultActive = null,
  onActiveChange,
  className = '',
  'aria-label': label,
  'aria-labelledby': labelledBy,
  ...rest
}: GlassSankeyChartProps) {
  const locale = usePageLocale(ownLocale)
  const root = useRef<HTMLDivElement>(null)
  const room = useRef<HTMLDivElement>(null)
  const svg = useRef<SVGSVGElement>(null)
  const names = useRef<HTMLDivElement>(null)
  const follow = useRef<(() => void) | null>(null)
  const place = usePlace(room)
  const seen = useSeen(room)
  const { say } = useNumbers(format, locale)
  const percent = usePercent(locale)
  const height = Math.max(real(ownHeight ?? 280) || 280, 1)

  const flows = useSame(data.map(({ from, to }) => ({ from: String(from ?? ''), to: String(to ?? '') })))
  const values = useSame(data.map(({ value }) => (real(value) >= 0 ? real(value) : NaN)))
  const first = useSame(nodes?.map(({ id }) => id) ?? [])
  const graph = useMemo(() => graphOf(flows, first), [flows, first])
  const some = graph.drawn.some((i) => values[i] > 0)
  /** All that leaves a thing, also what is not drawn. */
  const outs = useMemo(() => {
    const sums = new Map<string, number>()
    flows.forEach(({ from }, i) => sums.set(from, (sums.get(from) ?? 0) + (values[i] || 0)))
    return sums
  }, [flows, values])
  const said = new Map(nodes?.map((node) => [node.id, node]))
  const nameOf = (id: string) => said.get(id)?.label ?? id
  const shown = useSame(graph.ids.map(nameOf))

  const layout = useMemo(() => {
    if (!place || !some) return null
    const { width, rtl, font } = place
    const drawn = layOut(graph, values, width, height, rtl)
    const { bars, bands, wide, step, n } = drawn
    const goal: Tracks = {}
    const born: Tracks = {}
    // (By name: a thing keeps its place on the way when others come and go. A second flow between the same two is told by its number.)
    const many = new Map<string, number>()
    const keys = new Map(
      bands.map(({ i }) => {
        const pair = JSON.stringify([flows[i].from, flows[i].to])
        many.set(pair, (many.get(pair) ?? 0) + 1)
        return [i, `band ${many.get(pair)} ${pair}`]
      }),
    )
    for (const { one, x, y, h } of bars) {
      goal[`bar ${graph.ids[one]}`] = [x, y, h]
      born[`bar ${graph.ids[one]}`] = [x, y + h / 2, 0]
    }
    for (const { i, points, thick } of bands) {
      goal[keys.get(i)!] = [...points.flat(), thick]
      born[keys.get(i)!] = [...points.flatMap(([x, y]) => [x, y + thick / 2]), 0]
    }

    // The names: after their bars, and the last column's before them. In the last gap the two meet in the middle.
    const free = step - wide - 2 * NAME.beside
    // (Names are a little heavier than what `widthOf` measures, and a hair is cut off as three dots.)
    const wideOf = (text: string, even: boolean) => Math.ceil(widthOf(text, font, even) * 1.05) + 2
    // (None where no flow of it has a number: that is not known, and not nothing.)
    const known = new Set(bands.flatMap(({ i }) => (values[i] === values[i] ? graph.pairs[i] : [])))
    const amountOf = new Map(bars.map(({ one, in: a, out: b }) => [one, known.has(one) ? say(Math.max(a, b)) : '']))
    const text = bars.map(({ one }) => ({ name: wideOf(shown[one], false), amount: amountOf.get(one) ? wideOf(amountOf.get(one)!, true) + 6 : 0 }))
    const long = (k: number, numbers: boolean) => text[k].name + (numbers ? text[k].amount : 0)
    const middles = bars.map(({ y, h }) => Math.min(height - EDGE, Math.max(EDGE, y + h / 2)))
    /** What a name may take: up to the next bar, or in the last gap to a name that comes towards it in the same line. */
    const limitOf = (k: number, numbers: boolean, at: number[]) => {
      const c = bars[k].c
      if (c < n - 2) return free
      const facing = bars.reduce((all, bar, j) => (bar.c !== c && bar.c >= n - 2 && Math.abs(at[j] - at[k]) < NAME.line ? Math.max(all, long(j, numbers) + NAME.apart) : all), 0)
      return Math.max((free - NAME.apart) / 2, free - facing)
    }
    /** How high each name stands: at the middle of its bar, or as near to it as it has room in the last gap. */
    const lines = (numbers: boolean) => {
      const at = [...middles]
      bars.forEach(({ c, h }, k) => {
        if (c !== n - 2) return
        for (let away = 0; away < h / 2 - 4 && long(k, numbers) > limitOf(k, numbers, at); away += 2) {
          for (const y1 of [middles[k] - away, middles[k] + away]) {
            at[k] = Math.min(height - EDGE, Math.max(EDGE, y1))
            if (long(k, numbers) <= limitOf(k, numbers, at)) return
          }
          at[k] = middles[k]
        }
      })
      return at
    }
    const full = lines(true)
    const numbers = amounts && bars.every((_, k) => long(k, true) <= limitOf(k, true, full))
    const heights = numbers ? full : lines(false)
    const written: { one: number; x: number; y: number; ends: boolean; most: number; two: boolean }[] = []
    for (let c = 0; c < n; c++) {
      // (Where two would lie on each other the larger one is written: the pane has them all.)
      const spots: { y: number; k: number }[] = []
      const order = bars.flatMap((bar, k) => (bar.c === c ? k : [])).sort((a, b) => bars[b].h - bars[a].h || a - b)
      for (const k of order) {
        const y = heights[k]
        if (limitOf(k, numbers, heights) >= Math.min(text[k].name, 40) && spots.every((spot) => Math.abs(spot.y - y) >= NAME.line - 0.5)) spots.push({ y, k })
      }
      for (const { y, k } of spots) {
        const most = limitOf(k, numbers, heights)
        // (Two lines reach further up and down, to where a name that comes towards it may stand.)
        const meets = c >= n - 2 && bars.some((bar, j) => bar.c !== c && bar.c >= n - 2 && Math.abs(heights[j] - y) < 1.5 * NAME.line && most + long(j, numbers) + NAME.apart > free)
        // (A name that is too long goes on in a second line, if there is room over it and under it and no word is torn.)
        const two = text[k].name > most && shown[bars[k].one].split(/\s+/).every((word) => wideOf(word, false) <= most) && y >= NAME.line && y <= height - NAME.line && spots.every((spot) => spot.k === k || Math.abs(spot.y - y) >= 2 * NAME.line - 2) && !meets
        const { one, x } = bars[k]
        const before = c === n - 1
        const right = before === rtl
        written.push({ one, x: right ? x + wide + NAME.beside : width - x + NAME.beside, y, ends: !right, most, two })
      }
    }
    written.sort((a, b) => a.one - b.one)
    return { ...drawn, width, rtl, font, keys, goal, born, written, numbers, amountOf }
  }, [place, some, graph, values, height, flows, shown, say, amounts])

  // What can be read, in the order of the keys: a thing, then what flows out of it from the top, column by column.
  const items = useMemo(() => {
    if (!layout) return []
    const out = new Map<number, typeof layout.bands>()
    for (const band of layout.bands) if (values[band.i] > 0) out.set(graph.pairs[band.i][0], [...(out.get(graph.pairs[band.i][0]) ?? []), band])
    return layout.bars.flatMap((bar) =>
      bar.h > 0 ? [{ key: graph.ids[bar.one] as string | number, bar, band: null }, ...(out.get(bar.one) ?? []).sort((a, b) => a.points[0][1] - b.points[0][1]).map((band) => ({ key: band.i as string | number, bar, band }))] : [],
    )
  }, [layout, values, graph])
  const [active, setActive] = useValue<string | number | null>(ownActive, defaultActive, onActiveChange)
  const at = active === null ? -1 : items.findIndex(({ key }) => key === active)
  const stops = useMemo(() => items.map((_, i) => i), [items])

  /** What is said of one: a name and its lines. */
  const told = (index: number) => {
    const { bar, band } = items[index]
    if (band) {
      const { from, to } = flows[band.i]
      const share = values[band.i] / outs.get(from)!
      return { from: nameOf(from), to: nameOf(to), lines: [{ value: values[band.i], text: say(values[band.i]) }, ...(share < 1 ? [{ name: ofSourceLabel, value: share, text: percent(share) }] : [])] }
    }
    const [a, b] = [say(bar.in), say(bar.out)]
    const lines = bar.in > 0 && bar.out > 0 && a !== b ? [{ name: inLabel, value: bar.in, text: a }, { name: outLabel, value: bar.out, text: b }] : [{ value: Math.max(bar.in, bar.out), text: say(Math.max(bar.in, bar.out)) }]
    return { from: nameOf(graph.ids[bar.one]), to: null, lines }
  }
  const spotOf = (index: number) => {
    const { bar, band } = items[index]
    if (!band || !layout) return { x: bar.x + (layout?.wide ?? 0) / 2, y: bar.y + bar.h / 2, height: Math.max(LENS.slim, bar.h + 2 * LENS.under) }
    const { points, thick } = band
    const x = (points[0][0] + points[points.length - 1][0]) / 2
    return { x, y: edgeAt(points, x) + thick / 2, height: Math.max(LENS.slim, thick + 2 * LENS.under) }
  }
  const find = (x: number, y: number) => {
    if (!layout) return null
    let best: number | null = null
    let least = 12
    items.forEach(({ bar, band }, index) => {
      // (How far it is from there, and a bar goes before the bands that come out of it.)
      let far: number
      if (band) {
        const top = edgeAt(band.points, x)
        far = top === top ? Math.max(top - y, y - top - band.thick, 0) + 0.5 : Infinity
      } else far = Math.max(Math.max(bar.x - x, x - bar.x - layout.wide, 0) - 4, bar.y - y, y - bar.y - bar.h, 0)
      if (far < least) {
        least = far
        best = index
      }
    })
    return best
  }
  const reading = useReading(root, { yours: ownActive !== undefined, active: at < 0 ? null : at, onActiveChange: (index) => setActive(index === null ? null : items[index].key) }, stops, false, find, (i) => {
    const { from, to, lines } = told(i)
    return `${to === null ? from : `${fromLabel} ${from}, ${toLabel} ${to}`}: ${lines.map(({ name, text }: { name?: string; text: string }) => (name ? `${name} ${text}` : text)).join(', ')}`
  })
  const last = useLinger(reading.active)
  const read = last !== null && last < items.length ? last : null
  const now = reading.active !== null ? items[reading.active] : null
  /** Whether a band is what is read, or belongs to it. */
  const isRead = (i: number) => !!now && (now.band ? now.band.i === i : graph.pairs[i].includes(now.bar.one))

  const paint = (now: Tracks) => {
    svg.current?.querySelectorAll<SVGElement>('[data-mark]').forEach((mark) => {
      const track = now[mark.dataset.mark ?? '']
      if (!track) return
      if (mark instanceof SVGPathElement) return mark.setAttribute('d', bandPath(track))
      const [x, y, h] = track
      const tall = Math.max(0, h)
      for (const [name, value] of Object.entries({ x, y, height: tall, rx: Math.min(6, (layout?.wide ?? 0) / 2, tall / 2) })) mark.setAttribute(name, String(px(value)))
    })
    follow.current?.()
  }
  const ready = seen && !!layout
  // (At first it is drawn from its start on, as a line is; what comes later comes up out of its own middle.)
  const [drawn, setDrawn] = useState(false)
  const goal = useSame(layout?.goal ?? null)
  const born = useSame(drawn && layout ? layout.born : null)
  const again = () => pictureAgain(svg.current)
  useMoves(goal, born, JSON.stringify([tone, color, nodes, data.map(({ tone, color }) => [tone, color])]), place, seen, paint, again)
  useAxis(names, layout, place, false, again)
  useLayoutEffect(() => {
    const el = svg.current
    if (!ready || !layout || !el) return
    setDrawn(true)
    const { width, rtl } = layout
    const moves = !still() && getGlassEngine()
    const shut = rtl ? `inset(-8px 0 -8px ${width}px)` : `inset(-8px ${width}px -8px 0)`
    const run = el.animate(moves ? { clipPath: [shut, 'inset(-8px 0 -8px 0)'] } : { opacity: [0, 1] }, moves ? DRAW : { duration: 250, easing: 'ease-out' })
    run.onfinish = () => pictureAgain(el)
    return () => run.cancel()
  }, [ready])
  // (The band under the lens has another colour now.)
  useLayoutEffect(() => pictureAgain(svg.current), [reading.active])

  const inks = data.map(({ from, to, ...own }) => {
    const [a, b] = [said.get(from), said.get(to)]
    return inkOf([own, a, b].find((one) => one?.tone || one?.color) ?? { tone, color }, 0)
  })
  const inkOfBar = (id: string) => inkOf([said.get(id)].find((one) => one?.tone || one?.color) ?? { tone, color }, 0)
  const spot = read !== null ? spotOf(read) : null
  const heights = spot?.height ?? LENS.slim
  const where = (x: number, y: number): Spot => ({ x, y, width: LENS.slim, height: heights })
  const reads = read !== null ? told(read) : null
  const caption = label ?? (labelledBy ? undefined : valueLabel)

  return (
    <div ref={root} className={`not-prose [:where(&)]:relative min-w-0 ${fills(className)} [:where(&)]:text-start ${className}`} {...rest}>
      <div ref={room} className="relative isolate" style={{ height: some ? height : undefined }}>
        {!some && <div className="grid min-h-40 place-items-center">{typeof empty === 'string' ? <GlassEmptyState size="sm" title={empty} /> : empty}</div>}
        {layout && (
          <>
            <svg ref={svg} aria-hidden width={layout.width} height={height} className="absolute inset-0 overflow-visible print:opacity-100!" style={{ opacity: ready ? undefined : 0 }}>
              {layout.bands.map(({ i }) => (
                <path key={layout.keys.get(i)} {...inks[i]} data-mark={layout.keys.get(i)} fill={INK} fillOpacity={isRead(i) ? BAND.read : BAND.rest} />
              ))}
              {layout.bars.map(({ one }) => (
                <rect key={graph.ids[one]} {...inkOfBar(graph.ids[one])} data-mark={`bar ${graph.ids[one]}`} width={px(layout.wide)} fill={INK} />
              ))}
            </svg>
            <div ref={names} aria-hidden className="absolute inset-0 text-xs leading-4">
              {layout.written.map(({ one, x, y, ends, most, two }) => {
                // (The pane says it, and lies over a part of it.)
                const gone = now ? (now.band ? graph.pairs[now.band.i].includes(one) : now.bar.one === one) : false
                return (
                  <span key={graph.ids[one]} className={`absolute flex -translate-y-1/2 gap-1.5 transition-opacity duration-150 ${gone ? 'opacity-0' : ''} ${ends ? 'justify-end text-right' : 'text-left'}`} style={{ [ends ? 'right' : 'left']: x, top: y, maxWidth: most }}>
                    <span dir="auto" className={`min-w-0 font-medium ${two ? 'line-clamp-2 leading-[14px] wrap-break-word' : 'truncate'}`}>
                      {shown[one]}
                    </span>
                    {layout.numbers && layout.amountOf.get(one) && <span className="shrink-0 whitespace-nowrap tabular-nums">{layout.amountOf.get(one)}</span>}
                  </span>
                )
              })}
            </div>
            <div {...reading.props} data-drawer-no-drag="" data-carousel-no-drag="" aria-label={caption} aria-labelledby={labelledBy} className={`absolute inset-0 touch-pan-y rounded-[8px] select-none [-webkit-touch-callout:none] ${FOCUS} focus-visible:outline-offset-8!`} />
            {spot && reads && (
              <ReadingGlass open={reading.active !== null} at={spot.x} across={spot.y} where={where} width={LENS.slim} height={heights} corners="rounded-[14px]" room={{ width: layout.width, height }} rtl={layout.rtl} level optics={RIM} keyed={reading.keyed} follow={follow}>
                <p className="flex flex-wrap items-center gap-x-1 text-xs leading-4 wrap-anywhere opacity-70">
                  <span dir="auto">{reads.from}</span>
                  {reads.to !== null && (
                    <>
                      <Glyph name="arrow-right" className="size-3" />
                      <span dir="auto">{reads.to}</span>
                    </>
                  )}
                </p>
                {reads.lines.map((line, k) => (
                  <Value key={k} name={'name' in line ? line.name : undefined} value={line.value} text={line.text} least={0} />
                ))}
              </ReadingGlass>
            )}
          </>
        )}
      </div>
      {some && (
        <Sheet
          caption={caption}
          corner={fromLabel}
          heads={[toLabel, valueLabel, ofSourceLabel]}
          names={flows.map(({ from }) => nameOf(from))}
          cells={flows.map(({ from, to }, i) => [nameOf(to), values[i] === values[i] ? say(values[i]) : '', values[i] > 0 ? percent(values[i] / outs.get(from)!) : ''])}
        />
      )}
    </div>
  )
}

export default GlassSankeyChart

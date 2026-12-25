'use client'

// GlassFlowDiagram — steps, the ways between them and the questions where they part: a drawing of how
// something goes, which places itself.
//
//   <GlassFlowDiagram
//     aria-label="An order"
//     data={[
//       { from: 'Order', to: 'In stock?' },
//       { from: 'In stock?', to: 'Pack', label: 'Yes' },
//       { from: 'In stock?', to: 'Reorder', label: 'No' },
//       { from: 'Reorder', to: 'In stock?' },
//     ]}
//   />
//
// `data` are the ways. The steps are found in them by their names: each stands after the last one that leads
// to it, in the order in which few ways cross. A way that leads back goes round the outside. What nothing
// leads to and what leads nowhere have round ends, and a step with several ways that are named has the mark of a
// question; `kind` says otherwise. Say more of a step in `nodes`: another name to show, an icon, a colour, a
// `description` that is read on the pane.
// It runs downwards, or in the direction of reading with `orientation="horizontal"`. Steps get narrower with
// their place, and where they cannot any more the drawing scrolls sideways.
// Point at a step, touch it or reach the drawing with Tab: clear glass lies over it and its ways turn blue.
// The steps are plain and stand in a grid, so they are there without a script; the ways are SVG. Needs UI SDK's
// packages, as Chart does.
// Under reduced motion nothing travels: the ways fade in, and the lens is on each step at once. Without WebGL2
// the lens is a plain ring, and the pane a frosted one.
// COPY VERBATIM. MIT, see LICENSE.

import { useEffect, useId, useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type HTMLAttributes, type ReactNode } from 'react'

import { getGlassEngine } from './engine'
import { DRAW, INK as LINE_INK, inkOf, pictureAgain, ReadingGlass, RIM, Sheet, useLinger, useMoves, usePlace, useReading, useSame, useSeen, type Spot, type Tracks } from './glass-chart'
import { GlassEmptyState } from './glass-empty-state'
import { align, circles, columnsOf, untangle, type Pair } from './glass-graph'
import { fills, INK, PLATE, QUIET, SHAPED, still, TONE, useValue, type GlassTone } from './glass-parts'
import { GlassScrollArea } from './glass-scroll-area'

export type GlassFlowWay = {
  /** The step it comes from: its name, or its `id` in `nodes`. */
  from: string
  /** The step it goes to. */
  to: string
  /** What is written on it: the answer it stands for. */
  label?: string
}

export type GlassFlowNode = {
  /** As `from` and `to` name it. */
  id: string
  /** The name that is shown. Default: the `id`. */
  label?: string
  /** Read on the pane beside it. */
  description?: string
  /** Before its name. */
  icon?: ReactNode
  /** What it is: a `step`, an `end` (where it begins or is over), a `choice`. Default: by its ways. */
  kind?: 'step' | 'end' | 'choice'
  /** Its colour. Default none. */
  tone?: GlassTone
}

export type GlassFlowDiagramProps = {
  /** The ways between the steps. */
  data: GlassFlowWay[]
  /** What is to be said of the steps. Those you leave out are there all the same, and one with no way to it or from it stands by itself. */
  nodes?: GlassFlowNode[]
  /** Which way it runs. Default `vertical`. */
  orientation?: 'vertical' | 'horizontal'
  /** Over the steps in the table a screen reader has. Default `Step`. */
  stepLabel?: string
  /** Over what they lead to, and before it where one is read out. Default `Leads to`. */
  leadsToLabel?: string
  /** Over their descriptions there. Default `Description`. */
  descriptionLabel?: string
  /** What is said when there are no steps. Default `Nothing here`. */
  empty?: ReactNode
  /** The step that is read, by its name (or `id`), yours to keep with `onActiveChange`; null for none. */
  active?: string | null
  /** The one that is read at first. Default null. */
  defaultActive?: string | null
  /** Runs with a step as the glass comes to it, and with null as it goes. */
  onActiveChange?: (active: string | null) => void
  /** On the whole: its width (that of its place by default). */
  className?: string
} & Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'className' | 'color'>

/** A step is so many places of the grid wide (or high), and a way that goes by it one. */
const SIZE = 4
/** How wide a step's room may be, and the least of it; from one row to the next, and where there are words between them, also beside each other (px). */
const STEP = { most: 184, least: 104, gap: 44, words: 64, across: 88 }
/** A lane for a way that leads back, and one with words on it; and how far from a row it turns: a little further for each lane, so that two are not one. */
const LANE = { wide: 20, words: 64, turn: 14, apart: 6 }
/** Round all of it, for the rim of the outer steps. */
const EDGE = 8
/** How far the lens reaches past a step, the arrow's head, its distance from the step, and a round turn. */
const OVER = 6
const HEAD = 5
const AWAY = 3
const ROUND = 12

const turnOf = (lane: number) => LANE.turn + LANE.apart * (lane % 4)

const px = (v: number) => Math.round(v * 100) / 100

type Graph = ReturnType<typeof graphOf>
/** The steps and the ways between them: rows, places in them, lanes round the outside. */
function graphOf(ways: { from: string; to: string; label: string }[], first: string[]) {
  const ids = [...new Set([...first, ...ways.flatMap(({ from, to }) => [from, to])])]
  const n = ids.length
  const at = new Map(ids.map((id, i) => [id, i]))
  // (Two ways between the same two steps are one line, with the words of both.)
  const lines = new Map<string, { from: number; to: number; label: string }>()
  for (const { from, to, label } of ways) {
    const key = JSON.stringify([from, to])
    const was = lines.get(key)
    if (!was) lines.set(key, { from: at.get(from)!, to: at.get(to)!, label })
    else if (label) was.label = was.label ? `${was.label}, ${label}` : label
  }
  const all = [...lines.values()].map((line, i) => ({ ...line, key: [...lines.keys()][i] }))
  const back = circles(n, all.map(({ from, to }): Pair => [from, to]))
  const on = all.filter((_, i) => !back.has(i))
  const row = columnsOf(n, on.map(({ from, to }): Pair => [from, to]))
  // What nothing leads to stands right before the first thing it leads to.
  const next = new Array<number>(n).fill(Infinity)
  const led = new Set(on.map(({ to }) => to))
  for (const { from, to } of on) next[from] = Math.min(next[from], row[to])
  ids.forEach((_, i) => {
    if (!led.has(i) && next[i] < Infinity) row[i] = next[i] - 1
  })
  let count = 0
  for (const r of row) count = Math.max(count, r + 1)
  const rows: number[][] = Array.from({ length: count }, () => [])
  ids.forEach((_, i) => rows[row[i]].push(i))
  let more = n
  const pairs: Pair[] = []
  const passes = on.map(({ from, to }) => {
    const way = [from]
    for (let r = row[from] + 1; r < row[to]; r++) {
      rows[r].push(more)
      way.push(more++)
    }
    way.push(to)
    for (let k = 1; k < way.length; k++) pairs.push([way[k - 1], way[k]])
    return way
  })
  const sorted = untangle(rows, pairs)
  const places = align(sorted, pairs, n, SIZE)
  let wide = SIZE
  for (const [one, place] of places) wide = Math.max(wide, place + (one < n ? SIZE : 1))

  // A way that leads back goes round the side where less stands between it and its two steps, in a lane that is free all the way.
  const lanes: { words: boolean; taken: [number, number][] }[][] = [[], []]
  const order = new Map(sorted.flatMap((list) => list.map((one, i) => [one, [i, list.length - 1 - i]] as const)))
  const loops = all
    .filter((_, i) => back.has(i))
    .sort((a, b) => row[a.from] - row[a.to] - (row[b.from] - row[b.to]))
    .map((line) => {
      const [a, b] = [order.get(line.from)!, order.get(line.to)!]
      const side = a[0] + b[0] < a[1] + b[1] ? 0 : 1
      const span: [number, number] = [row[line.to], row[line.from]]
      const words = !!line.label
      let lane = lanes[side].findIndex(({ taken }) => taken.every(([from, to]) => span[0] > to || span[1] < from))
      if (lane < 0) lane = lanes[side].push({ words, taken: [] }) - 1
      lanes[side][lane].taken.push(span)
      lanes[side][lane].words ||= words
      return { ...line, side, lane, leaves: a[side] === 0, comes: b[side] === 0 }
    })
  /** After which rows there are words. */
  const spoken = new Set(on.flatMap(({ from, label }) => (label ? row[from] : [])))
  const outs = new Array<number>(n).fill(0)
  const named = new Array<number>(n).fill(0)
  const comes = new Array<number>(n).fill(0)
  for (const { from, to, label } of all) {
    outs[from]++
    comes[to]++
    if (label) named[from]++
  }
  return { ids, all, on, passes, loops, lanes, rows: sorted, row, places, wide, spoken, outs, named, comes }
}

type Box = { x: number; y: number; w: number; h: number }
/** What the browser has made of the grid: every step's box and every label's size, in the drawing's px, whatever is still on its way. */
type Measured = { width: number; height: number; boxes: (Box | null)[]; words: Record<string, [w: number, h: number]> }

const xAt = (a: number, b: number, t: number) => a + (b - a) * (1.5 * t * (1 - t) + t ** 3)
const ease = (t: number) => t * t * (3 - 2 * t)

/** Where the ways run and their words stand. `m` is along the drawing and `c` across it; both begin where reading does. */
function layOut(graph: Graph, { width, height, boxes, words }: Measured, across: boolean, rtl: boolean, pads: number[][]) {
  const { ids, rows, row, places, wide } = graph
  const n = ids.length
  const flip = (x: number) => (rtl ? width - x : x)
  const point = (m: number, c: number): [number, number] => (across ? [flip(m), c] : [flip(c), m])
  const of = (one: number) => {
    const { x, y, w, h } = boxes[one] ?? { x: 0, y: 0, w: 0, h: 0 }
    const start = rtl ? width - x - w : x
    return across ? { m: start, c: y, long: w, deep: h } : { m: y, c: start, long: h, deep: w }
  }
  const spans = rows.map((list) => {
    let [from, to] = [Infinity, -Infinity]
    for (const one of list)
      if (one < n) {
        const { m, long } = of(one)
        from = Math.min(from, m)
        to = Math.max(to, m + long)
      }
    return [from, to]
  })
  const edge = across ? EDGE : 0
  const before = pads[0].reduce((sum, w) => sum + w, edge)
  const inner = (across ? height : width) - before - pads[1].reduce((sum, w) => sum + w, edge)
  const middle = (one: number) => {
    if (one >= n) return before + ((places.get(one)! + 0.5) / wide) * inner
    const { c, deep } = of(one)
    return c + deep / 2
  }

  const goal: Tracks = {}
  const taken: Box[] = []
  const put = (key: string, spots: [m: number, c: number][]) => {
    const [w, h] = words[key]
    let best = spots[0]
    let least = Infinity
    for (const spot of spots) {
      const [x, y] = point(...spot)
      const on = taken.reduce((sum, b) => sum + Math.max(0, Math.min(b.x + b.w, x + w / 2) - Math.max(b.x, x - w / 2) + 4) * Math.max(0, Math.min(b.y + b.h, y + h / 2) - Math.max(b.y, y - h / 2)), 0)
      if (on < least - 0.5) {
        least = on
        best = spot
      }
    }
    const [x, y] = point(...best)
    taken.push({ x: x - w / 2, y: y - h / 2, w, h })
    goal[`word ${key}`] = [x, y]
  }

  graph.on.forEach(({ from, to, label, key }, i) => {
    const way = graph.passes[i]
    const last = of(to)
    const points: [number, number][] = [[of(from).m + of(from).long, middle(from)]]
    way.forEach((one, k) => {
      const [start, end] = spans[row[from] + k]
      // (The last piece is straight, for the head of the arrow.)
      if (k > 0) points.push([k < way.length - 1 ? start : start - AWAY - HEAD, middle(one)])
      if (k < way.length - 1) points.push([end, middle(one)])
    })
    points.push([last.m - AWAY, middle(to)])
    goal[`way ${key}`] = points.flatMap(([m, c]) => point(m, c))
    if (label && words[key]) {
      const [[m0, c0], [m1, c1]] = [points[1], points[2]]
      // (Where many leave one step their words are read near where they go, and where many come together near where they come from.)
      const spots = words[key][1] > 20 && !across ? (graph.outs[from] === 1 ? [0.42, 0.5, 0.3] : [0.62, 0.7, 0.5, 0.42]) : graph.outs[from] === 1 ? [0.38, 0.5, 0.28, 0.62] : graph.comes[to] === 1 ? [0.62, 0.5, 0.7, 0.38] : [0.5, 0.38, 0.62, 0.28, 0.7, 0.2, 0.8]
      put(key, spots.map((t) => [xAt(m0, m1, t), c0 + (c1 - c0) * ease(t)]))
    }
  })

  for (const { from, to, label, key, side, lane, leaves, comes } of graph.loops) {
    const past = pads[side].slice(0, lane).reduce((sum, w) => sum + w, 0) + pads[side][lane] / 2
    const c = side ? before + inner + past : before - past
    const [a, b] = [of(from), of(to)]
    const rim = ({ c, deep }: typeof a) => (side ? c + deep : c)
    // (One that both leaves and comes back at the same side does so at two heights.)
    const both = from === to || graph.loops.some((loop) => loop.side === side && loop.to === from && loop.comes)
    const points: [number, number][] = []
    if (leaves) {
      const m = a.m + a.long * (both ? 0.7 : 0.5)
      points.push([m, rim(a)], [m, c])
    } else {
      const m = spans[row[from]][1] + turnOf(lane)
      points.push([a.m + a.long, middle(from)], [m, middle(from)], [m, c])
    }
    if (comes) {
      const m = b.m + b.long * (from === to || graph.loops.some((loop) => loop.side === side && loop.from === to && loop.leaves) ? 0.3 : 0.5)
      points.push([m, c], [m, rim(b) + (side ? AWAY : -AWAY)])
    } else {
      const m = spans[row[to]][0] - turnOf(lane)
      points.push([m, c], [m, middle(to)], [b.m - AWAY, middle(to)])
    }
    goal[`loop ${key}`] = points.flatMap(([m, c]) => point(m, c))
    const turn = points.findIndex(([, at]) => at === c)
    if (label && words[key]) put(key, [[(points[turn][0] + points[turn + 1][0]) / 2, c]])
  }
  boxes.forEach((box, i) => {
    if (box) goal[`step ${ids[i]}`] = [box.x, box.y]
  })
  return goal
}

const pointsOf = (track: number[]) => Array.from({ length: track.length / 2 }, (_, k) => [track[2 * k], track[2 * k + 1]])
/** The head of an arrow, the way its last piece runs: level or upright. */
function headPath(track: number[]) {
  const [[x0, y0], [x, y]] = pointsOf(track).slice(-2)
  const level = Math.abs(x - x0) > Math.abs(y - y0)
  const back = -HEAD * (Math.sign(level ? x - x0 : y - y0) || 1)
  return level ? `M${px(x + back)} ${px(y - HEAD)}L${px(x)} ${px(y)}L${px(x + back)} ${px(y + HEAD)}` : `M${px(x - HEAD)} ${px(y + back)}L${px(x)} ${px(y)}L${px(x + HEAD)} ${px(y + back)}`
}
/** A way that goes on: straight beside a step, and from row to row a curve that is level with the way it runs at both ends. */
function wayPath(track: number[], across: boolean) {
  const points = pointsOf(track)
  let path = `M${px(points[0][0])} ${px(points[0][1])}`
  for (let k = 1; k < points.length; k++) {
    const [[x0, y0], [x, y]] = [points[k - 1], points[k]]
    const [mx, my] = [px((x0 + x) / 2), px((y0 + y) / 2)]
    path += k % 2 ? `L${px(x)} ${px(y)}` : across ? `C${mx} ${px(y0)} ${mx} ${px(y)} ${px(x)} ${px(y)}` : `C${px(x0)} ${my} ${px(x)} ${my} ${px(x)} ${px(y)}`
  }
  return path
}
/** One that leads back: straight, with round turns. */
function loopPath(track: number[]) {
  const points = pointsOf(track)
  let path = `M${px(points[0][0])} ${px(points[0][1])}`
  for (let k = 1; k < points.length - 1; k++) {
    const [a, b, c] = [points[k - 1], points[k], points[k + 1]]
    const [far, on] = [Math.hypot(b[0] - a[0], b[1] - a[1]), Math.hypot(c[0] - b[0], c[1] - b[1])]
    const r = Math.min(ROUND, far / 2, on / 2)
    const near = (to: number[], length: number) => `${px(b[0] + ((to[0] - b[0]) * r) / (length || 1))} ${px(b[1] + ((to[1] - b[1]) * r) / (length || 1))}`
    path += `L${near(a, far)}Q${px(b[0])} ${px(b[1])} ${near(c, on)}`
  }
  const end = points[points.length - 1]
  return `${path}L${px(end[0])} ${px(end[1])}`
}

/**
 * For a lens over a thing that is itself on its way (new data, a branch that folds): it goes from thing to thing on its own
 * springs, and along with the one it is on, without a frame between them. `now` is where that one is seen. Gives where the lens
 * is to go and, for every place on that way, how far it is off by then.
 */
export function useRide(key: unknown, goal: { x: number; y: number } | null, now: (key: unknown) => { x: number; y: number } | null) {
  const own = useRef({ key: null as unknown, base: { x: 0, y: 0 }, off: { x: 0, y: 0 } })
  const shift = () => {
    const { key, base, off } = own.current
    const at = now(key) ?? base
    return { x: off.x + at.x - base.x, y: off.y + at.y - base.y }
  }
  if (goal && key !== own.current.key) {
    const off = own.current.key === null ? { x: 0, y: 0 } : shift()
    own.current = { key, base: now(key) ?? goal, off }
  } else if (!goal && own.current.key !== null) own.current = { key: null, base: { x: 0, y: 0 }, off: { x: 0, y: 0 } }
  const { base, off } = own.current
  return { at: base.x - off.x, across: base.y - off.y, shift }
}

export function GlassFlowDiagram({
  data,
  nodes,
  orientation = 'vertical',
  stepLabel = 'Step',
  leadsToLabel = 'Leads to',
  descriptionLabel = 'Description',
  empty = 'Nothing here',
  active: ownActive,
  defaultActive = null,
  onActiveChange,
  className = '',
  'aria-label': label,
  'aria-labelledby': labelledBy,
  ...rest
}: GlassFlowDiagramProps) {
  const across = orientation === 'horizontal'
  const root = useRef<HTMLDivElement>(null)
  const room = useRef<HTMLDivElement>(null)
  const grid = useRef<HTMLDivElement>(null)
  const svg = useRef<SVGSVGElement>(null)
  const follow = useRef<(() => void) | null>(null)
  const mask = useId()
  const place = usePlace(room)
  const seen = useSeen(room)

  const ways = useSame(data.map(({ from, to, label }) => ({ from: String(from ?? ''), to: String(to ?? ''), label: label ?? '' })))
  const first = useSame(nodes?.map(({ id }) => id) ?? [])
  const graph = useMemo(() => graphOf(ways, first), [ways, first])
  const { ids, rows, all, lanes } = graph
  const loops = useMemo(() => new Set(graph.loops.map(({ key }) => key)), [graph])
  const some = ids.length > 0
  const said = new Map(nodes?.map((node) => [node.id, node]))
  const nameOf = (id: string) => said.get(id)?.label ?? id

  const gaps = rows.slice(1).map((_, i) => (graph.spoken.has(i) ? (across ? STEP.across : STEP.words) : STEP.gap))
  /** The lanes at both sides, from the drawing outwards. */
  const pads = lanes.map((side) => side.map(({ words }) => (words && !across ? LANE.words : words ? LANE.wide + 8 : LANE.wide)))
  const [before, after] = pads.map((side) => side.reduce((sum, w) => sum + w, 0))
  const over = graph.loops.reduce((most, { to, comes, lane }) => (!comes && graph.row[to] === 0 ? Math.max(most, turnOf(lane) + 2) : most), EDGE)
  const under = graph.loops.reduce((most, { from, leaves, lane }) => (!leaves && graph.row[from] === rows.length - 1 ? Math.max(most, turnOf(lane) + 2) : most), EDGE)
  const steps = across ? rows.length : graph.wide / SIZE
  const beside = across ? gaps.reduce((sum, gap) => sum + gap, over + under) : before + after
  const sizes: CSSProperties = {
    width: `max(${Math.ceil(steps * STEP.least + beside)}px, min(100%, ${Math.ceil(steps * STEP.most + beside)}px))`,
    paddingInline: across ? `${over}px ${under}px` : `${before}px ${after}px`,
    paddingBlock: across ? `${before + EDGE}px ${after + EDGE}px` : `${over}px ${under}px`,
    // (Every place is as large as the others, and as what stands in them needs: so all is there before a script is.)
    [across ? 'gridTemplateRows' : 'gridTemplateColumns']: `repeat(${graph.wide}, minmax(0, 1fr))`,
    [across ? 'gridTemplateColumns' : 'gridTemplateRows']: rows.map((_, i) => `${i ? `${gaps[i - 1]}px ` : ''}${across ? 'minmax(0, 1fr)' : 'auto'}`).join(' '),
  }

  // What the grid has come to.
  const [measured, setMeasured] = useState<Measured | null>(null)
  const measure = useRef(() => {})
  measure.current = () => {
    const el = grid.current
    if (!el || !el.clientWidth) return
    const boxes: Measured['boxes'] = ids.map(() => null)
    const words: Measured['words'] = {}
    for (const child of el.children) {
      const { step, word } = (child as HTMLElement).dataset
      const { offsetLeft: x, offsetTop: y, offsetWidth: w, offsetHeight: h } = child as HTMLElement
      if (step !== undefined) boxes[+step] = { x, y, w, h }
      else if (word !== undefined) words[word] = [w, h]
    }
    const next = { width: el.clientWidth, height: el.clientHeight, boxes, words }
    setMeasured((was) => (JSON.stringify(was) === JSON.stringify(next) ? was : next))
  }
  useLayoutEffect(() => measure.current())
  useEffect(() => {
    if (!grid.current) return
    const size = new ResizeObserver(() => measure.current())
    size.observe(grid.current)
    // (A name that gets longer need not make the grid larger.)
    for (const child of grid.current.children) if ((child as HTMLElement).dataset.step !== undefined) size.observe(child)
    return () => size.disconnect()
  }, [graph])

  const rtl = place?.rtl ?? false
  const layout = useMemo(() => {
    if (!place || !measured || measured.boxes.length !== ids.length || measured.boxes.some((box) => !box)) return null
    return { goal: layOut(graph, measured, across, rtl, pads), measured }
    // `pads` go with the graph and the way it runs.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [place, measured, graph, across, rtl])

  // ── What is read ──
  const items = useMemo(() => rows.flatMap((list) => list.filter((one) => one < ids.length)), [rows, ids])
  const [active, setActive] = useValue<string | null>(ownActive, defaultActive, onActiveChange)
  const at = active === null ? -1 : items.findIndex((one) => ids[one] === active)
  const stops = useMemo(() => items.map((_, i) => i), [items])
  const leadsOf = (one: number) => all.flatMap(({ from, to, label }) => (from === one ? `${nameOf(ids[to])}${label ? ` (${label})` : ''}` : [])).join(', ')
  const find = (x: number, y: number) => {
    const index = items.findIndex((one) => {
      const box = measured?.boxes[one]
      return box && x >= box.x - OVER && x <= box.x + box.w + OVER && y >= box.y - OVER && y <= box.y + box.h + OVER
    })
    return index < 0 ? null : index
  }
  const reading = useReading(root, { active: at < 0 ? null : at, onActiveChange: (index) => setActive(index === null ? null : ids[items[index]]) }, stops, !across, find, (i) => {
    const leads = leadsOf(items[i])
    const description = said.get(ids[items[i]])?.description
    return `${nameOf(ids[items[i]])}${description ? `, ${description}` : ''}${leads ? `. ${leadsToLabel} ${leads}` : ''}`
  })
  const last = useLinger(reading.active)
  const read = last !== null && last < items.length ? items[last] : null
  const now = reading.active !== null ? items[reading.active] : null

  // The box that scrolls sideways, and how far it has gone. The glass lies over it and not in it, so that its pane is never cut.
  const view = () => grid.current?.parentElement?.parentElement ?? null
  const wider = !!place && !!measured && measured.width > place.width + 1
  /** Where the drawing begins in its place: it stands in the middle where there is more room than it needs. */
  const start = () => (grid.current && room.current ? grid.current.getBoundingClientRect().left - room.current.getBoundingClientRect().left : 0)
  const box = read !== null ? measured?.boxes[read] : null
  /** The pane rather stands on the side where it lies on no step. */
  const free = (side: 1 | -1) => box && !measured!.boxes.some((other) => other && (other.x - box.x) * side > 0 && other.y < box.y + box.h && other.y + other.h > box.y)
  const tracks = useRef<Tracks>({})
  const ride = useRide(read !== null && box ? ids[read] : null, box ? { x: box.x + box.w / 2, y: box.y + box.h / 2 } : null, (id) => {
    const track = tracks.current[`step ${id}`]
    const size = measured?.boxes[ids.indexOf(String(id))]
    return track && size ? { x: track[0] + size.w / 2, y: track[1] + size.h / 2 } : null
  })
  const spot = box && { x: box.x + box.w / 2, y: box.y + box.h / 2, width: box.w + 2 * OVER, height: box.h + 2 * OVER, side: free(1) ? (1 as const) : free(-1) ? (-1 as const) : undefined }
  useLayoutEffect(() => {
    const [box, el] = [now !== null ? measured?.boxes[now] : null, view()]
    if (!reading.keyed.current || !box || !el || !wider) return
    const [from, to] = [grid.current!.getBoundingClientRect().left - el.getBoundingClientRect().left + box.x, box.w]
    const more = from < 32 ? from - 32 : from + to > el.clientWidth - 32 ? from + to - el.clientWidth + 32 : 0
    if (more) el.scrollBy({ left: more, behavior: still() ? 'instant' : 'smooth' })
  }, [now])

  // ── Moving ──
  const paint = (now: Tracks) => {
    tracks.current = now
    const el = grid.current
    if (!el || !layout) return
    for (const child of el.children) {
      const { step, word } = (child as HTMLElement).dataset
      if (step !== undefined) {
        const [track, box] = [now[`step ${ids[+step]}`], layout.measured.boxes[+step]]
        if (!track || !box) continue
        const [x, y] = [px(track[0] - box.x), px(track[1] - box.y)]
        ;(child as HTMLElement).style.transform = x || y ? `translate(${x}px, ${y}px)` : ''
      } else if (word !== undefined) {
        const track = now[`word ${word}`]
        if (track) (child as HTMLElement).style.transform = `translate(${px(track[0])}px, ${px(track[1])}px) translate(-50%, -50%)`
      }
    }
    svg.current?.querySelectorAll<SVGElement>('[data-way]').forEach((mark) => {
      const key = mark.dataset.way!
      if (mark instanceof SVGPathElement) {
        const [on, round] = [now[`way ${key}`], now[`loop ${key}`]]
        const track = on ?? round
        if (track) mark.setAttribute('d', 'head' in mark.dataset ? headPath(track) : on ? wayPath(on, across) : loopPath(track))
      } else {
        const [track, size] = [now[`word ${key}`], layout.measured.words[key]]
        if (!track || !size) return
        for (const [name, value] of Object.entries({ x: track[0] - size[0] / 2 - 3, y: track[1] - size[1] / 2 - 1, width: size[0] + 6, height: size[1] + 2 })) mark.setAttribute(name, String(px(value)))
      }
    })
    follow.current?.()
  }
  const ready = seen && !!layout
  const [drawn, setDrawn] = useState(false)
  const goal = useSame(layout?.goal ?? null)
  const again = () => pictureAgain(svg.current)
  useMoves(goal, null, '', place, seen, paint, again)
  useLayoutEffect(() => {
    const el = svg.current
    if (!ready || !el) return
    setDrawn(true)
    const moves = !still() && getGlassEngine()
    const shut = !across ? 'inset(-8px -8px 100% -8px)' : rtl ? 'inset(-8px -8px -8px 100%)' : 'inset(-8px 100% -8px -8px)'
    const run = el.animate(moves ? { clipPath: [shut, 'inset(-8px)'] } : { opacity: [0, 1] }, moves ? DRAW : { duration: 250, easing: 'ease-out' })
    run.onfinish = () => pictureAgain(el)
    return () => run.cancel()
  }, [ready])
  // (The ways of the step under the lens have another colour now.)
  useLayoutEffect(() => pictureAgain(svg.current), [reading.active])

  const reads = read !== null ? said.get(ids[read]) : undefined
  const described = !!nodes?.some(({ description }) => description)
  const caption = label ?? (labelledBy ? undefined : stepLabel)
  const [plain, lit] = [inkOf({ tone: 'neutral' }, 0), inkOf({ tone: 'blue' }, 0)]
  const come = drawn ? 'transition-opacity duration-150 starting:opacity-0' : ''

  return (
    <div ref={root} className={`not-prose relative min-w-0 ${fills(className)} ${className}`} {...rest}>
      <div ref={room} className="relative isolate rounded-[14px] has-[[role=slider]:focus-visible]:outline-2 has-[[role=slider]:focus-visible]:outline-offset-2 has-[[role=slider]:focus-visible]:outline-[#3291FF] has-[[role=slider]:focus-visible]:outline-solid">
        {!some && <div className="grid min-h-40 place-items-center">{typeof empty === 'string' ? <GlassEmptyState size="sm" title={empty} /> : empty}</div>}
        {some && (
          <GlassScrollArea orientation="horizontal" className="w-full" contentClassName="w-full!" onScroll={() => follow.current?.()}>
            <div ref={grid} className="relative mx-auto grid" style={sizes}>
              <svg ref={svg} aria-hidden width={measured?.width ?? 0} height={measured?.height ?? 0} className="pointer-events-none absolute top-0 left-0 overflow-visible print:opacity-100!" style={{ opacity: ready ? undefined : 0 }}>
                <mask id={mask} maskUnits="userSpaceOnUse" x={0} y={0} width={measured?.width ?? 0} height={measured?.height ?? 0}>
                  <rect width="100%" height="100%" fill="#fff" />
                  {all.map(({ label, key }) => label && <rect key={key} data-way={key} rx={4} fill="#000" />)}
                </mask>
                {/* (The heads are not cut by a word that stands close to them.) */}
                {[false, true].map((heads) => (
                  <g key={String(heads)} mask={heads ? undefined : `url(#${mask})`} fill="none" strokeLinecap="round" strokeLinejoin="round">
                    {all.map(({ from, to, key }) => {
                      const on = now !== null && (from === now || to === now)
                      const ink = on ? lit : plain
                      return <path key={key} style={ink.style} data-way={key} data-head={heads ? '' : undefined} data-on={on || undefined} stroke={LINE_INK} strokeWidth={on ? 2 : 1.5} className={`${ink.className} ${come}`} />
                    })}
                  </g>
                ))}
              </svg>
              {ids.map((id, one) => {
                const { icon, tone, kind = graph.outs[one] > 1 && graph.named[one] > 1 ? 'choice' : !graph.outs[one] !== !graph.comes[one] ? 'end' : 'step' } = said.get(id) ?? {}
                const [line, from] = [2 * graph.row[one] + 1, graph.places.get(one)! + 1]
                const corners = kind === 'end' ? 'rounded-[20px]' : 'rounded-[14px]'
                return (
                  <div
                    key={id}
                    data-step={one}
                    aria-hidden
                    className={`relative flex min-h-10 min-w-0 flex-wrap content-center items-center justify-center gap-x-2 gap-y-1 self-center p-2.5 text-center text-[13px] leading-[18px] font-medium ${corners} ${PLATE} ${INK} ${SHAPED} ${across ? 'my-2' : 'mx-2'} ${come}`}
                    style={across ? { gridColumn: line, gridRow: `${from} / span ${SIZE}` } : { gridRow: line, gridColumn: `${from} / span ${SIZE}` }}
                  >
                    {tone && tone !== 'neutral' && <span className={`absolute inset-0 rounded-[inherit] ${TONE[tone].wash}`} />}
                    {(icon || kind === 'choice') && (
                      <span className={`relative grid size-4 shrink-0 place-items-center [&_svg]:size-4 ${TONE[tone ?? 'neutral'].text} ${tone ? '' : 'opacity-60'}`}>
                        {icon ?? (
                          // (The mark of a question in every such drawing, which Glyph has not.)
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinejoin="round">
                            <path d="M12 3.5 20.5 12 12 20.5 3.5 12Z" />
                          </svg>
                        )}
                      </span>
                    )}
                    <span dir="auto" className="relative max-w-full min-w-0 wrap-break-word hyphens-auto">
                      {nameOf(id)}
                    </span>
                  </div>
                )
              })}
              {all.map(({ label, key }) =>
                label ? (
                  <span key={key} data-word={key} aria-hidden dir="auto" className={`pointer-events-none absolute top-0 left-0 line-clamp-2 w-max text-center text-xs leading-[14px] font-medium wrap-break-word ${across || loops.has(key) ? 'max-w-16' : 'max-w-24'} ${QUIET} ${come}`} style={{ opacity: ready ? undefined : 0 }}>
                    {label}
                  </span>
                ) : null,
              )}
              <div {...reading.props} data-drawer-no-drag="" data-carousel-no-drag="" aria-label={caption} aria-labelledby={labelledBy} className={`absolute inset-0 z-1 outline-none select-none [-webkit-touch-callout:none] ${wider ? '[touch-action:pan-x_pan-y]' : 'touch-pan-y'}`} />
            </div>
          </GlassScrollArea>
        )}
        {spot && place && measured && (
          <ReadingGlass open={reading.active !== null} at={ride.at} across={ride.across} where={(x, y): Spot => ({ ...spot, x: start() + x + ride.shift().x, y: y + ride.shift().y })} width={spot.width} height={spot.height} corners="rounded-[20px]" room={{ width: place.width, height: measured.height }} rtl={rtl} level least={100} optics={RIM} keyed={reading.keyed} follow={follow}>
            {read !== null && reads?.description && (
              <>
                <p dir="auto" className="text-xs leading-4 wrap-anywhere opacity-70">
                  {nameOf(ids[read])}
                </p>
                <p dir="auto" className="mt-0.5 wrap-anywhere">
                  {reads.description}
                </p>
              </>
            )}
          </ReadingGlass>
        )}
      </div>
      {some && <Sheet caption={caption} corner={stepLabel} heads={described ? [leadsToLabel, descriptionLabel] : [leadsToLabel]} names={items.map((one) => nameOf(ids[one]))} cells={items.map((one) => [leadsOf(one), ...(described ? [said.get(ids[one])?.description ?? ''] : [])])} />}
    </div>
  )
}

export default GlassFlowDiagram

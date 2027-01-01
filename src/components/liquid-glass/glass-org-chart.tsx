'use client'

// GlassOrgChart — who works with whom: people on small plates, each under the one they report to.
//
//   <GlassOrgChart
//     aria-label="The house"
//     items={[{ value: 'ana', label: 'Ana Beridze', description: 'Owner', children: [
//       { value: 'mateo', label: 'Mateo Silva', description: 'Kitchen' },
//       { value: 'lena', label: 'Lena Vogt', description: 'Garden' },
//     ] }]}
//   />
//
// `items` are a tree, as GlassTreeView's: the same names, the same keys. A press chooses somebody: clear glass
// lies over them, and the line from them up to the top turns blue. The disc under a plate folds in who
// stands below it and says how many they are.
// It fits its place. The people of one level stand side by side for as many levels as there is width for, and
// from there on under each other; where not even the first level has room, all of it is an outline. So a phone
// has the same chart and nothing scrolls sideways. A team of people who lead nobody is always a list.
// The plates stand where the page puts them, so they are there without a script. The lines are SVG and follow
// the plates in every frame. UI SDK's Tree owns the behaviour (keys, typing to a name, what is open and
// chosen, ARIA). Needs @ui-sdk/core and @ui-sdk/react.
// Under reduced motion nothing travels: what opens fades in where it belongs. Without WebGL2 the glass is a plain ring.
// COPY VERBATIM. MIT, see LICENSE.

import { Tree, TreeGroup, TreeItem, TreeItemIndicator, TreeItemLabel } from '@ui-sdk/react/tree'
import { useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type HTMLAttributes, type MouseEvent, type ReactNode } from 'react'

import { getGlassEngine } from './engine'
import { GlassAvatar } from './glass-avatar'
import { DRAW, INK as LINE_INK, inkOf, pictureAgain, ReadingGlass, RIM, useLinger, useMoves, usePlace, useRide, useSame, useSeen, type Spot, type Tracks } from './glass-chart'
import { usePageLocale } from './glass-dates'
import { GlassEmptyState } from './glass-empty-state'
import { DISC, fills, Glyph, INK, PLATE, QUIET, SHAPED, still, useValue } from './glass-parts'

export type GlassOrgItem = {
  /** Their own in the whole chart. */
  value: string
  /** Their name, and what typing is matched against. */
  label: string
  /** What they do, under it. */
  description?: string
  /** Their picture. Without one they have their initials. */
  src?: string
  /** In place of a picture, for what is no person: a team, a post that is free. */
  icon?: ReactNode
  /** Who reports to them. */
  children?: GlassOrgItem[]
  /** Can be reached, and not chosen. */
  disabled?: boolean
}

export type GlassOrgChartProps = {
  /** The people, each with who reports to them. More than one can stand at the top. */
  items: GlassOrgItem[]
  /** Who is chosen, when it is yours to keep. `null`: nobody. */
  value?: string | null
  /** Who is chosen at first, when the chart keeps it itself. Default null. */
  defaultValue?: string | null
  /** Runs with the one who is chosen. */
  onValueChange?: (value: string | null) => void
  /** Whose people are in sight, when that is yours to keep. */
  expanded?: string[]
  /** Whose people are in sight at first. Default: everybody's. */
  defaultExpanded?: string[]
  /** Runs with those whose people are in sight. */
  onExpandedChange?: (expanded: string[]) => void
  /** What is said when there is nobody. Default `Nobody here`. */
  empty?: ReactNode
  disabled?: boolean
  /** The language of the numbers on the discs. Default: that of the page (`<html lang>`). */
  locale?: string
  /** On the whole: its width (that of its place by default). */
  className?: string
} & Omit<HTMLAttributes<HTMLDivElement>, 'defaultValue' | 'defaultChecked' | 'children' | 'className' | 'onChange'>

/** How wide a plate is where there is room, where there is little, and in an outline; and the least it can be (px). */
const PLATES = { most: 184, least: 136, outline: 320, last: 96 }
/** Between two side by side; from one level to the next; between two under each other, and to the first of them; how far those stand in; and under a disc that has nobody below it now (px). */
const GAP = { x: 16, y: 56, list: 10, first: 30, in: 28, disc: 16 }
/** A line's turn, and how far the lens reaches past a plate. */
const ROUND = 10
const OVER = 6
/** So many who lead nobody stand side by side under the one at the top; more are a list. */
const ROW = 4

// kit-ok: a plate is no fill of the text's colour: under the pointer it has more of its own cover, as Kanban's cards.
const LIT = 'hover:bg-white/80 dark:hover:bg-white/15 [[data-glass-tone=light]_&]:hover:bg-white/80 [[data-glass-tone=dark]_&]:hover:bg-white/15'

const px = (v: number) => Math.round(v * 100) / 100
type Look = { rows: number; plate: number; step: number }

/** Whether those under one stand side by side: down to the level `rows`, and never a list of people who lead nobody. */
const sideBySide = (children: GlassOrgItem[], level: number, rows: number) => level < rows && !(children.every((child) => !child.children?.length) && (level > 0 || children.length > ROW))
const levelsOf = (items: GlassOrgItem[]): number => items.reduce((most, { children }) => (children?.length ? Math.max(most, 1 + levelsOf(children)) : most), 0)

/** How far a list under the last one reaches past that one's plate: somebody stands over the middle of the plates below, and not of their lists. */
const past = ({ children }: GlassOrgItem, level: number, { rows, step }: Look): number =>
  !children?.length ? 0 : sideBySide(children, level, rows) ? past(children[children.length - 1], level + 1, { rows, step } as Look) : step * (1 + levelsOf(children))

/** How the whole of it fits into `width`: open or folded it is the same, so that nothing changes sides when a branch opens. */
function fit(items: GlassOrgItem[], width: number): Look {
  const levels = levelsOf(items)
  const wide = (all: GlassOrgItem[], level: number, rows: number, plate: number): number =>
    all.reduce((sum, { children }) => {
      if (!children?.length) return sum + plate
      const inner = sideBySide(children, level, rows) ? wide(children, level + 1, rows, plate) : GAP.in + children.reduce((most, child) => Math.max(most, wide([child], level + 1, rows, plate)), 0)
      return sum + Math.max(plate, inner)
    }, (all.length - 1) * GAP.x)
  // (Several at the top stand side by side too, or it is an outline.)
  for (let rows = Math.max(1, levels); rows > 0; rows--) {
    if (wide(items, 0, rows, PLATES.least) > width) continue
    let plate = PLATES.most
    while (plate > PLATES.least && wide(items, 0, rows, plate) > width) plate -= 4
    return { rows, plate, step: GAP.in }
  }
  const step = levels ? Math.max(8, Math.min(GAP.in, (width - PLATES.last) / levels)) : GAP.in
  return { rows: 0, plate: Math.max(PLATES.last, Math.min(PLATES.outline, width - step * levels)), step }
}

/** A line from one plate down to another: to its top, or, in a list, to its side. With round turns. */
function linePath([x, y, w, h]: number[], [x1, y1, w1, h1]: number[], list: number | null, rtl: boolean) {
  if (list !== null) {
    const way = rtl ? -1 : 1
    const from = rtl ? x + w - list : x + list
    const to = rtl ? x1 + w1 : x1
    const end = y1 + h1 / 2
    const r = Math.max(0, Math.min(ROUND, (to - from) * way, end - y - h))
    return `M${px(from)} ${px(y + h)}V${px(end - r)}Q${px(from)} ${px(end)} ${px(from + r * way)} ${px(end)}H${px(to)}`
  }
  const [from, to] = [x + w / 2, x1 + w1 / 2]
  // (The turn is at one height for all of a level, whichever plate is the higher one.)
  const turn = y1 - (GAP.y - 20) / 2
  const r = Math.max(0, Math.min(ROUND, Math.abs(to - from) / 2, y1 - turn, turn - y - h))
  const way = Math.sign(to - from)
  if (Math.abs(to - from) < 0.5) return `M${px(from)} ${px(y + h)}V${px(y1)}`
  return `M${px(from)} ${px(y + h)}V${px(turn - r)}Q${px(from)} ${px(turn)} ${px(from + r * way)} ${px(turn)}H${px(to - r * way)}Q${px(to)} ${px(turn)} ${px(to)} ${px(turn + r)}V${px(y1)}`
}

/** (A name of yours is never the name of a list's own, such as `__proto__`.) */
const keyOf = (value: string) => ` ${value}`
/** Right under the plate `up`. */
const under = (up: number[], [, , w, h]: number[]) => [up[0] + (up[2] - w) / 2, up[1] + (up[3] - h) / 2, w, h]

/** Where something stands in the chart, whatever is on its way there. */
function placeIn(root: HTMLElement, el: HTMLElement) {
  let [x, y] = [0, 0]
  for (let at: HTMLElement | null = el; at && at !== root; at = at.offsetParent as HTMLElement | null) {
    x += at.offsetLeft
    y += at.offsetTop
  }
  return [x, y]
}

export function GlassOrgChart({
  items: given,
  value: ownValue,
  defaultValue = null,
  onValueChange,
  expanded,
  defaultExpanded,
  onExpandedChange,
  empty = 'Nobody here',
  disabled = false,
  locale: ownLocale,
  className = '',
  'aria-label': label,
  'aria-labelledby': labelledBy,
  ...rest
}: GlassOrgChartProps) {
  const locale = usePageLocale(ownLocale)
  const root = useRef<HTMLDivElement>(null)
  const chart = useRef<HTMLDivElement>(null)
  const follow = useRef<(() => void) | null>(null)
  const place = usePlace(root)
  const seen = useSeen(root)
  const say = useMemo(() => new Intl.NumberFormat(locale), [locale])

  // Everybody by name: who is above them, how many are below.
  const people = useMemo(() => {
    const all = new Map<string, { item: GlassOrgItem; up: string | null; below: number }>()
    const walk = (list: GlassOrgItem[], up: string | null): number =>
      list.reduce((sum, item) => {
        const one = { item, up, below: 0 }
        all.set(item.value, one)
        one.below = walk(item.children ?? [], item.value)
        return sum + 1 + one.below
      }, 0)
    walk(given, null)
    return all
  }, [given])
  // Kept here is what has been folded and opened, and not all that is open: a team that comes later is in sight as the others were at first.
  const [turned, setTurned] = useState<ReadonlyMap<string, boolean>>(new Map())
  const [first] = useState(defaultExpanded)
  const shown = useMemo(() => new Set(expanded ?? [...people].flatMap(([one, { below }]) => (below && (turned.get(one) ?? first?.includes(one) ?? true) ? one : []))), [expanded, people, turned, first])
  const setShown = (next: string[]) => {
    const now = new Set(next)
    setTurned((was) => new Map([...was, ...[...people].flatMap(([one, { below }]) => (below && now.has(one) !== shown.has(one) ? [[one, now.has(one)] as const] : []))]))
    onExpandedChange?.(next)
  }
  const [value, setValue] = useValue<string | null>(ownValue, defaultValue, onValueChange)
  const chosen = value !== null && people.has(value) ? value : null
  /** The chosen one and everybody above them. */
  const chain = useMemo(() => {
    const up = new Set<string>()
    for (let at = chosen; at !== null && !up.has(at); at = people.get(at)?.up ?? null) up.add(at)
    return up
  }, [chosen, people])
  /** (Somebody under a branch that is folded is not in sight, and has no glass.) */
  const inSight = (one: string | null) => {
    if (one === null) return false
    for (let up = people.get(one)?.up ?? null; up !== null; up = people.get(up)?.up ?? null) if (!shown.has(up)) return false
    return true
  }

  const width = place?.width
  const look = useSame(useMemo(() => (width ? fit(given, width - 2) : { rows: Math.max(1, levelsOf(given)), plate: 160, step: GAP.in }), [given, width]))

  // ── Where everybody stands ──
  const [boxes, setBoxes] = useState<Record<string, number[]> | null>(null)
  const last = useRef<Tracks>({})
  const measure = useRef(() => {})
  measure.current = () => {
    const el = chart.current
    if (!el?.clientWidth) return
    const next: Record<string, number[]> = {}
    for (const card of el.querySelectorAll<HTMLElement>('[data-card]')) next[keyOf(card.dataset.card!)] = [...placeIn(el, card), card.offsetWidth, card.offsetHeight]
    setBoxes((was) => (JSON.stringify(was) === JSON.stringify(next) ? was : next))
  }
  useLayoutEffect(() => measure.current())
  useEffect(() => {
    if (!chart.current) return
    const size = new ResizeObserver(() => measure.current())
    size.observe(chart.current)
    for (const card of chart.current.querySelectorAll('[data-card]')) size.observe(card)
    return () => size.disconnect()
  }, [given, shown])

  const goal = useSame(
    useMemo(() => {
      if (!boxes || !place) return null
      const all: Tracks = {}
      for (const [key, box] of Object.entries(boxes)) {
        const one = key.slice(1)
        // Who is folded in goes under the one who folds them, and with reduced motion goes away where they are.
        let to = box
        for (let up = people.get(one)?.up ?? null; up !== null; up = people.get(up)?.up ?? null)
          if (!shown.has(up) && boxes[keyOf(up)]) to = still() ? (last.current[key] ?? box) : under(boxes[keyOf(up)], box)
        all[key] = to
      }
      last.current = all
      return all
    }, [boxes, place, people, shown]),
  )
  const [drawn, setDrawn] = useState(false)
  const now = useRef<Tracks>({})
  // (Whoever comes into sight comes out from under the one above them.)
  const born = useMemo(() => {
    if (!drawn || !goal) return null
    return Object.fromEntries(
      Object.entries(goal).map(([key, box]) => {
        const up = people.get(key.slice(1))?.up
        const from = up != null ? (now.current[keyOf(up)] ?? goal[keyOf(up)]) : null
        return [key, from ? under(from, box) : box]
      }),
    )
  }, [goal, drawn, people])
  const rtl = place?.rtl ?? false
  const paint = (tracks: Tracks) => {
    now.current = tracks
    const el = chart.current
    if (!el || !boxes) return
    for (const card of el.querySelectorAll<HTMLElement>('[data-card]')) {
      const [track, box] = [tracks[keyOf(card.dataset.card!)], boxes[keyOf(card.dataset.card!)]]
      if (!track || !box) continue
      const [x, y] = [px(track[0] - box[0]), px(track[1] - box[1])]
      card.style.transform = x || y ? `translate(${x}px, ${y}px)` : ''
    }
    for (const svg of el.querySelectorAll<SVGSVGElement>('svg[data-lines]')) {
      const from = tracks[keyOf(svg.dataset.lines!)]
      const [x, y] = placeIn(el, svg.parentElement!)
      if (!from) continue
      const at = ([a, b, ...size]: number[]) => [a - x, b - y, ...size]
      for (const line of svg.children) {
        const to = tracks[keyOf((line as SVGElement).dataset.line!)]
        if (to) line.setAttribute('d', linePath(at(from), at(to), svg.hasAttribute('data-list') ? look.step / 2 : null, rtl))
      }
    }
    follow.current?.()
  }
  const again = () => chart.current?.querySelectorAll<SVGSVGElement>('svg[data-lines]').forEach(pictureAgain)
  useMoves(goal, born, '', place, seen, paint, again)
  // (What has just come into the page has no line yet, though nobody moves for it: a new team under one who has none.)
  useLayoutEffect(() => {
    if (goal) paint(now.current)
  })
  const ready = seen && !!goal
  useLayoutEffect(() => {
    const el = chart.current
    if (!ready || !el) return
    setDrawn(true)
    const moves = !still() && getGlassEngine()
    const runs = [...el.querySelectorAll('svg[data-lines]')].map((svg) => svg.animate(moves ? { clipPath: ['inset(-4px -4px 100% -4px)', 'inset(-48px -4px -4px -4px)'] } : { opacity: [0, 1] }, moves ? DRAW : { duration: 250, easing: 'ease-out' }))
    return () => runs.forEach((run) => run.cancel())
  }, [ready])
  useLayoutEffect(again, [chosen])

  // ── The glass ──
  const read = useLinger(chosen !== null && inSight(chosen) ? [...people.keys()].indexOf(chosen) : null)
  const lensOn = read !== null ? [...people.keys()][read] : undefined
  const box = lensOn !== undefined ? goal?.[keyOf(lensOn)] : undefined
  const middle = ([x, y, w, h]: number[]) => ({ x: x + w / 2, y: y + h / 2 })
  const ride = useRide(box ? lensOn : null, box ? middle(box) : null, (one) => (now.current[keyOf(String(one))] ? middle(now.current[keyOf(String(one))]) : null))
  const keyed = useRef(true)

  const [plain, lit] = [inkOf({ tone: 'neutral' }, 0), inkOf({ tone: 'blue' }, 0)]
  const node = (item: GlassOrgItem, level: number, end: boolean) => {
    const children = item.children?.length ? item.children : null
    const isOpen = shown.has(item.value)
    const row = !!children && sideBySide(children, level, look.rows)
    // (Side by side. In a list `past` is part of what stands there.)
    const over = level <= look.rows && look.rows ? past(item, level, look) : 0
    const on = chain.has(item.value) ? children?.find((child) => chain.has(child.value)) : undefined
    return (
      <TreeItem
        key={item.value}
        value={item.value}
        label={item.label}
        disabled={item.disabled}
        branch={!!children}
        aria-description={item.description}
        style={{ marginInlineEnd: over ? (end ? (row ? 0 : -over) : row ? over : 0) : undefined, marginBlockEnd: children && !isOpen ? GAP.disc : undefined }}
        className={`flex flex-col outline-none ${row ? 'items-center' : 'items-start'}`}
      >
        <div
          data-card={item.value}
          className={`group/card relative z-1 flex min-h-13 w-(--glass-org-plate) shrink-0 items-center gap-2.5 rounded-[14px] p-2.5 text-left select-none rtl:text-right [-webkit-touch-callout:none] ${PLATE} ${INK} ${SHAPED} [[role=treeitem]:focus-visible>&]:outline-2 [[role=treeitem]:focus-visible>&]:outline-offset-2 [[role=treeitem][aria-selected=true]:focus-visible>&]:outline-offset-6 [[role=treeitem]:focus-visible>&]:outline-[#3291FF] [[role=treeitem]:focus-visible>&]:outline-solid ${
            item.disabled || disabled ? 'cursor-not-allowed opacity-40' : `cursor-pointer ${LIT}`
          }`}
        >
          <GlassAvatar aria-hidden name={item.icon ? undefined : item.label} src={item.src} shape={item.icon ? 'rounded' : 'circle'}>
            {item.icon}
          </GlassAvatar>
          <span className="min-w-0 flex-1">
            <TreeItemLabel className="line-clamp-2 text-[13px] leading-4 font-semibold wrap-break-word hyphens-auto" dir="auto">
              {item.label}
            </TreeItemLabel>
            {item.description && (
              <span dir="auto" className={`mt-0.5 line-clamp-2 text-xs leading-4 wrap-break-word hyphens-auto ${QUIET}`}>
                {item.description}
              </span>
            )}
          </span>
          {children && (
            <TreeItemIndicator
              className={`absolute -bottom-5 flex h-6 min-w-6 cursor-pointer items-center justify-center gap-0.5 rounded-full px-1.5 text-xs font-medium tabular-nums after:absolute after:-inset-2 ${DISC} ${SHAPED} ${row ? 'start-1/2 -translate-x-1/2 rtl:translate-x-1/2' : 'start-0.5'}`}
            >
              {!isOpen && <span>{say.format(people.get(item.value)!.below)}</span>}
              <Glyph name="chevron-down" className={`size-3.5 transition-[rotate] duration-200 ease-[cubic-bezier(0.2,0.8,0.2,1)] motion-reduce:transition-none ${isOpen ? 'rotate-180' : ''}`} />
            </TreeItemIndicator>
          )}
        </div>
        {children && (
          // (While it folds it takes no room any more, so that all others go to their new places at once.)
          <TreeGroup
            className={`isolate flex transition-opacity duration-150 data-[ending-style]:opacity-0 data-[starting-style]:opacity-0 ${isOpen ? 'relative' : 'pointer-events-none absolute opacity-0'} ${row ? 'justify-center' : 'flex-col'}`}
            style={row ? { gap: GAP.x, paddingTop: GAP.y } : { gap: GAP.list, paddingTop: GAP.first, paddingInlineStart: look.step }}
          >
            <svg data-lines={item.value} data-list={row ? undefined : ''} aria-hidden fill="none" strokeWidth={1.5} strokeLinecap="round" className="pointer-events-none absolute top-0 left-0 size-full overflow-visible" style={{ opacity: ready ? undefined : 0 }}>
              {children.map((child) => (
                <path key={child.value} data-line={child.value} stroke={LINE_INK} {...plain} />
              ))}
              {on && <path key="lit" data-line={on.value} data-on="" stroke={LINE_INK} {...lit} strokeWidth={2} />}
            </svg>
            {children.map((child, i) => node(child, level + 1, i === children.length - 1))}
          </TreeGroup>
        )}
      </TreeItem>
    )
  }

  // (The disc under somebody hangs over the rim, and is not crossed by it: there the glass ends with the plate.)
  const foot = lensOn !== undefined && people.get(lensOn)?.item.children?.length ? 0 : OVER
  const size = box && { width: box[2] + 2 * OVER, height: box[3] + OVER + foot }
  return (
    <div ref={root} className={`not-prose min-w-0 ${fills(className)} ${place ? '' : 'overflow-x-auto'} ${className}`} {...rest}>
      {!given.length && <div className="grid min-h-40 place-items-center">{typeof empty === 'string' ? <GlassEmptyState size="sm" title={empty} /> : empty}</div>}
      {!!given.length && (
        <div ref={chart} className="relative isolate p-px" style={{ '--glass-org-plate': `${look.plate}px`, paddingBlock: OVER } as CSSProperties}>
          <Tree
            aria-label={label}
            aria-labelledby={labelledBy}
            // (The whole tree, so that a level is known before the ones over it are drawn: as a page of the server's wakes up they are not.)
            items={given}
            mode="single"
            value={value}
            onValueChange={(next: string | null) => setValue(next)}
            expanded={[...shown]}
            onExpandedChange={(next: string[]) => setShown(next)}
            expandOnPress={false}
            // (Beside a plate there is nobody: it is no press on the one they all report to. A screen reader's own press has no `detail`.)
            onClickCapture={(event: MouseEvent) => event.detail > 0 && !(event.target as Element).closest('[data-card]') && event.stopPropagation()}
            disabled={disabled}
            className={`flex outline-none ${look.rows ? 'justify-center' : 'flex-col'}`}
            style={look.rows ? { gap: GAP.x, paddingInlineEnd: past(given[given.length - 1], 0, look) } : { gap: GAP.first }}
          >
            {given.map((item, i) => node(item, 0, i === given.length - 1))}
          </Tree>
          {box && size && place && (
            <ReadingGlass open={chosen !== null && inSight(chosen)} at={ride.at} across={ride.across} where={(x, y): Spot => ({ x: x + ride.shift().x, y: y + ride.shift().y + (foot - OVER) / 2, ...size })} width={size.width} height={size.height} corners="rounded-[20px]" room={{ width: place.width, height: chart.current?.clientHeight ?? 0 }} rtl={rtl} optics={RIM} keyed={keyed} follow={follow} />
          )}
        </div>
      )}
    </div>
  )
}

export default GlassOrgChart

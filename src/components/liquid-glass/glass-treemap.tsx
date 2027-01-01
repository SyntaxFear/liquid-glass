'use client'

// GlassTreemap — what a whole is made of, each part as large as it counts, read with Chart's reading glass.
//
//   <GlassTreemap
//     aria-label="What is on the disk"
//     data={[
//       { label: 'Photos', children: [{ label: 'Summer', value: 42 }, { label: 'Winter', value: 18 }] },
//       { label: 'Music', children: [{ label: 'Albums', value: 21 }] },
//     ]}
//     format={(n) => `${n} GB`}
//   />
//
// A part with `children` is a group: it is as large as they are together, has a colour of its own and its name
// over them. Groups inside a group are one tile, the sum of what is in them. Without groups all are one colour
// (`tone`), for there the area says it all. The largest stands first, at the top, and every tile is as near to
// a square as it can be. A name stands in its tile where it has room; no word is torn for it, and no number cut.
// Point at a tile, touch it or reach it with Tab: a pane of clear glass goes to it and takes its size, and beside
// it stand its name, its number and its share. The arrow keys go from the largest to the smallest.
// What is nothing, or less, has no area and is left out. In new data every tile goes to its new place: one with
// the same `label` in the same group is the same one.
// The tiles are SVG; the glass is there only while it is read with. A table of it all is there for a screen
// reader. Needs UI SDK's packages, as Chart does. Under reduced motion nothing travels: the tiles fade in, and
// the lens is at each one at once. Without WebGL2 the lens is a plain pane, and the one beside it a frosted one.
// COPY VERBATIM. MIT, see LICENSE.

import { useMemo, useRef, type HTMLAttributes, type ReactNode } from 'react'

import { INK, inkOf, LENS, pictureAgain, ReadingGlass, real, RIM, Sheet, useLinger, useMoves, useNumbers, usePercent, usePlace, useReading, useSame, useSeen, Value, widthOf, type Active, type GlassChartTone, type Spot, type Tracks, type Words } from './glass-chart'
import { usePageLocale } from './glass-dates'
import { GlassEmptyState } from './glass-empty-state'
import { fills, FOCUS, QUIET } from './glass-parts'

export type GlassTreemapNode = {
  label: string
  /** How much it counts. One with `children` counts as much as they do together. */
  value?: number | null
  children?: readonly GlassTreemapNode[]
  /** Its colour, at the first level. Default: the next of Chart's six, then grey. */
  tone?: GlassChartTone
  /** A colour of your own, in place of a `tone`. */
  color?: string
}

export type GlassTreemapProps = {
  /** The parts of the whole, in any order; a part with `children` is a group of them. */
  data: readonly GlassTreemapNode[]
  /** The colour of all of them where there are no groups. Default `blue`. */
  tone?: GlassChartTone
  /** How tall it is, in px. Default 320. */
  height?: number
  /** What the share of the whole is called, on the pane and in the table. Default `Of all`. */
  ofAllLabel?: string
  /** What the share of its group is called. Default `Of its group`. */
  ofGroupLabel?: string
  /** What the numbers are, over their column in the table a screen reader has. Default `Value`. */
  valueLabel?: string
  /** What the groups are, over their column there. Default `Group`. */
  groupLabel?: string
  /** What is said when there is nothing to draw. Default `Nothing here`. */
  empty?: ReactNode
  /** On the whole: its width (that of its place by default). */
  className?: string
} & Words &
  Active &
  Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'className' | 'color'>

type Box = { x: number; y: number; w: number; h: number }
type Tile = { label: string; value: number; group: number; id: string }

/** Between two tiles, between two groups, and a tile's corners. */
const TILE = { gap: 2, apart: 8, corner: 8 }
/** The name of a group stands over it in this much, where the group has at least the rest (px). */
const HEAD = { height: 24, least: 20, width: 40 }
/** Words in a tile: from its edges, a line, and what a name that is cut has at least (px). */
const WORDS = { x: 8, y: 6, line: 16, least: 40 }
/** The rim of the lens bends as far in as this at most (px): short of the words, which a wider one would show twice. */
const BEND = 8

const px = (v: number) => Math.round(v * 100) / 100

/** All that is in a part. (More than the largest number there is would be no number.) */
const sum = (node: GlassTreemapNode): number => (node.children?.length ? Math.min(Number.MAX_VALUE, node.children.reduce((all, child) => all + sum(child), 0)) : Math.max(0, real(node.value) || 0))

/** Boxes for these weights, the largest first, each as near to a square as it goes: rows along the short side of what is left, a row for as long as its worst box gets better. */
function squares(weights: number[], box: Box): Box[] {
  const out: Box[] = []
  let { x, y, w, h } = box
  let rest = weights.reduce((all, v) => all + v, 0)
  for (let i = 0; i < weights.length; ) {
    const side = Math.min(w, h)
    const scale = (w * h) / rest
    const worst = (row: number, least: number) => Math.max((side * side * weights[i]) / (row * row * scale), (row * row * scale) / (side * side * least))
    let end = i + 1
    let row = weights[i]
    while (end < weights.length && worst(row + weights[end], weights[end]) <= worst(row, weights[end - 1])) row += weights[end++]
    // (The last row takes what is left, to the last px.)
    const thick = end === weights.length ? Math.max(w, h) : (row / rest) * Math.max(w, h)
    let along = 0
    for (; i < end; i++) {
      const long = (weights[i] / row) * side
      out.push(w >= h ? { x, y: y + along, w: thick, h: long } : { x: x + along, y, w: long, h: thick })
      along += long
    }
    if (w >= h) [x, w] = [x + thick, Math.max(0, w - thick)]
    else [y, h] = [y + thick, Math.max(0, h - thick)]
    rest -= row
  }
  return out
}

/** A box without its half of what is between two. (One that is hardly more than that keeps most of itself.) */
const inset = ({ x, y, w, h }: Box, gap: number): Box => {
  const [a, b] = [Math.min(gap, w * 0.3), Math.min(gap, h * 0.3)]
  return { x: x + a / 2, y: y + b / 2, w: w - a, h: h - b }
}
const round = (x: number, y: number, w: number, h: number) => {
  const r = Math.min(TILE.corner, w / 2, h / 2)
  return `M${px(x + r)} ${px(y)}h${px(w - 2 * r)}a${px(r)} ${px(r)} 0 0 1 ${px(r)} ${px(r)}v${px(h - 2 * r)}a${px(r)} ${px(r)} 0 0 1 ${px(-r)} ${px(r)}h${px(2 * r - w)}a${px(r)} ${px(r)} 0 0 1 ${px(-r)} ${px(-r)}v${px(2 * r - h)}a${px(r)} ${px(r)} 0 0 1 ${px(r)} ${px(-r)}Z`
}

export function GlassTreemap({
  data,
  tone = 'blue',
  height: ownHeight,
  ofAllLabel = 'Of all',
  ofGroupLabel = 'Of its group',
  valueLabel = 'Value',
  groupLabel = 'Group',
  format,
  locale: ownLocale,
  empty = 'Nothing here',
  active,
  defaultActive,
  onActiveChange,
  className = '',
  'aria-label': label,
  'aria-labelledby': labelledBy,
  ...rest
}: GlassTreemapProps) {
  const locale = usePageLocale(ownLocale)
  const root = useRef<HTMLDivElement>(null)
  const room = useRef<HTMLDivElement>(null)
  const svg = useRef<SVGSVGElement>(null)
  const words = useRef<HTMLDivElement>(null)
  const follow = useRef<(() => void) | null>(null)
  const place = usePlace(room)
  const seen = useSeen(room)
  const { say } = useNumbers(format, locale)
  const percent = usePercent(locale)
  const height = Math.max(1, real(ownHeight) || 320)

  // The tiles as they come in the data, each with its group.
  const { tiles, groups } = useSame(
    useMemo(() => {
      const grouped = data.some((node) => node.children?.length)
      const times = new Map<string, number>()
      const id = (path: string) => {
        const nth = times.get(path) ?? 0
        times.set(path, nth + 1)
        return `${path} ${nth}`
      }
      const groups = data.map((node) => ({ label: String(node.label ?? ''), named: !!node.children?.length, id: id(`g ${node.label}`) }))
      const tiles = data.flatMap((node, group): Tile[] => (node.children?.length ? node.children : [node]).map((one) => ({ label: String(one.label ?? ''), value: sum(one), group, id: id(`t ${grouped ? node.label : ''} ${one.label}`) })))
      return { tiles, groups: grouped ? groups : [] }
    }, [data]),
  )
  const some = tiles.some(({ value }) => value > 0)
  // What each is of all and of its group. (Counted in shares of the largest, so that no number is too large to add up.)
  const shares = useMemo(() => {
    const most = tiles.reduce((top, { value }) => Math.max(top, value), 0)
    const parts = tiles.map(({ value }) => value / most)
    const inGroup: number[] = []
    tiles.forEach(({ group }, i) => (inGroup[group] = (inGroup[group] ?? 0) + parts[i]))
    const all = parts.reduce((sum, part) => sum + part, 0)
    return tiles.map(({ group }, i) => ({ part: parts[i], ofAll: parts[i] / all, ofGroup: parts[i] / inGroup[group] }))
  }, [tiles])
  const own = !groups.length && data.some((node) => node.tone || node.color)
  const inks = groups.length ? data.map(inkOf) : own ? data.map((node) => inkOf(node.tone || node.color ? node : { tone }, 0)) : [inkOf({ tone }, 0)]

  const layout = useMemo(() => {
    if (!place || !some) return null
    const { width, font, rtl } = place
    const weight = (list: number[]) => list.map((i) => shares[i].part)
    const sorted = (list: number[]) => list.filter((i) => tiles[i].value > 0).sort((a, b) => tiles[b].value - tiles[a].value || a - b)
    const boxes: (Box | undefined)[] = tiles.map(() => undefined)
    const heads: { group: number; box: Box }[] = []
    const order: number[] = []
    const fill = (list: number[], box: Box) => {
      squares(weight(list), box).forEach((one, k) => (boxes[list[k]] = inset(one, TILE.gap)))
      order.push(...list)
    }
    // (To the outer edges, and not half of a gap before them.)
    const all = (gap: number): Box => ({ x: -gap / 2, y: -gap / 2, w: width + gap, h: height + gap })
    if (!groups.length) fill(sorted(tiles.map((_, i) => i)), all(TILE.gap))
    else {
      const parts = groups.map((_, g) => sorted(tiles.flatMap((tile, i) => (tile.group === g ? i : []))))
      const weights = parts.map((list) => weight(list).reduce((sum, v) => sum + v, 0))
      const by = parts.flatMap((list, g) => (list.length ? g : [])).sort((a, b) => weights[b] - weights[a] || a - b)
      squares(by.map((g) => weights[g]), all(TILE.apart)).forEach((one, k) => {
        const [g, box] = [by[k], inset(one, TILE.apart)]
        const head = groups[g].named && box.h >= HEAD.height + HEAD.least && box.w >= HEAD.width ? HEAD.height : 0
        if (head) heads.push({ group: g, box: { ...box, h: head } })
        const half = TILE.gap / 2
        fill(parts[g], { x: box.x - half, y: box.y + head - half, w: box.w + TILE.gap, h: box.h - head + TILE.gap })
      })
    }
    const turned = (box: Box): Box => (rtl ? { ...box, x: width - box.x - box.w } : box)

    // What has room in a tile: its name in as many lines as it needs, and its number under it.
    const wide = (text: string, even = true) => widthOf(text, font, even) * 1.06 + 1
    const lines = (text: string, most: number) => {
      let [count, line] = [1, 0]
      for (const word of text.split(/\s+/)) {
        const w = wide(word, false)
        if (w > most) return Infinity
        if (line && line + 4 + w > most) [count, line] = [count + 1, w]
        else line += (line ? 4 : 0) + w
      }
      return count
    }
    const named = order.flatMap((i) => {
      const { w, h } = boxes[i] ?? { w: 0, h: 0 }
      const [across, down] = [w - 2 * WORDS.x, Math.floor((h - 2 * WORDS.y) / WORDS.line)]
      if (down < 1 || across < 12 || !tiles[i].label.trim()) return []
      const needs = lines(tiles[i].label, across)
      // (A name with more lines than there are, or a word that is too long, is cut at its end.)
      if (needs > down && across < WORDS.least) return []
      const rows = needs > down ? (needs === Infinity ? 1 : down) : needs
      return { i, rows, cut: needs > down, number: rows < down && wide(say(tiles[i].value)) <= across }
    })

    const goal: Tracks = {}
    const born: Tracks = {}
    const track = (id: string, box: Box) => {
      const { x, y, w, h } = turned(box)
      goal[id] = [x, y, w, h]
      born[id] = [x + w / 2, y + h / 2, 0, 0]
    }
    order.forEach((i) => track(tiles[i].id, boxes[i] as Box))
    heads.forEach(({ group, box }) => track(groups[group].id, box))
    return { width, rtl, order, heads, named, goal, born }
  }, [place, some, tiles, groups, shares, height, say])

  const stops = useMemo(() => layout?.order ?? tiles.flatMap(({ value }, i) => (value > 0 ? i : [])), [layout, tiles])
  const drawn = useMemo(() => {
    const list = inks.map((): string[] => [])
    layout?.order.forEach((i) => list[groups.length || own ? tiles[i].group : 0].push(tiles[i].id))
    return list
    // (`inks` is as long as `groups`.)
  }, [layout, tiles, groups, own])
  const paint = (now: Tracks) => {
    svg.current?.querySelectorAll<SVGElement>('[data-mark]').forEach((path) => {
      const list = drawn[Number(path.dataset.mark)] ?? []
      path.setAttribute(
        'd',
        list
          .map((id) => {
            const [x, y, w, h] = now[id] ?? [0, 0, 0, 0]
            return w > 0.05 && h > 0.05 ? round(x, y, w, h) : ''
          })
          .join(''),
      )
    })
    words.current?.querySelectorAll<HTMLElement>('[data-at]').forEach((el) => {
      const [x, y, w, h] = now[el.dataset.at ?? ''] ?? [0, 0, 0, 0]
      Object.assign(el.style, { transform: `translate(${px(x)}px, ${px(y)}px)`, width: `${px(Math.max(0, w))}px`, height: `${px(Math.max(0, h))}px` })
    })
    follow.current?.()
  }
  const goal = useSame(layout?.goal ?? null)
  const born = useSame(layout?.born ?? null)
  // (Words that come or go have to be put in their place, though nothing moves.)
  useMoves(goal, born, layout ? `${layout.named.map(({ i }) => i)} ${drawn.join('|')}` : '', place, seen, paint, () => pictureAgain(svg.current))

  const spotOf = (i: number) => layout?.goal[tiles[i].id] ?? [0, 0, 0, 0]
  const find = (px: number, py: number) => {
    let best: number | null = null
    let least = Infinity
    for (const i of stops) {
      const [x, y, w, h] = spotOf(i)
      const away = Math.hypot(Math.max(x - px, 0, px - x - w), Math.max(y - py, 0, py - y - h))
      if (away < least) [best, least] = [i, away]
      if (!away) break
    }
    return best
  }
  const cells = useSame(
    useMemo(
      () =>
        tiles.map(({ value, group }, i) => {
          const part = groups[group]
          return [...(groups.length ? [part.named ? part.label : ''] : []), say(value), percent(shares[i].ofAll), ...(groups.length ? [part.named ? percent(shares[i].ofGroup) : ''] : [])]
        }),
      [tiles, groups, shares, say, percent],
    ),
  )
  // (The same lists as long as they say the same: a table of thousands is not to be written again at every step.)
  const heads = useSame([...(groups.length ? [groupLabel] : []), valueLabel, ofAllLabel, ...(groups.length ? [ofGroupLabel] : [])])
  const names = useMemo(() => tiles.map((tile) => tile.label), [tiles])
  const told = (i: number) => {
    const [value, ofAll, ofGroup] = cells[i].slice(groups.length ? 1 : 0)
    const group = groups[tiles[i].group]
    return `${tiles[i].label ? `${tiles[i].label}: ` : ''}${[...(group?.named ? [group.label] : []), value, `${ofAllLabel} ${ofAll}`, ...(ofGroup ? [`${ofGroupLabel} ${ofGroup}`] : [])].join(', ')}`
  }
  const reading = useReading(root, { active, defaultActive, onActiveChange }, stops, true, find, told)
  const last = useLinger(reading.active)
  const read = last !== null && stops.includes(last) ? last : null

  const [x, y, w, h] = read === null ? [0, 0, 0, 0] : spotOf(read)
  // The lens lies around the tile, and is never smaller than a finger can see.
  const [across, down] = [Math.max(LENS.slim, w + 2 * LENS.under), Math.max(LENS.slim, h + 2 * LENS.under)]
  const bendDepth = Math.min(RIM.bendDepth ?? 1, (2 * BEND) / Math.min(across, down))
  const optics = useMemo(() => ({ ...RIM, bendDepth }), [bendDepth])
  const where = (x: number, y: number): Spot => ({ x, y, width: across, height: down, large: true })
  // The pane is as wide as its longest name and number, so that it stands still while they change.
  const least = useMemo(() => {
    if (!place) return 0
    const longest = (texts: string[]) => texts.reduce((most, text) => (text.length > most.length ? text : most), '')
    const from = groups.length ? 1 : 0
    const share = Math.ceil(widthOf(longest(cells.flatMap((row) => row.slice(from + 1))), place.font) * 1.16)
    const value = Math.ceil(widthOf(longest(cells.map((row) => row[from])), place.font) * 1.34)
    const name = Math.ceil(widthOf(longest(names), place.font, false) * 1.02) + 1
    const before = Math.ceil(widthOf(longest([ofAllLabel, ...(from ? [ofGroupLabel] : [])]), place.font, false) * 1.12)
    return Math.max(value, share + Math.min(before, 96) + 6, Math.min(name, 160))
  }, [place, cells, names, groups, ofAllLabel, ofGroupLabel])
  const caption = label ?? (labelledBy ? undefined : valueLabel)
  const tile = read === null ? null : tiles[read]
  const part = tile && groups[tile.group]?.named ? groups[tile.group] : null

  return (
    <div ref={root} className={`not-prose [:where(&)]:relative min-w-0 ${fills(className)} [:where(&)]:text-start ${className}`} {...rest}>
      <div ref={room} className="relative isolate" style={{ height }}>
        {!some && <div className="grid h-full place-items-center">{typeof empty === 'string' ? <GlassEmptyState size="sm" title={empty} /> : empty}</div>}
        {layout && (
          <>
            <svg ref={svg} aria-hidden width={layout.width} height={height} className="absolute inset-0 overflow-visible transition-opacity duration-[250ms] print:opacity-100!" style={{ opacity: seen ? undefined : 0 }}>
              {inks.map((ink, g) => (
                <path key={g} {...ink} data-mark={g} fill={INK} fillOpacity={0.22} />
              ))}
            </svg>
            <div ref={words} aria-hidden className="absolute inset-0 text-xs leading-4 transition-opacity duration-[250ms] print:opacity-100!" style={{ opacity: seen ? undefined : 0 }}>
              {layout.heads.map(({ group }) => (
                <p key={groups[group].id} data-at={groups[group].id} className="absolute top-0 left-0 overflow-hidden px-0.5">
                  <span dir="auto" className="block truncate text-start font-medium rtl:text-right">
                    {groups[group].label}
                  </span>
                </p>
              ))}
              {layout.named.map(({ i, rows, cut, number }) => (
                <div key={tiles[i].id} data-at={tiles[i].id} className="absolute top-0 left-0 overflow-hidden">
                  <div className="px-2 py-1.5">
                    {/* (On one line it is cut within a word, or of `4 Winterreifen` there would be the 4. What is cut stands at its beginning, whichever way the page goes.) */}
                    <p dir="auto" className={`font-medium ${rows > 1 ? 'line-clamp-(--rows)' : 'truncate'} ${cut ? '' : 'rtl:text-right'}`} style={{ '--rows': rows } as object}>
                      {tiles[i].label}
                    </p>
                    {number && <p className={`whitespace-nowrap tabular-nums ${QUIET}`}><bdi>{say(tiles[i].value)}</bdi></p>}
                  </div>
                </div>
              ))}
            </div>
            <div {...reading.props} data-drawer-no-drag="" data-carousel-no-drag="" aria-label={caption} aria-labelledby={labelledBy} className={`absolute inset-0 touch-pan-y rounded-[8px] select-none [-webkit-touch-callout:none] ${FOCUS} focus-visible:outline-offset-8!`} />
            {tile && read !== null && (
              <ReadingGlass
                open={reading.active !== null}
                at={x + w / 2}
                across={y + h / 2}
                where={where}
                width={LENS.round}
                height={LENS.round}
                corners="rounded-[14px]"
                room={{ width: layout.width, height }}
                rtl={layout.rtl}
                optics={optics}
                keyed={reading.keyed}
                follow={follow}
                least={least}
              >
                {tile.label && (
                  <p dir="auto" className="text-xs leading-4 wrap-anywhere opacity-70 rtl:text-right">
                    {tile.label}
                  </p>
                )}
                {part && (
                  <p className="flex items-center">
                    <span aria-hidden style={inks[tile.group].style} className={`me-2 size-2.5 shrink-0 rounded-[3px] bg-(--glass-chart-ink) ${inks[tile.group].className}`} />
                    <span dir="auto" className="min-w-0 truncate">
                      {part.label}
                    </span>
                  </p>
                )}
                <Value value={tile.value} text={say(tile.value)} least={0} />
                <Value name={ofAllLabel} value={shares[read].ofAll} text={percent(shares[read].ofAll)} least={0} />
                {part && <Value name={ofGroupLabel} value={shares[read].ofGroup} text={percent(shares[read].ofGroup)} least={0} />}
              </ReadingGlass>
            )}
          </>
        )}
      </div>
      {some && <Sheet caption={caption} heads={heads} names={names} cells={cells} />}
    </div>
  )
}

export default GlassTreemap

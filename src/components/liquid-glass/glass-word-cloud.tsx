'use client'

// GlassWordCloud — words, each as large as it is often said, close around the largest.
//
//   <GlassWordCloud
//     aria-label="What guests wrote"
//     data={[
//       { label: 'quiet', value: 64 },
//       { label: 'breakfast', value: 41, tone: 'orange' },
//       { label: 'garden', value: 27, tone: 'green' },
//     ]}
//   />
//
// A word that counts four times as much is twice as tall, so that the room it takes says how much it counts.
// None is smaller than can be read. The largest stands in the middle and the others as near to it as they
// have room, always in the same places for the same words; all lie level, for nobody reads a word that stands
// on its end. They are as large as the place lets them be. Where there are more than have room the ones that
// count least are left out of the drawing, and are in the table.
// Point at a word, touch it or reach the cloud with Tab: clear glass lies over it, and a pane says its number.
// The arrow keys go from the largest to the smallest. In new data each word goes to its new place and size.
// The words are plain text; the glass is Chart's. Needs UI SDK's packages, as Chart does. Under reduced motion
// nothing travels: the words fade in. Without WebGL2 the lens is a plain ring, and the pane a frosted one.
// COPY VERBATIM. MIT, see LICENSE.

import { useMemo, useRef, type HTMLAttributes, type ReactNode } from 'react'

import { LENS, ReadingGlass, real, RIM, Sheet, useLinger, useMoves, useNumbers, usePlace, useReading, useRide, useSame, useSeen, Value, type Active, type Spot, type Tracks, type Words } from './glass-chart'
import { usePageLocale } from './glass-dates'
import { GlassEmptyState } from './glass-empty-state'
import { fills, FOCUS, QUIET, TONE, type GlassTone } from './glass-parts'

export type GlassWord = {
  /** The word, or a few. */
  label: string
  /** How often it was said, or how much it counts. */
  value: number | null
  /** Its colour, for a kind of word. Default: the colour of the text around it. */
  tone?: GlassTone
}

export type GlassWordCloudProps = {
  /** The words, in any order. */
  data: GlassWord[]
  /** How tall it is, in px. Default 280. */
  height?: number
  /** What the words are, over them in the table a screen reader has. Default `Word`. */
  wordLabel?: string
  /** What the numbers are, over them there. Default `Value`. */
  valueLabel?: string
  /** What is said when there is nothing to draw. Default `Nothing here`. */
  empty?: ReactNode
  /** On the whole: its width (that of its place by default). */
  className?: string
} & Words &
  Active &
  Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'className' | 'color'>

/** The least and the most a word is tall, and the part of the height it may take. The largest is never made lower than `largest` for others to have room, or all would be as large as each other (px). */
const SIZE = { least: 12, most: 64, part: 0.28, largest: 18 }
/** A line of words against their size, what stays free beside them: this part of their size, or two would read as one name, and no less than so many px; and at the edges, for the rim of the lens (px). */
const LINE = 1.2
const FREE = { part: 0.5, least: 5 }
const EDGE = 6
/** Where neither side of a word has this much for the pane (px), it stands under the word or over it. */
const BESIDE = 110
/** The places that are tried are so far apart (px), and no more words than this are drawn. */
const STEP = 4
const MOST = 300
/** So much of its place is what the words take at first; then they get smaller by a step until all have room. */
const FULL = 0.62
const SMALLER = 0.93

const px = (v: number) => Math.round(v * 100) / 100

let pen: CanvasRenderingContext2D | null = null
/** How wide each word is, for each px it is tall. */
function widthsOf(words: string[], font: string) {
  pen ??= document.createElement('canvas').getContext('2d')
  if (!pen) return words.map((word) => word.length * 0.6)
  pen.font = `600 100px ${font}`
  return words.map((word) => pen!.measureText(word).width / 100)
}

type Laid = { x: number; y: number; size: number; w: number; h: number }

/**
 * Where the words stand, from the one that counts most to the least. The places are squares of `STEP` px,
 * looked through from the middle outwards, in rings as wide as the drawing is; a word takes the first at which
 * all it needs is free. `false` where one has no room, unless it is `last`: then only that one is left out.
 */
function lay(words: { wide: number; share: number }[], top: number, width: number, height: number, last: boolean): (Laid | null)[] | false {
  const [cols, rows] = [Math.floor(width / STEP), Math.floor(height / STEP)]
  const taken = new Uint8Array(cols * rows)
  const spots = new Uint32Array(cols * rows).map((_, i) => i)
  const far = new Float64Array(cols * rows)
  // (A hair further on one side, so that no two are as far.)
  for (let i = 0; i < far.length; i++) far[i] = Math.hypot(((i % cols) - (cols - 1) / 2) / cols, (Math.floor(i / cols) - (rows - 1) / 2) / rows) + i * 1e-12
  spots.sort((a, b) => far[a] - far[b])
  const laid: (Laid | null)[] = []
  for (const { wide, share } of words) {
    const size = Math.max(SIZE.least, top * share)
    const [w, h] = [Math.min(width, wide * size), size * LINE]
    const [across, down] = [Math.min(cols, Math.ceil((w + Math.max(FREE.least, size * FREE.part)) / STEP)), Math.min(rows, Math.ceil(h / STEP))]
    const free = (col: number, row: number) => {
      for (let r = row; r < row + down; r++) for (let c = r * cols + col, to = c + across; c < to; c++) if (taken[c]) return false
      return true
    }
    let found = false
    for (const spot of spots) {
      if (taken[spot]) continue
      const [col, row] = [(spot % cols) - (across >> 1), Math.floor(spot / cols) - (down >> 1)]
      if (col < 0 || row < 0 || col + across > cols || row + down > rows || !free(col, row)) continue
      for (let r = row; r < row + down; r++) taken.fill(1, r * cols + col, r * cols + col + across)
      laid.push({ x: (col + across / 2) * STEP, y: (row + down / 2) * STEP, size, w, h })
      found = true
      break
    }
    if (found) continue
    if (!last) return false
    laid.push(null)
  }
  return laid
}

export function GlassWordCloud({
  data,
  height: ownHeight,
  wordLabel = 'Word',
  valueLabel = 'Value',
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
}: GlassWordCloudProps) {
  const locale = usePageLocale(ownLocale)
  const root = useRef<HTMLDivElement>(null)
  const room = useRef<HTMLDivElement>(null)
  const cloud = useRef<HTMLDivElement>(null)
  const follow = useRef<(() => void) | null>(null)
  const place = usePlace(room)
  const seen = useSeen(room)
  const { say } = useNumbers(format, locale)
  const height = Math.max(1, real(ownHeight) || 280)

  const words = useSame(
    useMemo(() => {
      const times = new Map<string, number>()
      return data.map(({ label, value }) => {
        const text = String(label ?? '').trim()
        const nth = times.get(text) ?? 0
        times.set(text, nth + 1)
        return { text, value: real(value), id: `${text} ${nth}` }
      })
    }, [data]),
  )
  /** What can be drawn, from the one that counts most to the least. */
  const order = useMemo(() => words.flatMap(({ text, value }, i) => (text && value > 0 ? i : [])).sort((a, b) => words[b].value - words[a].value || a - b), [words])
  const some = order.length > 0

  const layout = useMemo(() => {
    if (!place || !some) return null
    const [wide, tall] = [Math.max(STEP, place.width - 2 * EDGE), Math.max(STEP, height - 2 * EDGE)]
    const drawn = order.slice(0, MOST)
    // (As large letters take more room than small ones: in the case the page gives them.)
    const cased = room.current ? getComputedStyle(room.current).textTransform : 'none'
    const widths = widthsOf(drawn.map((i) => (cased === 'uppercase' ? words[i].text.toLocaleUpperCase(locale) : cased === 'capitalize' ? words[i].text.replace(/(^|\s)\S/g, (letter) => letter.toLocaleUpperCase(locale)) : words[i].text)), place.font)
    const most = words[drawn[0]].value
    const list = drawn.map((i, k) => ({ wide: widths[k], share: Math.sqrt(words[i].value / most) }))
    // The size of the largest: what its place lets it have, and what leaves room for the others.
    const limit = Math.min(SIZE.most, tall * SIZE.part, ...list.map(({ wide: w, share }) => (w * SIZE.least < wide ? wide / (w * share) : Infinity)))
    const needs = (top: number) => list.reduce((sum, { wide, share }) => sum + (wide + FREE.part) * LINE * Math.max(SIZE.least, top * share) ** 2, 0)
    const low = Math.max(SIZE.least, Math.min(limit, SIZE.largest))
    let top = Math.max(low, limit)
    while (top > low && needs(top) > FULL * wide * tall) top = Math.max(low, top * SMALLER)
    let laid = lay(list, top, wide, tall, top <= low)
    while (!laid) {
      top = Math.max(low, top * SMALLER)
      laid = lay(list, top, wide, tall, top <= low)
    }
    const boxes = new Map<number, Laid>()
    const goal: Tracks = {}
    const born: Tracks = {}
    laid.forEach((box, k) => {
      if (!box) return
      const [x, y] = [box.x + EDGE, box.y + EDGE]
      boxes.set(drawn[k], { ...box, x, y })
      const { id } = words[drawn[k]]
      goal[id] = [x, y, box.size]
      born[id] = [x, y, box.size * 0.7]
    })
    return { width: place.width, rtl: place.rtl, boxes, goal, born }
  }, [place, some, words, order, height, locale])

  const stops = useMemo(() => (layout ? order.filter((i) => layout.boxes.has(i)) : order), [layout, order])
  const tracks = useRef<Tracks>({})
  const paint = (now: Tracks) => {
    tracks.current = now
    for (const el of (cloud.current?.children ?? []) as HTMLCollectionOf<HTMLElement>) {
      const i = Number(el.dataset.word)
      const [track, box] = [now[words[i]?.id], layout?.boxes.get(i)]
      if (track && box) el.style.transform = `translate(${px(track[0])}px, ${px(track[1])}px) translate(-50%, -50%)${Math.abs(track[2] - box.size) < 0.005 ? '' : ` scale(${(track[2] / box.size).toFixed(4)})`}`
    }
    follow.current?.()
  }
  const goal = useSame(layout?.goal ?? null)
  const born = useSame(layout?.born ?? null)
  // (What makes glass look again at the box it is in is a scroll.)
  useMoves(goal, born, '', place, seen, paint, () => cloud.current?.parentElement?.dispatchEvent(new Event('scroll')))

  const find = (x: number, y: number) => {
    let best: number | null = null
    let least = 8
    for (const i of stops) {
      const box = layout?.boxes.get(i)
      if (!box) continue
      const far = Math.hypot(Math.max(Math.abs(x - box.x) - box.w / 2, 0), Math.max(Math.abs(y - box.y) - box.h / 2, 0))
      if (far < least) [best, least] = [i, far]
    }
    return best
  }
  const reading = useReading(root, { active, defaultActive, onActiveChange }, stops, true, find, (i) => `${words[i].text}: ${say(words[i].value)}`)
  const last = useLinger(reading.active)
  const read = last !== null && layout?.boxes.has(last) ? last : null
  const box = read === null ? undefined : layout?.boxes.get(read)
  const ride = useRide(box ? words[read!].id : null, box ? { x: box.x, y: box.y } : null, (id) => {
    const track = tracks.current[String(id)]
    return track ? { x: track[0], y: track[1] } : null
  })
  const size = box && { width: Math.max(LENS.slim, box.w + 4 * EDGE), height: Math.max(LENS.slim, box.h + EDGE) }
  const large = !!box && !!size && !!layout && Math.max(box.x, layout.width - box.x) - size.width / 2 < BESIDE
  const caption = label ?? (labelledBy ? undefined : wordLabel)

  return (
    <div ref={root} className={`not-prose relative min-w-0 ${fills(className)} [:where(&)]:text-start ${className}`} {...rest}>
      <div ref={room} className="relative isolate" style={{ height }}>
        {!some && <div className="grid h-full place-items-center">{typeof empty === 'string' ? <GlassEmptyState size="sm" title={empty} /> : empty}</div>}
        {layout && (
          <>
            <div ref={cloud} aria-hidden className="absolute inset-0 transition-opacity duration-[250ms] print:opacity-100!" style={{ opacity: seen ? undefined : 0 }}>
              {[...layout.boxes].map(([i, { size, w }]) => {
                const { tone } = data[i] ?? {}
                return (
                  <span
                    key={words[i].id}
                    data-word={i}
                    dir="auto"
                    className={`absolute top-0 left-0 truncate font-semibold tracking-normal whitespace-nowrap ${tone && tone !== 'neutral' ? (TONE[tone]?.text ?? '') : size < 16 ? QUIET : ''} ${seen ? 'transition-opacity duration-[250ms] starting:opacity-0' : ''}`}
                    style={{ fontSize: px(size), lineHeight: LINE, maxWidth: Math.ceil(w) + 2 }}
                  >
                    {words[i].text}
                  </span>
                )
              })}
            </div>
            <div {...reading.props} data-drawer-no-drag="" data-carousel-no-drag="" aria-label={caption} aria-labelledby={labelledBy} className={`absolute -inset-x-1.5 inset-y-0 touch-pan-y rounded-[14px] select-none [-webkit-touch-callout:none] ${FOCUS}`} />
            {box && size && (
              <ReadingGlass
                open={reading.active !== null}
                at={ride.at}
                across={ride.across}
                where={(x, y): Spot => ({ x: x + ride.shift().x, y: y + ride.shift().y, ...size, large })}
                width={size.width}
                height={size.height}
                corners="rounded-[14px]"
                room={{ width: layout.width, height }}
                rtl={layout.rtl}
                level
                optics={RIM}
                keyed={reading.keyed}
                follow={follow}
              >
                <p dir="auto" className="text-xs leading-4 wrap-anywhere opacity-70">
                  {words[read!].text}
                </p>
                <Value value={words[read!].value} text={say(words[read!].value)} least={0} />
              </ReadingGlass>
            )}
          </>
        )}
      </div>
      {some && <Sheet caption={caption} corner={wordLabel} heads={[valueLabel]} names={words.map(({ text }) => text)} cells={words.map(({ value }) => [value === value ? say(value) : ''])} />}
    </div>
  )
}

export default GlassWordCloud

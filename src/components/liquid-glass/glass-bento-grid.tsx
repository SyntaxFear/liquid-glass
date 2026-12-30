'use client'

// GlassBentoGrid — a board of tiles of different sizes that close up without a gap, as in a lunch box.
//
//   ┌───────────┬─────┬─────┐
//   │  across 2 │     │     │     <GlassBentoGrid columns={4}>
//   │  down 2   ├─────┴─────┤       <GlassBentoTile across={2} down={2} title="Trips" media={<Map />} />
//   │           │  across 2 │       <GlassBentoTile title="Guests">…</GlassBentoTile> …
//   └───────────┴───────────┘     </GlassBentoGrid>
//
// The columns go by the room the board has, not by the window: as many as you say, two where it is narrower, one on
// a phone. A tile is then as wide as there is room for. With two columns the last tiles stretch over what would stay
// empty; with three or four the picture is yours to make. The rows are 176 px, and taller where a tile has more in it, so
// nothing is cut.
//
// A tile is a GlassPanel, or with `variant="glass"` a GlassCard for over a picture. `media` goes from edge to edge
// and takes what the words leave. Later tiles move up into gaps they fit in, so what the order says must not matter.
// Without WebGL2 the tiles are frosted by CSS. Nothing moves. COPY VERBATIM. MIT, see LICENSE.

import { createContext, useContext, useEffect, useLayoutEffect, useMemo, useRef, type ComponentProps, type CSSProperties, type ReactNode } from 'react'

import { GlassCard } from './glass-card'
import { GlassPanel } from './glass-panel'
import { fills, QUIET, QUIET_ON_GLASS } from './glass-parts'
import { SURFACE_CARD } from './glass-surface'

export type GlassBentoGridProps = {
  /** The columns where there is room for them: two from 420 px on, three from 560, four from 640. Default 4. */
  columns?: 2 | 3 | 4
  /** The least height of a row, in px. Default 176. */
  rowHeight?: number
  /** `plain`: each tile a GlassPanel. `glass`: each a GlassCard, for over a picture. Default `plain`. */
  variant?: 'plain' | 'glass'
  /** On the board: its `gap-*`, its width. */
  className?: string
} & Omit<ComponentProps<'div'>, 'className'>

export type GlassBentoTileProps = {
  /** How many columns wide, as far as there are so many. Default 1. */
  across?: 1 | 2 | 3 | 4
  /** How many rows high; two at most where a board of three or four columns is narrow, and in one column only for a picture. Default 1. */
  down?: 1 | 2 | 3
  /** What the tile is about. Give it a heading (`<h3>`) where it is one. */
  title?: ReactNode
  /** What the title cannot say. */
  description?: ReactNode
  /** A picture over the words, from edge to edge, as high as they leave room for. */
  media?: ReactNode
  /** Anything more, under the words; without words the tile is yours. */
  children?: ReactNode
  /** On the tile: its room at the edges (`p-5`; `media` has none), its corners. */
  className?: string
} & Omit<ComponentProps<'div'>, 'title' | 'children' | 'className'>

const ROW = 176
/** A class that is about the room at the edges, also behind a breakpoint (`sm:px-8`). */
const ROOM = /^([^\s:]*:)*!?p[xytbse]?-/
const Board = createContext<{ columns: 1 | 2 | 3 | 4; glass: boolean }>({ columns: 1, glass: false })
const useLayout = typeof window === 'undefined' ? useEffect : useLayoutEffect

/** The columns of the board, and the place of a tile in them. (`--glass-fit-*`: what a tile has got to fill the last gaps, see `fit`.) */
const COLUMNS = {
  2: '@min-[420px]:grid-cols-2',
  3: '@min-[420px]:grid-cols-2 @min-[560px]:grid-cols-3',
  4: '@min-[420px]:grid-cols-2 @min-[640px]:grid-cols-4',
}
const NARROW =
  '[grid-row:span_var(--glass-one)] @min-[420px]:[grid-column:span_var(--glass-fit-across,var(--glass-two))] @min-[420px]:[grid-row:span_var(--glass-fit-down,var(--glass-low))]'
const PLACE = {
  1: '',
  2: NARROW,
  3: `${NARROW} @min-[560px]:[grid-column:span_var(--glass-across)] @min-[560px]:[grid-row:span_var(--glass-down)]`,
  4: `${NARROW} @min-[640px]:[grid-column:span_var(--glass-across)] @min-[640px]:[grid-row:span_var(--glass-down)]`,
}

/**
 * Two columns: the tiles laid as the browser lays them (`grid-auto-flow: dense`), and what stays empty given to the tile
 * beside it, or to the one above. Returns how many columns and rows each has then.
 */
function fit(tiles: { across: number; down: number; grows: boolean }[]) {
  const rows: number[][] = []
  const at = (r: number, c: number) => rows[r]?.[c] ?? -1
  const put = (i: number, r: number, c: number, across: number, down: number) => {
    for (let y = r; y < r + down; y++) for (let x = c; x < c + across; x++) (rows[y] ??= [-1, -1])[x] = i
  }
  const out = tiles.map(({ across, down }) => ({ across, down }))
  const free = (r: number, c: number, across: number, down: number) => {
    for (let y = r; y < r + down; y++) for (let x = c; x < c + across; x++) if (at(y, x) >= 0) return false
    return true
  }
  const from: { r: number; c: number }[] = []
  tiles.forEach(({ across, down }, i) => {
    for (let r = 0; ; r++)
      for (let c = 0; c + across <= 2; c++)
        if (free(r, c, across, down)) {
          put(i, r, c, across, down)
          from[i] = { r, c }
          return
        }
  })
  // From below, where the gaps are: a tile gets wider if the whole of its side is empty.
  for (let i = tiles.length - 1; i >= 0; i--) {
    const { r, c } = from[i]
    if (tiles[i].grows && out[i].across === 1 && free(r, 1 - c, 1, out[i].down)) {
      put(i, r, 0, 2, out[i].down)
      out[i].across = 2
    }
  }
  // And what is still empty goes to the one above it.
  for (let r = 1; r < rows.length; r++)
    for (const c of [0, 1]) {
      const above = at(r - 1, c)
      if (at(r, c) >= 0 || above < 0 || !tiles[above].grows || out[above].across > 1) continue
      put(above, r, c, 1, 1)
      out[above].down++
    }
  return out
}

export function GlassBentoGrid({ columns = 4, rowHeight = ROW, variant = 'plain', className = '', children, ...rest }: GlassBentoGridProps) {
  const grid = useRef<HTMLDivElement>(null)
  // (The page says which tiles there are and how large, not `children`: they may stand in a component of yours, or come later.)
  useLayout(() => {
    const el = grid.current
    if (!el) return
    const measure = () => {
      const tiles = [...el.children].filter((tile): tile is HTMLElement => tile instanceof HTMLElement && getComputedStyle(tile).display !== 'none')
      const sizes = tiles.map(({ dataset }) => ({ across: Math.min(2, Number(dataset.across ?? 1)), down: Math.min(columns === 2 ? 3 : 2, Number(dataset.down ?? 1)), grows: dataset.across !== undefined }))
      fit(sizes).forEach(({ across, down }, i) => {
        if (!sizes[i].grows) return
        for (const [name, now, was] of [['--glass-fit-across', across, sizes[i].across], ['--glass-fit-down', down, sizes[i].down]] as const)
          if (now === was) tiles[i].style.removeProperty(name)
          else tiles[i].style.setProperty(name, String(now))
      })
    }
    measure()
    const watch = new MutationObserver(measure)
    watch.observe(el, { childList: true, subtree: true, attributes: true, attributeFilter: ['data-across', 'data-down', 'hidden'] })
    // (A tile may be `hidden lg:flex`.)
    addEventListener('resize', measure)
    return () => {
      watch.disconnect()
      removeEventListener('resize', measure)
    }
  }, [columns])
  const board = useMemo(() => ({ columns, glass: variant === 'glass' }), [columns, variant])
  const row = Number.isFinite(rowHeight) && rowHeight > 0 ? rowHeight : ROW
  return (
    <div {...rest} data-bento-grid="" className={`@container ${fills(className)} ${/(^|\s)!?gap-/.test(className) ? '' : 'gap-3'} ${className}`}>
      <div ref={grid} className={`grid grid-flow-row-dense grid-cols-[minmax(0,1fr)] gap-[inherit] ${COLUMNS[columns] ?? COLUMNS[4]}`} style={{ gridAutoRows: `minmax(${row}px, auto)` }}>
        <Board value={board}>{children}</Board>
      </div>
    </div>
  )
}

export function GlassBentoTile({ across = 1, down = 1, title, description, media, children, className = '', style, ...rest }: GlassBentoTileProps) {
  const { columns, glass } = useContext(Board)
  const wide = Math.min(across, columns)
  const room = /(^|\s)!?p-/.test(className) ? '' : 'p-5'
  // (`p-*` is the words' own: a picture reaches the edge.)
  const classes = className.split(/\s+/)
  const own = classes.filter((one) => ROOM.test(one)).join(' ')
  const other = classes.filter((one) => !ROOM.test(one)).join(' ')
  const words = title !== undefined || description !== undefined
  const shared = {
    ...rest,
    'data-across': wide,
    'data-down': down,
    className: `isolate flex min-w-0 flex-col text-start ${PLACE[columns] ?? PLACE[4]} ${other}`,
    style: { '--glass-across': wide, '--glass-two': Math.min(2, wide), '--glass-down': down, '--glass-low': Math.min(columns === 2 ? 3 : 2, down), '--glass-one': media ? Math.min(2, down) : 1, ...style } as CSSProperties,
  }
  const inside = (
    <>
      {media && <div className={`relative min-h-24 flex-1 overflow-clip rounded-t-[inherit] ${words || children ? '' : 'rounded-b-[inherit]'} [&>:is(img,video,[data-glass-image])]:absolute [&>:is(img,video,[data-glass-image])]:inset-0 [&>:is(img,video,[data-glass-image])]:size-full [&>:is(img,video)]:object-cover [&>picture>img]:absolute [&>picture>img]:inset-0 [&>picture>img]:size-full [&>picture>img]:object-cover`}>{media}</div>}
      {(words || children) && (
        <div className={`flex min-w-0 flex-col ${media ? '' : 'flex-1'} ${room} ${own}`}>
          {title !== undefined && <div className="text-[17px] leading-6 font-semibold text-balance wrap-anywhere [&_a::after]:z-1">{title}</div>}
          {description !== undefined && <div className={`mt-0.5 text-sm text-pretty wrap-anywhere ${glass ? QUIET_ON_GLASS : QUIET}`}>{description}</div>}
          {children && <div className={`relative min-h-0 flex-1 ${words ? 'pt-4' : ''}`}>{children}</div>}
        </div>
      )}
    </>
  )
  return glass ? (
    <GlassCard {...SURFACE_CARD} {...shared} className={`${/(^|\s)!?rounded-/.test(className) ? '' : 'rounded-[20px]'} ${shared.className}`}>
      {inside}
    </GlassCard>
  ) : (
    <GlassPanel {...shared}>{inside}</GlassPanel>
  )
}

export default GlassBentoGrid

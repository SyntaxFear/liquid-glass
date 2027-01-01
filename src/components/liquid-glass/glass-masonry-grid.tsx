'use client'

// GlassMasonryGrid — things of one width and any height, in columns without gaps between them.
//
//   ┌─────┐┌─────┐┌─────┐     <GlassMasonryGrid>
//   │  1  ││  2  ││  3  │       {photos.map((photo) => (
//   │     │└─────┘│     │         <img key={photo.id} … />
//   └─────┘┌─────┐│     │       ))}
//   ┌─────┐│  4  │└─────┘     </GlassMasonryGrid>
//   │  5  ││     │┌─────┐
//
// Each one goes under the column that is shortest, so they stand nearly in the order you write them, from left to
// right (from right to left in such a page). How many columns there are goes by the room the grid has: as many of
// 220 px as fit (`columnWidth`), and `columns` at the most.
//
// It is the arrangement alone: what stands in it is yours, a GlassPanel, a picture, a link round one. Pictures that load
// late, text that is unfolded, things that come and go: all of it closes up again by itself. What grows under your
// hand stays in its column, and so do the others.
//
// Before the page's script runs they stand in rows, in the same order and the same columns, with gaps under the
// lower ones. Nothing moves by itself. Without dependencies, without glass of its own. COPY VERBATIM. MIT, see LICENSE.

import { useCallback, useEffect, useLayoutEffect, useRef, type ComponentProps } from 'react'

import { fills } from './glass-parts'

export type GlassMasonryGridProps = {
  /** The most columns there are, however much room. Default: as many as fit. */
  columns?: number
  /** The least width of a column, in px; they share what is left. Default 220. */
  columnWidth?: number
  /** On the grid: its `gap-*`, its width. */
  className?: string
} & Omit<ComponentProps<'div'>, 'className'>

const WIDTH = 220
const useLayout = typeof window === 'undefined' ? useEffect : useLayoutEffect
const asked = (value: number | undefined, otherwise: number) => (Number.isFinite(value) && value! > 0 ? value! : otherwise)
/** Whether a hand or the focus is in it. */
const isInUse = (el: Element) => el.matches(':hover') || el.contains(document.activeElement)

export function GlassMasonryGrid({ columns, columnWidth, className = '', style, ref, ...rest }: GlassMasonryGridProps) {
  const own = useRef<HTMLDivElement | null>(null)
  // (The same function from render to render, or a `ref` of yours would be called on each of them.)
  const hold = useCallback(
    (el: HTMLDivElement | null) => {
      own.current = el
      if (typeof ref === 'function') return ref(el)
      if (ref) ref.current = el
    },
    [ref],
  )

  const least = asked(columnWidth, WIDTH)
  const most = Math.floor(asked(columns, 0))

  useLayout(() => {
    const grid = own.current
    if (!grid) return
    /** The column each one stands in, and how high it was. */
    const places = new Map<HTMLElement, { column: number; height: number }>()
    let across = 0

    const lay = (keep: boolean) => {
      if (!grid.isConnected) return
      const { rowGap, columnGap, paddingLeft, paddingRight } = getComputedStyle(grid)
      const gap = parseFloat(rowGap) || 0
      const beside = parseFloat(columnGap) || 0
      const room = grid.clientWidth - parseFloat(paddingLeft) - parseFloat(paddingRight)
      // As `auto-fill` counts them. (What the page says of its columns is no use: as it gets narrower it still counts the ones things stand in.)
      const count = Math.max(1, Math.floor((room + beside) / (Math.max(least, most && room / (most + 1) + 0.1) + beside)))
      // Read all, then write all.
      const items = ([...grid.children] as HTMLElement[]).filter((item) => item.offsetHeight > 0 && !/absolute|fixed/.test(getComputedStyle(item).position)).map((item) => ({ item, height: item.offsetHeight }))
      const ends = Array<number>(count).fill(0)
      const stays = keep && count === across
      across = count
      const were = new Map(places)
      places.clear()
      // (What comes among others that stay goes by how long the columns are in all: before the first of them each is empty.)
      const long = stays ? ends.map((_, column) => items.reduce((sum, { item, height }) => sum + (were.get(item)?.column === column ? height + gap : 0), 0)) : ends
      for (const { item, height } of items) {
        const was = stays ? were.get(item) : undefined
        // (Of columns that end within a hair of each other the first: the order is easier to follow.)
        const column = was ? was.column : long.findIndex((end) => end <= Math.min(...long) + 1)
        if (!was && stays) long[column] += height + gap
        places.set(item, { column, height })
        // All of them stand in one row, each as far down as its column has come: that row is then as high as the longest.
        const top = `${ends[column]}px`
        if (item.style.gridColumnStart !== `${column + 1}`) item.style.gridColumnStart = `${column + 1}`
        if (item.style.gridRowStart !== '1') item.style.gridRowStart = '1'
        if (item.style.marginTop !== top) item.style.marginTop = top
        ends[column] += height + gap
      }
    }

    const sizes = new ResizeObserver((entries) => {
      const grown = entries.map(({ target }) => target as HTMLElement).filter((item) => item !== grid && places.get(item)?.height !== item.offsetHeight)
      if (grown.length) lay(grown.some(isInUse))
      else if (entries.some(({ target }) => target === grid)) lay(true)
    })
    const watch = () => {
      for (const item of grid.children) sizes.observe(item, { box: 'border-box' })
    }
    // (The page says what stands in it, not `children`: that may be a component of yours, or come later.)
    const comers = new MutationObserver((changes) => {
      for (const { removedNodes } of changes) for (const node of removedNodes) if (node instanceof Element && node.parentElement !== grid) sizes.unobserve(node)
      watch()
      // (Somebody who writes in a search over it, with the pointer left lying on the grid, has nothing in the hand.)
      const at = document.activeElement
      lay((grid.contains(at) || (isInUse(grid) && matchMedia('(hover: hover)').matches)) && (grid.contains(at) || !at?.matches(':focus-visible')))
    })
    lay(false)
    const left = () => {
      if (places.size >= across && new Set([...places.values()].map(({ column }) => column)).size < across) lay(false)
    }
    grid.addEventListener('pointerleave', left)
    sizes.observe(grid)
    watch()
    comers.observe(grid, { childList: true })
    return () => {
      sizes.disconnect()
      comers.disconnect()
      grid.removeEventListener('pointerleave', left)
    }
  }, [least, most, className])

  // (A column wider than a share of one more than you want: so there are never more.)
  const width = most ? `max(${least}px, 100% / ${most + 1} + 0.1px)` : `${least}px`
  return (
    <div
      {...rest}
      ref={hold}
      data-masonry-grid=""
      className={`grid min-w-0 items-start ${fills(className)} ${/(^|\s)!?gap-/.test(className) ? '' : 'gap-3'} [&>*]:col-end-auto! [&>:is(.h-full,.size-full)]:h-auto print:[&>*]:mt-0! print:[&>*]:row-auto! print:[&>*]:col-auto! ${className}`}
      style={{ gridTemplateColumns: `repeat(auto-fill, minmax(min(100%, ${width}), 1fr))`, ...style }}
    />
  )
}

export default GlassMasonryGrid

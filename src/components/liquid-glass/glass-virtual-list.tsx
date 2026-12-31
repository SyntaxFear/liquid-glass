'use client'

// GlassVirtualList — a list of thousands, as quick as one of ten: only the rows that are seen are in the page.
//
//   | (AB) Ana Beridze            4 118 |
//   | (KM) Kwame Mensah           4 119 |      the bar is as long as all of them would make it,
//   | (LS) Lucía Serrano          4 120 ┃      and End goes to the last of a million
//
//   <GlassVirtualList aria-label="Orders" items={orders} itemKey={(order) => order.id} className="h-96">
//     {(order) => <GlassItem title={order.name} meta={order.number} />}
//   </GlassVirtualList>
//
// The rows are yours: a GlassItem, or anything else, each as high as it is. A height need not be known; `estimatedSize`
// says about how high they are, so that the bar is right from the start. What one is looking at stays where it
// is while rows above it find their height, come or go. A row that has the focus stays in the page wherever one
// scrolls to, and the Tab key goes on from it.
//
// `itemKey` names an item, so that a row goes with it when the order changes. `onReachEnd` runs as the end comes
// near: add the next ones to `items`; return a promise, and a spinner turns until it settles.
// `createVirtualListController()` goes to a row by its place.
//
// The list lies on one GlassPanel, however many rows; `variant="bare"` is for a card or a panel of yours. The browser's
// own search, a print and "select all" find only what is in the page: for some hundreds of rows, GlassItemGroup is
// the better list. GlassScrollArea scrolls it, so it needs @ui-sdk/core and @ui-sdk/react. Without WebGL2 the pane is a frosted one.
// COPY VERBATIM. MIT, see LICENSE.

import { useImperativeHandle, useLayoutEffect, useMemo, useRef, useState, useSyncExternalStore, type HTMLAttributes, type ReactNode, type Ref, type RefObject } from 'react'

import { GlassEmptyState } from './glass-empty-state'
import { GlassPanel } from './glass-panel'
import { boardHeight, ItemGroup, ownHeight, placed } from './glass-parts'
import { createRows, TALLEST, type RowKey, type Rows, type RowsAlign } from './glass-rows'
import { GlassScrollArea, type GlassScrollAreaProps } from './glass-scroll-area'
import { GlassSpinner } from './glass-spinner'

export type GlassVirtualListController = {
  /** Brings a row into sight, by its place in `items`. `align` says where: `nearest` (default) moves no more than it has to. */
  scrollTo: (index: number, options?: { align?: RowsAlign }) => void
}
type Bound = GlassVirtualListController & { bind: (rows: Rows) => () => void }

/** Goes to a row from code of yours: `const [list] = useState(() => createVirtualListController())`, then `controller={list}`. */
export function createVirtualListController(): GlassVirtualListController {
  let rows: Rows | null = null
  const controller: Bound = {
    scrollTo: (index, { align = 'nearest' } = {}) => rows?.scrollTo(index, align),
    bind: (to) => {
      rows = to
      return () => void (rows === to && (rows = null))
    },
  }
  return controller
}

export type GlassVirtualListProps<T> = {
  /** All of them, in order. */
  items: readonly T[]
  /** Draws a row. It is called only for those that are in the page. */
  children: (item: T, index: number) => ReactNode
  /** Native props for the `<li>` a row stands in: a `role` where the list has one of yours, a `data-*`. */
  rowProps?: (item: T, index: number) => HTMLAttributes<HTMLLIElement> & { [data: `data-${string}`]: unknown }
  /** What an item is known by, one of its own. Default: its place, which is right for a list that only grows at its end. */
  itemKey?: (item: T, index: number) => RowKey
  /** About how high a row is, in px, until it has been drawn. Default 48. */
  estimatedSize?: number
  /** Runs when the end comes near, to load more. Return a promise, and a spinner turns until it settles. Leave it out once there are no more. */
  onReachEnd?: () => void | Promise<unknown>
  /** What a screen reader hears meanwhile. Default `Loading more`. */
  loadingLabel?: string
  /** Shown while there are none: words, or an element of yours in place of the mark and the words. Default `Nothing here`. */
  empty?: ReactNode
  /** Goes to a row: see `createVirtualListController`. */
  controller?: GlassVirtualListController
  /** `panel` (default): on a pane of its own. `bare`: with nothing under it. */
  variant?: 'panel' | 'bare'
  /** How a side with more to show looks: GlassScrollArea's `edges`. Default `fade`. */
  edges?: GlassScrollAreaProps['edges']
  /** On the pane: its size (`h-96` in place of up to 24rem), its corners. */
  className?: string
  /** On what is scrolled: its room (6 px round the rows by default). */
  contentClassName?: string
  /** The list itself, a `<ul>`. */
  ref?: Ref<HTMLUListElement>
} & Omit<HTMLAttributes<HTMLUListElement>, 'children' | 'className'>

/** More is asked for this far from the end (px), so that it is there when one gets to it. */
const NEAR = 400
/** What a GlassItem among the rows looks like: as in a GlassItemGroup. */
const rowsOn = { panel: { size: 'md', variant: 'panel', inRows: true }, bare: { size: 'md', variant: 'bare', inRows: true } } as const
const FOCUSABLE = 'a[href],button:not(:disabled),input:not(:disabled),select:not(:disabled),textarea:not(:disabled),[tabindex]:not([tabindex="-1"])'

const isPromise = (value: unknown): value is PromiseLike<unknown> => typeof (value as PromiseLike<unknown> | null)?.then === 'function'

/** Asks for more as the end comes near: once for the same last row, and again if one has gone away from the end and come back. */
function useMore(rows: Rows, foot: RefObject<HTMLElement | null>, last: RowKey | undefined, onReachEnd: (() => void | Promise<unknown>) | undefined) {
  const [loading, setLoading] = useState(false)
  const latest = useRef(onReachEnd)
  latest.current = onReachEnd
  const state = useRef({ asked: undefined as RowKey | null | undefined, busy: false, failed: false })
  const more = !!onReachEnd
  // (Before the page is painted: no word of an empty list where the first ones are on their way.)
  useLayoutEffect(() => {
    const viewport = foot.current?.closest<HTMLElement>('[data-slot=scroll-area-viewport]')
    if (!viewport || !more) return
    const s = state.current
    const now = last ?? null
    const ask = () => {
      // (A tab that is not open is not at its end.)
      if (!viewport.clientHeight) return
      // (After a failure half of a short list is far enough: all of it may be nearer than NEAR.)
      if (now !== null && rows.left() > (s.failed ? Math.min(NEAR, (viewport.scrollHeight - viewport.clientHeight) / 2) : NEAR)) return void (s.busy || (s.asked = undefined))
      if (s.busy || s.asked === now) return
      s.asked = now
      s.failed = false
      const work = latest.current?.()
      if (!isPromise(work)) return
      s.busy = true
      setLoading(true)
      const done = () => {
        s.busy = false
        setLoading(false)
      }
      work.then(done, (error) => {
        s.failed = true
        done()
        // (It is yours to catch: your log hears of it.)
        throw error
      })
    }
    ask()
    const size = new ResizeObserver(ask)
    size.observe(viewport)
    viewport.addEventListener('scroll', ask, { passive: true })
    return () => {
      size.disconnect()
      viewport.removeEventListener('scroll', ask)
    }
    // (`loading`: what was asked for has come while one stood at the end.)
  }, [rows, foot, last, more, loading])
  return loading
}

export function GlassVirtualList<T>({
  items,
  children,
  rowProps,
  itemKey,
  estimatedSize = 48,
  onReachEnd,
  loadingLabel = 'Loading more',
  empty = 'Nothing here',
  controller,
  variant = 'panel',
  edges,
  className = '',
  contentClassName = '',
  ref,
  ...rest
}: GlassVirtualListProps<T>) {
  const [rows] = useState(() => createRows(Math.max(1, estimatedSize || 48)))
  const view = useSyncExternalStore(rows.subscribe, rows.view, rows.view)
  const list = useRef<HTMLUListElement>(null)
  const none = !items.length
  useImperativeHandle(ref, () => list.current as HTMLUListElement, [none])
  const nameOf = useRef(itemKey)
  nameOf.current = itemKey
  // (`itemKey` is written in the call and new at every render: it is asked again when the items are others.)
  // (One that comes a second time, as when two pages of a server overlap, is a row of its own.)
  const keys = useMemo(() => {
    const seen = new Map<RowKey, number>()
    return items.map((item, i): RowKey => {
      const key = nameOf.current?.(item, i) ?? i
      const nth = (seen.get(key) ?? 0) + 1
      seen.set(key, nth)
      return nth > 1 ? `${key} (${nth})` : key
    })
  }, [items])
  const plan = useMemo(() => (keys === rows.current().keys ? null : rows.plan(keys)), [rows, keys])
  const { starts } = keys === rows.current().keys || !plan ? rows.current() : plan
  // (The box keeps its height until the new rows are in the page: a shorter one would be scrolled back before anyone has looked where it stood.)
  const height = Math.min(rows.current().keys.length ? rows.current().starts[rows.current().keys.length] : starts[keys.length], TALLEST)

  // ── The one that has the focus ──
  // It stays in the page, and the two beside it with it, so that Tab and Shift Tab find them.
  const [focused, setFocused] = useState<RowKey | null>(null)
  const held = useRef<{ key: RowKey; index: number } | null>(null)
  const place = focused === null ? -1 : keys[held.current?.index ?? -1] === focused ? held.current!.index : keys.indexOf(focused)

  const n = keys.length
  const [start, end] = [Math.min(view.start, Math.max(0, n - 1)), Math.min(view.end, n)]
  const drawn: number[] = []
  for (let i = place - 1; i < Math.min(start, place + 2) && place >= 0; i++) if (i >= 0) drawn.push(i)
  for (let i = start; i < end; i++) drawn.push(i)
  for (let i = Math.max(end, place - 1); i < place + 2 && place >= 0; i++) if (i < n) drawn.push(i)

  // ── Their heights ──
  // (What React has drawn: GlassItem puts a row that is gone back for a moment, to fold it.)
  const [own] = useState(() => new Set<HTMLElement>())
  const elements = useRef(new Map<HTMLElement, RowKey>())
  const [size] = useState(() => (typeof ResizeObserver === 'undefined' ? null : new ResizeObserver((changes) => rows.measure(changes.flatMap(({ target }) => (elements.current.has(target as HTMLElement) ? [[target as HTMLElement, elements.current.get(target as HTMLElement)!] as [HTMLElement, RowKey]] : []))))))
  useLayoutEffect(() => {
    const box = list.current?.closest<HTMLElement>('[data-slot=scroll-area-viewport]')
    if (!box || !list.current) return
    return rows.bind(box, list.current)
  }, [rows, none])
  useLayoutEffect(() => {
    if (plan) rows.take(plan)
  }, [rows, plan])
  useLayoutEffect(() => {
    if (!size) return
    const fresh: [HTMLElement, RowKey][] = []
    for (const row of own) {
      const key = keys[Number(row.dataset.index)]
      if (elements.current.get(row) === key && elements.current.has(row)) continue
      if (!elements.current.has(row)) size.observe(row)
      elements.current.set(row, key)
      fresh.push([row, key])
    }
    for (const row of elements.current.keys())
      if (!own.has(row)) {
        size.unobserve(row)
        elements.current.delete(row)
      }
    if (fresh.length) rows.measure(fresh)
  })
  useLayoutEffect(
    () => () => {
      size?.disconnect()
      elements.current.clear()
    },
    [size],
  )
  useLayoutEffect(() => (controller as Bound | undefined)?.bind(rows), [controller, rows])

  // The row with the focus is taken out of `items`: the one in its place has it.
  useLayoutEffect(() => {
    if (focused === null) return
    const now = keys.indexOf(focused)
    if (now >= 0) return void (held.current = { key: focused, index: now })
    const { index } = held.current ?? { index: 0 }
    held.current = null
    setFocused(null)
    if (document.activeElement !== document.body) return
    const next = list.current?.querySelector<HTMLElement>(`[data-index="${Math.min(index, n - 1)}"]`)
    ;(next?.matches('[tabindex]') ? next : next?.querySelector<HTMLElement>(FOCUSABLE))?.focus({ preventScroll: true })
  }, [keys, focused])

  const [rowRef] = useState(() => (row: HTMLLIElement) => {
    own.add(row)
    return () => void own.delete(row)
  })

  const foot = useRef<HTMLDivElement>(null)
  const loading = useMore(rows, foot, keys[n - 1], onReachEnd)

  const body = (
    <GlassScrollArea edges={edges} className="min-h-0 grow rounded-[inherit]" contentClassName={`${/(^|\s)!?p[xy]?-/.test(contentClassName) ? '' : 'p-1.5'} ${none ? 'flex min-h-full flex-col' : ''} ${contentClassName}`}>
      {n > 0 && (
        <ul
          role="list"
          {...rest}
          ref={list}
          className="relative [overflow-anchor:none]"
          style={{ ...rest.style, height }}
          onFocus={(event) => {
            rest.onFocus?.(event)
            const row = (event.target as Element).closest<HTMLElement>('li[data-index]')
            if (row?.parentElement !== event.currentTarget) return
            const index = Number(row.dataset.index)
            held.current = { key: keys[index], index }
            setFocused(keys[index])
          }}
          onBlur={(event) => {
            rest.onBlur?.(event)
            // (A row that is taken out says so too, and then nothing else has it.)
            if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setFocused(null)
          }}
        >
          <ItemGroup.Provider value={rowsOn[variant]}>
            {drawn.map((i) => {
              const its = rowProps?.(items[i], i)
              return (
                <li key={keys[i]} aria-setsize={onReachEnd ? -1 : n} aria-posinset={i + 1} {...its} ref={rowRef} data-index={i} data-glass-item-line={i ? 'on' : ''} className={`absolute inset-x-0 flow-root [&[inert]]:hidden ${its?.className ?? ''}`} style={{ ...its?.style, top: starts[i] - view.shift }}>
                  {children(items[i], i)}
                </li>
              )
            })}
          </ItemGroup.Provider>
        </ul>
      )}
      {n === 0 && !loading && (typeof empty === 'string' ? <GlassEmptyState size="sm" title={empty} className="m-auto" /> : empty)}
      {onReachEnd && (
        <div ref={foot} className={`grid h-12 place-items-center ${none && loading ? 'm-auto' : ''} [overflow-anchor:none] transition-opacity duration-150 ${loading ? '' : 'opacity-0'}`}>
          <GlassSpinner size="md" label={loading ? loadingLabel : ''} />
        </div>
      )}
    </GlassScrollArea>
  )
  const look = `flex min-w-0 flex-col ${placed(className)} ${ownHeight(className) || /(^|\s)!?max-h-/.test(className) ? '' : boardHeight(className, 'max-h-96', '[contain-intrinsic-height:24rem]')} ${className}`
  return variant === 'panel' ? <GlassPanel className={look}>{body}</GlassPanel> : <div className={look}>{body}</div>
}

export default GlassVirtualList

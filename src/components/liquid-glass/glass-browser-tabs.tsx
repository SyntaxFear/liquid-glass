'use client'

// GlassBrowserTabs — the things that are open, side by side in one bar of glass, as a browser has its
// pages: each can be closed and put somewhere else in the row, and a new one opens at its end.
//
//   ( ◦ | ▢ Trip notes  × | ▢ Budget | ▢ Photos •  + )
//
//   const [tabs, setTabs] = useState([{ value: 'notes', label: 'Trip notes' }, { value: 'budget', label: 'Budget' }])
//   const [tab, setTab] = useState<string | null>('notes')
//   <GlassBrowserTabs
//     aria-label="Open files"
//     items={tabs} onItemsChange={setTabs}
//     value={tab} onValueChange={setTab}
//     onAdd={() => { const value = open(); setTabs((all) => [...all, value]); setTab(value.value) }}
//   >
//     <GlassBrowserTabsPanel value="notes">…</GlassBrowserTabsPanel>
//   </GlassBrowserTabs>
//
// The tabs share the bar: the more there are the narrower each is, down to where its name can still be
// read, and from there on the row scrolls sideways. Closed under the mouse, the others keep their width
// until the pointer has left the bar, so that the next cross lies where the last one was. The one that
// is chosen after a tab was closed is the one that took its place.
// `pinned` tabs stand first and show their icon alone; `unsaved` puts a dot after the name, and
// `loading` a turning mark in place of the icon. `onClose` may keep a tab open (unsaved words).
//
// UI SDK's Tabs own the behaviour (one tab stop, the arrow keys, Home and End, each tab tied to its
// panel); the order by hand is glass-sortable.ts, as in GlassSortableList. Delete closes the tab with the
// focus, Shift and an arrow key move it. The kit's engine owns the glass: one for the bar, and one for a
// tab while it is in the hand. Needs @ui-sdk/core and @ui-sdk/react.
// Without WebGL2 it is a plain frosted bar. Under reduced motion nothing slides.
// COPY VERBATIM. MIT, see LICENSE.

import { Tabs, TabsList, TabsPanel, TabsTab } from '@ui-sdk/react/tabs'
import { TooltipTrigger } from '@ui-sdk/react/tooltip'
import { useCallback, useEffect, useLayoutEffect, useRef, useState, type ComponentProps, type HTMLAttributes, type KeyboardEvent, type MouseEvent, type PointerEvent, type ReactNode, type Ref, type RefObject } from 'react'

import type { GlassTempo } from './engine'
import { BUTTON_FALLBACK } from './glass-button'
import { GROUP_BODIES } from './glass-button-group'
import { GlassLayer } from './glass-layer'
import { glide } from './glass-listbox'
import { EASE, FRAMED, Glyph, noWider, across, still, useHeld } from './glass-parts'
import { NO_BARS } from './glass-scroll-bar'
import { useSideFade } from './glass-side-fade'
import { useSortable, type GlassSortableAnnounce } from './glass-sortable-list'
import { GlassSoftButton } from './glass-soft-button'
import { GlassSpinner } from './glass-spinner'
import { DEFAULT_SURFACE, useGlassSurface, type GlassSurface } from './glass-surface'
import { GlassTooltipShared, createTooltipController } from './glass-tooltip'

export type GlassBrowserTabsSize = 'sm' | 'md' | 'lg'

export type GlassBrowserTab = {
  /** Its own in the row. */
  value: string
  /** Its name. Cut where it has no room, and then whole in a tooltip. */
  label: string
  /** Before the name: a page's sign, a file's icon. */
  icon?: ReactNode
  /** It stands first, shows its icon alone and has no cross. Default false. */
  pinned?: boolean
  /** Something in it is not saved: a dot after its name. Default false. */
  unsaved?: boolean
  /** It is still on its way: a turning mark in place of the icon. Default false. */
  loading?: boolean
  /** Whether it can be closed. Default true, and false for a pinned one. */
  closable?: boolean
}

export type GlassBrowserTabsLabels = {
  /** The button at the end of the row. */
  add: string
  /** The cross, before the tab's name. */
  close: string
  /** Read with the name of a tab that is `unsaved`. */
  unsaved: string
  /** Read with the name of a tab that is `loading`. */
  loading: string
  /** Read once a tab was closed. */
  closed: (label: string) => string
  /** Read once a tab was moved with the keys. */
  moved: (label: string, position: number, total: number) => string
}

export type GlassBrowserTabsProps<T extends GlassBrowserTab = GlassBrowserTab> = {
  /** The tabs, in order, when they are yours to keep. */
  items?: readonly T[]
  /** The tabs at first, when the row keeps them itself. */
  defaultItems?: readonly T[]
  /** Runs with the tabs that are left once one was closed, and in their new order once one was moved. */
  onItemsChange?: (items: T[]) => void
  /** The tab that is seen, `null` for none: yours to keep, with `onValueChange`. */
  value?: string | null
  /** The tab that is seen at first, `null` for none. Default: the first one. */
  defaultValue?: string | null
  /** Runs with the tab that is seen now: a press, a key, or the neighbour of one that was closed. `null` once none is left. */
  onValueChange?: (value: string | null) => void
  /** Puts a button for a new tab at the row's end, and runs when it is pressed: put yours into `items`, and choose it. (Without a `value` of yours it is chosen by itself.) */
  onAdd?: () => void
  /** Asked before a tab closes. `false`, or a promise of it, keeps it open. */
  onClose?: (item: T) => unknown
  /** Tabs can be put in another order, by hand and with Shift and the arrow keys. Default true. */
  sortable?: boolean
  /** The bar is 32, 40 or 48 px tall. Default `md`. */
  size?: GlassBrowserTabsSize
  /** `glass`: a bar of glass. `plain`: a quiet ground, for a panel or a window that is glass already. Default `glass`. */
  variant?: 'glass' | 'plain'
  /** What the glass is made of. Default: the GlassSurfaceProvider's, else `hybrid`. */
  surface?: GlassSurface
  /** How fast its glass moves. */
  tempo?: GlassTempo
  /** What the row is, for a screen reader ("Open files"). */
  'aria-label'?: string
  /** The words it brings itself, where English is not the page's language. */
  labels?: Partial<GlassBrowserTabsLabels>
  /** What a screen reader is told while a tab is in the hand, as GlassSortableList's. */
  announce?: Partial<GlassSortableAnnounce>
  /** The panels (GlassBrowserTabsPanel), after the bar in the page. */
  children?: ReactNode
  /** On the bar: its width. As wide as its place by default. */
  className?: string
  ref?: Ref<HTMLDivElement>
} & Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'className' | 'defaultValue'>

const LABELS: GlassBrowserTabsLabels = {
  add: 'New tab',
  close: 'Close',
  unsaved: 'unsaved',
  loading: 'loading',
  closed: (label) => `${label} closed`,
  moved: (label, position, total) => `${label}, ${position} of ${total}`,
}

/** The bar is Button Group's body, a tab as tall as its items. `most` and `least` are how wide a tab is, and `pin` a pinned one (px, at letters of 16): the name of a page at one end, a word of it at the other. */
const SIZES = {
  sm: { tab: 'h-7 text-[13px] [&_svg]:size-3.5', pinned: 'w-9', pin: 36, dot: 'end-1 top-1', add: 'sm', most: 176, least: 120, room: 'ps-2.5 pe-1 gap-1.5' },
  md: { tab: 'h-8 text-[13px] [&_svg]:size-4', pinned: 'w-10', pin: 40, dot: 'end-1.5 top-1.5', add: 'md', most: 208, least: 128, room: 'ps-3 pe-1.5 gap-2' },
  lg: { tab: 'h-10 text-sm [&_svg]:size-[18px]', pinned: 'w-12', pin: 48, dot: 'end-2.5 top-2', add: 'lg', most: 224, least: 144, room: 'ps-4 pe-2.5 gap-2' },
} as const
/** Between two tabs (px), where the hairline stands. */
const GAP = 4

/** How wide a tab is where they all share the row: on the list as `--glass-tab`, which the tabs ease to. While `held` they stay as they are. */
function useShares(bar: RefObject<HTMLElement | null>, list: RefObject<HTMLElement | null>, size: GlassBrowserTabsSize, what: string, held: RefObject<boolean>) {
  const share = useCallback((eases = false) => {
    const [body, row] = [bar.current, list.current]
    if (!body || !row || held.current) return
    // (What came or went has them ease to it. Another width of the bar is there at once.)
    row.toggleAttribute('data-eases', eases)
    const { paddingLeft, paddingRight } = getComputedStyle(body)
    const { most, least, pin } = SIZES[size]
    const letters = (parseFloat(getComputedStyle(document.documentElement).fontSize) || 16) / 16
    const rows = [...row.children] as HTMLElement[]
    const pinned = rows.filter((el) => el.dataset.pinned !== undefined).length
    const shared = rows.length - pinned
    const beside = ([...body.children] as HTMLElement[]).reduce((sum, el) => (el.dataset.glassTabsAdd === undefined ? sum : sum + el.offsetWidth + GAP), 0)
    const room = body.clientWidth - parseFloat(paddingLeft) - parseFloat(paddingRight) - beside - pinned * pin * letters - GAP * Math.max(0, rows.length - 1)
    if (body.clientWidth && shared) row.style.setProperty('--glass-tab', `${Math.min(most * letters, Math.max(least * letters, Math.floor((room / shared) * 100) / 100))}px`)
  }, [bar, list, size, held])
  const was = useRef(what)
  useLayoutEffect(() => {
    // (Many at once are another row, as of a session that comes back: they are there at once, or what is brought into sight is measured half way.)
    share(was.current !== what && parseInt(what) - parseInt(was.current) < 2)
    was.current = what
  }, [share, what])
  useLayoutEffect(() => {
    if (!bar.current) return
    let wide = -1
    const watch = new ResizeObserver(([{ contentRect }]) => {
      if (contentRect.width === wide) return
      wide = contentRect.width
      share()
    })
    watch.observe(bar.current)
    return () => watch.disconnect()
  }, [bar, share])
  return share
}

/**
 * The mark of the chosen tab comes from where the last one's was, as Listbox's does, and is as wide as its own by the time it
 * is there. Where it was is read as the last one goes, in the row's own px, so that a scroll counts for nothing: also half way.
 */
function useMark() {
  const last = useRef<{ left: number; width: number; late: boolean }>(null)
  return useCallback((mark: HTMLElement | null) => {
    const row = mark?.closest<HTMLElement>('[role=tablist]')
    if (!mark || !row) return
    const place = () => {
      const { left, width } = mark.getBoundingClientRect()
      return { left: left - row.getBoundingClientRect().left + row.scrollLeft, width }
    }
    const [was, is] = [last.current, place()]
    last.current = null
    // (Right to left it hangs by its right end.)
    const far = was ? was.left - is.left + (getComputedStyle(row).direction === 'rtl' ? was.width - is.width : 0) : 0
    const slide = was && Math.abs(far) > 1 && !still() ? mark.animate([{ translate: `${far}px 0`, width: `${was.width}px` }, { translate: '0 0', width: '100%' }], was.late ? { duration: 150, easing: 'cubic-bezier(0.23,1,0.32,1)' } : { duration: 600, easing: glide(far) }) : null
    // (On its way from a tab that has gone it made the row wider: what fades its sides looks again.)
    slide?.addEventListener('finish', () => row.dispatchEvent(new Event('glass-measure')))
    return () => {
      if (mark.isConnected) last.current = { ...place(), late: slide?.playState === 'running' }
    }
  }, [])
}

/**
 * Where the row keeps by itself which one is seen (`own`), one is, as long as there are tabs: in place of one that went, the
 * one that stands there now; the first of those that came late; and the one that came after a press on the plus.
 */
function useSeen(items: readonly GlassBrowserTab[], wanted: string | null, own: boolean, choose: (value: string | null) => void) {
  const before = useRef({ at: 0, all: items, asked: false })
  const has = items.some((item) => item.value === wanted)
  const came = own && before.current.asked ? items.find((item) => !before.current.all.some((one) => one.value === item.value)) : undefined
  // (`null` while there were tabs is what you asked for.)
  const lost = own && !has && items.length > 0 && (wanted !== null || !before.current.all.length)
  const value = came ? came.value : lost ? items[Math.min(before.current.at, items.length - 1)].value : wanted
  useLayoutEffect(() => {
    if (value !== wanted) choose(value)
    before.current = { at: Math.max(0, items.findIndex((item) => item.value === value)), all: items, asked: before.current.asked && !came }
  })
  return { value, onAdded: () => void (before.current.asked = true) }
}

/** The pinned ones first. */
const inOrder = <T extends GlassBrowserTab>(items: readonly T[]) => (items.some((one) => one.pinned) ? [...items.filter((one) => one.pinned), ...items.filter((one) => !one.pinned)] : items)
const NONE: readonly never[] = []

export function GlassBrowserTabs<T extends GlassBrowserTab = GlassBrowserTab>({
  items: given,
  defaultItems = NONE,
  onItemsChange,
  value: chosen,
  defaultValue,
  onValueChange,
  onAdd,
  onClose,
  sortable = true,
  size = 'md',
  variant = 'glass',
  surface,
  tempo,
  labels: words,
  announce,
  children,
  className = '',
  ref,
  'aria-label': label,
  'aria-labelledby': labelledBy,
  onPointerLeave,
  ...rest
}: GlassBrowserTabsProps<T>) {
  const s = SIZES[size]
  const labels = { ...LABELS, ...words }
  const [kept, change, now] = useHeld<readonly T[]>(given, defaultItems, (next) => onItemsChange?.([...next]))
  const items = inOrder(kept)
  const [wanted, choose, seen] = useHeld<string | null>(chosen, defaultValue === undefined ? (items[0]?.value ?? null) : defaultValue, onValueChange)
  const { value, onAdded } = useSeen(items, wanted, chosen === undefined, choose)
  const made = useGlassSurface(surface, DEFAULT_SURFACE)
  const [said, say] = useState('')

  const bar = useRef<HTMLDivElement>(null)
  const list = useRef<HTMLDivElement>(null)
  // (The same function from render to render, or a `ref` of yours would be called on each of them.)
  const hold = useCallback(
    (el: HTMLDivElement | null) => {
      bar.current = el
      if (typeof ref === 'function') return ref(el)
      if (ref) ref.current = el
    },
    [ref],
  )
  const mark = useMark()
  const [tips] = useState(createTooltipController)
  useSideFade(list)
  const held = useRef(false)
  const share = useShares(bar, list, size, `${items.length}/${items.filter((item) => item.pinned).length}/${!!onAdd}`, held)

  // The hand.
  const [{ sortable: hand }, extras] = useSortable({ '': items as T[] }, (next) => change(inOrder(next[''] as T[])), { announce })
  const how = useRef({ layout: 'horizontal' as const, disabled: !sortable })
  how.current = { layout: 'horizontal', disabled: !sortable }
  useLayoutEffect(() => hand.join('', list.current!, () => how.current), [hand])
  useLayoutEffect(() => {
    if (!sortable) hand.check()
  }, [hand, sortable])

  // The one that is seen at first is in sight, also where the tabs come later, and where the row is shown later or gets another width. (Later ones UI SDK brings there.)
  const there = items.some((item) => item.value === value)
  useLayoutEffect(() => {
    const row = list.current
    if (!row || !there) return
    let wide = -1
    const sight = () => {
      if (row.clientWidth === wide) return
      wide = row.clientWidth
      const tab = row.querySelector<HTMLElement>('[role=tab][aria-selected=true]')?.closest<HTMLElement>('[data-sortable-row]')
      if (tab && row.scrollWidth > wide) row.scrollLeft = tab.offsetLeft + tab.offsetWidth / 2 - wide / 2
    }
    sight()
    const watch = new ResizeObserver(sight)
    watch.observe(row)
    // (Turned to a language that runs the other way it begins at its other end, as wide as before.)
    const turned = new MutationObserver(() => ((wide = -1), sight()))
    turned.observe(document.documentElement, { subtree: true, attributeFilter: ['dir'] })
    return () => {
      watch.disconnect()
      turned.disconnect()
    }
  }, [there])
  // (Many that come at once put the same one somewhere else.)
  const count = useRef(items.length)
  useLayoutEffect(() => {
    const [row, more] = [list.current, items.length - count.current > 1]
    count.current = items.length
    const tab = more && row?.querySelector<HTMLElement>('[role=tab][aria-selected=true]')?.closest<HTMLElement>('[data-sortable-row]')
    if (row && tab && row.scrollWidth > row.clientWidth) row.scrollLeft = tab.offsetLeft + tab.offsetWidth / 2 - row.clientWidth / 2
  }, [items.length])
  // (Right to left a row scrolls below nought, which UI SDK does not know: it goes to its beginning.)
  useLayoutEffect(() => {
    const [row, tab] = [list.current, list.current?.querySelector('[role=tab][aria-selected=true]')]
    if (!row || !tab || getComputedStyle(row).direction !== 'rtl') return
    const [all, one] = [row.getBoundingClientRect(), tab.getBoundingClientRect()]
    row.scrollLeft += Math.min(0, one.left - all.left) || Math.max(0, one.right - all.right)
  }, [value])

  // The wheel of a mouse goes along the tabs there is no room for, and at their end the page has it again.
  useEffect(() => {
    const row = list.current
    if (!row) return
    const onWheel = (event: WheelEvent) => {
      if (event.deltaX || !event.deltaY || event.ctrlKey || row.scrollWidth <= row.clientWidth) return
      const was = row.scrollLeft
      // (Firefox counts a wheel in lines.)
      row.scrollLeft += event.deltaY * (event.deltaMode === 1 ? 32 : 1) * (getComputedStyle(row).direction === 'rtl' ? -1 : 1)
      if (row.scrollLeft !== was) event.preventDefault()
    }
    row.addEventListener('wheel', onWheel, { passive: false })
    return () => row.removeEventListener('wheel', onWheel)
  }, [])

  // Closed under the mouse, the others keep their width until it has left.
  const over = () => {
    held.current = false
    share(true)
  }

  const canClose = (item: T) => item.closable ?? !item.pinned
  const asked = useRef(new Set<string>())
  /** The focus was in it: it goes to the tab that is chosen then. */
  const follow = useRef(false)
  const shuts = useRef<HTMLButtonElement>(null)
  const close = async (item: T, byMouse = false) => {
    if (!canClose(item) || asked.current.has(item.value)) return
    asked.current.add(item.value)
    try {
      const answer = onClose?.(item)
      if ((answer && typeof (answer as Promise<unknown>).then === 'function' ? await answer : answer) === false) return
    } finally {
      asked.current.delete(item.value)
    }
    const all = inOrder(now.current)
    const at = all.findIndex((one) => one.value === item.value)
    // (It went, or the whole row did, while you were asked.)
    if (at < 0 || !list.current) return
    const next = all.filter((one) => one.value !== item.value)
    held.current = byMouse && next.length > 0 && !!bar.current?.matches(':hover')
    const after = next[at] ?? next[at - 1]
    // (Also on the unseen button, which goes where there is nothing more for it to close.)
    follow.current = !!list.current.querySelector(`[data-sortable-row="${CSS.escape(item.value)}"]`)?.contains(document.activeElement) || (seen.current === item.value && !!document.activeElement?.closest('[role=tabpanel]') && document.activeElement.closest('[role=tabpanel]') === document.getElementById(list.current.querySelector('[role=tab][aria-selected=true]')?.getAttribute('aria-controls') ?? '')) || (document.activeElement === shuts.current && !(after && canClose(after)))
    if (seen.current === item.value) choose(after?.value ?? null)
    change(next)
    say((last) => (last === labels.closed(item.label) ? `${last}\u00a0` : labels.closed(item.label)))
  }
  useLayoutEffect(() => {
    if (!follow.current) return
    follow.current = false
    const next = list.current?.querySelector<HTMLElement>('[role=tab][aria-selected=true]') ?? bar.current?.querySelector<HTMLElement>('[data-glass-tabs-add]')
    next?.focus({ preventScroll: true })
  }, [items.length])

  const move = (item: T, by: number) => {
    const all = [...inOrder(now.current)]
    const at = all.findIndex((one) => one.value === item.value)
    const other = all[at + by]
    if (at < 0 || !other || !!other.pinned !== !!item.pinned) return
    all.splice(at, 1)
    all.splice(at + by, 0, item)
    change(all)
    say(labels.moved(item.label, at + by + 1, all.length))
  }
  const onKeyDown = (event: KeyboardEvent<HTMLElement>, item: T) => {
    if (event.altKey || event.ctrlKey || event.metaKey) return
    if (event.key === 'Delete' || event.key === 'Backspace') {
      event.preventDefault()
      void close(item)
    } else if (sortable && event.shiftKey && (event.key === 'ArrowLeft' || event.key === 'ArrowRight')) {
      event.preventDefault()
      move(item, (event.key === 'ArrowRight') === (getComputedStyle(event.currentTarget).direction !== 'rtl') ? 1 : -1)
    }
  }

  const current = items.find((item) => item.value === value)
  const glass = variant === 'glass'
  return (
    <Tabs value={value} onValueChange={(next) => next !== null && next !== seen.current && choose(next)} className="contents">
      <div
        ref={hold}
        data-glass-host={glass ? '' : undefined}
        data-glass-tempo={tempo}
        data-drawer-no-drag=""
        data-carousel-no-drag=""
        onPointerLeave={(event) => {
          onPointerLeave?.(event)
          if (held.current) over()
        }}
        className={`[:where(&)]:relative flex min-w-0 items-center rounded-full select-none ${across(className)} ${noWider(className)} ${GROUP_BODIES[size][glass ? 'pad' : 'tinted']} ${glass ? BUTTON_FALLBACK : 'bg-current/5'} ${className}`}
        {...rest}
      >
        {/* The glass layer must be the host's first child. It holds still: a tab answers for itself. */}
        {glass && <GlassLayer surface={made} swell={false} />}
        <TabsList
          ref={list}
          aria-label={label}
          aria-labelledby={labelledBy}
          onPointerDown={(event) => hand.press('', event)}
          className={`relative flex min-w-0 scroll-px-8 overflow-x-auto overflow-y-hidden overscroll-x-contain rounded-[inherit] ${NO_BARS}`}
          style={{ gap: GAP }}
        >
          {items.map((item) => (
            <div
              key={item.value}
              role="presentation"
              data-sortable-row={item.value}
              data-pinned={item.pinned ? '' : undefined}
              // (The hairline is the later one's, and goes where a ground touches it.)
              className={`group/tab relative min-w-0 shrink-0 rounded-full transition-none in-data-eases:transition-[width] motion-reduce:transition-none! data-sortable-room:bg-current/5 ${EASE} ${item.pinned ? s.pinned : 'w-(--glass-tab,13rem)'} not-first:before:absolute not-first:before:-start-[2.5px] not-first:before:top-1/4 not-first:before:h-1/2 not-first:before:w-px not-first:before:transition-opacity not-first:before:duration-150 before:bg-current/15 has-[[aria-selected=true]]:before:opacity-0 hover:before:opacity-0 [&:hover+*]:before:opacity-0 [&:has([aria-selected=true])+*]:before:opacity-0 [:has(>[data-sortable-room])>&]:before:opacity-0`}
            >
              <Face
                item={item}
                selected={item.value === value}
                mark={mark}
                look={`${s.tab} ${item.pinned ? 'justify-center' : s.room}`}
                dot={s.dot}
                labels={labels}
                closes={canClose(item)}
                tips={tips}
                onChoose={() => choose(item.value)}
                onClose={(byMouse) => void close(item, byMouse)}
                onKeyDown={(event) => onKeyDown(event, item)}
              />
            </div>
          ))}
        </TabsList>
        {onAdd && (
          <GlassSoftButton data-glass-tabs-add="" size={s.add} variant="bare" iconOnly aria-label={labels.add} onClick={() => ((held.current = false), onAdded(), onAdd())} className="ms-1 focus-visible:-outline-offset-2!">
            <Glyph name="plus" />
          </GlassSoftButton>
        )}
        {/* (In a row of tabs there may be nothing but tabs: the crosses are for the pointer, Delete for the keys, and this for who has neither.) */}
        {current && canClose(current) && (
          // kit-ok: never seen, for a screen reader alone.
          <button ref={shuts} type="button" tabIndex={-1} onClick={() => void close(current)} className="sr-only fixed!">
            {`${labels.close} ${current.label}`}
          </button>
        )}
        <span role="status" className="sr-only fixed!">
          {said}
        </span>
        <GlassTooltipShared controller={tips} />
        {extras}
      </div>
      {children}
    </Tabs>
  )
}

type FaceProps = {
  item: GlassBrowserTab
  selected: boolean
  mark: (el: HTMLElement | null) => void | (() => void)
  look: string
  /** Where the dot of a pinned one stands. */
  dot: string
  labels: GlassBrowserTabsLabels
  closes: boolean
  tips: ReturnType<typeof createTooltipController>
  onChoose: () => void
  onClose: (byMouse: boolean) => void
  onKeyDown: (event: KeyboardEvent<HTMLElement>) => void
}

/** One tab, and the cross that lies on its end. It is what is lifted. */
function Face({ item, selected, mark, look, dot, labels, closes, tips, onChoose, onClose, onKeyDown }: FaceProps) {
  // (Known before the pointer or the focus comes: the tooltip takes its words as they do.)
  const [cut, setCut] = useState(false)
  const words = useRef<HTMLSpanElement>(null)
  const measure = useCallback(() => setCut(!!words.current && words.current.scrollWidth > words.current.clientWidth), [])
  const name = useCallback(
    (el: HTMLSpanElement | null) => {
      words.current = el
      if (!el) return
      const size = new ResizeObserver(measure)
      size.observe(el)
      return () => size.disconnect()
    },
    [measure],
  )
  // (The chosen one is written heavier, and another name may be longer, in the same room.)
  useEffect(measure, [measure, selected, item.label])
  const middle = (event: MouseEvent) => {
    if (event.button !== 1) return
    event.preventDefault()
    if (event.type === 'auxclick') onClose(true)
  }
  const more = [item.loading && labels.loading, item.unsaved && labels.unsaved].filter(Boolean)
  const tab = {
    'data-glass-pick': '',
    'aria-label': item.pinned || more.length ? [item.label, ...more].join(', ') : undefined,
    'aria-keyshortcuts': closes ? 'Delete' : undefined,
    onKeyDown,
    // A mouse chooses as it goes down, so that the one it takes along is the one that is seen.
    onPointerDown: (event: PointerEvent) => event.pointerType === 'mouse' && event.button === 0 && onChoose(),
    // (The middle button closes, and does not begin to scroll.)
    onMouseDown: middle,
    onAuxClick: middle,
    className: `relative flex size-full min-w-0 cursor-default items-center rounded-full ${selected ? 'font-semibold' : 'font-medium'} whitespace-nowrap outline-none focus-visible:outline-2 focus-visible:outline-solid focus-visible:-outline-offset-2 focus-visible:outline-[#3291FF] [&_svg]:shrink-0 ${look}`,
    children: (
      <>
      {item.loading ? <GlassSpinner label="" size="xs" /> : item.icon ? <span className="grid shrink-0 place-items-center">{item.icon}</span> : null}
      {(!item.pinned || (!item.icon && !item.loading)) && (
        <span ref={name} dir="auto" className={item.pinned ? 'whitespace-nowrap' : 'min-w-0 flex-1 truncate ltr:text-left rtl:text-right'}>
          {item.pinned ? [...item.label][0] : item.label}
        </span>
      )}
      {item.unsaved && <span aria-hidden className={`size-1.5 shrink-0 rounded-full bg-current ${item.pinned ? `absolute ${dot}` : ''}`} />}
      {/* (Where the cross lies, whether it shows or not: the name does not change as it comes.) */}
      {!item.pinned && closes && <span aria-hidden className="w-5 shrink-0" />}
      </>
    ),
  }
  return (
    <div className={`relative ${look.split(' ')[0]} rounded-full transition-[background-color] duration-150 ${selected ? '' : 'hover:bg-current/10'}`}>
      {selected && <span ref={mark} aria-hidden data-glass-highlight="" className={`pointer-events-none absolute inset-y-0 start-0 w-full rounded-full bg-current/10 in-data-lifted:opacity-0 ${FRAMED}`} />}
      <TooltipTrigger
        controller={tips}
        payload={cut || item.pinned ? item.label : ''}
        {...(tab as ComponentProps<'button'>)}
        // (Not a button: what is lifted by its whole face may not be one. And it has its name already: a screen reader is not told it twice.)
        render={({ 'aria-describedby': _, ...props }: ComponentProps<'button'>) => <TabsTab {...(props as object)} value={item.value} render={<div />} />}
      />
      {closes && !item.pinned && (
        <GlassSoftButton
          aria-hidden
          tabIndex={-1}
          size="sm"
          variant="bare"
          iconOnly
          // (The focus stays where it is, and the next cross comes to lie here.)
          onPointerDown={(event) => event.stopPropagation()}
          onMouseDown={(event) => event.preventDefault()}
          onClick={(event) => onClose(event.detail > 0 && matchMedia('(hover: hover)').matches)}
          className={`absolute! inset-y-0 end-1.5 my-auto size-5! before:absolute before:-inset-0.5 pointer-coarse:before:-inset-x-2! [&_svg]:size-3! ${selected ? '' : 'pointer-events-none opacity-0! [@media(hover:hover)]:group-hover/tab:opacity-70! [@media(hover:hover)]:hover:opacity-100! [@media(hover:hover)]:pointer-events-auto'}`}
        >
          <Glyph name="close" />
        </GlassSoftButton>
      )}
    </div>
  )
}

export type GlassBrowserTabsPanelProps = {
  /** The tab it belongs to. */
  value: string
  /** It stays in the page, unseen, while another tab is chosen, and keeps what was done in it. Default false. */
  keepMounted?: boolean
  children?: ReactNode
  className?: string
} & Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'className'>

/** What a tab shows. */
export function GlassBrowserTabsPanel({ className = '', ...rest }: GlassBrowserTabsPanelProps) {
  return <TabsPanel className={`min-w-0 rounded-[20px] outline-none focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-[#3291FF] ${className}`} {...rest} />
}

export default GlassBrowserTabs

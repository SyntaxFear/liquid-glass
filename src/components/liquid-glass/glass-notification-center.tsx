'use client'

// GlassNotificationCenter — the news that has gone off the screen, kept until one has seen to it: newest
// first, in groups that fold behind their latest, each to be opened, marked as read or cleared.
//
//   const [news, setNews] = useToastNotifications()      // what `toast()` said, kept
//
//   <GlassNotificationBell items={news} onItemsChange={setNews} />
//
//   <GlassNotificationCenter
//     defaultItems={[
//       { id: '1', group: 'Mail', title: 'Inès Moreau', description: 'The contract is signed.', time: new Date() },
//       { id: '2', group: 'Calendar', title: 'Design review', description: 'In ten minutes', type: 'info', read: true },
//     ]}
//   />
//
// It is GlassToast's other half and shows nothing by itself as news arrives: a toast does that, and
// `useToastNotifications` keeps what the toaster has said, for as long as the page is open. What is read or
// cleared here also leaves the toaster.
// It rests on the page (`panel`), floats over it (`glass`) or has no pane (`bare`), for the inside of a
// GlassSheet; `GlassNotificationBell` is a button with the count of what is unread, which it opens out of.
// The rows are GlassItem's: under a finger they are drawn aside, for everyone else there is a menu.
//
// UI SDK owns the behaviour (the scrolling, the menus, the popover, the toaster's queue). Needs
// @ui-sdk/core and @ui-sdk/react. COPY VERBATIM. MIT, see LICENSE.

import { PopoverTrigger, createPopoverController } from '@ui-sdk/react/popover'
import { toast as pageToaster } from '@ui-sdk/react/toast'
import { Component, createContext, useCallback, useContext, useEffect, useId, useLayoutEffect, useMemo, useRef, useState, useSyncExternalStore, type ComponentProps, type FocusEvent, type MouseEvent, type PointerEvent, type ReactNode, type RefObject } from 'react'

import { FOLD_QUICK, useFold } from './glass-alert'
import { GlassCard } from './glass-card'
import { GlassCounter } from './glass-counter'
import { usePageLocale } from './glass-dates'
import { GlassEmptyState } from './glass-empty-state'
import { GlassItem, GlassItemGroup, type GlassItemSwipeAction } from './glass-item'
import { followGlass } from './glass-layer'
import { GlassPanel } from './glass-panel'
import { FILLED, FOCUS, Glyph, INK, PICKED, PICKED_RED, QUIET, SLIDE, TONE, TURNS, softButton, still, upTo, useAnswers, useValue, type GlassTone } from './glass-parts'
import { GlassPopover, GlassPopoverContent, GlassPopoverTrigger, type GlassPopoverContentProps, type GlassPopoverProps } from './glass-popover'
import { GlassPopupAnchor, GlassPopupContext } from './glass-popup'
import { GlassScrollArea } from './glass-scroll-area'
import { GlassSoftButton } from './glass-soft-button'
import { SURFACE_CARD } from './glass-surface'
import type { GlassToasterProps, GlassToastData } from './glass-toast'

export type GlassNotification = {
  /** Its own, among all of them. */
  id: string
  /** What happened, or who it is from. */
  title: ReactNode
  /** More of it, under the title. */
  description?: ReactNode
  /** What it belongs to (Mail, a project): those of one group stand together under its name. */
  group?: string
  /** Before the words: a GlassAvatar, an icon. Default: the mark of its `type`. */
  media?: ReactNode
  /** What it is about, for its mark. Default: none. */
  type?: 'info' | 'success' | 'warning' | 'error'
  /** When it was, told as long ago as it is: a Date, or what makes one. */
  time?: Date | number | string
  /** Whether it has been seen. Default false. */
  read?: boolean
  /** Buttons of its own at the end of the row: a GlassItemAction. */
  actions?: ReactNode
  /** Where it leads: the row is a link. */
  href?: string
  /** Runs when it is pressed. `event.preventDefault()` keeps a link from being followed, for a router of yours. */
  onSelect?: (event: MouseEvent<HTMLElement>) => void
}

export type GlassNotificationLabels = {
  /** Clears everything. */
  clear: string
  /** Clears a group, given its name. */
  clearGroup: (group: string) => string
  /** Shows the rest of a group, given how many. */
  more: (count: number) => string
  /** Folds it again. */
  less: string
  /** How many are unread. */
  unread: (count: number) => string
  /** What a screen reader says of one that is unread. */
  isUnread: string
  /** In the menu of a row, and under it. */
  remove: string
  markRead: string
  markUnread: string
  /** The name of that menu's button, before the title. */
  options: string
  /** With nothing there. */
  empty: string
}

export type GlassNotificationCenterProps = {
  /** The notifications, newest first, when they are yours to keep. */
  items?: readonly GlassNotification[]
  /** The notifications at first, when it keeps them itself. */
  defaultItems?: readonly GlassNotification[]
  /** Runs with what is left, or with one that is read or unread now. */
  onItemsChange?: (items: readonly GlassNotification[]) => void
  /** `panel` (default): it rests on the page. `glass`: it floats over what is behind it. `bare`: no pane, for the inside of a popover or a sheet. */
  variant?: 'panel' | 'glass' | 'bare'
  /** Its heading, and its name. Default `Notifications`. */
  title?: ReactNode
  /** How many of a group show before the rest folds behind them. Default 3. */
  maxVisible?: number
  /** What is there with nothing to show. Default: a GlassEmptyState. */
  empty?: ReactNode
  /** Its words, in the page's language. */
  labels?: Partial<GlassNotificationLabels>
  /** The language of the times. Default: the page's. */
  locale?: string
  /** On the whole of it: its width (22rem by default), how tall it may be (32rem by default). */
  className?: string
} & Omit<ComponentProps<'section'>, 'children' | 'className' | 'title' | 'onSelect'>

export type GlassNotificationBellProps = {
  /** The button's size: 32, 40 or 48 px. Default `md`. */
  size?: 'sm' | 'md' | 'lg'
  /** `plain`: no glass of its own, for a bar or a panel that is glass already (GlassNavbar). Default `glass`. */
  variant?: 'glass' | 'plain'
  /** An icon of yours in place of the bell. */
  icon?: ReactNode
  /** What a screen reader says for the button, before how many are unread. Default `Notifications`. */
  label?: string
  /** Whether all of it is read once it closes. Default true. */
  readOnClose?: boolean
  /** Which edge of the button it is in line with. Default `end`. */
  align?: GlassPopoverContentProps['align']
  /** On the button. */
  className?: string
} & Pick<GlassNotificationCenterProps, 'items' | 'defaultItems' | 'onItemsChange' | 'title' | 'maxVisible' | 'empty' | 'labels' | 'locale'> &
  Pick<GlassPopoverProps, 'open' | 'defaultOpen' | 'onOpenChange' | 'tempo' | 'surface'> &
  Omit<ComponentProps<'button'>, 'children' | 'className' | 'title' | 'type'>

type Items = readonly GlassNotification[]
type News = { name: string; items: Items }

const LABELS: GlassNotificationLabels = {
  clear: 'Clear',
  clearGroup: (group) => `Clear ${group}`,
  more: (count) => `${count} more`,
  less: 'Show less',
  unread: (count) => `${count} unread`,
  isUnread: 'Unread',
  remove: 'Clear',
  markRead: 'Mark as read',
  markUnread: 'Mark as unread',
  options: 'More',
  empty: 'No notifications',
}

const MARKS: Record<NonNullable<GlassNotification['type']>, GlassTone> = { info: 'blue', success: 'green', warning: 'orange', error: 'red' }

/** What closes the pane it stands in, once one of them has been chosen. */
const Chosen = createContext<(() => void) | null>(null)

// ── The time in words ───────────────────────────────────────────────────────

const MINUTE = 60_000
const HOUR = 60 * MINUTE
const DAY = 24 * HOUR
const beat = (change: () => void) => {
  const timer = setInterval(change, 15_000)
  document.addEventListener('visibilitychange', change)
  return () => {
    clearInterval(timer)
    document.removeEventListener('visibilitychange', change)
  }
}
/** The minute it is, as it goes by. `null` on the server and while hydrating: its clock and its zone are not the visitor's. */
const useMinute = () => useSyncExternalStore(beat, () => Math.floor(Date.now() / MINUTE), () => null)

const momentOf = (time: GlassNotification['time']) => {
  const at = time === undefined || time === null ? NaN : new Date(time).getTime()
  return Number.isNaN(at) ? null : at
}
const midnight = (at: number) => new Date(at).setHours(0, 0, 0, 0)
/** `now`, `5m ago`, `yesterday`, the day of the week, a date. */
function sayWhen(at: number, minute: number, locale: string) {
  const near = new Intl.RelativeTimeFormat(locale, { numeric: 'auto', style: 'narrow' })
  const since = minute - Math.floor(at / MINUTE)
  if (!since) return near.format(0, 'second')
  if (Math.abs(since) < 60) return near.format(-since, 'minute')
  if (Math.abs(since) < 6 * 60) return near.format(-Math.trunc(since / 60), 'hour')
  const now = minute * MINUTE
  const days = Math.round((midnight(now) - midnight(at)) / DAY)
  if (!days) return near.format(-Math.trunc(since / 60), 'hour')
  if (Math.abs(days) === 1) return near.format(-days, 'day')
  const as: Intl.DateTimeFormatOptions = days > 0 && days < 7 ? { weekday: 'short' } : new Date(at).getFullYear() === new Date(now).getFullYear() ? { day: 'numeric', month: 'short' } : { day: 'numeric', month: 'short', year: 'numeric' }
  return new Intl.DateTimeFormat(locale, as).format(at)
}

// ── Coming and going ────────────────────────────────────────────────────────

/** As long as FOLD and FOLD_QUICK take to shut (ms). */
const FOLD_TIME = 250

type Kept<T> = { one: T; leaves: boolean }
/**
 * What is to be seen, and for as long as they take to fold those that were a moment ago, each where it stood. `skip` names
 * the ones that see to that themselves (a row that was drawn aside). `list` is the same one from render to render, unless
 * something in it has changed.
 */
function useKept<T>(list: readonly T[], keyOf: (one: T) => string, skip?: (key: string) => boolean): readonly Kept<T>[] {
  const [state, setState] = useState(() => ({ list, kept: list.map((one): Kept<T> => ({ one, leaves: false })) }))
  let { kept } = state
  if (state.list !== list) {
    const there = new Set(list.map(keyOf))
    const next = list.map((one): Kept<T> => ({ one, leaves: false }))
    kept.forEach(({ one }, i) => {
      const key = keyOf(one)
      if (there.has(key) || skip?.(key)) return
      // (After the one it stood after, which may be on its way out too.)
      const before = i ? keyOf(kept[i - 1].one) : ''
      next.splice(next.findIndex((other) => keyOf(other.one) === before) + 1, 0, { one, leaves: true })
    })
    kept = next
    setState({ list, kept })
  }
  useEffect(() => {
    if (!kept.some(({ leaves }) => leaves)) return
    const timer = setTimeout(() => setState((now) => ({ ...now, kept: now.kept.filter(({ leaves }) => !leaves) })), FOLD_TIME)
    return () => clearTimeout(timer)
  }, [kept])
  return kept
}

/** Whether it is open: at once with `starts`, else it opens from nothing. */
function useOpening(open: boolean, starts: boolean) {
  const [on, setOn] = useState(open && starts)
  useLayoutEffect(() => {
    if (on === open) return
    // (Folded in the page first, or there is nothing to open from.)
    void document.body.offsetHeight
    setOn(open)
    followGlass(document.body)
  }, [on, open])
  return on
}
/** False for what is there with the first render, true for what comes later. */
function useSettled() {
  const [settled, setSettled] = useState(false)
  useEffect(() => setSettled(true), [])
  return settled
}

function Fold({ open, starts, children, ...rest }: { open: boolean; starts: boolean } & Omit<ComponentProps<'div'>, 'className'>) {
  const on = useOpening(open, starts)
  return (
    <div {...rest} data-folded={on ? undefined : ''} inert={!on} className={FOLD_QUICK}>
      <div className="min-h-0 overflow-clip">{children}</div>
    </div>
  )
}

/** What is there with nothing to show: it opens as the last group folds. */
function Nothing({ open, children }: { open: boolean; children: ReactNode }) {
  const inner = useRef<HTMLDivElement>(null)
  const { there, folded } = useFold(inner, open)
  if (!there) return null
  return (
    <div data-folded={folded ? '' : undefined} inert={folded} className={FOLD_QUICK}>
      <div ref={inner} className="min-h-0 overflow-clip">
        {children}
      </div>
    </div>
  )
}

/** Groups that are put in another order go there from where they stood. (A class: only it sees the page right before React moves them.) */
class Moves extends Component<{ order: string; box: RefObject<HTMLElement | null>; children: ReactNode }> {
  groups = () => [...(this.props.box.current?.querySelectorAll<HTMLElement>('[data-glass-notification-group]') ?? [])]
  getSnapshotBeforeUpdate(before: { order: string }) {
    return before.order === this.props.order || still() ? null : new Map(this.groups().map((el) => [el, el.getBoundingClientRect().top]))
  }
  componentDidUpdate(_: object, __: object, tops: Map<HTMLElement, number> | null) {
    if (!tops) return
    const now = this.groups().map((el) => [el, (tops.get(el) ?? NaN) - el.getBoundingClientRect().top] as const)
    for (const [el, by] of now) if (Math.abs(by) >= 1) el.animate({ translate: [`0 ${by}px`, '0 0'] }, SLIDE)
  }
  render() {
    return this.props.children
  }
}

/**
 * The notifications as they are seen: yours, but for the moment between what was done to them here and your answer, which
 * may come late. `now` has them before a render does, for what is asked twice.
 */
function useItems(given: Items | undefined, first: Items, onChange?: (items: Items) => void) {
  const [items, setItems] = useState<Items>(given ?? first)
  const now = useRef(items)
  const tell = useAnswers(
    given,
    () => now.current,
    () => {
      if (!given) return
      now.current = given
      setItems(given)
    },
  )
  const latest = useRef({ tell, onChange })
  latest.current = { tell, onChange }
  const change = useCallback((next: Items) => {
    now.current = next
    setItems(next)
    latest.current.tell(next)
    latest.current.onChange?.(next)
  }, [])
  return [items, change, now] as const
}

// ── The rows ────────────────────────────────────────────────────────────────

type Center = {
  labels: GlassNotificationLabels
  locale: string
  minute: number | null
  maxVisible: number
  remove: (id: string, from: Element | null) => void
  clear: (group: News, from: Element) => void
  mark: (id: string, read: boolean) => void
  /** Rows that fold by themselves, because they were asked to go from their own menu or under a finger. */
  gone: RefObject<Set<string>>
}
const CenterContext = createContext<Center | null>(null)
const useCenter = () => useContext(CenterContext)!

const ROW = '[data-glass-item-press],[data-glass-item-more]'

function Row({ item, leaves, starts }: { item: GlassNotification; leaves: boolean; starts: boolean }) {
  const { labels, locale, minute, remove, mark } = useCenter()
  const chosen = useContext(Chosen)
  const on = useOpening(!leaves, starts)
  const end = useRef<HTMLSpanElement>(null)
  const { id, title, description, media, type, time, read = false, actions, href, onSelect } = item
  const at = momentOf(time)
  const row = () => end.current?.closest('[data-glass-item-row]') ?? null
  const ways: GlassItemSwipeAction[] = [
    { label: labels.remove, icon: <Glyph name="trash" />, tone: 'red', onSelect: () => remove(id, row()) },
    { label: read ? labels.markUnread : labels.markRead, icon: <Glyph name={read ? 'info' : 'check'} />, tone: 'blue', onSelect: () => mark(id, !read) },
  ]
  const press = (event: MouseEvent<HTMLElement>) => {
    onSelect?.(event)
    if (!read) mark(id, true)
    chosen?.()
  }
  return (
    <GlassItem
      data-glass-notification={id}
      data-folded={on ? undefined : ''}
      inert={!on}
      title={title}
      description={description}
      media={media ?? (type && MARKS[type] && <Glyph name={type} className={`size-5! ${TONE[MARKS[type]].text}`} />)}
      meta={
        <span ref={end} className="flex items-center gap-2">
          {at !== null && minute !== null && <time dateTime={new Date(at).toISOString()}>{sayWhen(at, minute, locale)}</time>}
          {/* (Its room is kept, so the times stay in one line.) */}
          <span aria-hidden className={`size-2 rounded-full transition-[opacity,scale] duration-150 motion-reduce:transition-opacity ${PICKED} ${FILLED} ${read ? 'scale-50 opacity-0' : ''}`} />
          {!read && <span className="sr-only fixed!">{labels.isUnread}</span>}
        </span>
      }
      actions={actions}
      href={href}
      onClick={href !== undefined || onSelect ? press : undefined}
      swipeActions={ways}
      moreLabel={labels.options}
    />
  )
}

function Group({ group, used, leaves, starts }: { group: News; used: boolean; leaves: boolean; starts: boolean }) {
  const { labels, maxVisible, clear, gone } = useCenter()
  const { name, items } = group
  const [open, setOpen] = useState(false)
  const id = useId()
  const settled = useSettled()
  // (Without a name there is nothing to unfold it by.)
  // (While somebody is at them, what shows is not folded away under the hand by what comes in over it.)
  const [shown, setShown] = useState<readonly string[]>([])
  const [known, setKnown] = useState<readonly string[]>([])
  const all = items.map(idOf)
  const begin = used ? items.findIndex((item) => shown.includes(item.id)) : -1
  const last = begin < 0 ? 0 : all.reduce((n, id, i) => (i < n && (i < begin || !known.includes(id)) ? n + 1 : n), all.filter((id) => shown.includes(id)).length)
  const most = name ? Math.max(1, Math.floor(maxVisible) || 1, last) : Infinity
  const now = items.slice(0, most).map(idOf)
  if (now.join('\n') !== shown.join('\n')) setShown(now)
  if (all.join('\n') !== known.join('\n')) setKnown(all)
  const rest = items.length - most
  const skip = useCallback((key: string) => gone.current.has(key), [gone])
  // (On its way out as a whole it keeps its rows, but for one that has gone by itself.)
  const seen = useMemo(() => (open ? items : items.slice(0, most)).filter((item) => !leaves || !gone.current.has(item.id)), [items, open, most, leaves, gone])
  const rows = useKept(seen, idOf, skip)
  return (
    <Fold open={!leaves} starts={starts} data-glass-notification-group={name} role={name ? 'group' : undefined} aria-labelledby={name ? `${id}-name` : undefined}>
      {name && (
        <div className="flex min-h-9 items-center gap-1 ps-5 pe-2 pt-1">
          <h3 id={`${id}-name`} className={`min-w-0 flex-1 truncate text-[13px] leading-5 font-semibold ${QUIET}`}>
            {name}
          </h3>
          {rest > 0 && (
            <GlassSoftButton size="sm" variant="bare" aria-expanded={open} aria-describedby={`${id}-name`} onClick={() => setOpen(!open)}>
              {open ? labels.less : labels.more(rest)}
              <Glyph name="chevron-down" className={`${TURNS} ${open ? 'rotate-180' : ''}`} />
            </GlassSoftButton>
          )}
          <GlassSoftButton size="sm" variant="bare" iconOnly aria-label={labels.clearGroup(name)} onClick={(event) => clear(group, event.currentTarget)}>
            <Glyph name="close" />
          </GlassSoftButton>
        </div>
      )}
      <GlassItemGroup variant="bare" aria-labelledby={name ? `${id}-name` : undefined} className={name ? 'px-1.5 pb-1.5' : ''}>
        {rows.map(({ one, leaves: goes }) => (
          <Row key={one.id} item={one} leaves={goes} starts={!settled} />
        ))}
      </GlassItemGroup>
    </Fold>
  )
}

/** The panel gets lower as they fold, over a page that stands still. */
const SLACK = { y: 48, fixedWidth: true }
const idOf = ({ id }: GlassNotification) => id
const nameOf = ({ name }: News) => name
const orderOf = (groups: readonly News[]) => JSON.stringify(groups.map(nameOf))

/** By their group, in the order of the newest of each. (Two with one id are one: the first.) */
function groupsOf(items: Items): News[] {
  const seen = new Set<string>()
  const groups = new Map<string, GlassNotification[]>()
  for (const item of items) {
    if (seen.has(item.id)) continue
    seen.add(item.id)
    const name = item.group ?? ''
    const all = groups.get(name)
    if (all) all.push(item)
    else groups.set(name, [item])
  }
  return [...groups].map(([name, all]) => ({ name, items: all }))
}

/** The groups. While somebody is at them they keep their places, or one would go from under the hand: only a new one comes in, on top. */
function useGroups(items: Items, used: boolean) {
  const groups = useMemo(() => groupsOf(items), [items])
  const [order, setOrder] = useState(() => groups.map(nameOf))
  const names = groups.map(nameOf)
  const next = used ? [...names.filter((name) => !order.includes(name)), ...order.filter((name) => names.includes(name))] : names
  if (JSON.stringify(next) !== JSON.stringify(order)) setOrder(next)
  return useMemo(() => [...groups].sort((a, b) => order.indexOf(a.name) - order.indexOf(b.name)), [groups, order])
}

export function GlassNotificationCenter({
  items: given,
  defaultItems = [],
  onItemsChange,
  variant = 'panel',
  title = 'Notifications',
  maxVisible = 3,
  empty,
  labels: words,
  locale: asked,
  className = '',
  ref,
  ...rest
}: GlassNotificationCenterProps) {
  const [items, change, now] = useItems(given, defaultItems, onItemsChange)
  const labels = useMemo(() => ({ ...LABELS, ...words }), [words])
  const locale = usePageLocale(asked)
  const minute = useMinute()
  const root = useRef<HTMLElement>(null)
  const id = useId()
  const settled = useSettled()
  const gone = useRef(new Set<string>())
  useLayoutEffect(() => {
    for (const item of items) gone.current.delete(item.id)
  })
  const [near, setNear] = useState(false)
  const [within, setWithin] = useState(false)
  const groups = useGroups(items, near || within)
  const kept = useKept(groups, nameOf)
  const unread = new Set(items.filter((item) => !item.read).map(idOf)).size

  // (The same function from render to render, or a `ref` of yours would be called on each of them.)
  const hold = useCallback(
    (el: HTMLElement | null) => {
      root.current = el
      if (typeof ref === 'function') return ref(el)
      if (ref) ref.current = el
    },
    [ref],
  )

  /** The focus goes to the group that takes the place of one that goes, or to the whole. */
  const handOn = useCallback((from: Element | null) => {
    const all = [...(root.current?.querySelectorAll('[data-glass-notification-group]:not([inert])') ?? [])]
    const own = from?.closest('[data-glass-notification-group]')
    const at = own ? all.indexOf(own) : -1
    const next = own && (all[at + 1] ?? all[at - 1])
    const to = next?.querySelector<HTMLElement>(ROW) ?? root.current
    to?.focus({ preventScroll: true })
  }, [])

  const center = useMemo<Center>(
    () => ({
      labels,
      locale,
      minute,
      maxVisible,
      gone,
      mark: (one, read) => change(now.current.map((item) => (item.id === one ? { ...item, read } : item))),
      remove: (one, row) => {
        gone.current.add(one)
        const last = row?.parentElement?.querySelectorAll('[data-glass-item-row]:not([inert])').length === 1
        if (last && root.current?.contains(document.activeElement)) handOn(row)
        change(now.current.filter((item) => item.id !== one))
      },
      clear: (group, from) => {
        handOn(from)
        const going = new Set(group.items.map(idOf))
        change(now.current.filter((item) => !going.has(item.id)))
      },
    }),
    [labels, locale, minute, maxVisible, change, now, handOn],
  )

  const none = !items.length
  const inside = (
    <CenterContext value={center}>
      <div className="flex min-h-11 shrink-0 items-center gap-2 ps-5 pe-2 pt-2 pb-1">
        <h2 id={`${id}-title`} className="min-w-0 truncate text-[17px] leading-6 font-semibold">
          {title}
        </h2>
        <span className={`min-w-0 flex-1 truncate text-[13px] leading-5 tabular-nums ${QUIET}`}>{unread > 0 && labels.unread(unread)}</span>
        <GlassSoftButton
          size="sm"
          inert={none}
          className={none ? 'opacity-0' : ''}
          onClick={() => {
            root.current?.focus({ preventScroll: true })
            change([])
          }}
        >
          {labels.clear}
        </GlassSoftButton>
      </div>
      <GlassScrollArea aria-label={rest['aria-label']} aria-labelledby={rest['aria-label'] ? undefined : (rest['aria-labelledby'] ?? `${id}-title`)} className="min-h-0 flex-1 rounded-b-[inherit]">
        <Moves order={orderOf(groups)} box={root}>
          {kept.map(({ one, leaves }) => (
            <Group used={near || within} key={one.name} group={one} leaves={leaves} starts={!settled} />
          ))}
        </Moves>
        <Nothing open={none}>
          {empty ?? (
            <GlassEmptyState
              size="sm"
              icon={
                <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                  <path d={BELL} />
                </svg>
              }
              title={labels.empty}
            />
          )}
        </Nothing>
      </GlassScrollArea>
    </CenterContext>
  )
  const most = /(^|\s)!?(h-|max-h-|size-)/.test(className) ? '' : variant === 'bare' ? '' : 'max-h-128'
  const corners = /(^|\s)!?rounded-/.test(className) ? '' : 'rounded-[22px]'
  const own = {
    'aria-labelledby': rest['aria-label'] ? undefined : `${id}-title`,
    ...rest,
    // (The region is what scrolls.)
    role: 'group',
    'data-glass-notifications': '',
    ref: hold,
    tabIndex: -1,
    onPointerEnter: (event: PointerEvent<HTMLElement>) => {
      rest.onPointerEnter?.(event)
      setNear(true)
    },
    onPointerLeave: (event: PointerEvent<HTMLElement>) => {
      rest.onPointerLeave?.(event)
      setNear(false)
    },
    onFocus: (event: FocusEvent<HTMLElement>) => {
      rest.onFocus?.(event)
      setWithin(true)
    },
    onBlur: (event: FocusEvent<HTMLElement>) => {
      rest.onBlur?.(event)
      if (!event.currentTarget.contains(event.relatedTarget)) setWithin(false)
    },
    className: `not-prose flex flex-col [:where(&)]:text-start ${most} ${corners} ${upTo(className, variant === 'bare' ? 'w-full' : 'w-88')} ${FOCUS} ${className}`,
  } as ComponentProps<'div'>
  if (variant === 'bare') return <div {...own} className={`${INK} ${own.className}`}>{inside}</div>
  if (variant === 'glass')
    return (
      <GlassCard {...SURFACE_CARD} {...own}>
        {inside}
      </GlassCard>
    )
  return (
    <GlassPanel {...own} slack={SLACK}>
      {inside}
    </GlassPanel>
  )
}
// ── The bell ────────────────────────────────────────────────────────────────

const BELL = 'M6 10a6 6 0 0 1 12 0c0 4.5 2 5.5 2 7H4c0-1.5 2-2.5 2-7M10 20.2a2.2 2.2 0 0 0 4 0'

/** The count is centred on the button's round edge, and a long one grows outwards. (Placed from the icon: what holds that may be moved, by the glass as it opens.) */
const BELL_SIZES = {
  sm: { button: 'size-8', soft: 'md', icon: '[&_svg]:size-4', badge: 'start-[calc(50%+3px)] -top-[11px] h-4 min-w-4 px-1 text-[10px] leading-4' },
  md: { button: 'size-10', soft: 'lg', icon: '[&_svg]:size-5', badge: 'start-[calc(50%+4px)] -top-3.5 h-5 min-w-5 px-1.5 text-xs leading-5' },
  lg: { button: 'size-12', soft: 'xl', icon: '[&_svg]:size-6!', badge: 'start-[calc(50%+7px)] -top-[15px] h-5 min-w-5 px-1.5 text-xs leading-5' },
} as const

/** Glass that becomes the pane, or in glass GlassSoftButton's look, out of which the pane swells. */
function BellButton({ plain, size, className, children, ...rest }: { plain: boolean; size: 'sm' | 'md' | 'lg'; children: ReactNode } & Omit<ComponentProps<typeof GlassPopoverTrigger>, 'children'>) {
  const popup = useContext(GlassPopupContext)
  const s = BELL_SIZES[size]
  if (!plain)
    return (
      <GlassPopoverTrigger className={`${s.button} px-0! ${className}`} {...rest}>
        {children}
      </GlassPopoverTrigger>
    )
  return (
    <PopoverTrigger data-glass-host="" data-glass-pick="" className={`${softButton(s.soft, 'quiet', true)} ${className}`} {...rest}>
      {popup && <GlassPopupAnchor popup={popup} bare />}
      {children}
    </PopoverTrigger>
  )
}

/** A button with a bell and the count of what is unread, that opens into the notifications. */
export function GlassNotificationBell({
  items: given,
  defaultItems = [],
  onItemsChange,
  size = 'md',
  variant = 'glass',
  icon,
  label = 'Notifications',
  readOnClose = true,
  align = 'end',
  className = '',
  title,
  maxVisible,
  empty,
  labels,
  locale,
  open: isOpen,
  defaultOpen = false,
  onOpenChange,
  tempo,
  surface,
  ...rest
}: GlassNotificationBellProps) {
  const [items, change, now] = useItems(given, defaultItems, onItemsChange)
  const [open, setOpen] = useValue(isOpen, defaultOpen)
  const [controller] = useState(() => createPopoverController<string>())
  const s = BELL_SIZES[size]
  const unread = new Set(items.filter((item) => !item.read).map(idOf)).size
  const said = unread ? `${label}, ${(labels?.unread ?? LABELS.unread)(unread)}` : label
  // (Whoever closes it, you or the visitor.)
  const was = useRef(open)
  useEffect(() => {
    if (was.current && !open && readOnClose && now.current.some((item) => !item.read)) change(now.current.map((item) => (item.read ? item : { ...item, read: true })))
    was.current = open
  }, [open, readOnClose, change, now])
  return (
    <GlassPopover
      tempo={tempo}
      surface={surface}
      controller={controller}
      open={open}
      onOpenChange={(next, details) => {
        onOpenChange?.(next, details)
        if (!details.canceled) setOpen(next)
      }}
    >
      <BellButton plain={variant === 'plain'} size={size} aria-label={said} {...rest} className={`${s.icon} ${className}`}>
        <span className="relative grid place-items-center">
          {icon ?? (
            <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round">
              <path d={BELL} />
            </svg>
          )}
          {/* (Open, it would look out from behind the pane.) */}
          {unread > 0 && (
            <span aria-hidden className={`absolute grid contain-layout place-items-center rounded-full ${s.badge} font-semibold tabular-nums transition-opacity duration-150 ${PICKED_RED} ${open ? 'opacity-0' : ''}`}>
              <GlassCounter value={Math.min(unread, 99)} text={unread > 99 ? '99+' : undefined} follow />
            </span>
          )}
        </span>
      </BellButton>
      <GlassPopoverContent over="edge" align={align} initialFocus="content" aria-label={typeof title === 'string' ? title : label} className="w-88 rounded-[22px] p-0">
        <Chosen value={() => controller.close()}>
          <GlassNotificationCenter variant="bare" items={items} onItemsChange={change} title={title} maxVisible={maxVisible} empty={empty} labels={labels} locale={locale} className="max-h-[min(28rem,100dvh-6rem)]" />
        </Chosen>
      </GlassPopoverContent>
    </GlassPopover>
  )
}

// ── What the toaster has said ───────────────────────────────────────────────

export type GlassToastNotificationsOptions = {
  /** The queue it listens to. Default: the page's `toast`. */
  toaster?: GlassToasterProps['toaster']
  /** The notifications at first. */
  defaultItems?: readonly GlassNotification[]
  /** How many are kept; the oldest go. Default 50. */
  limit?: number
  /** What a toast does not say: its group, its picture, where it leads. `null` keeps none of that toast. */
  from?: (toast: GlassToastData<ReactNode>) => Partial<Omit<GlassNotification, 'id'>> | null | undefined | void
}

/**
 * What the toaster says, kept: the notifications for a GlassNotificationCenter or a bell, and the function that changes
 * them (its `onItemsChange`). One that is updated while it shows changes here too, `toast.promise` is kept once it has
 * settled, and what is read or cleared here leaves the toaster.
 */
export function useToastNotifications({ toaster = pageToaster, defaultItems = [], limit = 50, from }: GlassToastNotificationsOptions = {}) {
  const [items, setItems] = useState<Items>(defaultItems)
  const latest = useRef({ items, limit, from })
  latest.current = { items, limit, from }
  /** By its id: when a toast came, and which of its versions was kept. */
  const known = useRef(new Map<string, { order: number; version: number }>())

  useEffect(() => {
    const read = () => {
      const news: GlassNotification[] = []
      const said = new Map<string, Partial<GlassNotification>>()
      for (const one of toaster.toasts() as readonly GlassToastData<ReactNode>[]) {
        if (one.type === 'loading') continue
        const last = known.current.get(one.id)
        if (last?.order === one.order && last.version === one.version) continue
        const extra = latest.current.from?.(one)
        known.current.set(one.id, { order: one.order, version: one.version })
        if (extra === null) continue
        const what = { title: one.title, description: one.description, type: one.type === 'default' ? undefined : one.type, href: one.action?.href, ...extra }
        if (last?.order === one.order) said.set(one.id, what)
        else news.push({ time: new Date(), ...what, id: one.id })
      }
      if (!news.length && !said.size) return
      const fresh = new Set(news.map(idOf))
      setItems((now) => [...news, ...now.filter((item) => !fresh.has(item.id)).map((item) => (said.has(item.id) ? { ...item, ...said.get(item.id) } : item))].slice(0, latest.current.limit))
    }
    read()
    return toaster.subscribe(read)
  }, [toaster])

  const change = useCallback(
    (next: Items | ((now: Items) => Items)) => {
      // (`setItems((now) => [...now, ...yours])`, as with a state: what the toaster has said meanwhile stays.)
      if (typeof next === 'function') return setItems(next)
      const unread = new Set(next.filter((item) => !item.read).map(idOf))
      setItems(next)
      for (const one of toaster.toasts()) if (!unread.has(one.id) && latest.current.items.some((item) => item.id === one.id)) toaster.dismiss(one.id)
    },
    [toaster],
  )
  return [items, change] as const
}

export default GlassNotificationCenter

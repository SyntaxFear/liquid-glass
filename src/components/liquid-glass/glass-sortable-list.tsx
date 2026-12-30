'use client'

// GlassSortableList — rows put in order by hand. Take one by its handle and it rises as a pane of glass
// while the others make room; let go, and it settles into its place.
//
//   | ▢ Old harbour     40 min  ⠿ |
//   ( ▢ Tile museum     1 h     ⠿ )     the one that is lifted: glass, 2% larger, off the page
//   | ░░░░░░░░░░░░░░░░░░░░░░░░░░░ |     the room it would land in
//   | ▢ Tram 28         25 min  ⠿ |
//
//   const [stops, setStops] = useState([{ value: 'harbour', label: 'Old harbour', trailing: '40 min' }, …])
//   <GlassSortableList aria-label="Stops" items={stops} onItemsChange={setStops} />
//
//   <GlassSortableList layout="grid" items={photos} onItemsChange={setPhotos} renderItem={(photo) => <Photo {...photo} />} />
//
//   <GlassSortableGroup lists={lists} onListsChange={setLists}>          // from one list to another
//     <GlassSortableList name="todo" aria-label="To pack" />
//     <GlassSortableList name="done" aria-label="Packed" />
//   </GlassSortableGroup>
//
// A mouse lifts a row at once, a finger after it has rested on it for a fifth of a second (a finger that
// moves sooner scrolls), and Space on its handle does it from the keyboard: then the arrow keys move it,
// Space lets it go and Escape puts it back. With `handle={false}` the whole row can be taken, but for the
// controls in it; a mouse goes 4 px first, so that a click stays a click. Near an edge what is there
// scrolls. A screen reader hears every move (`announce`).
//
// The rows are plain and rest on one GlassPanel, in GlassListbox's sizes and corners. What is in the hand has
// a glass of its own under it, for as long as it is there. All that moves is glass-sortable.ts, which draws nothing and
// which other components stand on. No packages: React alone. Under reduced motion the rows change
// places at once. Without WebGL2 the pane is a plain frosted one, and everything moves as it does with it.
// COPY VERBATIM. MIT, see LICENSE.

import { Component, createContext, useContext, useId, useImperativeHandle, useLayoutEffect, useMemo, useRef, useState, type HTMLAttributes, type ReactNode, type Ref } from 'react'
import { flushSync } from 'react-dom'

import { GlassCard } from './glass-card'
import { useGrow } from './glass-grow'
import { GlassPanel } from './glass-panel'
import { Glyph, LIST_ROWS, lowerThanContent, placed, QUIET, ROW_CORNERS, useValue } from './glass-parts'
import { GlassSoftButton, type GlassSoftButtonProps } from './glass-soft-button'
import { SURFACE_CARD } from './glass-surface'
import { SORTABLE_CSS, createSortable, type Sortable, type SortableDoes, type SortableHow, type SortableLayout, type SortablePlace } from './glass-sortable'
import { GlassScrollBar, NO_BARS } from './glass-scroll-bar'

export type GlassSortableListSize = 'sm' | 'md' | 'lg'

export type GlassSortableItem = {
  /** Its own in the list, and among all the lists of a group. */
  value: string
  /** Its name: what is shown, and what a screen reader calls it. */
  label: string
  /** A second, quieter line under the name. */
  description?: ReactNode
  /** An icon or a GlassAvatar before the name. */
  icon?: ReactNode
  /** At the row's end, quiet: a time, a count. */
  trailing?: ReactNode
  /** It cannot be lifted. The others still pass it. */
  disabled?: boolean
}

/** One row's move: where it was and where it went (`index` from 0, counted without it; `list` is its name in a group). */
export type GlassSortableMove = { value: string; from: SortablePlace; to: SortablePlace }

/** Where a row is, for a sentence about it: "Tram 28, 2 of 5 in Packed". `list` is the list's accessible name, in a group. */
export type GlassSortableSpot = { label: string; position: number; total: number; list?: string }

export type GlassSortableAnnounce = {
  /** Read with a handle: how it is used. */
  help: string
  /** A row was lifted. */
  lift: (at: GlassSortableSpot) => string
  /** It would land somewhere else now. */
  move: (at: GlassSortableSpot) => string
  /** It was let go. */
  drop: (at: GlassSortableSpot) => string
  /** It was put back. */
  cancel: (at: GlassSortableSpot) => string
}

export type GlassSortableListProps<T extends GlassSortableItem = GlassSortableItem> = {
  /** The rows, in order, when the order is yours to keep. */
  items?: T[]
  /** The rows at first, when the list keeps their order itself. */
  defaultItems?: T[]
  /** Runs with the rows in their new order, and with the one move that made it. */
  onItemsChange?: (items: T[], move: GlassSortableMove) => void
  /** In a GlassSortableGroup: which of its lists this is. The rows are the group's then. */
  name?: string
  /** How the rows run: one under another, side by side, or in lines of cells. Default `vertical`. */
  layout?: SortableLayout
  /** Where the handle stands. `false`: the whole row can be taken. `own`: a GlassSortableHandle stands in what you draw. Default `end` in a vertical list, else `false`. */
  handle?: 'start' | 'end' | 'own' | false
  /** What is in a row, in place of the icon, the name and what is at its end. The room round it is yours too. */
  renderItem?: (item: T, index: number) => ReactNode
  /** Rows of 32, 40 or 48 px; with a second line 44, 52 or 60. Default `md`, as Listbox's. */
  size?: GlassSortableListSize
  /** `panel`: on a GlassPanel of its own. `bare`: with nothing under it, for a card or a panel of yours. Default `panel`. */
  variant?: 'panel' | 'bare'
  /** Shown while there is nothing in it. Default `Nothing here`. */
  empty?: ReactNode
  /** Nothing can be lifted or put in. Default false. */
  disabled?: boolean
  /** What a screen reader says for a handle, before the row's name. Default `Move`. */
  handleLabel?: string
  /** What a screen reader is told, where English is not the page's language. In a group, the group's. */
  announce?: Partial<GlassSortableAnnounce>
  /** How far a lifted row leans with its speed, in degrees. In a group, the group's. Default 0. */
  tilt?: number
  /** On the panel: its size (`w-72`, `max-h-80`: it scrolls then), its corners (`rounded-*`). As wide as what it stands in by default. */
  className?: string
  /** On the list in it: its gaps (`gap-*`), its columns (`grid-cols-*`), its room (`p-*`). */
  listClassName?: string
  /** On each row: its corners, a ground and an edge of its own, which make way for the glass while it is lifted. */
  itemClassName?: string
} & Omit<HTMLAttributes<HTMLUListElement>, 'children' | 'className' | 'defaultValue'>

export type GlassSortableGroupProps<L extends Record<string, GlassSortableItem[]> = Record<string, GlassSortableItem[]>> = {
  /** The rows of each list, by the list's `name`, when they are yours to keep. */
  lists?: L
  /** The rows of each list at first, when the group keeps them itself. */
  defaultLists?: L
  /** Runs with all the lists after a move, and with that move. */
  onListsChange?: (lists: L, move: GlassSortableMove) => void
  /** Runs while a row is in the hand, with where it would go if it were let go now, and with `null` once it is: for a count that goes along. */
  onOverChange?: (over: GlassSortableMove | null) => void
  /** What a screen reader is told, where English is not the page's language. */
  announce?: Partial<GlassSortableAnnounce>
  /** How far a lifted row leans with its speed, in degrees. Default 0. */
  tilt?: number
  children?: ReactNode
}

type Lists = Record<string, GlassSortableItem[]>

const place = ({ position, total, list }: GlassSortableSpot) => `${position} of ${total}${list ? ` in ${list}` : ''}`
const ANNOUNCE: GlassSortableAnnounce = {
  help: 'Space lifts it, the arrow keys move it, Space again lets it go and Escape puts it back.',
  lift: (at) => `${at.label} lifted, ${place(at)}`,
  move: place,
  drop: (at) => `${at.label} let go, ${place(at)}`,
  cancel: (at) => `${at.label} put back, ${place(at)}`,
}

/** The lists with one row somewhere else. */
function moveItem<L extends Lists>(lists: L, { value, from, to }: GlassSortableMove): L {
  const item = lists[from.list]?.find((one) => one.value === value)
  if (!item) return lists
  const rest = { ...lists, [from.list]: lists[from.list].filter((one) => one !== item) }
  const there = rest[to.list] ?? []
  return { ...rest, [to.list]: [...there.slice(0, to.index), item, ...there.slice(to.index)] }
}

// ── What the lists of a group share ─────────────────────────────────────────

/** The page stands still under the glass, but for the rows that make way: it takes its picture of it with this much room (px), and a new one while they move. */
const SLACK = { x: 80, y: 80, fixedWidth: true }
/** A panel that gets taller or lower with its rows, over a page that stands still. */
const ROOM = { y: 48, fixedWidth: true }
/** The glass of what opens over the page (`SURFACE_CARD`), but on a dark page it is Card's own grey with its line: black glass on a dark panel is a hole in it, and this has to stand off it. */
const GLASS = { ...SURFACE_CARD.optics, borderAlpha: undefined, dark: undefined }

type Extras = { lift: (on: boolean) => void; say: (words: string) => void; pane: () => HTMLElement | null }

/** The glass that goes under the row that is lifted, and the words for a screen reader. Their state is their own: no row renders while one is moved. */
function SortableExtras({ ref, help, words }: { ref: Ref<Extras>; help: string; words: string }) {
  const [lifted, setLifted] = useState(false)
  const [said, setSaid] = useState('')
  const pane = useRef<HTMLDivElement>(null)
  // (It is there at once when a row is lifted, or it would come to lie over the row.)
  useImperativeHandle(ref, () => ({ lift: (on) => (on ? flushSync(() => setLifted(true)) : setLifted(false)), say: setSaid, pane: () => pane.current }), [])
  return (
    <>
      <style href="glass-sortable" precedence="default">
        {SORTABLE_CSS}
      </style>
      {lifted && (
        <div ref={pane} aria-hidden data-glass-skip="" className="pointer-events-none fixed top-0 left-0 overflow-visible border-0 bg-transparent p-0 opacity-0">
          <GlassCard {...SURFACE_CARD} optics={GLASS} slack={SLACK} className="size-full rounded-[inherit]">
            {/* A deeper shadow than a card's: it is off the page. */}
            <span className="absolute inset-0 -z-[3] rounded-[inherit] shadow-[0_12px_32px_rgb(0_0_0/0.18)]" />
          </GlassCard>
        </div>
      )}
      <span id={help} hidden>
        {words}
      </span>
      <span aria-live="assertive" className="sr-only">
        {said}
      </span>
    </>
  )
}

/** Tells the rows just before React changes them, and just after: only a class component is asked before. */
class Moves extends Component<{ of: unknown; sortable: Sortable }> {
  getSnapshotBeforeUpdate(was: { of: unknown }) {
    if (was.of !== this.props.of) this.props.sortable.note()
    return null
  }
  componentDidUpdate(was: { of: unknown }) {
    if (was.of !== this.props.of) this.props.sortable.settle()
  }
  render() {
    return null
  }
}

type Shared = { sortable: Sortable; lists: Lists; help: string }
const Group = createContext<Shared | null>(null)

const nameOf = (el?: Element) =>
  el?.getAttribute('aria-label') ??
  el
    ?.getAttribute('aria-labelledby')
    ?.split(' ')
    .map((id) => document.getElementById(id)?.textContent)
    .join(' ')

function useShared(lists: Lists, change: (lists: Lists, move: GlassSortableMove) => void, { announce, tilt, onOverChange }: Pick<GlassSortableGroupProps, 'announce' | 'tilt' | 'onOverChange'>) {
  const help = useId()
  const extras = useRef<Extras>(null)
  const does = useRef<SortableDoes>(null as unknown as SortableDoes)
  const [sortable] = useState(() => createSortable(() => does.current))
  const words = { ...ANNOUNCE, ...announce }
  const say = (what: 'lift' | 'move' | 'drop' | 'cancel', value: string, { list, index }: SortablePlace) => {
    const item = Object.values(lists).flat().find((one) => one.value === value)
    // (Taken away while it was held: there is nothing to say of it.)
    if (!item) return
    const others = (lists[list] ?? []).filter((one) => one.value !== value).length
    extras.current?.say(words[what]({ label: item.label, position: index + 1, total: others + 1, list: Object.keys(lists).length > 1 ? nameOf(sortable.element(list)) : undefined }))
  }
  does.current = {
    tilt,
    pane: () => extras.current?.pane() ?? null,
    onLift: (value, at) => {
      extras.current?.lift(true)
      say('lift', value, at)
      onOverChange?.({ value, from: at, to: at })
    },
    onOver: (value, to, from) => {
      say('move', value, to)
      onOverChange?.({ value, from, to })
    },
    onDrop: (value, to, from) => {
      say('drop', value, to)
      onOverChange?.(null)
      if (to.list === from.list && to.index === from.index) return
      const move = { value, from, to }
      change(moveItem(lists, move), move)
    },
    onCancel: (value, at) => {
      say('cancel', value, at)
      onOverChange?.(null)
    },
    onRest: () => extras.current?.lift(false),
  }
  const shared = useMemo(() => ({ sortable, lists, help }), [sortable, lists, help])
  const rest = (
    <>
      <SortableExtras ref={extras} help={help} words={words.help} />
      <Moves of={lists} sortable={sortable} />
    </>
  )
  return [shared, rest] as const
}

/** Several lists whose rows can go from one to another: each GlassSortableList in it takes its rows by its `name`. It draws nothing itself. */
export function GlassSortableGroup<L extends Record<string, GlassSortableItem[]>>({ lists, defaultLists, onListsChange, children, ...rest }: GlassSortableGroupProps<L>) {
  const [rows, setRows] = useValue(lists, defaultLists ?? ({} as L))
  const [shared, extras] = useShared(
    rows,
    (next, move) => {
      setRows(next as L)
      onListsChange?.(next as L, move)
    },
    rest,
  )
  return (
    <Group.Provider value={shared}>
      {children}
      {extras}
    </Group.Provider>
  )
}

// ── The rows ────────────────────────────────────────────────────────────────

const Row = createContext({ name: '', help: '', disabled: false })

export type GlassSortableHandleProps = {
  /** In place of the grip. */
  children?: ReactNode
  className?: string
} & Omit<GlassSoftButtonProps, 'children' | 'className' | 'type' | 'size' | 'variant' | 'iconOnly' | 'asChild'>

/** What a row is taken by, and its one tab stop: a grip, 40 px wide and as tall as the row. For a row you draw yourself, with `handle="own"`. */
export function GlassSortableHandle({ children, className = '', ...rest }: GlassSortableHandleProps) {
  const { name, help, disabled } = useContext(Row)
  return (
    // (A soft button as large as the end of its row: its focus ring lies inside, and it needs no room around it.)
    <GlassSoftButton
      variant="bare"
      iconOnly
      data-drawer-no-drag=""
      data-carousel-no-drag=""
      data-sortable-handle=""
      aria-label={name}
      aria-describedby={help}
      disabled={disabled}
      className={`h-auto! min-h-6 w-10! cursor-grab! self-stretch rounded-[inherit]! before:hidden! [-webkit-touch-callout:none] focus-visible:-outline-offset-2! disabled:cursor-not-allowed! disabled:opacity-100! in-data-lifted:cursor-grabbing! in-data-lifted:opacity-100 ${className}`}
      {...rest}
    >
      {children ?? <Glyph name="grip" />}
    </GlassSoftButton>
  )
}

/** A row whose words may wrap, or that is yours to draw: no lower than the others. */
const LOW: Record<GlassSortableListSize, string> = { sm: 'min-h-8', md: 'min-h-10', lg: 'min-h-12' }
const LAYOUT: Record<SortableLayout, string> = { vertical: 'flex flex-col', horizontal: 'flex', grid: 'grid' }
const COLUMNS = 'grid-cols-[repeat(auto-fill,minmax(7rem,1fr))]'
const has = (what: string, className: string) => new RegExp(`(^|[\\s:])!?(${what})`).test(className)

function SortableRows<T extends GlassSortableItem>({
  shared,
  name = '',
  items,
  layout = 'vertical',
  handle = layout === 'vertical' ? 'end' : false,
  renderItem,
  size = 'md',
  variant = 'panel',
  empty = 'Nothing here',
  disabled = false,
  handleLabel = 'Move',
  className = '',
  listClassName = '',
  itemClassName = '',
  onPointerDown,
  onClick,
  children,
  ...rest
}: Omit<GlassSortableListProps<T>, 'items' | 'defaultItems' | 'onItemsChange' | 'announce' | 'tilt'> & { shared: Shared; items: T[]; children?: ReactNode }) {
  const { sortable, help } = shared
  const root = useRef<HTMLDivElement>(null)
  const list = useRef<HTMLUListElement>(null)
  const how = useRef<SortableHow>({ layout })
  useLayoutEffect(() => sortable.join(name, list.current!, () => how.current), [sortable, name])
  // Turned off while a row is held: it goes back.
  useLayoutEffect(() => {
    if (disabled) sortable.check()
  }, [sortable, disabled])
  const panel = variant === 'panel'
  const tall = lowerThanContent(className)
  // A row that comes from another list, or goes to one: the panel's edge goes along with the rows.
  const grows = panel && !!name && !tall
  useGrow(root, list, grows)
  // (Anywhere else that ends with its rows, the hand has it go along, and it has no height of its own at rest.)
  how.current = { layout, handle: !!handle, disabled, edge: () => (grows ? null : root.current) }
  const s = LIST_ROWS[size]

  const row = (item: T, index: number) => {
    const off = disabled || !!item.disabled
    return (
      <li key={item.value} data-sortable-row={item.value} data-disabled={item.disabled ? '' : undefined} className={`relative min-w-0 shrink-0 data-sortable-room:bg-current/5 ${has('rounded-', itemClassName) ? (itemClassName.match(/(^|\s)!?rounded-\S+/g) ?? []).join(' ') : ROW_CORNERS}`}>
        <Row.Provider value={{ name: `${handleLabel} ${item.label}`, help, disabled: off }}>
          <div
            className={`[:where(&)]:relative flex items-center transition-[background-color,border-color,box-shadow] duration-150 data-lifted:border-transparent! data-lifted:bg-transparent! data-lifted:shadow-none! data-lifted:ring-0! ${has('rounded-', itemClassName) ? '' : ROW_CORNERS} ${renderItem ? 'h-full' : `font-medium whitespace-nowrap [&_svg]:shrink-0 ${s.row} ${item.description ? s.two : s.one} ${handle === 'end' ? 'pe-0!' : handle === 'start' ? 'ps-0!' : ''}`} ${off ? 'opacity-40' : 'has-[>[data-sortable-handle]:disabled]:opacity-40'} ${handle || off ? '' : 'cursor-grab select-none [-webkit-touch-callout:none] data-lifted:cursor-grabbing'} ${handle || off || has('bg-', itemClassName) ? '' : 'hover:bg-current/10'} ${itemClassName}`}
            data-glass-item={handle || off ? undefined : ''}
          >
            {handle === 'start' && <GlassSortableHandle />}
            {renderItem ? (
              <div className="min-w-0 flex-1 self-stretch rounded-[inherit]">{renderItem(item, index)}</div>
            ) : (
              <>
                {item.icon}
                <span className="min-w-0">
                  <span className="block truncate">{item.label}</span>
                  {item.description && <span className={`block truncate font-normal opacity-70 ${s.second}`}>{item.description}</span>}
                </span>
                {item.trailing !== undefined && <span className={`ms-auto flex shrink-0 items-center ps-2 font-normal tabular-nums opacity-70 ${s.second}`}>{item.trailing}</span>}
              </>
            )}
            {handle === 'end' && <GlassSortableHandle className={renderItem || item.trailing !== undefined ? '' : 'ms-auto'} />}
            {/* The whole row is taken by the pointer; the keyboard and a screen reader still have a button for it, which shows only its ring. */}
            {!handle && !off && (
              <GlassSortableHandle className="pointer-events-none absolute! inset-0 w-auto!">
                <span />
              </GlassSortableHandle>
            )}
          </div>
        </Row.Provider>
      </li>
    )
  }

  const Ground = panel ? GlassPanel : 'div'
  const width = placed(className)
  const gap = panel ? (layout === 'vertical' ? '' : 'gap-1.5') : 'gap-2'
  return (
    // (Cut only where its edge goes after the rows.)
    <Ground ref={root} {...(panel ? { slack: ROOM } : {})} data-disabled={disabled ? '' : undefined} className={`not-prose flex min-w-0 flex-col ${width} ${panel ? (name && !tall ? 'overflow-clip' : '') : '[:where(&)]:relative'} ${className}`}>
      <ul
        ref={list}
        role="list"
        onPointerDown={(event) => {
          onPointerDown?.(event)
          sortable.press(name, event)
        }}
        onClick={(event) => {
          onClick?.(event)
          sortable.click(name, event)
        }}
        className={`peer [:where(&)]:relative ${LAYOUT[layout]} ${has('gap-', listClassName) ? '' : gap} ${layout === 'grid' && !has('grid-cols-', listClassName) ? COLUMNS : ''} ${panel ? `box-content rounded-[inherit] scroll-p-1.5 ${has('p-', listClassName) ? '' : 'p-1.5'}` : ''} ${LOW[size]} ${layout === 'horizontal' ? `overflow-x-auto overscroll-x-contain ${NO_BARS}` : ''} ${tall ? `${items.length ? 'min-h-0!' : ''} flex-1 ${layout === 'horizontal' ? '' : `overflow-y-auto ${NO_BARS}`}` : 'shrink-0'} ${listClassName}`}
        {...rest}
      >
        {items.map(row)}
      </ul>
      {(tall || layout === 'horizontal') && <GlassScrollBar axis={layout === 'horizontal' ? 'x' : 'y'} />}
      {/* (What is said there lies over the list and gives it no width: with `w-fit` it was as wide as its own edges.) */}
      {!items.length && !!empty && (
        <div aria-hidden className={`invisible h-0 overflow-clip px-4 text-sm ${typeof empty === 'string' ? '' : 'w-40 max-w-full'}`}>
          {typeof empty === 'string' ? empty : null}
        </div>
      )}
      {!items.length && !!empty && (
        // (One line, as tall as the row it waits for. GlassEmptyState would bring packages along, and this needs none.)
        <div className="pointer-events-none absolute inset-0 grid place-items-center text-center text-sm transition-opacity duration-150 peer-has-[>[data-sortable-room]]:opacity-0">
          {typeof empty === 'string' ? <p className={`px-4 ${QUIET}`}>{empty}</p> : empty}
        </div>
      )}
      {children}
    </Ground>
  )
}

/** A list that stands alone: a group of one. */
function SortableAlone<T extends GlassSortableItem>({ items, defaultItems, onItemsChange, announce, tilt, name: _, ...rest }: GlassSortableListProps<T>) {
  const [rows, setRows] = useValue(items, defaultItems ?? [])
  const lists = useMemo(() => ({ '': rows }), [rows])
  const [shared, extras] = useShared(
    lists,
    (next, move) => {
      setRows(next[''] as T[])
      onItemsChange?.(next[''] as T[], move)
    },
    { announce, tilt },
  )
  return (
    <SortableRows {...rest} shared={shared} items={rows}>
      {extras}
    </SortableRows>
  )
}

export function GlassSortableList<T extends GlassSortableItem = GlassSortableItem>(props: GlassSortableListProps<T>) {
  const group = useContext(Group)
  if (!group || props.name === undefined) return <SortableAlone {...props} />
  const { items: _, defaultItems, onItemsChange, announce, tilt, ...rest } = props
  return <SortableRows {...rest} shared={group} items={(group.lists[props.name] ?? []) as T[]} />
}

/** The glass that is lifted, and its room in its picture of the page (GlassEventCalendar). */
export { GLASS as LIFTED_GLASS, SLACK as LIFTED_SLACK }
/** The hand, the glass under what it lifts and the words for a screen reader, for rows of another look (GlassBrowserTabs). */
export { useShared as useSortable }

export default GlassSortableList

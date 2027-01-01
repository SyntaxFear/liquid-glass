'use client'

// GlassTreeTable — a table whose rows hold rows: a budget and what it is made of, folders and their sizes.
//
//   | Name                    Planned     Spent |
//   | ⌄ Travel                 $4,200    $3,910 |      a press on a name opens it, and what is in it
//   |     Flights              $2,400    $2,380 |      stands under it, a step further in; the
//   |   › Trains                 $600      $540 |      figures stay in their columns
//   | › Food                   $1,800    $1,120 |
//
//   const columns: GlassTreeTableColumn<Post>[] = [
//     { accessor: 'name', header: 'Name' },
//     { accessor: 'spent', header: 'Spent', align: 'end', cell: (post) => money(post.spent) },
//   ]
//   <GlassTreeTable columns={columns} data={posts} defaultExpanded={['travel']} aria-label="Budget" />
//
// What is in a row is its `children`, or what `childRows` says; an empty list is an empty folder, or one that
// `loadChildren` fills the first time it opens: give the rows back and the table keeps them, or put them in `data`
// yourself. `selectable` puts a box before each row: one that holds others stands for all of them, half on while
// only some are, and `selected` lists the rows that are ticked and hold no others, as in Tree View.
//
// It is one stop of the Tab key, with Tree View's keys: up and down, right to open and go in, left to shut and
// go out, Home and End, a letter for a name, Space to tick. Controls of yours in a cell keep their own.
//
// The table is GlassTable, on one pane of glass, with its `density`, `stickyHeader`, `stickyColumn` and `variant`.
// One that sorts, filters and turns its pages is Data Table; names without columns are Tree View's.
// Needs @ui-sdk/core and @ui-sdk/react. Under reduced motion rows are at their places at once. Without WebGL2 the pane is a frosted one.
// COPY VERBATIM. MIT, see LICENSE.

import { Component, memo, useEffect, useId, useLayoutEffect, useMemo, useRef, useState, type KeyboardEvent, type MouseEvent, type ReactNode, type RefObject } from 'react'

import { CheckboxPlain } from './controls/Checkbox'
import { GlassEmptyState } from './glass-empty-state'
import { followGlass } from './glass-layer'
import { Glyph, heightOf, INK, isShown, QUIET, SLIDE, slideHeight, still, TONE, TURNS, useHeld, useValue } from './glass-parts'
import { GlassSpinner } from './glass-spinner'
import { GlassTable, GlassTableBody, GlassTableCell, GlassTableHead, GlassTableHeader, GlassTableRow, type GlassTableProps } from './glass-table'

export type GlassTreeTableColumn<Row> = {
  /** What its cells hold: the name of a field of the row, or a function of the row. */
  accessor?: (keyof Row & string) | ((row: Row) => unknown)
  /** Its name, over the column. */
  header: string
  /** How a cell shows it. Default: the value as text, a `Date` as its day in UTC (`2026-12-24`). */
  cell?: (row: Row) => ReactNode
  /** `end` is for figures: they stand digit under digit. Default `start`. */
  align?: 'start' | 'center' | 'end'
  /** How wide it is at least, in px. Default: as its content asks; the first has what the others leave. */
  width?: number
  /** Its own among the columns. Default: the accessor's name, or the header. */
  id?: string
}

export type GlassTreeTableProps<Row> = {
  /** The columns, in order. The first holds the names. Keep the array itself the same between renders (outside the component, or `useMemo`): the rows are then drawn again only when they change. */
  columns: GlassTreeTableColumn<Row>[]
  /** The rows, each with what is in it. */
  data: readonly Row[]
  /** What is in a row: a list makes it one that opens. Default: its `children`. */
  childRows?: (row: Row) => readonly Row[] | null | undefined
  /** What tells a row from all the others for good. Default: its `id`, else its place. */
  rowId?: (row: Row) => string
  /** An icon before the name, also by whether the row is open. */
  icon?: (row: Row, open: boolean) => ReactNode
  /** The ids of the rows that are open (yours to keep, with `onExpandedChange`). */
  expanded?: string[]
  /** The rows open at first. */
  defaultExpanded?: string[]
  /** Runs with the ids of the rows that are open. */
  onExpandedChange?: (expanded: string[]) => void
  /** Fetches what is in an empty row, the first time it opens. Shut again meanwhile, `signal` aborts it; if it fails, the row shuts and the next press tries again. */
  loadChildren?: (row: Row, details: { signal: AbortSignal }) => Promise<readonly Row[] | void>
  /** A box to tick before each row, and one in the header for all. One that holds others ticks all of them. Default false. */
  selectable?: boolean
  /** The ids of the ticked rows that hold no others (yours to keep, with `onSelectedChange`). */
  selected?: string[]
  /** The rows ticked at first. */
  defaultSelected?: string[]
  /** Runs with the ids of the ticked rows that hold no others. */
  onSelectedChange?: (selected: string[]) => void
  /** Shown in an open row with nothing in it, and in a table with no rows. Default `Nothing here`. */
  empty?: ReactNode
  /** The accessible name of a row's box, before the row's own. Default `Select`. */
  selectLabel?: string
  /** The accessible name of the box in the header. Default `Select all`. */
  selectAllLabel?: string
  /** What a screen reader hears while a row's own are fetched, before its name. Default `Loading`. */
  loadingLabel?: string
  /** Beside a row whose own could not be fetched. Default `Not loaded`. */
  errorLabel?: string
  /** On the whole: its width (that of its place by default) and its height (`max-h-120`), in which the rows scroll. */
  className?: string
} & Omit<GlassTableProps, 'children' | 'className' | 'stack'>

const idOf = <Row,>(column: GlassTreeTableColumn<Row>) => column.id ?? (typeof column.accessor === 'string' ? column.accessor : column.header)
const valueOf = <Row,>(column: GlassTreeTableColumn<Row>, row: Row): unknown => (typeof column.accessor === 'function' ? column.accessor(row) : column.accessor && row[column.accessor])
const textOf = (value: unknown) => (value === null || value === undefined || Number.isNaN(value instanceof Date ? value.getTime() : value) ? '' : value instanceof Date ? value.toISOString().slice(0, 10) : String(value))

// ── The rows ────────────────────────────────────────────────────────────────

/** A row, and what is in it. `parent`: the one it is in. */
type Node<Row> = { row: Row; id: string; level: number; place: number; among: number; parent: Node<Row> | null; children: Node<Row>[] | null }

/** How far in each level stands (px), and the room before the name: a chevron of 16 and 4 beside it. */
const STEP = 20

/** The rows a tick on this one stands for: itself, or all in it that hold no others. */
const endsOf = <Row,>(node: Node<Row>): string[] => (node.children?.length ? node.children.flatMap(endsOf) : [node.id])

/** Those that are ticked. (One that was ticked before what is in it came stands for all of that.) */
function tickedOf<Row>(nodes: Node<Row>[], selected: ReadonlySet<string>, all: boolean, on: Set<string>) {
  for (const node of nodes) {
    const its = all || selected.has(node.id)
    if (node.children?.length) tickedOf(node.children, selected, its, on)
    else if (its) on.add(node.id)
  }
  return on
}
/** How each stands, by id: true, false or half. */
function stateOf<Row>(nodes: Node<Row>[], on: ReadonlySet<string>, states: Map<string, boolean | 'half'>) {
  for (const { id, children } of nodes) {
    if (!children?.length) {
      states.set(id, on.has(id))
      continue
    }
    stateOf(children, on, states)
    const some = children.map((child) => states.get(child.id))
    states.set(id, some.every((state) => state === true) ? true : some.every((state) => state === false) ? false : 'half')
  }
  return states
}

/** At most this many rows slide, and only those in sight. */
const MOST = 60

/**
 * The rows under one that opens or shuts slide to their new places, as Data Table's do, those that come fade in, and the pane goes to
 * its new height with them. Only a class component is asked just before React changes the page: the rows are
 * then where they are seen, also in the middle of a slide.
 */
class Moves extends Component<{ body: RefObject<HTMLTableSectionElement | null>; order: string; fades: boolean; children: ReactNode }> {
  slides = new Map<HTMLElement, Animation>()

  getSnapshotBeforeUpdate({ order }: { order: string }) {
    const body = this.props.body.current
    if (order === this.props.order || !body || !isShown(body) || still()) return null
    const places = [...body.rows].map((row) => [row.dataset.glassRow, row.offsetTop + (this.slides.has(row) ? new DOMMatrix(getComputedStyle(row).transform).m42 : 0)] as const)
    return { places: new Map(places), tall: heightOf(boxOf(body)) }
  }

  componentDidUpdate(_: unknown, __: unknown, before: { places: Map<string | undefined, number>; tall?: number } | null) {
    const body = this.props.body.current
    const box = boxOf(body)
    if (!before || !body || !box) return
    const taller = slideHeight(box, before.tall)
    if (taller) followGlass(document.body)
    const top = body.closest('table')!.getBoundingClientRect().top
    const frame = box.getBoundingClientRect()
    const from = Math.max(frame.top, 0) - top
    const to = Math.min(frame.bottom + Math.max(0, taller), innerHeight) - top
    const near = (place: number, height: number) => Math.min(to, Math.max(from - height, place))
    // All are read before any is moved.
    const moves = [...body.rows].flatMap((row): { row: HTMLElement; by: number[] | null }[] => {
      const was = before.places.get(row.dataset.glassRow)
      const { offsetTop: is, offsetHeight: height } = row
      const seen = (place: number) => place + height > from && place < to
      if (was === undefined) return seen(is) && this.props.fades ? [{ row, by: null }] : []
      return was === is || !(seen(was) || seen(is)) ? [] : [{ row, by: [near(was, height) - is, near(is, height) - is] }]
    })
    for (const slide of this.slides.values()) slide.cancel()
    this.slides.clear()
    for (const { row, by } of moves.slice(0, MOST)) {
      if (!by) {
        row.animate({ opacity: [0, 1] }, { duration: 150, easing: 'ease-out' })
        continue
      }
      const slide = row.animate(by.map((y) => ({ transform: `translateY(${y}px)` })), SLIDE)
      this.slides.set(row, slide)
      slide.onfinish = () => this.slides.delete(row)
    }
  }

  render() {
    return this.props.children
  }
}
/** The box the rows scroll in (GlassTable's). */
const boxOf = (body: Element | null) => body?.closest('table')?.parentElement?.parentElement

/** The same functions from the first render to the last. */
type Act = { open: (id: string) => void; tick: (id: string, event: Event) => void; at: (id: string) => void }

type RowProps<Row> = {
  node: Node<Row>
  columns: GlassTreeTableColumn<Row>[]
  icon?: (row: Row, open: boolean) => ReactNode
  open: boolean
  loading: boolean
  failed: boolean
  state: boolean | 'half' | undefined
  stop: boolean
  words: { select: string; loading: string; error: string }
  act: Act
}

const at = (column: { align?: string }) => (column.align === 'center' ? 'text-center' : '')
/** (Shift with the pointer would select the text between, and a second quick press the word.) */
const noText = (event: MouseEvent) => (event.shiftKey || event.detail > 1) && event.preventDefault()
/** The press was on a link, a button or a field of yours beside the name, or you have taken it. */
const isYours = (event: MouseEvent) => event.defaultPrevented || !event.currentTarget.contains(event.target as Element) || !!(event.target as Element).closest('[data-glass-tree-name] :is([popover], a, button, input, select, textarea, label, summary, [role=button], [role=link], [contenteditable])')

function TreeRow<Row>({ node, columns, icon, open, loading, failed, state, stop, words, act }: RowProps<Row>) {
  const { row, id, level, place, among, children } = node
  const own = useId()
  const branch = !!children
  const ticks = state !== undefined
  return (
    <GlassTableRow
      data-glass-row={id}
      selected={ticks ? state === true : undefined}
      aria-level={level}
      aria-posinset={place}
      aria-setsize={among}
      aria-expanded={branch ? open : undefined}
      aria-busy={loading || undefined}
      tabIndex={stop ? 0 : -1}
      onFocus={() => act.at(id)}
      className="scroll-mt-12 scroll-mb-3 outline-none"
    >
      {columns.map((column, i) => {
        const content = column.cell ? column.cell(row) : textOf(valueOf(column, row))
        if (i) {
          return (
            <GlassTableCell key={idOf(column)} numeric={column.align === 'end'} className={at(column)}>
              {content}
            </GlassTableCell>
          )
        }
        return (
          <GlassTableHead key={idOf(column)} scope="row" className="w-full">
            {/* (The ring of the whole row is drawn round its name: a column that stays would cover one round the row.) */}
            <div
              style={{ marginInlineStart: (level - 1) * STEP - 6 }}
              className="-my-1 -me-1.5 flex items-center rounded-[10px] px-1.5 py-1 [tr:focus-visible_&]:outline-2 [tr:focus-visible_&]:-outline-offset-2 [tr:focus-visible_&]:outline-solid [tr:focus-visible_&]:outline-[#3291FF]"
            >
              {ticks && (
                <CheckboxPlain
                  checked={state === true}
                  mixed={state === 'half'}
                  id={`${own}s`}
                  data-glass-tree-box=""
                  tabIndex={-1}
                  aria-label={words.select}
                  aria-labelledby={`${own}s ${own}n`}
                  onMouseDown={noText}
                  onChange={(event) => act.tick(id, event.nativeEvent)}
                  className="me-2"
                />
              )}
              {/* (As high as the row: a press beside the letters is meant for them too.) */}
              <div data-glass-tree-name="" onMouseDown={(event) => isYours(event) || noText(event)} onClick={(event) => isYours(event) || (branch ? act.open(id) : ticks && act.tick(id, event.nativeEvent))} className={`-my-1.5 flex min-w-0 grow items-center py-1.5 ${branch || ticks ? 'cursor-pointer' : ''}`}>
                <span aria-hidden className="me-1 grid size-4 shrink-0 place-items-center">
                  {loading ? <GlassSpinner size="xs" label="" /> : branch && <Glyph name="chevron-right" className={`opacity-60 ${TURNS} ${open ? 'rotate-90 rtl:-rotate-90' : ''}`} />}
                </span>
                {icon && <span className="me-2 grid shrink-0 [&>svg]:size-4">{icon(row, open)}</span>}
                <span id={`${own}n`} data-glass-tree-words="">
                  {content}
                </span>
                {failed && !loading && (
                  <span className={`ms-2 flex shrink-0 items-center gap-1 text-[13px] font-normal ${TONE.red.text}`}>
                    <Glyph name="retry" />
                    {words.error}
                  </span>
                )}
              </div>
            </div>
          </GlassTableHead>
        )
      })}
    </GlassTableRow>
  )
}
const TreeRowMemo = memo(TreeRow) as typeof TreeRow

/** A cell that is the whole row, and a row that is only read. */
const WHOLE = 'static! h-auto! p-0! after:hidden!'
const PLAIN = '[--glass-table-wash:transparent]!'

export function GlassTreeTable<Row>({
  columns,
  data,
  childRows = (row) => (row as { children?: readonly Row[] }).children,
  rowId,
  icon,
  expanded: givenOpen,
  defaultExpanded = [],
  onExpandedChange,
  loadChildren,
  selectable = false,
  selected: givenTicked,
  defaultSelected = [],
  onSelectedChange,
  empty = 'Nothing here',
  selectLabel = 'Select',
  selectAllLabel = 'Select all',
  loadingLabel = 'Loading',
  errorLabel = 'Not loaded',
  className = '',
  onKeyDown,
  ...rest
}: GlassTreeTableProps<Row>) {
  const [expanded, setExpanded] = useValue(givenOpen, defaultExpanded, onExpandedChange)
  const [selected, setSelected] = useValue(givenTicked, defaultSelected, onSelectedChange)
  // (The next tick, the next row that opens, goes on from what was asked for: a list of yours may come late.)
  const [, holdOpen, openAsked] = useHeld(givenOpen && JSON.stringify(givenOpen), '[]')
  const [, holdTicked, tickedAsked] = useHeld(givenTicked && JSON.stringify(givenTicked), '[]')
  const [fetched, setFetched] = useState<Record<string, readonly Row[]>>({})
  const [loading, setLoading] = useState<readonly string[]>([])
  const [failed, setFailed] = useState<readonly string[]>([])
  const [said, setSaid] = useState('')
  const [current, setCurrent] = useState<string | null>(null)
  const body = useRef<HTMLTableSectionElement>(null)

  // (`childRows` and `rowId` are written in the call and new at every render: the rows are read again when the data are others.)
  const reads = useRef({ childRows, rowId })
  reads.current = { childRows, rowId }
  const { tree, byId } = useMemo(() => {
    const byId = new Map<string, Node<Row>>()
    const read = (rows: readonly Row[], parent: Node<Row> | null, path: string): Node<Row>[] =>
      rows.map((row, i) => {
        const its = (row as { id?: unknown } | null)?.id
        const id = reads.current.rowId?.(row) ?? (typeof its === 'string' || typeof its === 'number' ? String(its) : `${path}${i}`)
        const node: Node<Row> = { row, id, level: (parent?.level ?? 0) + 1, place: i + 1, among: rows.length, parent, children: null }
        byId.set(id, node)
        const inside = reads.current.childRows(row)
        if (inside) node.children = read(inside.length ? inside : (fetched[id] ?? []), node, `${path}${i}.`)
        return node
      })
    return { tree: read(data, null, ''), byId }
  }, [data, fetched])

  const open = useMemo(() => new Set(expanded), [expanded])
  const shown = useMemo(() => {
    const list: Node<Row>[] = []
    const walk = (nodes: Node<Row>[]) => {
      for (const node of nodes) {
        list.push(node)
        if (node.children && open.has(node.id)) walk(node.children)
      }
    }
    walk(tree)
    return list
  }, [tree, open])
  const ticked = useMemo(() => (selectable ? tickedOf(tree, new Set(selected), false, new Set<string>()) : null), [tree, selected, selectable])
  const states = useMemo(() => (ticked ? stateOf(tree, ticked, new Map<string, boolean | 'half'>()) : null), [tree, ticked])

  // ── Opening, and what has to be fetched for it ──
  const nameOf = (id: string) => [...(body.current?.rows ?? [])].find((row) => row.dataset.glassRow === id)?.querySelector<HTMLElement>('[data-glass-tree-words]')?.innerText ?? ''
  // (Several can shut before the next render, as all do where the network is gone: each goes on from the one before.)
  const now = useRef(expanded)
  now.current = givenOpen ? JSON.parse(openAsked.current) : expanded
  const toggle = (id: string, to = !now.current.includes(id)) => {
    if (to === now.current.includes(id)) return
    setFailed((all) => (all.includes(id) ? all.filter((one) => one !== id) : all))
    now.current = to ? [...now.current.filter((one) => one !== id), id] : now.current.filter((one) => one !== id)
    if (givenOpen) holdOpen(JSON.stringify(now.current))
    setExpanded(now.current)
  }
  const asked = useRef(new Map<string, AbortController>())
  const latest = useRef({ loadChildren, toggle, nameOf })
  latest.current = { loadChildren, toggle, nameOf }
  useEffect(() => {
    // Shut again, or gone, or filled by you meanwhile.
    for (const [id, work] of asked.current)
      if (!shown.some((node) => node.id === id && open.has(id) && node.children?.length === 0)) {
        work.abort()
        asked.current.delete(id)
        setLoading((all) => all.filter((one) => one !== id))
      }
    for (const { id, row, children } of shown) {
      const load = latest.current.loadChildren
      if (!load || !open.has(id) || children?.length !== 0 || asked.current.has(id) || fetched[id] || failed.includes(id)) continue
      const work = new AbortController()
      asked.current.set(id, work)
      setLoading((all) => [...all, id])
      setSaid(`${loadingLabel} ${latest.current.nameOf(id)}`)
      const done = (then: () => void) => {
        if (work.signal.aborted) return
        asked.current.delete(id)
        setLoading((all) => all.filter((one) => one !== id))
        then()
      }
      // (One that throws at once has failed too.)
      new Promise<readonly Row[] | void>((settle) => settle(load(row, { signal: work.signal }))).then(
        (rows) =>
          done(() => {
            setFetched((all) => ({ ...all, [id]: rows ?? [] }))
            setSaid('')
          }),
        () =>
          done(() => {
            setSaid(`${latest.current.nameOf(id)}, ${errorLabel}`)
            latest.current.toggle(id, false)
            setFailed((all) => [...all, id])
          }),
      )
    }
  }, [shown, open, fetched, failed, loadingLabel, errorLabel])
  useEffect(
    () => () => {
      for (const work of asked.current.values()) work.abort()
      asked.current.clear()
      setLoading([])
    },
    [],
  )

  // ── Ticking ──
  const last = useRef<string | null>(null)
  const set = (ids: string[], on: boolean) => {
    if (!ticked) return
    const was: string[] = givenTicked ? JSON.parse(tickedAsked.current) : selected
    const next = givenTicked ? tickedOf(tree, new Set(was), false, new Set<string>()) : new Set(ticked)
    for (const id of ids) {
      if (on) next.add(id)
      else next.delete(id)
    }
    // (In the order of the rows; what is ticked and not in the table, on another page of yours, stays.)
    const away = was.filter((id) => !byId.has(id))
    const all = [...tree.flatMap(endsOf).filter((id) => next.has(id)), ...away]
    if (givenTicked) holdTicked(JSON.stringify(all))
    setSelected(all)
  }
  const tick = (id: string, event?: Event) => {
    const node = byId.get(id)
    if (!node || !states) return
    const asked = givenTicked ? tickedOf(tree, new Set<string>(JSON.parse(tickedAsked.current)), false, new Set<string>()) : ticked!
    const on = !endsOf(node).every((one) => asked.has(one))
    const [from, to] = [shown.findIndex((one) => one.id === last.current), shown.indexOf(node)]
    const range = (event as globalThis.MouseEvent | undefined)?.shiftKey && from >= 0 && to >= 0
    last.current = id
    // (From one row to the other, what is open among them is ticked by what is in it.)
    const those = range ? shown.slice(Math.min(from, to), Math.max(from, to) + 1).filter((one) => one === node || !(one.children?.length && open.has(one.id))) : [node]
    set(those.flatMap(endsOf), on)
  }

  const does = useRef({ toggle, tick })
  does.current = { toggle, tick }
  const [act] = useState<Act>(() => ({ open: (id) => does.current.toggle(id), tick: (id, event) => does.current.tick(id, event), at: setCurrent }))
  const words = useMemo(() => ({ select: selectLabel, loading: loadingLabel, error: errorLabel }), [selectLabel, loadingLabel, errorLabel])

  // ── The keys ──
  const rowOf = (id: string | undefined) => (id === undefined ? undefined : [...(body.current?.rows ?? [])].find((row) => row.dataset.glassRow === id))
  const typed = useRef({ text: '', at: 0 })
  const keys = (event: KeyboardEvent<HTMLTableElement>) => {
    onKeyDown?.(event)
    // (A press on a row's own box leaves the focus there: the arrows go on from its row, the space is the box's.)
    const target = event.target as HTMLElement
    const id = (event.key !== ' ' && 'glassTreeBox' in target.dataset ? target.closest('tr')! : target).dataset.glassRow
    if (event.defaultPrevented || id === undefined || !body.current?.contains(target)) return
    const i = shown.findIndex((node) => node.id === id)
    const node = shown[i]
    if (!node || event.altKey || event.ctrlKey || event.metaKey) return
    const rtl = getComputedStyle(event.currentTarget).direction === 'rtl'
    const key = rtl && event.key === 'ArrowLeft' ? 'ArrowRight' : rtl && event.key === 'ArrowRight' ? 'ArrowLeft' : event.key
    const isOpen = !!node.children && now.current.includes(id)
    let to: Node<Row> | null | undefined
    if (key === 'ArrowDown') to = shown[i + 1]
    else if (key === 'ArrowUp') to = shown[i - 1]
    else if (key === 'Home') to = shown[0]
    else if (key === 'End') to = shown[shown.length - 1]
    else if (key === 'ArrowRight') {
      if (node.children && !isOpen) toggle(id, true)
      else if (isOpen) to = node.children![0]
    } else if (key === 'ArrowLeft') {
      if (isOpen) toggle(id, false)
      else to = node.parent
    } else if (key === 'Enter' || key === ' ') {
      if (event.repeat) return event.preventDefault()
      // (A letter was typed just now: the space is part of the name.)
      const writes = key === ' ' && performance.now() - typed.current.at < 500 && typed.current.text
      if (!writes) {
        if (selectable && (key === ' ' || !node.children)) tick(id, event.nativeEvent)
        else if (node.children) toggle(id)
        else return
        return event.preventDefault()
      }
      typed.current = { text: `${typed.current.text} `, at: performance.now() }
      return event.preventDefault()
    } else if (key.length === 1 && !event.nativeEvent.isComposing) {
      const now = performance.now()
      const text = (now - typed.current.at < 500 ? typed.current.text : '') + key.toLocaleLowerCase()
      typed.current = { text, at: now }
      // (The same letter again goes on to the next name that begins with it.)
      const same = [...text].every((letter) => letter === text[0])
      const wanted = same ? text[0] : text
      const from = same ? i + 1 : i
      to = [...shown.slice(from), ...shown.slice(0, from)].find((one) => nameOf(one.id).trim().toLocaleLowerCase().startsWith(wanted))
      if (!to) return
    } else return
    event.preventDefault()
    if (to) rowOf(to.id)?.focus()
  }

  // The row with the focus is folded away, or taken out of `data`: the one it was in has it, or else the one in its place.
  const held = useRef<{ index: number; around: string[] } | null>(null)
  const stop = shown.some((node) => node.id === current) ? current : shown[0]?.id
  useLayoutEffect(() => {
    const el = document.activeElement
    const i = shown.findIndex((node) => node.id === current)
    if (i >= 0) {
      const inside = !!el && !!body.current?.contains(el)
      const around: string[] = []
      for (let up = shown[i].parent; up; up = up.parent) around.push(up.id)
      held.current = inside ? { index: i, around } : null
      return
    }
    const was = held.current
    held.current = null
    if (!was || el !== document.body) return
    const next = shown.find((node) => node.id === was.around.find((id) => shown.some((one) => one.id === id))) ?? shown[Math.min(was.index, shown.length - 1)]
    rowOf(next?.id)?.focus()
  })

  const ends = selectable ? tree.flatMap(endsOf) : []
  const nothing = typeof empty === 'string' ? <GlassEmptyState size="sm" title={empty} /> : empty
  return (
    <>
      <GlassTable role="treegrid" aria-multiselectable={selectable || undefined} {...rest} onKeyDown={keys} className={`${INK} ${className}`}>
        <GlassTableHeader>
          <GlassTableRow>
            {columns.map((column, i) => (
              <GlassTableHead key={idOf(column)} numeric={column.align === 'end'} aria-label={!i && selectable ? column.header : undefined} style={column.width ? { minWidth: column.width } : undefined} className={`${at(column)} ${i ? '' : 'w-full'}`}>
                {i ? (
                  column.header
                ) : (
                  // (The name of the column stands where the names do.)
                  <span className="flex items-center">
                    {selectable && (
                      <CheckboxPlain checked={!!ends.length && ticked!.size === ends.length} mixed={ticked!.size > 0 && ticked!.size < ends.length} disabled={!ends.length} aria-label={selectAllLabel} onChange={() => set(ends, ticked!.size < ends.length)} className="me-2" />
                    )}
                    <span className="ps-5">{column.header}</span>
                  </span>
                )}
              </GlassTableHead>
            ))}
          </GlassTableRow>
        </GlassTableHeader>
        <Moves body={body} order={shown.map(({ id, children }) => (children?.length === 0 && open.has(id) && !loading.includes(id) ? `${id} -` : id)).join('\n')} fades={!rest.stickyColumn}>
          <GlassTableBody ref={body}>
            {shown.flatMap((node) => {
              const { id, children, level } = node
              const waits = loading.includes(id)
              const row = (
                <TreeRowMemo key={id} node={node} columns={columns} icon={icon} open={open.has(id)} loading={waits} failed={failed.includes(id)} state={states?.get(id)} stop={id === stop} words={words} act={act} />
              )
              if (children?.length !== 0 || !open.has(id) || waits || (loadChildren && !fetched[id])) return [row]
              return [
                row,
                <GlassTableRow key={`${id} -`} data-glass-row={`${id} -`} aria-level={level + 1} className={PLAIN}>
                  <GlassTableCell colSpan={columns.length} className="before:hidden! after:hidden!">
                    <span className={`block ${QUIET}`} style={{ marginInlineStart: level * STEP + STEP + (selectable ? 26 : 0) }}>
                      {empty}
                    </span>
                  </GlassTableCell>
                </GlassTableRow>,
              ]
            })}
            {!shown.length && (
              <GlassTableRow className={PLAIN}>
                <GlassTableCell colSpan={columns.length} className={WHOLE}>
                  <div className={`sticky start-0 w-full max-w-[100cqi] whitespace-normal ${typeof empty === 'string' ? '' : 'grid place-items-center p-3'}`}>{nothing}</div>
                </GlassTableCell>
              </GlassTableRow>
            )}
          </GlassTableBody>
        </Moves>
      </GlassTable>
      {loadChildren && (
        <span role="status" className="sr-only fixed!">
          {said}
        </span>
      )}
    </>
  )
}

export default GlassTreeTable

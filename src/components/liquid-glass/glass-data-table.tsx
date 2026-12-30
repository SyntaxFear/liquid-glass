'use client'

// GlassDataTable — a table that works: sort it, look for something in it, turn its pages, choose rows
// and do something with them. Say what the columns are and give it the rows.
//
//   const columns: GlassDataTableColumn<Order>[] = [
//     { accessor: 'customer', header: 'Customer', sortable: true },
//     { accessor: 'placed', header: 'Placed', sortable: true, hideable: true, cell: (o) => day(o.placed) },
//     { accessor: 'total', header: 'Total', sortable: true, align: 'end', cell: (o) => money(o.total) },
//   ]
//   <GlassDataTable columns={columns} data={orders} filterable selectable pageSize={10} aria-label="Orders" />
//
// It is a GlassTable, on one pane of glass, until you ask for more, one prop each: `filterable`, `selectable`,
// `pageSize`, `resizable`, `detail` (what a row opens on), and `sortable` and `hideable` on a column.
// A press on a column's name sorts by it, another turns the order round, a third lets go; with Shift
// it is added to what the rows are sorted by already. Rows slide to their new places.
// What you want to know or decide yourself (`sort`, `filter`, `page`, `selected`, `hiddenColumns`) you pass
// in with its `on…Change`. With `manual` nothing is sorted, filtered or cut here: you do that on your
// server from the same callbacks, and give it one page of rows and the `total`.
//
// The rows hold no glass of their own, so a hundred of them scroll and sort without a hitch: the
// glass is the pane they lie on, the field, the column menu, the pages, and the bar of actions that comes while rows are
// chosen. That bar stands under the table, and floats over the rows while the end of a long one is
// out of sight. The table itself is GlassTable, with its `density`, `stickyHeader`, `stickyColumn`
// and `stack`; give the whole a height (`max-h-120`) and the rows scroll in it.
// Needs @ui-sdk/core and @ui-sdk/react, which its field, menu and pages are built on. Under reduced
// motion rows change places at once. Without WebGL2 the glass parts are plain frosted ones.
// COPY VERBATIM. MIT, see LICENSE.

import { matchRanges } from '@ui-sdk/react/text-match'
import { Component, memo, useDeferredValue, useId, useImperativeHandle, useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type KeyboardEvent, type MouseEvent, type PointerEvent, type ReactNode, type RefObject } from 'react'

import { CheckboxPlain } from './controls/Checkbox'
import { FOLD_QUICK, useFold } from './glass-alert'
import { GlassButtonGroup, GlassButtonGroupItem, GlassButtonGroupSeparator, GlassButtonGroupText } from './glass-button-group'
import { usePageLocale } from './glass-dates'
import { GlassCounter } from './glass-counter'
import { GlassEmptyState, GlassEmptyStateAction } from './glass-empty-state'
import { GlassInput } from './glass-input'
import { followGlass } from './glass-layer'
import { GlassMenu, GlassMenuCheckboxItem, GlassMenuContent, GlassMenuTrigger } from './glass-menu'
import { GlassPagination } from './glass-pagination'
import { Glyph, INK, fills, POP, QUIET, SLIDE, heightOf, isShown, slideHeight, useHeld, useValue } from './glass-parts'
import { GlassSkeleton } from './glass-skeleton'
import { GlassSoftButton } from './glass-soft-button'
import { GlassTable, GlassTableBody, GlassTableCell, GlassTableHead, GlassTableHeader, GlassTableRow, type GlassTableProps } from './glass-table'

export type GlassDataTableColumn<Row> = {
  /** What its cells hold: the name of a field of the row, or a function of the row. Sorting and the filter go by it. */
  accessor?: (keyof Row & string) | ((row: Row) => unknown)
  /** Its name, over the column, in the column menu and beside the value in a card. */
  header: string
  /** How a cell shows it. Default: the value as text, a `Date` as its day in UTC (`2026-12-24`). */
  cell?: (row: Row) => ReactNode
  /** The rows can be sorted by it: `true` by the value (numbers and dates by size, text by the alphabet, nothing last), or your own order of two rows. Default false. */
  sortable?: boolean | ((a: Row, b: Row) => number)
  /** `end` is for figures: they stand digit under digit. Default `start`. */
  align?: 'start' | 'center' | 'end'
  /** How wide it is at first, in px. Default: as its content asks. */
  width?: number
  /** It can be hidden in the column menu, which is there as soon as one column can. Default false. */
  hideable?: boolean
  /** What `sort`, `hiddenColumns` and `onColumnResize` call it. Default: the accessor's name, or the header. */
  id?: string
}

export type GlassDataTableSort = { id: string; desc: boolean }

/** Every word the table brings itself. */
export type GlassDataTableLabels = {
  /** In the empty field, and its name. `Filter` */
  filter: string
  /** `Clear the filter` */
  clearFilter: string
  /** The button of the column menu. `Columns` */
  columns: string
  /** `Select all` */
  selectAll: string
  /** Before what the first cell says. `Select` */
  select: string
  /** `3 selected` */
  selected: (count: number) => string
  /** `Clear the selection` */
  clearSelection: string
  /** The button that opens a row, before what the first cell says. `Details of` */
  detail: string
  /** The handle at a column's edge, before the column's name. `Resize` */
  resize: string
  /** `Loading` */
  loading: string
  /** `Nothing here` */
  empty: string
  /** `Nothing matches “ana”` */
  noMatch: (filter: string) => string
  /** Under the table. `1–10 of 118`, or `8 rows` where they are all there. */
  summary: (from: number, to: number, total: number) => string
  /** The pages' own words (see GlassPagination). */
  pages: string
  page: (page: number) => string
  pageOf: (page: number, pages: number) => string
  previous: string
  next: string
}

const LABELS: GlassDataTableLabels = {
  filter: 'Filter',
  clearFilter: 'Clear the filter',
  columns: 'Columns',
  selectAll: 'Select all',
  select: 'Select',
  selected: (count) => `${count} selected`,
  clearSelection: 'Clear the selection',
  detail: 'Details of',
  resize: 'Resize',
  loading: 'Loading',
  empty: 'Nothing here',
  noMatch: (filter) => `Nothing matches “${filter}”`,
  summary: (from, to, total) => (to - from + 1 < total ? `${from}–${to} of ${total}` : total === 1 ? '1 row' : `${total} rows`),
  pages: 'Pages',
  page: (page) => `Page ${page}`,
  pageOf: (page, pages) => `${page} of ${pages}`,
  previous: 'Previous page',
  next: 'Next page',
}

export type GlassDataTableProps<Row> = {
  /** The columns, in order. Keep the array itself the same between renders (outside the component, or `useMemo`): the rows are then drawn again only when they change. */
  columns: GlassDataTableColumn<Row>[]
  /** The rows. */
  data: Row[]
  /** What tells a row from the others for good. Default: its `id`, else its place in `data`. */
  rowId?: (row: Row, index: number) => string
  /** What the rows are sorted by, the first thing first (yours to keep, with `onSortChange`). */
  sort?: GlassDataTableSort[]
  /** What they are sorted by at first. */
  defaultSort?: GlassDataTableSort[]
  /** Runs with the new order. */
  onSortChange?: (sort: GlassDataTableSort[]) => void
  /** A field over the table: only the rows that have every word in it, in a column that shows, stay. Default false. */
  filterable?: boolean
  /** What is written in it (yours to keep, with `onFilterChange`). */
  filter?: string
  /** What is written in it at first. */
  defaultFilter?: string
  /** Runs with what is written. */
  onFilterChange?: (filter: string) => void
  /** The ids of the columns that are hidden (yours to keep, with `onHiddenColumnsChange`). */
  hiddenColumns?: string[]
  /** The columns hidden at first. */
  defaultHiddenColumns?: string[]
  /** Runs with the columns that are hidden now. */
  onHiddenColumnsChange?: (hidden: string[]) => void
  /** A checkbox before each row, and one in the header for the rows that show. Shift takes every row from the last one pressed. Default false. */
  selectable?: boolean
  /** The ids of the chosen rows (yours to keep, with `onSelectedChange`). They stay chosen on other pages and under a filter. */
  selected?: string[]
  /** The rows chosen at first. */
  defaultSelected?: string[]
  /** Runs with the ids of the chosen rows. */
  onSelectedChange?: (selected: string[]) => void
  /** What can be done with the chosen rows: GlassButtonGroupItems, in the bar that comes with the first one. Call `clear` when it is done. */
  selectionActions?: (selected: string[], clear: () => void) => ReactNode
  /** How many rows a page holds. Without it they are all on one. */
  pageSize?: number
  /** The page that shows, from 1 (yours to keep, with `onPageChange`). */
  page?: number
  /** The page at first. Default 1. */
  defaultPage?: number
  /** Runs with the new page: also 1, when the order or the filter changes. */
  onPageChange?: (page: number) => void
  /** What a row opens on, under it. It gives every row a button. */
  detail?: (row: Row) => ReactNode
  /** The columns can be made wider and narrower by their edge. Default false. */
  resizable?: boolean
  /** Runs when one has been, with its new width in px. */
  onColumnResize?: (id: string, width: number) => void
  /** The rows are on their way: skeletons where there are none yet; those that are there step back. Default false. */
  loading?: boolean
  /** Shown when there are no rows at all: a GlassEmptyState of `size="sm"`. */
  empty?: ReactNode
  /** The rows come sorted, filtered and cut to one page already, by your server. Default false. */
  manual?: boolean
  /** With `manual`: how many rows there are on all pages. */
  total?: number
  /** Controls of your own over the table, between the filter and the column menu. */
  toolbar?: ReactNode
  /** The table's own words, in your language: those you give replace the English ones. */
  labels?: Partial<GlassDataTableLabels>
  /** The language whose alphabet sorts text. Default: the page's (`<html lang>`). */
  locale?: string
  /** On the whole: its width (that of its place by default) and its height (`max-h-120`), in which the rows scroll. */
  className?: string
} & Omit<GlassTableProps, 'children' | 'className'>

// ── What a row holds ────────────────────────────────────────────────────────

const idOf = <Row,>(column: GlassDataTableColumn<Row>) => column.id ?? (typeof column.accessor === 'string' ? column.accessor : column.header)

const valueOf = <Row,>(column: GlassDataTableColumn<Row>, row: Row): unknown => (typeof column.accessor === 'function' ? column.accessor(row) : column.accessor && row[column.accessor])

/** A value in words: what a cell shows without a `cell` of its own, and what the filter looks in. */
const textOf = (value: unknown) => (isNothing(value) ? '' : value instanceof Date ? value.toISOString().slice(0, 10) : String(value))

const isNothing = (value: unknown) => value === null || value === undefined || value === '' || Number.isNaN(value instanceof Date ? value.getTime() : value)

type Item<Row> = { row: Row; id: string }

/** The rows by `sort`, those equal in the order they came in. Nothing is last, whichever way it goes. */
function sorted<Row>(items: Item<Row>[], sort: GlassDataTableSort[], columns: GlassDataTableColumn<Row>[], locale: string) {
  const { compare } = new Intl.Collator(locale, { numeric: true })
  const by = sort.flatMap(({ id, desc }) => {
    const column = columns.find((one) => idOf(one) === id)
    return column ? [{ column, own: typeof column.sortable === 'function' ? column.sortable : null, way: desc ? -1 : 1 }] : []
  })
  if (!by.length) return items
  return [...items].sort(({ row: a }, { row: b }) => {
    for (const { column, own, way } of by) {
      if (own) {
        const order = own(a, b)
        if (order) return order * way
        continue
      }
      const x = valueOf(column, a)
      const y = valueOf(column, b)
      const none = Number(isNothing(x)) - Number(isNothing(y))
      if (none) return none
      if (isNothing(x)) continue
      const order = typeof x === 'string' || typeof y === 'string' ? compare(String(x), String(y)) : Number(x) - Number(y)
      if (order) return order * way
    }
    return 0
  })
}

// ── Rows that change places ─────────────────────────────────────────────────

/** At most this many rows slide, and only those in sight. */
const MOST = 60

/** The box the rows scroll in (GlassTable's). */
const boxOf = (body: Element | null) => body?.closest('table')?.parentElement?.parentElement

/**
 * Rows that are there before and after a change, in another order, slide from the one place to the
 * other. Whoever sorted them: a press, your own `sort`, or rows that came from your server. Those
 * under a row that is gone, or was put in, slide too; not under a filter, which is typed on. Only a
 * class component is asked just before React changes the page, so this is one: the rows are where they
 * are seen then, also in the middle of a slide. Rows that are all others (another page) fade in (`fades`:
 * not under a column that stays, whose frost sees nothing inside an opacity), and so do single new ones.
 * With a row more or less the pane goes to its new height as they slide, and what stands under it goes along.
 */
class Moves extends Component<{ body: RefObject<HTMLTableSectionElement | null>; order: string[]; filter: string; fades: boolean; children: ReactNode }> {
  /** The slides on their way. */
  slides = new Map<HTMLElement, Animation>()

  getSnapshotBeforeUpdate({ order, filter }: { order: string[]; filter: string }) {
    const next = this.props.order
    const body = this.props.body.current
    if (order === next || !body || !isShown(body)) return null
    const rows = this.sliding(order, next, filter)
    // (All others, or a filter that is typed: it has its new height at once, as they have their places.)
    const tall = filter === this.props.filter && next.some((id) => order.includes(id)) ? heightOf(boxOf(body) as HTMLElement | null | undefined) : undefined
    return { rows, tall }
  }

  sliding(order: string[], next: string[], filter: string) {
    const at = new Map(order.map((id, i) => [id, i]))
    // (Typing in the filter takes rows away with every letter: there only another order slides.)
    const stays = next.flatMap((id) => at.get(id) ?? [])
    if (filter !== this.props.filter ? stays.every((place, i) => !i || place > stays[i - 1]) : next.every((id, i) => (at.get(id) ?? i) === i)) return null
    return matchMedia('(prefers-reduced-motion: reduce)').matches ? null : this.places()
  }

  componentDidUpdate({ order }: { order: string[] }, _: unknown, snapshot: { rows: Map<string, number> | null; tall?: number } | null) {
    const { order: next, fades } = this.props
    const body = this.props.body.current
    if (fades && order !== next && order.length && next.length && !next.some((id) => order.includes(id))) body?.animate({ opacity: [0, 1] }, { duration: 150, easing: 'ease-out' })
    const box = boxOf(body)
    const before = snapshot?.rows
    // (The box and not the pane around it: that is as tall as the box, and the rows are cut by this one.)
    const taller = box && snapshot?.tall !== undefined ? slideHeight(box as HTMLElement, snapshot.tall) : 0
    if (taller) followGlass(document.body)
    if (!before || !body || !box) return
    // What is seen of the rows, measured as they are: from the top of the table.
    const top = body.closest('table')!.getBoundingClientRect().top
    const frame = box.getBoundingClientRect()
    const from = Math.max(frame.top, 0) - top
    const to = Math.min(frame.bottom + Math.max(0, taller), innerHeight) - top
    // (One that comes from far away comes from just out of sight, and one that goes far goes no further.)
    const near = (place: number, height: number) => Math.min(to, Math.max(from - height, place))
    // All are read before any is moved.
    const moves = [...body.rows].flatMap((row) => {
      const was = before.get(row.dataset.glassRow ?? '')
      const { offsetTop: is, offsetHeight: height } = row
      const seen = (place: number) => place + height > from && place < to
      return was === undefined || was === is || !(seen(was) || seen(is)) ? [] : [{ row, by: [near(was, height) - is, near(is, height) - is] }]
    })
    const fresh = !fades ? [] : [...body.rows].filter(({ dataset, offsetTop, offsetHeight }) => dataset.glassRow && !before.has(dataset.glassRow) && offsetTop + offsetHeight > from && offsetTop < to)
    for (const row of fresh.slice(0, MOST)) row.animate({ opacity: [0, 1] }, { duration: 150, easing: 'ease-out' })
    for (const slide of this.slides.values()) slide.cancel()
    this.slides.clear()
    for (const { row, by } of moves.slice(0, MOST)) {
      const slide = row.animate(by.map((y) => ({ transform: `translateY(${y}px)` })), SLIDE)
      this.slides.set(row, slide)
      slide.onfinish = () => this.slides.delete(row)
    }
  }

  places() {
    return new Map(
      [...(this.props.body.current?.rows ?? [])].map((row) => {
        const on = this.slides.has(row) ? new DOMMatrix(getComputedStyle(row).transform).m42 : 0
        return [row.dataset.glassRow ?? '', row.offsetTop + on]
      }),
    )
  }

  render() {
    return this.props.children
  }
}

// ── A row ───────────────────────────────────────────────────────────────────

/** A cell's content in a column whose width is fixed: cut with three dots. */
const CUT = 'overflow-clip text-ellipsis'
/** What a wide table shows in one piece stands in what is seen of it, and stays there while that scrolls sideways. */
const IN_SIGHT = 'sticky start-0 w-full max-w-[100cqi] whitespace-normal'

/** A row that has opened and what is under it are one: no line between them. */
const JOINED = 'has-[+[data-glass-detail]]:*:border-transparent'
const PLAIN = '[--glass-table-wash:transparent]!'
/** A cell that is the whole row. */
const WHOLE = 'static! h-auto! p-0! after:hidden!'
/** The same three where the rows are cards (`stack`): the two are one card, whose lines stay, and what is in the second is no title. */
const CARD = {
  joined: '@min-[520px]/table:has-[+[data-glass-detail]]:*:border-transparent @max-[520px]/table:has-[+[data-glass-detail]]:rounded-b-none',
  detail: '@min-[520px]/table:[--glass-table-wash:transparent]! @max-[520px]/table:-mt-2 @max-[520px]/table:rounded-t-none @max-[520px]/table:p-0!',
  nothing: '@min-[520px]/table:[--glass-table-wash:transparent]!',
  whole: '@max-[520px]/table:min-h-0! @max-[520px]/table:block! @max-[520px]/table:font-normal!',
}

/** What a row's own controls do; the same functions from the first render to the last. */
type Act = { select: (id: string, on: boolean, event: Event) => void; open: (id: string) => void }

type RowProps<Row> = {
  row: Row
  id: string
  columns: GlassDataTableColumn<Row>[]
  selectable: boolean
  selected: boolean
  detail?: (row: Row) => ReactNode
  open: boolean
  cut: boolean
  stack: boolean
  labels: GlassDataTableLabels
  act: Act
}

/** (Shift with the pointer would select the text between.) */
const noText = (event: MouseEvent) => event.shiftKey && event.preventDefault()

function DataRow<Row>({ row, id, columns, selectable, selected, detail, open, cut, stack, labels, act }: RowProps<Row>) {
  const own = useId()
  return (
    <>
      <GlassTableRow data-glass-row={id} selected={selectable ? selected : undefined} className={stack ? CARD.joined : JOINED}>
        {columns.map((column, i) => {
          const written = column.cell ? column.cell(row) : textOf(valueOf(column, row))
          // (In a card a name with nothing beside it looks like a fault: there a dash stands for what is missing.)
          const content = stack && (written == null || written === '') ? <span aria-hidden className={`hidden @max-[520px]/table:inline ${QUIET}`}>–</span> : written
          const look = `${column.align === 'center' ? 'text-center' : ''} ${cut ? CUT : ''}`
          if (i || !(selectable || detail)) {
            return (
              <GlassTableCell key={idOf(column)} numeric={column.align === 'end'} label={i ? column.header : undefined} className={look}>
                {content}
              </GlassTableCell>
            )
          }
          return (
            <GlassTableCell key={idOf(column)} className={look}>
              <div className="flex items-center gap-3">
                {selectable && (
                  <CheckboxPlain
                    checked={selected}
                    id={`${own}s`}
                    aria-label={labels.select}
                    aria-labelledby={`${own}s ${own}n`}
                    onMouseDown={noText}
                    onChange={(event) => act.select(id, event.target.checked, event.nativeEvent)}
                  />
                )}
                {detail && (
                  <GlassSoftButton
                    size="sm"
                    variant="bare"
                    iconOnly
                    id={`${own}o`}
                    aria-label={labels.detail}
                    aria-labelledby={`${own}o ${own}n`}
                    aria-expanded={open}
                    aria-controls={open ? `${own}d` : undefined}
                    onClick={() => act.open(id)}
                    className="-mx-1.5 focus-visible:-outline-offset-2!"
                  >
                    <Glyph name="chevron-down" className={`size-3.5 transition-[rotate] duration-200 ease-[cubic-bezier(0.2,0.8,0.2,1)] motion-reduce:transition-none ${open ? '' : '-rotate-90 rtl:rotate-90'}`} />
                  </GlassSoftButton>
                )}
                <span id={`${own}n`} className={`min-w-0 flex-1 ${cut ? 'truncate' : ''} ${column.align === 'end' ? 'text-end tabular-nums' : ''}`}>
                  {content}
                </span>
              </div>
            </GlassTableCell>
          )
        })}
      </GlassTableRow>
      {detail && (
        <Detail id={`${own}d`} row={id} open={open} span={columns.length} stack={stack}>
          {() => detail(row)}
        </Detail>
      )}
    </>
  )
}
const DataRowMemo = memo(DataRow) as typeof DataRow

/** What a row has opened on: a row of its own, which folds. (A function: what is closed is not made.) */
function Detail({ id, row, open, span, stack, children }: { id: string; row: string; open: boolean; span: number; stack: boolean; children: () => ReactNode }) {
  const inner = useRef<HTMLDivElement>(null)
  const { there, folded } = useFold(inner, open)
  if (!there) return null
  return (
    <GlassTableRow id={id} data-glass-row={`${row} detail`} data-glass-detail="" className={stack ? CARD.detail : PLAIN}>
      <GlassTableCell colSpan={span} className={`${WHOLE} ${stack ? CARD.whole : ''}`}>
        <div data-folded={folded ? '' : undefined} inert={folded} className={FOLD_QUICK}>
          <div ref={inner} className="min-h-0 overflow-clip">
            {/* (Out of the pictures that glass takes, as a column that stays is: see glass-table.tsx.) */}
            <div data-glass-skip="" className={`${IN_SIGHT} px-4 pt-1 pb-4`}>{children()}</div>
          </div>
        </div>
      </GlassTableCell>
    </GlassTableRow>
  )
}

// ── The edge of a column ────────────────────────────────────────────────────

/** The narrowest a column goes, what a checkbox and a button that opens the row take of the first one besides, and how far an arrow key moves its edge (px; with Shift, five times that). */
const NARROWEST = 64
const TAKES = { box: 30, button: 28 }
const STEP = 10

type Widths = Record<string, number>

/** The handle at the end of a column's name. It moves the column itself while it is held, and React hears of it once. */
function Edge({ label, className, width, least, begin, move, end, reset }: { label: string; className: string; width: number; least: number; begin: () => void; move: (width: number) => void; end: (width: number) => void; reset: () => void }) {
  const drag = useRef<{ x: number; from: number; to: number; way: number } | null>(null)
  const down = (event: PointerEvent<HTMLSpanElement>) => {
    if (event.button) return
    event.preventDefault()
    event.currentTarget.focus({ preventScroll: true })
    event.currentTarget.setPointerCapture(event.pointerId)
    const from = event.currentTarget.closest('th')!.getBoundingClientRect().width
    drag.current = { x: event.clientX, from, to: from, way: getComputedStyle(event.currentTarget).direction === 'rtl' ? -1 : 1 }
  }
  const drop = (keep: boolean) => {
    const held = drag.current
    drag.current = null
    if (!held || held.to === held.from) return
    if (keep) end(held.to)
    else move(held.from)
  }
  const key = (event: KeyboardEvent<HTMLSpanElement>) => {
    if (event.key === 'Escape' && drag.current) {
      event.stopPropagation()
      return drop(false)
    }
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
    event.preventDefault()
    const way = (event.key === 'ArrowRight' ? 1 : -1) * (getComputedStyle(event.currentTarget).direction === 'rtl' ? -1 : 1)
    const next = Math.max(least, width + way * STEP * (event.shiftKey ? 5 : 1))
    move(next)
    end(next)
  }
  return (
    <span
      role="separator"
      tabIndex={0}
      aria-orientation="vertical"
      aria-label={label}
      aria-valuenow={Math.round(width)}
      aria-valuemin={least}
      aria-valuemax={9999}
      onFocus={begin}
      data-drawer-no-drag=""
      data-carousel-no-drag=""
      onPointerDown={down}
      onPointerMove={(event) => {
        const held = drag.current
        if (!held) return
        held.to = Math.max(least, Math.round(held.from + (event.clientX - held.x) * held.way))
        move(held.to)
      }}
      onPointerUp={() => drop(true)}
      onPointerCancel={() => drop(false)}
      onDoubleClick={reset}
      onKeyDown={key}
      // (Under the hand it is only thicker: blue is the focus alone.)
      className={`absolute inset-y-0 end-0 w-3 cursor-col-resize touch-none outline-none select-none after:absolute after:inset-y-2.5 after:end-0 after:w-px after:rounded-full after:bg-current/15 after:transition-[background-color,width] after:duration-150 hover:after:w-0.5 focus-visible:after:w-0.5 focus-visible:after:bg-[#3291FF] forced-colors:focus-visible:after:bg-[Highlight] active:after:w-0.5 pointer-coarse:w-6 ${className}`}
    />
  )
}

// ── The table ───────────────────────────────────────────────────────────────

/** In a card table (`stack`) the header stays, as a line of what the rows can be sorted by. */
const STRIP = {
  header: '@max-[520px]/table:not-sr-only! @max-[520px]/table:block!',
  row: '@max-[520px]/table:flex! @max-[520px]/table:flex-wrap @max-[520px]/table:items-center @max-[520px]/table:gap-x-3 @max-[520px]/table:border-0! @max-[520px]/table:bg-transparent! @max-[520px]/table:pt-0!',
  head: '@max-[520px]/table:not-data-sortable:hidden @max-[520px]/table:static! @max-[520px]/table:block @max-[520px]/table:h-auto! @max-[520px]/table:border-0! @max-[520px]/table:p-0!',
}

/** The page that shows, or a row per line of skeleton: at most this many. */
const SKELETONS = 10

export function GlassDataTable<Row>({
  columns,
  data,
  rowId,
  sort: givenSort,
  defaultSort,
  onSortChange,
  filterable = false,
  filter: givenFilter,
  defaultFilter = '',
  onFilterChange,
  hiddenColumns,
  defaultHiddenColumns,
  onHiddenColumnsChange,
  selectable = false,
  selected: givenSelected,
  defaultSelected,
  onSelectedChange,
  selectionActions,
  pageSize,
  page: givenPage,
  defaultPage = 1,
  onPageChange,
  detail,
  resizable = false,
  onColumnResize,
  loading = false,
  empty,
  manual = false,
  total: givenTotal,
  toolbar,
  labels: ownLabels,
  locale: ownLocale,
  className = '',
  ref,
  ...rest
}: GlassDataTableProps<Row>) {
  const [sort, setSort] = useValue(givenSort, defaultSort ?? NONE_SORTED, onSortChange)
  const [filter, setFilter] = useValue(givenFilter, defaultFilter, onFilterChange)
  const [hidden, setHidden] = useValue(hiddenColumns, defaultHiddenColumns ?? NONE, onHiddenColumnsChange)
  const [selected, setSelected] = useValue(givenSelected, defaultSelected ?? NONE, onSelectedChange)
  const [page, setPage] = useValue(givenPage, defaultPage, onPageChange)
  const [opened, setOpened] = useState<string[]>(NONE)
  const labels = useMemo(() => ({ ...LABELS, ...ownLabels }), [ownLabels])
  const shown = useMemo(() => (hidden.length ? columns.filter((column) => !hidden.includes(idOf(column))) : columns), [columns, hidden])

  // ── The rows that show ──
  const nameOf = useRef(rowId)
  nameOf.current = rowId
  const all = useMemo<Item<Row>[]>(() => data.map((row, i) => ({ row, id: nameOf.current ? nameOf.current(row, i) : String((row as { id?: unknown }).id ?? i) })), [data])
  // (Typing goes first, the rows after it.)
  const asked = useDeferredValue(filter).trim()
  const found = useMemo(() => {
    const words = manual || !asked ? [] : asked.split(/\s+/)
    if (!words.length) return all
    return all.filter(({ row }) => {
      const text = shown.map((column) => textOf(valueOf(column, row))).join('\n')
      return words.every((word) => matchRanges(text, word, 'contains').length)
    })
  }, [all, shown, asked, manual])
  const locale = usePageLocale(ownLocale)
  const inOrder = useMemo(() => (manual ? found : sorted(found, sort, columns, locale)), [found, sort, columns, locale, manual])
  const total = manual ? (givenTotal ?? data.length) : inOrder.length
  const pages = pageSize ? Math.max(1, Math.ceil(total / pageSize)) : 1
  const at = Math.min(Math.max(1, page), pages)
  const first = pageSize ? (at - 1) * pageSize : 0
  const rows = useMemo(() => (manual || !pageSize ? inOrder : inOrder.slice(first, first + pageSize)), [manual, pageSize, inOrder, first])
  const order = useMemo(() => rows.map(({ id }) => id), [rows])

  // ── What was chosen, and is still there ──
  const known = useMemo(() => new Set(all.map(({ id }) => id)), [all])
  const chosen = useMemo(() => (manual ? selected : selected.filter((id) => known.has(id))), [manual, selected, known])
  const isChosen = useMemo(() => new Set(chosen), [chosen])
  const here = order.filter((id) => isChosen.has(id)).length

  // (The next tick goes on from what was asked for: a list of yours may come late.)
  const [, hold, held] = useHeld(givenSelected && JSON.stringify(givenSelected), '[]')
  const picked = () => (givenSelected ? (JSON.parse(held.current) as string[]).filter((id) => manual || known.has(id)) : chosen)
  const pick = (next: string[]) => {
    if (givenSelected) hold(JSON.stringify(next))
    setSelected(next)
  }
  const latest = useRef({ picked, order, pick })
  latest.current = { picked, order, pick }
  const last = useRef<string | null>(null)
  // (Firefox does not say of a press from the keyboard that Shift was down.)
  const shift = useRef(false)
  const withShift = (press: Event) => press instanceof globalThis.MouseEvent && (press.shiftKey || (!press.detail && shift.current))
  const [act] = useState<Act>(() => ({
    select(id, on, press) {
      const { picked, order, pick } = latest.current
      const chosen = picked()
      const [a, b] = [order.indexOf(withShift(press) && last.current !== null ? last.current : id), order.indexOf(id)]
      const taken = a < 0 ? [id] : order.slice(Math.min(a, b), Math.max(a, b) + 1)
      last.current = id
      pick(on ? [...new Set([...chosen, ...taken])] : chosen.filter((one) => !taken.includes(one)))
    },
    open(id) {
      setOpened((before) => (before.includes(id) ? before.filter((one) => one !== id) : [...before, id]))
    },
  }))
  const selectAll = (on: boolean) => {
    last.current = null
    pick(on ? [...new Set([...picked(), ...order])] : picked().filter((id) => !order.includes(id)))
  }

  /** None, up, down, none. With Shift the others stay, and this one comes after them. */
  const sortBy = (id: string, more: boolean) => {
    const now = sort.find((one) => one.id === id)
    const next = !now ? { id, desc: false } : now.desc ? null : { id, desc: true }
    if (more) setSort(now ? sort.flatMap((one) => (one.id !== id ? one : (next ?? []))) : [...sort, { id, desc: false }])
    else setSort(next ? [next] : [])
    if (at !== 1) setPage(1)
  }
  const look = (text: string) => {
    setFilter(text)
    if (at !== 1) setPage(1)
  }

  // ── Widths ──
  const table = useRef<HTMLTableElement>(null)
  useImperativeHandle(ref, () => table.current!, [])
  const [widths, setWidths] = useState<Widths | null>(null)
  const natural = useRef<Widths>({})
  const widthOf = (column: GlassDataTableColumn<Row>) => widths?.[idOf(column)] ?? column.width ?? 140
  /** From the first touch of an edge every column has the width it is seen with, and only the last one gives way. */
  const freeze = () => {
    const heads = table.current?.tHead?.rows[0].cells
    if (!widths && heads) setWidths((natural.current = Object.fromEntries(shown.map((column, i) => [idOf(column), heads[i].getBoundingClientRect().width]))))
  }
  const sum = shown.reduce((all, column) => all + widthOf(column), 0)
  const resize = (i: number, width: number) => {
    const el = table.current
    const cols = el?.querySelectorAll('col')
    if (!el || !cols?.[i]) return
    cols[i].style.width = `${width}px`
    el.style.setProperty('--glass-table-min', `${sum - widthOf(shown[i]) + width}px`)
  }
  const resized = (column: GlassDataTableColumn<Row>, width: number) => {
    setWidths((before) => ({ ...before, [idOf(column)]: width }))
    onColumnResize?.(idOf(column), width)
  }
  const cut = resizable && !!widths

  // ── The parts ──
  const body = useRef<HTMLTableSectionElement>(null)
  // Another page is read from its top.
  useLayoutEffect(() => {
    boxOf(body.current)?.scrollTo({ top: 0 })
  }, [at])
  const every = useRef<HTMLInputElement>(null)
  const hideable = columns.filter((column) => column.hideable)
  const paged = !!pageSize && (manual ? total : all.length) > pageSize
  const waits = loading && !rows.length

  // (The button goes as it is pressed: the focus is the field's then.)
  const field = useRef<HTMLInputElement>(null)
  const clearFilter = (
    <GlassEmptyStateAction
      variant="quiet"
      onClick={() => {
        look('')
        field.current?.focus()
      }}
    >
      {labels.clearFilter}
    </GlassEmptyStateAction>
  )
  const nothing = asked ? <GlassEmptyState size="sm" kind="search" title={labels.noMatch(asked)} actions={clearFilter} /> : (empty ?? <GlassEmptyState size="sm" title={labels.empty} />)

  return (
    <div className={`@container/data flex min-w-0 flex-col ${INK} ${fills(className)} ${className}`}>
      <div className="grid min-h-0 flex-1 grid-cols-[auto_minmax(0,1fr)] grid-rows-[auto_minmax(0,1fr)_auto_auto]">
        {(filterable || toolbar || hideable.length > 0) && (
          <div className="col-span-full row-start-1 mb-3 flex flex-wrap items-center gap-2">
            {/* (Where the rest leaves it less than one can write in, the field has a line of its own.) */}
            {filterable && (
              <div className="me-auto min-w-0 flex-[1_1_10rem]">
                <GlassInput
                  ref={field}
                  value={filter}
                  onValueChange={look}
                  // (The rows are found already: Enter does not send a form around the table.)
                  onKeyDown={(event) => event.key === 'Enter' && event.preventDefault()}
                  start={<Glyph name="search" />}
                  placeholder={labels.filter}
                  aria-label={labels.filter}
                  autoComplete="off"
                  spellCheck={false}
                  enterKeyHint="search"
                  clearLabel={labels.clearFilter}
                  className="w-full max-w-72 @max-[520px]/data:max-w-none"
                />
              </div>
            )}
            {toolbar}
            {hideable.length > 0 && (
              <GlassMenu>
                <GlassMenuTrigger className={`h-10! px-4! text-sm! ${filterable ? '' : 'ms-auto'}`}>
                  <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                    <path d="M7 4h10a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3zm2.5 0v16m5-16v16" />
                  </svg>
                  {labels.columns}
                </GlassMenuTrigger>
                <GlassMenuContent align="end">
                  {hideable.map((column) => {
                    const id = idOf(column)
                    const shows = !hidden.includes(id)
                    return (
                      <GlassMenuCheckboxItem key={id} value={id} checked={shows} disabled={shows && shown.length === 1} onCheckedChange={(on) => setHidden(on ? hidden.filter((one) => one !== id) : [...hidden, id])}>
                        {column.header}
                      </GlassMenuCheckboxItem>
                    )
                  })}
                </GlassMenuContent>
              </GlassMenu>
            )}
          </div>
        )}

        <div onKeyDownCapture={(event) => (shift.current = event.shiftKey)} className="col-span-full row-start-2 flex min-h-0 min-w-0 flex-col">
          <GlassTable
            ref={table}
            aria-busy={loading || undefined}
            {...rest}
            style={cut ? ({ ...rest.style, tableLayout: 'fixed', '--glass-table-min': `${sum}px` } as CSSProperties) : rest.style}
            className={`min-h-0 ${cut ? '@min-[520px]/table:[&>*>*>*>*>table]:min-w-(--glass-table-min)' : ''}`}
          >
            {(cut || shown.some((column) => column.width)) && (
              <colgroup>
                {shown.map((column, i) => (
                  <col key={idOf(column)} style={{ width: cut ? (i === shown.length - 1 ? undefined : widthOf(column)) : column.width }} />
                ))}
              </colgroup>
            )}
            <GlassTableHeader className={rest.stack ? STRIP.header : ''}>
              <GlassTableRow className={rest.stack ? STRIP.row : ''}>
                {shown.map((column, i) => {
                  const id = idOf(column)
                  const place = sort.findIndex((one) => one.id === id)
                  const by = sort[place]
                  const end = column.align === 'end'
                  const sorts = !!column.sortable
                  return (
                    <GlassTableHead
                      key={id}
                      numeric={end}
                      // (One column at a time says it: the first the rows are sorted by.)
                      aria-sort={!place ? (by.desc ? 'descending' : 'ascending') : undefined}
                      // (What a cell is read out under is the column's name, without the controls beside it.)
                      aria-label={(!i && selectable) || resizable ? column.header : undefined}
                      data-sortable={sorts || (!i && selectable) ? '' : undefined}
                      className={`${rest.stickyHeader ? '' : 'relative'} ${column.align === 'center' ? 'text-center' : ''} ${sorts ? 'border-current/15! text-inherit!' : ''} ${rest.stack ? STRIP.head : ''}`}
                    >
                      <span className={`flex items-center gap-3 ${end ? 'justify-end' : column.align === 'center' ? 'justify-center' : ''}`}>
                        {!i && selectable && (
                          <CheckboxPlain ref={every} checked={!!order.length && here === order.length} mixed={here > 0 && here < order.length} disabled={!order.length} aria-label={labels.selectAll} onChange={() => selectAll(here < order.length)} />
                        )}
                        {!i && detail && <span className={`-mx-1.5 w-7 shrink-0 ${rest.stack ? '@max-[520px]/table:hidden' : ''}`} />}
                        {sorts ? (
                          // (A bare button changes its opacity and its scale alone, which the main thread does not draw: the rows slide on the compositor.)
                          <GlassSoftButton
                            size="sm"
                            variant="bare"
                            onMouseDown={noText}
                            onClick={(event) => sortBy(id, withShift(event.nativeEvent))}
                            className={`group/sort -mx-2.5 min-w-0 shrink! focus-visible:-outline-offset-2! ${end ? `flex-row-reverse ${rest.stack ? '@max-[520px]/table:flex-row' : ''}` : ''} ${by ? 'opacity-100!' : ''}`}
                          >
                            <span className="truncate">{column.header}</span>
                            <span aria-hidden className="relative flex shrink-0 items-center">
                              <Glyph
                                name="arrow-up"
                                className={`size-3.5 transition-[rotate,opacity] duration-200 ease-[cubic-bezier(0.2,0.8,0.2,1)] motion-reduce:transition-none ${by ? '' : 'opacity-0 group-hover/sort:opacity-40 group-focus-visible/sort:opacity-40'} ${by?.desc ? 'rotate-180' : ''}`}
                              />
                              {sort.length > 1 && by && <span className={`absolute -mx-0.5 text-[10px] leading-3.5 font-semibold tabular-nums ${end ? 'end-full' : 'start-full'}`}>{place + 1}</span>}
                            </span>
                          </GlassSoftButton>
                        ) : (
                          <span className="truncate">{column.header}</span>
                        )}
                      </span>
                      {resizable && i < shown.length - 1 && (
                        <Edge
                          className={rest.stack ? '@max-[520px]/table:hidden' : ''}
                          label={`${labels.resize} ${column.header}`}
                          width={widthOf(column)}
                          least={NARROWEST + (i ? 0 : (selectable ? TAKES.box : 0) + (detail ? TAKES.button : 0))}
                          begin={freeze}
                          move={(width) => resize(i, width)}
                          end={(width) => resized(column, width)}
                          reset={() => resized(column, column.width ?? natural.current[id] ?? widthOf(column))}
                        />
                      )}
                    </GlassTableHead>
                  )
                })}
              </GlassTableRow>
            </GlassTableHeader>
            <Moves body={body} order={order} filter={asked} fades={!rest.stickyColumn}>
              {/* (Under an opacity the frost of a column that stays has nothing to blur: there the words step back by their colour.) */}
              <GlassTableBody ref={body} className={`transition-opacity duration-150 ${loading && rows.length ? (rest.stickyColumn ? 'text-current/60' : 'opacity-60') : ''}`}>
                {waits
                  ? Array.from({ length: Math.min(SKELETONS, pageSize ?? SKELETONS / 2) }, (_, i) => (
                      <GlassTableRow key={i} className={rest.stack ? CARD.nothing : PLAIN}>
                        {shown.map((column, k) => (
                          <GlassTableCell key={idOf(column)} label={k ? column.header : undefined}>
                            {/* (The first begins where a row's words will: past the room of its box and its chevron.) */}
                            <div style={k ? undefined : { paddingInlineStart: (selectable ? TAKES.box : 0) + (detail ? TAKES.button : 0) }}>
                              <GlassSkeleton label={i || k ? '' : labels.loading} className={`${k ? (column.align === 'end' ? 'ms-auto w-12' : 'w-20') : ['w-32', 'w-24', 'w-28'][i % 3]} max-w-full`} />
                            </div>
                          </GlassTableCell>
                        ))}
                      </GlassTableRow>
                    ))
                  : rows.map(({ row, id }) => (
                      <DataRowMemo key={id} row={row} id={id} columns={shown} selectable={selectable} selected={isChosen.has(id)} detail={detail} open={opened.includes(id)} cut={cut} stack={!!rest.stack} labels={labels} act={act} />
                    ))}
                {!waits && !rows.length && (
                  <GlassTableRow className={rest.stack ? CARD.nothing : PLAIN}>
                    <GlassTableCell colSpan={shown.length} className={`${WHOLE} ${rest.stack ? CARD.whole : ''}`}>
                      <div className={IN_SIGHT}>{nothing}</div>
                    </GlassTableCell>
                  </GlassTableRow>
                )}
              </GlassTableBody>
            </Moves>
          </GlassTable>
        </div>

        {(paged || selectable || (waits && !!pageSize)) && (
          <div className={`col-start-1 row-start-3 mt-3 flex min-h-10 items-center ps-1 pe-4 text-sm whitespace-nowrap tabular-nums transition-opacity duration-150 ${selectable ? '@max-[520px]/data:col-span-full @max-[520px]/data:justify-center' : ''} ${QUIET} ${chosen.length && selectable ? 'opacity-0' : ''}`}>
            {waits ? '' : labels.summary(total ? first + 1 : 0, manual ? first + rows.length : Math.min(first + (pageSize ?? total), total), total)}
          </div>
        )}
        {selectable && (
          <Bar on={chosen.length > 0} back={every}>
            <GlassButtonGroup aria-label={labels.selected(chosen.length)}>
              <GlassButtonGroupText className="tabular-nums">
                <Chosen count={chosen.length} words={labels.selected(chosen.length)} />
              </GlassButtonGroupText>
              <GlassButtonGroupSeparator />
              {selectionActions?.(chosen, () => pick([]))}
              <GlassButtonGroupItem aria-label={labels.clearSelection} className="w-8 px-0!" onClick={() => pick([])}>
                <Glyph name="close" />
              </GlassButtonGroupItem>
            </GlassButtonGroup>
          </Bar>
        )}
        {paged && (
          <GlassPagination
            total={total}
            pageSize={pageSize}
            page={at}
            onPageChange={(next) => setPage(next)}
            aria-label={labels.pages}
            pageLabel={labels.page}
            summary={labels.pageOf}
            previousLabel={labels.previous}
            nextLabel={labels.next}
            className={`col-start-2 row-start-3 mt-3 justify-end ${selectable ? '@max-[520px]/data:col-span-full @max-[520px]/data:col-start-1 @max-[520px]/data:row-start-4 @max-[520px]/data:justify-center' : ''}`}
          />
        )}
        {/* What changed, for those who cannot see it: how many are chosen, how many the filter leaves. */}
        <span role="status" className="sr-only fixed!">
          {chosen.length && selectable ? labels.selected(chosen.length) : asked && !waits ? (total ? labels.summary(first + 1, Math.min(first + (pageSize ?? total), total), total) : '') : ''}
        </span>
      </div>
    </div>
  )
}

const NONE: string[] = []
const NONE_SORTED: GlassDataTableSort[] = []

/** `3 selected`, its number on GlassCounter's drums, in whatever words of yours it stands. */
function Chosen({ count, words }: { count: number; words: string }) {
  const [before, figure, after] = words.split(/(\d+)/)
  if (!figure || +figure !== count) return words
  return (
    <span>
      {before}
      <GlassCounter value={count} text={figure} follow />
      {after}
    </span>
  )
}

/**
 * What can be done with the chosen rows. Its place is under the table, where the count of the rows
 * was; as long as that is out of sight below, it stands at the foot of the window, over the rows. It
 * comes and goes as a tooltip does, and hands the focus back when it goes with it.
 */
function Bar({ on, back, children }: { on: boolean; back: RefObject<HTMLInputElement | null>; children: ReactNode }) {
  const el = useRef<HTMLDivElement>(null)
  const { there, folded } = useFold(el, on)
  // (On its way out it says what it said.)
  const said = useRef(children)
  if (on) said.current = children
  // (An action that asks first: the focus went from the bar into its dialog.)
  const lent = useRef(false)
  useLayoutEffect(() => {
    if (on) return
    const hand = () => {
      // (With no rows left there is nothing to choose: the table itself has it then.)
      const to = back.current?.disabled ? back.current.closest('table') : back.current
      if (to instanceof HTMLTableElement) to.tabIndex = -1
      to?.focus({ preventScroll: true })
    }
    if (el.current?.contains(document.activeElement)) return hand()
    const inDialog = () => !!document.activeElement?.closest('[role="dialog"],[role="alertdialog"]')
    if (!lent.current || !inDialog()) return
    lent.current = false
    // The dialog gives it back to a button that is gone by then, so to whatever comes after it.
    const end = () => {
      clearTimeout(late)
      document.removeEventListener('focusin', given)
      document.removeEventListener('pointerdown', end, true)
    }
    const given = () => {
      if (inDialog()) return
      end()
      hand()
    }
    const late = setTimeout(() => {
      end()
      if (document.activeElement === document.body) hand()
    }, 1000)
    document.addEventListener('focusin', given)
    document.addEventListener('pointerdown', end, true)
    return end
  }, [on, back])
  if (!there) return null
  return (
    // (Nothing under its place is out of reach but by the bar itself.)
    <div className="pointer-events-none sticky bottom-4 z-10 col-start-1 row-start-2 row-end-4 mt-3 self-end justify-self-start @max-[520px]/data:col-span-full @max-[520px]/data:justify-self-center">
      <div ref={el} onFocus={() => void (lent.current = true)} onBlur={(event) => void (lent.current = !event.relatedTarget?.closest('table'))} inert={!on} data-starting-style={folded && on ? '' : undefined} data-ending-style={folded && !on ? '' : undefined} className={`pointer-events-auto w-max [--transform-origin:50%_100%] ${POP}`}>
        {said.current}
      </div>
    </div>
  )
}

export default GlassDataTable

'use client'

// GlassTable — figures in rows and columns, on one pane of glass (GlassPanel). The rows are read, so
// they hold no glass of their own; a header or a first column that stays is frosted while rows are under it.
//
//   <GlassTable stickyHeader className="max-h-96">
//     <GlassTableCaption>Paid in December</GlassTableCaption>
//     <GlassTableHeader>
//       <GlassTableRow><GlassTableHead>Order</GlassTableHead><GlassTableHead numeric>Total</GlassTableHead></GlassTableRow>
//     </GlassTableHeader>
//     <GlassTableBody>
//       <GlassTableRow><GlassTableCell>4118</GlassTableCell><GlassTableCell numeric>$84.00</GlassTableCell></GlassTableRow>
//     </GlassTableBody>
//     <GlassTableFooter>
//       <GlassTableRow><GlassTableCell>Total</GlassTableCell><GlassTableCell numeric>$84.00</GlassTableCell></GlassTableRow>
//     </GlassTableFooter>
//   </GlassTable>
//
// The parts are the table's own elements, so it is read out as a table, copied and printed as one.
// `numeric` puts figures at the end of their column, digit under digit. A table wider than its place
// scrolls sideways and fades out where there is more; `stickyColumn` keeps the first column there, with
// a hairline at its edge once something is under it. `stack` makes every row a card on the pane in a place
// narrower than 520 px: each cell stands on a line of its own beside its `label`.
// `stickyHeader` holds inside the table's own box, so give that a height (`max-h-96`).
//
// One that sorts, filters and turns its pages is a GlassDataTable, which is made of these parts.
// One canvas for the whole table, however many rows, and no packages: what stays has a frost of CSS.
// Without WebGL2, in another glass, or taller than a few screens, the pane is GlassPanel's plainer look.
// COPY VERBATIM. MIT — https://github.com/bilalgursen/liquid-glass

import { createContext, useContext, useId, useLayoutEffect, useMemo, useRef, useState, type ComponentProps } from 'react'

import { GlassPanel } from './glass-panel'

export type GlassTableDensity = 'compact' | 'default' | 'relaxed'

export type GlassTableProps = {
  /** How tall a row is: `compact` 36, `default` 44, `relaxed` 52 px. A row with more in it is as tall as that. Default `default`. */
  density?: GlassTableDensity
  /** `panel`: on a GlassPanel of its own. `bare`: with nothing under it and in the colour of the text around it, for a card or a panel of yours. Default `panel`. */
  variant?: 'panel' | 'bare'
  /** The header stays at the top of the table's box while the rows go by under it, as frosted glass. Give the box a height (`max-h-96`). Default false. */
  stickyHeader?: boolean
  /** The first column stays at its side while the others go by under it. Default false. */
  stickyColumn?: boolean
  /** In a place narrower than 520 px every row is a card on the pane, each cell on a line beside its `label`, and the header is only read out. Default false. */
  stack?: boolean
  /** On the table's box: its width (that of its place by default), its height, its corners (`rounded-*`; by default 20 px, and those of what is around it when `bare`). */
  className?: string
} & Omit<ComponentProps<'table'>, 'className'>

export type GlassTableRowProps = {
  /** It is chosen: a soft fill, and a screen reader says so. */
  selected?: boolean
} & ComponentProps<'tr'>

export type GlassTableHeadProps = {
  /** Over a column of figures: at its end, as they are. Default false. */
  numeric?: boolean
} & ComponentProps<'th'>

export type GlassTableCellProps = {
  /** A figure: at the end of the column, its digits as wide as each other. Default false. */
  numeric?: boolean
  /** The name of its column, which stands beside it where `stack` has made the row a card. */
  label?: string
} & ComponentProps<'td'>

/**
 * A row's height, and the room over and under what is in it: a control of 28, 32 or 40 px fits
 * without making the row taller (the hairline is the last px), and text alone has more (`words`).
 */
const DENSITY: Record<GlassTableDensity, { row: string; room: string; words: string }> = {
  compact: { row: 'h-9', room: 'py-[3px]', words: 'py-1.5' },
  default: { row: 'h-11', room: 'py-[5px]', words: 'py-2.5' },
  relaxed: { row: 'h-13', room: 'py-[5px]', words: 'py-3.5' },
}

/** The panel's own edge ends the last row. */
const LAST = '[:last-child>:last-child>&]:border-b-0 [:last-child>:last-child>&]:[--glass-table-line:0px] [:last-child>:last-child>&]:[--glass-table-past:0px]'

/** How wide the fade is at a side that has more to show (px). It opens with the first px of the scroll. */
const FADE = 32

/**
 * The ground of what stays while something goes by under it: GlassPanel's own frost in the colour the panel has
 * on a quiet page, light or dark as the glass around it is, so that no second box shows on it. (Blur alone: the pane has given its
 * colours their strength already, and a frost is not cut by the round corners of what is around it.) Where there is no glass yet, the panel's CSS frost hides from it what lies behind, and
 * it covers more. `--glass-table-ground` is a colour of yours for a `bare` table.
 */
const FROST =
  '[--ground:#f7f7f9] dark:[--ground:#08090a] [[data-glass-tone=light]_&]:[--ground:#f7f7f9] [[data-glass-tone=dark]_&]:[--ground:#08090a] [--cover:90%] in-data-[glass-ready]:[--cover:60%] bg-[color-mix(in_srgb,var(--glass-table-ground,var(--ground))_var(--cover),transparent)] backdrop-blur-[10.25px]'

/**
 * The first cell of a row while it stays. Its frost lies under its words and is there only once others are
 * under it, with a hairline at its edge, drawn in it too (a border would break the rows' lines at rest). (One for each cell and not one for the column: a row that slides or
 * folds takes its own along.) It covers the row's hairline (`--glass-table-line`, 0 in the last row) and all
 * but 40% of its wash, so both lie on it again: gradient-ok, flat colours. It reaches 16 px past the cell and
 * is cut back to it, because a frost is thin at its own edges and what is under it shows there; not down from the last
 * row (`--glass-table-past`), which would make the box scroll.
 */
const PINNED =
  'first:sticky first:start-0 first:z-2 first:after:pointer-events-none first:after:absolute first:after:-inset-4 first:after:bottom-[calc(-1*var(--glass-table-past,16px)-var(--glass-table-line,1px))] first:after:[clip-path:inset(16px_16px_var(--glass-table-past,16px))] first:after:-z-1 first:after:invisible first:in-data-[glass-table-side]:after:visible first:after:opacity-0 first:in-data-[glass-table-side]:after:opacity-100 first:after:transition-[opacity,visibility] first:after:duration-150 first:after:[background-image:linear-gradient(0deg,color-mix(in_srgb,currentColor_var(--glass-table-edge,15%),transparent)_0_100%),linear-gradient(0deg,color-mix(in_srgb,currentColor_var(--glass-table-edge,15%),transparent)_0_100%),linear-gradient(0deg,color-mix(in_srgb,var(--glass-table-wash)_60%,transparent)_0_100%)] first:after:[background-size:1px_100%,100%_var(--glass-table-line,1px),auto] first:after:[background-position:calc(100%-16px)_0,0_calc(100%-var(--glass-table-past,16px)),0_0] rtl:first:after:[background-position:16px_0,0_calc(100%-var(--glass-table-past,16px)),0_0] first:after:bg-no-repeat first:after:[--ground:#f7f7f9] dark:first:after:[--ground:#08090a] [[data-glass-tone=light]_&]:first:after:[--ground:#f7f7f9] [[data-glass-tone=dark]_&]:first:after:[--ground:#08090a] first:after:[--cover:90%] first:in-data-[glass-ready]:after:[--cover:60%] first:after:bg-[color-mix(in_srgb,var(--glass-table-ground,var(--ground))_var(--cover),transparent)] first:after:backdrop-blur-[10.25px]'

/** (Glass near the table does not picture that cell: its picture would show it past the table's edge too, once it has scrolled out there.) */
const unseen = (cell: HTMLTableCellElement | null) => {
  if (cell?.cellIndex === 0) cell.setAttribute('data-glass-skip', '')
}

// ── A row as a card ─────────────────────────────────────────────────────────
// (On the one pane, in quiet fills whose corners run inside its own. The elements are no longer laid out as
// a table there, so their roles are written out.)

const STACK = {
  room: '@max-[520px]/table:w-full @max-[520px]/table:grid-cols-[minmax(0,1fr)] @max-[520px]/table:p-2',
  block: '@max-[520px]/table:block',
  header: '@max-[520px]/table:sr-only',
  section: '@max-[520px]/table:flex @max-[520px]/table:flex-col @max-[520px]/table:gap-2 @max-[520px]/table:[:is(tbody,tfoot)+&]:mt-2',
  row: '@max-[520px]/table:block @max-[520px]/table:rounded-[12px] @max-[520px]/table:px-3 @max-[520px]/table:py-1.5 @max-[520px]/table:not-data-selected:[--glass-table-wash:color-mix(in_srgb,currentColor_5%,transparent)]',
  cell: '@max-[520px]/table:after:hidden! @max-[520px]/table:static! @max-[520px]/table:flex @max-[520px]/table:h-auto @max-[520px]/table:min-h-9 @max-[520px]/table:items-center @max-[520px]/table:gap-4 @max-[520px]/table:px-0! @max-[520px]/table:py-1.5! @max-[520px]/table:whitespace-normal @max-[520px]/table:wrap-anywhere @max-[520px]/table:first:font-semibold @max-[520px]/table:last:border-b-0 @max-[520px]/table:not-last:border-b!',
  // (The label is drawn by CSS: beside the value for the eye, and before it for a screen reader.)
  label: '@max-[520px]/table:justify-between @max-[520px]/table:text-end! @max-[520px]/table:before:shrink-0 @max-[520px]/table:before:text-start @max-[520px]/table:before:text-[13px] @max-[520px]/table:before:font-normal @max-[520px]/table:before:whitespace-nowrap @max-[520px]/table:before:text-current/70 @max-[520px]/table:before:content-[attr(data-label)]',
}

/** Words that step back, in a colour and not by an opacity, which would dim a control among them too. */
const QUIET_WORDS = 'text-current/70'

/** The frost over a side with more to show: 32 px of it, and 16 out of sight. */
const SIDE = `pointer-events-none absolute -inset-y-4 z-7 w-12 opacity-0 ${FROST}`

type Shape = { density: GlassTableDensity; stickyHeader: boolean; stickyColumn: boolean; stack: boolean; caption: string }
const Table = createContext<Shape>({ density: 'default', stickyHeader: false, stickyColumn: false, stack: false, caption: '' })

export function GlassTable({ density = 'default', variant = 'panel', stickyHeader = false, stickyColumn = false, stack = false, className = '', children, ...rest }: GlassTableProps) {
  const fade = useRef<HTMLDivElement>(null)
  const box = useRef<HTMLDivElement>(null)
  const frost = useRef<HTMLSpanElement>(null)
  const starts = useRef<HTMLSpanElement>(null)
  const ends = useRef<HTMLSpanElement>(null)
  const caption = useId()
  const shape = useMemo(() => ({ density, stickyHeader, stickyColumn, stack, caption }), [density, stickyHeader, stickyColumn, stack, caption])
  // What scrolls is reached with the keyboard, and has the table's name.
  const [scrolls, setScrolls] = useState(false)
  const [named, setNamed] = useState('')

  const stays = stickyHeader || stickyColumn
  useLayoutEffect(() => {
    const el = box.current
    const around = fade.current
    const table = el?.querySelector('table')
    if (!el || !around || !table) return
    let far = 0
    let way = 1
    let bars = [0, 0]
    let mask = ''
    let side = false
    const onScroll = () => {
      const from = Math.min(far, Math.max(0, el.scrollLeft * way))
      if (frost.current) (frost.current.firstElementChild as HTMLElement).style.opacity = el.scrollTop > (table.tHead?.offsetTop ?? 0) ? '1' : '0'
      // (Every first cell looks for it, so it is written only as it turns.)
      const now = stickyColumn && from > 0
      if (now !== side) el.toggleAttribute('data-glass-table-side', (side = now))
      // (gradient-ok: a mask, in px. A scrollbar that takes room of its own is left out of it.)
      const start = stickyColumn ? 0 : Math.min(FADE, from)
      const end = Math.min(FADE, far - from)
      // (A frost in a mask finds nothing behind it: where something stays, the sides go out of focus under one of their own.)
      if (starts.current) starts.current.style.opacity = `${start / FADE}`
      if (ends.current) ends.current.style.opacity = `${end / FADE}`
      const [left, right] = way > 0 ? [start, end] : [end, start]
      const at = el.offsetWidth - bars[1]
      const next = stays || left + right < 1 ? '' : `linear-gradient(to right, #000 ${bars[0]}px, transparent ${bars[0]}px, #000 ${bars[0] + left}px, #000 ${at - right}px, transparent ${at}px, #000 ${at}px)`
      if (next !== mask) around.style.maskImage = mask = next
    }
    const measure = () => {
      way = getComputedStyle(el).direction === 'rtl' ? -1 : 1
      // (A px of it is only a width that was rounded.)
      far = el.scrollWidth - el.clientWidth
      if (far < 2) far = 0
      bars = [el.clientLeft, el.offsetWidth - el.clientWidth - el.clientLeft]
      const [before, after] = way > 0 ? bars : [bars[1], bars[0]]
      if (starts.current) starts.current.style.insetInlineStart = `${before}px`
      if (ends.current) ends.current.style.insetInlineEnd = `${after}px`
      if (frost.current) frost.current.style.height = `${table.tHead?.offsetHeight ?? 0}px`
      setScrolls(far > 0 || el.scrollHeight > el.clientHeight + 1)
      setNamed(table.caption?.id ?? '')
      onScroll()
    }
    const size = new ResizeObserver(measure)
    for (const part of [el, table, table.tHead]) if (part) size.observe(part)
    el.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      size.disconnect()
      el.removeEventListener('scroll', onScroll)
      around.style.maskImage = ''
      el.removeAttribute('data-glass-table-side')
    }
  }, [stays, stickyColumn])

  const has = (what: string) => new RegExp(`(^|\\s)!?${what}-`).test(className)
  const name = rest['aria-labelledby'] ?? (named || undefined)
  const region = scrolls ? { tabIndex: 0, ...(name || rest['aria-label'] ? { role: 'region', 'aria-label': rest['aria-label'], 'aria-labelledby': name } : {}) } : {}
  // (A px of room on the pane, or what stays and what is chosen would cover its rim.)
  const inside = (
    <div ref={fade} className={`relative flex min-h-0 flex-col overflow-clip rounded-[inherit] ${variant === 'panel' ? 'border border-transparent' : ''}`}>
      <div ref={box} {...region} className="relative isolate min-h-0 overflow-auto overscroll-x-contain outline-none">
        {/* (As wide as the table when that is wider than its place, so what stays has the whole of it to stay in.) */}
        <div className={`grid w-fit min-w-full ${stack ? STACK.room : ''}`}>
          <Table.Provider value={shape}>
            <table role={stack ? 'table' : undefined} {...rest} className={`w-full border-separate border-spacing-0 text-start text-sm leading-5 whitespace-nowrap outline-none [grid-area:1/1] ${stack ? STACK.block : ''}`}>
              {children}
            </table>
          </Table.Provider>
          {/* The header's frost, one pane as wide as what is seen of the row: over the rows and under the header's words. */}
          {stickyHeader && (
            <span ref={frost} aria-hidden data-glass-skip="" className={`pointer-events-none sticky start-0 top-0 z-3 w-[100cqi] self-start overflow-clip [grid-area:1/1] ${stack ? '@max-[520px]/table:hidden' : ''}`}>
              <span className={`absolute -inset-4 opacity-0 transition-opacity duration-150 ${FROST}`} />
            </span>
          )}
        </div>
      </div>
      {/* (gradient-ok: masks, of the frost at the two sides.) */}
      {stickyHeader && !stickyColumn && <span ref={starts} aria-hidden data-glass-skip="" className={`${SIDE} -ms-4 start-0 [mask-image:linear-gradient(to_left,transparent,#000_32px)] rtl:[mask-image:linear-gradient(to_right,transparent,#000_32px)]`} />}
      {stays && <span ref={ends} aria-hidden data-glass-skip="" className={`${SIDE} -me-4 end-0 [mask-image:linear-gradient(to_right,transparent,#000_32px)] rtl:[mask-image:linear-gradient(to_left,transparent,#000_32px)]`} />}
    </div>
  )
  const look = 'flex min-h-0 flex-1 flex-col rounded-[inherit] has-[>*>:focus-visible]:outline-2 has-[>*>:focus-visible]:outline-offset-2 has-[>*>:focus-visible]:outline-[#3291FF]'
  return (
    <div className={`@container/table flex min-w-0 flex-col ${has('w') ? '' : 'w-full'} ${has('rounded') ? '' : variant === 'panel' ? 'rounded-[20px]' : 'rounded-[inherit]'} ${className}`}>
      {variant === 'panel' ? <GlassPanel className={look}>{inside}</GlassPanel> : <div className={look}>{inside}</div>}
    </div>
  )
}

/** What the table shows, in a line over it; it is the table's name too. (`caption-bottom` puts it under.) */
export function GlassTableCaption({ children, className = '', ...rest }: ComponentProps<'caption'>) {
  const { stack, caption } = useContext(Table)
  return (
    <caption id={caption} className={`text-start whitespace-normal ${QUIET_WORDS} ${stack ? STACK.block : ''} ${className}`} {...rest}>
      {/* (It stays in sight in a table that scrolls sideways, and is no wider than what is seen of that.) */}
      <span data-glass-skip="" className={`sticky start-0 block w-fit max-w-[100cqi] px-4 pt-3.5 pb-2.5 text-pretty ${stack ? '@max-[520px]/table:px-3 @max-[520px]/table:pt-1.5' : ''}`}>{children}</span>
    </caption>
  )
}

/** The names of the columns: one GlassTableRow of GlassTableHead. */
export function GlassTableHeader({ className = '', ...rest }: ComponentProps<'thead'>) {
  const { stack } = useContext(Table)
  return <thead role={stack ? 'rowgroup' : undefined} className={`${stack ? STACK.header : ''} ${className}`} {...rest} />
}

/** The rows. */
export function GlassTableBody({ className = '', ...rest }: ComponentProps<'tbody'>) {
  const { stack } = useContext(Table)
  return <tbody role={stack ? 'rowgroup' : undefined} className={`${stack ? STACK.section : ''} ${className}`} {...rest} />
}

/** Totals: the last row, a little heavier. */
export function GlassTableFooter({ className = '', ...rest }: ComponentProps<'tfoot'>) {
  const { stack } = useContext(Table)
  return <tfoot role={stack ? 'rowgroup' : undefined} className={`font-semibold ${stack ? STACK.section : ''} ${className}`} {...rest} />
}

export function GlassTableRow({ selected, className = '', ...rest }: GlassTableRowProps) {
  const { stack } = useContext(Table)
  return (
    <tr
      role={stack ? 'row' : undefined}
      aria-selected={selected}
      data-selected={selected ? '' : undefined}
      // (Only the row under the pointer eases into its wash: a hundred that are chosen at once would each be worked out again on every frame.)
      className={`bg-(--glass-table-wash) hover:transition-[background-color] hover:duration-150 [--glass-table-wash:transparent] data-selected:[--glass-table-wash:color-mix(in_srgb,currentColor_10%,transparent)] ${stack ? STACK.row : ''} [tbody>&]:not-data-selected:hover:[--glass-table-wash:color-mix(in_srgb,currentColor_10%,transparent)] [tbody>&]:data-selected:hover:[--glass-table-wash:color-mix(in_srgb,currentColor_15%,transparent)] ${className}`}
      {...rest}
    />
  )
}

/** The name of a column. (`scope="row"` in a row of the body, where the first cell names the row.) */
export function GlassTableHead({ numeric = false, scope = 'col', className = '', ...rest }: GlassTableHeadProps) {
  const { density, stickyHeader, stickyColumn, stack } = useContext(Table)
  const column = scope === 'col'
  // (21% of words at 70% is the hairline of 15% that the rows have.)
  return (
    <th
      ref={stickyColumn && !column ? unseen : undefined}
      role={stack ? (column ? 'columnheader' : 'rowheader') : undefined}
      scope={scope}
      className={`border-b px-3 first:ps-4 last:pe-4 ${DENSITY[density].row} ${column ? `border-current/21 [--glass-table-edge:21%] text-[13px] font-medium ${QUIET_WORDS}` : `border-current/15 font-medium ${DENSITY[density].room} ${LAST}`} ${numeric ? 'text-end tabular-nums' : 'text-start'} ${stickyColumn ? PINNED : ''} ${column && stickyHeader ? 'sticky top-0 z-4 first:z-5' : ''} ${stack && !column ? STACK.cell : ''} ${className}`}
      {...rest}
    />
  )
}

export function GlassTableCell({ numeric = false, label, className = '', ...rest }: GlassTableCellProps) {
  const { density, stickyColumn, stack } = useContext(Table)
  const words = typeof rest.children === 'string' || typeof rest.children === 'number'
  return (
    <td
      ref={stickyColumn ? unseen : undefined}
      role={stack ? 'cell' : undefined}
      data-label={label}
      className={`border-b px-3 first:ps-4 last:pe-4 border-current/15 ${LAST} ${DENSITY[density].row} ${DENSITY[density][words ? 'words' : 'room']} ${numeric ? 'text-end tabular-nums' : ''} ${stickyColumn ? PINNED : ''} ${stack ? `${STACK.cell} ${label ? STACK.label : ''}` : ''} ${className}`}
      {...rest}
    />
  )
}

export default GlassTable

'use client'

// GlassTable — figures in rows and columns, plain and quiet. The rows are read, so they lie on a plain
// panel; only what the rows go under is glass: a header that stays while they scroll is frosted.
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
// a shadow at its edge once something is under it. `stack` makes every row a card in a place narrower
// than 520 px: each cell stands on a line of its own beside its `label`.
// `stickyHeader` holds inside the table's own box, so give that a height (`max-h-96`).
//
// One that sorts, filters and turns its pages is a GlassDataTable, which is made of these parts.
// No glass is drawn (the frost is CSS) and no packages: React alone.
// COPY VERBATIM. MIT — https://github.com/bilalgursen/liquid-glass

import { createContext, useContext, useId, useLayoutEffect, useMemo, useRef, useState, type ComponentProps } from 'react'

import { EDGE, INK, PANEL, QUIET } from './glass-parts'

export type GlassTableDensity = 'compact' | 'default' | 'relaxed'

export type GlassTableProps = {
  /** How tall a row is: `compact` 36, `default` 44, `relaxed` 52 px. A row with more in it is as tall as that. Default `default`. */
  density?: GlassTableDensity
  /** `panel`: on a plain panel of its own. `bare`: with nothing under it and in the colour of the text around it, for a card or a panel of yours. Default `panel`. */
  variant?: 'panel' | 'bare'
  /** The header stays at the top of the table's box while the rows go by under it, as frosted glass. Give the box a height (`max-h-96`). Default false. */
  stickyHeader?: boolean
  /** The first column stays at its side while the others go by under it. Default false. */
  stickyColumn?: boolean
  /** In a place narrower than 520 px every row is a card, each cell on a line beside its `label`, and the header is only read out. Default false. */
  stack?: boolean
  /** On the table's box: its width (that of its place by default), its height, its corners (`rounded-*`; 20 px by default). */
  className?: string
} & Omit<ComponentProps<'table'>, 'className'>

export type GlassTableRowProps = {
  /** It is chosen: a wash of blue, and a screen reader says so. */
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
const LAST = '[:last-child>:last-child>&]:border-b-0'

/** How wide the fade is at a side that has more to show (px). It opens with the first px of the scroll. */
const FADE = 32

/**
 * The first cell of a row while it stays. It hides the others with the panel's colour, or with yours
 * for a `bare` table (`--glass-table-ground`), and only once they are under it, so a `bare` one shows
 * nothing at rest. The row's wash, which that covers, lies on it again.
 */
const PINNED =
  'first:sticky first:start-0 first:z-2 first:transition-[background-color] first:duration-150 first:bg-[color-mix(in_srgb,var(--glass-table-ground,#fff)_calc(var(--glass-table-side)*100%),transparent)] dark:first:bg-[color-mix(in_srgb,var(--glass-table-ground,#1c1d20)_calc(var(--glass-table-side)*100%),transparent)] first:after:pointer-events-none first:after:absolute first:after:inset-0 first:after:-z-1 first:after:bg-(--glass-table-wash) first:after:opacity-(--glass-table-side) first:after:transition-opacity first:after:duration-150'

/** (Glass near the table does not picture that cell: its picture would show it past the table's edge too, once it has scrolled out there.) */
const unseen = (cell: HTMLTableCellElement | null) => {
  if (cell?.cellIndex === 0) cell.setAttribute('data-glass-skip', '')
}

// ── A row as a card ─────────────────────────────────────────────────────────
// (The elements are no longer laid out as a table there, so their roles are written out.)

const STACK = {
  panel: '@max-[520px]/table:rounded-none! @max-[520px]/table:border-0! @max-[520px]/table:bg-transparent!',
  block: '@max-[520px]/table:block',
  header: '@max-[520px]/table:sr-only',
  section: '@max-[520px]/table:flex @max-[520px]/table:flex-col @max-[520px]/table:gap-2 @max-[520px]/table:not-first:mt-2',
  row: '@max-[520px]/table:block @max-[520px]/table:rounded-[20px] @max-[520px]/table:border @max-[520px]/table:px-4 @max-[520px]/table:py-1.5 @max-[520px]/table:border-black/10 @max-[520px]/table:dark:border-white/12',
  cell: '@max-[520px]/table:static! @max-[520px]/table:flex @max-[520px]/table:h-auto @max-[520px]/table:min-h-9 @max-[520px]/table:items-center @max-[520px]/table:gap-4 @max-[520px]/table:px-0! @max-[520px]/table:py-1.5! @max-[520px]/table:whitespace-normal @max-[520px]/table:wrap-anywhere @max-[520px]/table:first:font-semibold @max-[520px]/table:last:border-b-0 @max-[520px]/table:not-last:border-b!',
  // (The label is drawn by CSS: beside the value for the eye, and before it for a screen reader.)
  label: '@max-[520px]/table:justify-between @max-[520px]/table:text-end! @max-[520px]/table:before:shrink-0 @max-[520px]/table:before:text-start @max-[520px]/table:before:text-[13px] @max-[520px]/table:before:font-normal @max-[520px]/table:before:whitespace-nowrap @max-[520px]/table:before:text-current/70 @max-[520px]/table:before:content-[attr(data-label)]',
}

/** Quiet words, a hairline and a card: in the page's colours on the panel, in those of the text around it on a surface of yours. */
const LOOK = {
  panel: { quiet: QUIET, edge: EDGE, card: '@max-[520px]/table:not-data-selected:[--glass-table-wash:#fff]! dark:@max-[520px]/table:not-data-selected:[--glass-table-wash:#1c1d20]! @max-[520px]/table:data-selected:[--glass-table-wash:#e0f1ff] dark:@max-[520px]/table:data-selected:[--glass-table-wash:#173248]' },
  bare: { quiet: 'text-current/70', edge: 'border-current/15', card: '@max-[520px]/table:not-data-selected:[--glass-table-wash:color-mix(in_srgb,currentColor_6%,transparent)]!' },
}

type Shape = { density: GlassTableDensity; variant: 'panel' | 'bare'; stickyHeader: boolean; stickyColumn: boolean; stack: boolean; caption: string }
const Table = createContext<Shape>({ density: 'default', variant: 'panel', stickyHeader: false, stickyColumn: false, stack: false, caption: '' })

export function GlassTable({ density = 'default', variant = 'panel', stickyHeader = false, stickyColumn = false, stack = false, className = '', children, ...rest }: GlassTableProps) {
  const fade = useRef<HTMLDivElement>(null)
  const box = useRef<HTMLDivElement>(null)
  const frost = useRef<HTMLSpanElement>(null)
  const edge = useRef<HTMLSpanElement>(null)
  const caption = useId()
  const shape = useMemo(() => ({ density, variant, stickyHeader, stickyColumn, stack, caption }), [density, variant, stickyHeader, stickyColumn, stack, caption])
  // What scrolls is reached with the keyboard, and has the table's name.
  const [scrolls, setScrolls] = useState(false)
  const [named, setNamed] = useState(false)

  useLayoutEffect(() => {
    const el = box.current
    const around = fade.current
    const table = el?.querySelector('table')
    if (!el || !around || !table) return
    let far = 0
    let way = 1
    let bars = [0, 0]
    let fades = true
    let mask = ''
    let side = ''
    const onScroll = () => {
      const from = Math.min(far, Math.max(0, el.scrollLeft * way))
      if (frost.current) frost.current.style.opacity = el.scrollTop > (table.tHead?.offsetTop ?? 0) ? '1' : '0'
      // (Every cell inherits it, so it is written only as it turns.)
      const now = stickyColumn && from > 0 ? '1' : '0'
      if (now !== side) el.style.setProperty('--glass-table-side', (side = now))
      // (gradient-ok: a mask, in px. A scrollbar that takes room of its own is left out of it.)
      const start = stickyColumn ? 0 : Math.min(FADE, from)
      const end = Math.min(FADE, far - from)
      const [left, right] = way > 0 ? [start, end] : [end, start]
      const at = el.offsetWidth - bars[1]
      const next = !fades || left + right < 1 ? '' : `linear-gradient(to right, #000 ${bars[0]}px, transparent ${bars[0]}px, #000 ${bars[0] + left}px, #000 ${at - right}px, transparent ${at}px, #000 ${at}px)`
      if (next !== mask) around.style.maskImage = mask = next
    }
    const measure = () => {
      way = getComputedStyle(el).direction === 'rtl' ? -1 : 1
      // (A px of it is only a width that was rounded.)
      far = el.scrollWidth - el.clientWidth
      if (far < 2) far = 0
      bars = [el.clientLeft, el.offsetWidth - el.clientWidth - el.clientLeft]
      // (A `bare` table whose ground nobody has told keeps its frost and does without the fade.)
      fades = !stickyHeader || getComputedStyle(around).backgroundColor !== 'rgba(0, 0, 0, 0)'
      if (frost.current) frost.current.style.height = `${table.tHead?.offsetHeight ?? 0}px`
      if (edge.current) Object.assign(edge.current.style, { marginTop: `${table.tHead?.offsetTop ?? 0}px`, width: `${table.rows[0]?.cells[0]?.getBoundingClientRect().width ?? 0}px` })
      setScrolls(far > 0 || el.scrollHeight > el.clientHeight + 1)
      setNamed(!!table.caption)
      onScroll()
    }
    const size = new ResizeObserver(measure)
    for (const part of [el, table, table.tHead]) if (part) size.observe(part)
    el.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      size.disconnect()
      el.removeEventListener('scroll', onScroll)
      around.style.maskImage = ''
    }
  }, [stickyHeader, stickyColumn])

  const has = (what: string) => new RegExp(`(^|\\s)!?${what}-`).test(className)
  const panel = variant === 'panel'
  const name = rest['aria-labelledby'] ?? (named ? caption : undefined)
  const region = scrolls ? { tabIndex: 0, ...(name || rest['aria-label'] ? { role: 'region', 'aria-label': rest['aria-label'], 'aria-labelledby': name } : {}) } : {}
  return (
    <div className={`@container/table flex min-w-0 flex-col ${panel ? INK : ''} ${has('w') ? '' : 'w-full'} ${has('rounded') ? '' : 'rounded-[20px]'} ${className}`}>
      <div
        className={`flex min-h-0 flex-1 flex-col overflow-clip rounded-[inherit] has-[>*>:focus-visible]:outline-2 has-[>*>:focus-visible]:outline-offset-2 has-[>*>:focus-visible]:outline-[#3291FF] ${panel ? PANEL.replace('rounded-[20px] ', '') : ''} ${stack ? STACK.panel : ''}`}
      >
        {/* (The ground once more, in the box that fades: a frost blurs only what is inside the same mask, and over nothing it would leave the words sharp.) */}
        <div ref={fade} className={`flex min-h-0 flex-col ${panel ? 'bg-inherit' : 'bg-(--glass-table-ground)'}`}>
          <div ref={box} {...region} className="relative isolate min-h-0 overflow-auto overscroll-x-contain outline-none [--glass-table-side:0]">
            {/* (As wide as the table when that is wider than its place, so what stays has the whole of it to stay in.) */}
            <div className={`grid w-fit min-w-full ${stack ? '@max-[520px]/table:w-full @max-[520px]/table:grid-cols-[minmax(0,1fr)]' : ''}`}>
              <Table.Provider value={shape}>
                <table role={stack ? 'table' : undefined} {...rest} className={`w-full border-separate border-spacing-0 text-start text-sm leading-5 whitespace-nowrap outline-none [grid-area:1/1] ${stack ? STACK.block : ''}`}>
                  {children}
                </table>
              </Table.Provider>
              {/* The header's frost, one pane for the whole row: over the rows and under the header's words. */}
              {stickyHeader && (
                <span
                  ref={frost}
                  aria-hidden
                  className={`pointer-events-none sticky top-0 z-3 self-start bg-[var(--glass-table-ground,#fff)]/70 opacity-0 backdrop-blur-xl transition-opacity duration-150 [grid-area:1/1] dark:bg-[var(--glass-table-ground,#1c1d20)]/70 ${stack ? '@max-[520px]/table:hidden' : ''}`}
                />
              )}
              {/* The shadow at the first column's edge, over everything and cut to that edge. */}
              {stickyColumn && (
                <span
                  ref={edge}
                  aria-hidden
                  data-glass-skip=""
                  className={`pointer-events-none sticky start-0 z-6 justify-self-start opacity-(--glass-table-side) shadow-[0_0_12px_rgb(0_0_0/0.16)] transition-opacity duration-150 [clip-path:inset(0_-20px)] [grid-area:1/1] dark:shadow-[0_0_14px_rgb(0_0_0/0.7)] ${stack ? '@max-[520px]/table:hidden' : ''}`}
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

/** What the table shows, in a line over it; it is the table's name too. (`caption-bottom` puts it under.) */
export function GlassTableCaption({ children, className = '', ...rest }: ComponentProps<'caption'>) {
  const { variant, stack, caption } = useContext(Table)
  return (
    <caption id={caption} className={`text-start whitespace-normal ${LOOK[variant].quiet} ${stack ? STACK.block : ''} ${className}`} {...rest}>
      {/* (It stays in sight in a table that scrolls sideways, and is no wider than what is seen of that.) */}
      <span data-glass-skip="" className={`sticky start-0 block w-fit max-w-[100cqi] px-4 pt-3.5 pb-2.5 text-pretty ${stack ? '@max-[520px]/table:px-1 @max-[520px]/table:pt-0' : ''}`}>{children}</span>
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
  const { variant, stack } = useContext(Table)
  return (
    <tr
      role={stack ? 'row' : undefined}
      aria-selected={selected}
      data-selected={selected ? '' : undefined}
      // (Only the row under the pointer eases into its wash: a hundred that are chosen at once would each be worked out again on every frame.)
      className={`bg-(--glass-table-wash) hover:transition-[background-color] hover:duration-150 [--glass-table-wash:transparent] data-selected:[--glass-table-wash:#0088ff1f] dark:data-selected:[--glass-table-wash:#0091ff2e] [tbody>&]:not-data-selected:hover:[--glass-table-wash:color-mix(in_srgb,currentColor_5%,transparent)] ${stack ? `${STACK.row} ${LOOK[variant].card}` : ''} ${className}`}
      {...rest}
    />
  )
}

/** The name of a column. (`scope="row"` in a row of the body, where the first cell names the row.) */
export function GlassTableHead({ numeric = false, scope = 'col', className = '', ...rest }: GlassTableHeadProps) {
  const { density, variant, stickyHeader, stickyColumn, stack } = useContext(Table)
  const column = scope === 'col'
  return (
    <th
      ref={stickyColumn && !column ? unseen : undefined}
      role={stack ? (column ? 'columnheader' : 'rowheader') : undefined}
      scope={scope}
      className={`border-b px-3 first:ps-4 last:pe-4 ${LOOK[variant].edge} ${DENSITY[density].row} ${column ? `text-[13px] font-medium ${LOOK[variant].quiet}` : `font-medium ${DENSITY[density].room} ${LAST}`} ${numeric ? 'text-end tabular-nums' : 'text-start'} ${stickyColumn ? PINNED : ''} ${column && stickyHeader ? 'sticky top-0 z-4 first:z-5' : ''} ${stack && !column ? STACK.cell : ''} ${className}`}
      {...rest}
    />
  )
}

export function GlassTableCell({ numeric = false, label, className = '', ...rest }: GlassTableCellProps) {
  const { density, variant, stickyColumn, stack } = useContext(Table)
  const words = typeof rest.children === 'string' || typeof rest.children === 'number'
  return (
    <td
      ref={stickyColumn ? unseen : undefined}
      role={stack ? 'cell' : undefined}
      data-label={label}
      className={`border-b px-3 first:ps-4 last:pe-4 ${LOOK[variant].edge} ${LAST} ${DENSITY[density].row} ${DENSITY[density][words ? 'words' : 'room']} ${numeric ? 'text-end tabular-nums' : ''} ${stickyColumn ? PINNED : ''} ${stack ? `${STACK.cell} ${label ? STACK.label : ''}` : ''} ${className}`}
      {...rest}
    />
  )
}

export default GlassTable

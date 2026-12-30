'use client'

// GlassDescriptionList — names and their values: an order, a booking, a profile.
//
//   | Booking    NX-4821                 (⧉) |      a name and what it is, a hairline between them
//   | Guests     Ana, Kwame and Yuki         |
//   | Arrives    —                           |      a value that is not there is a dash
//
//   <GlassDescriptionList>
//     <GlassDescriptionItem label="Booking" copy>NX-4821</GlassDescriptionItem>
//     <GlassDescriptionItem label="Guests" action={<GlassItemAction>Change</GlassItemAction>}>Ana, Kwame and Yuki</GlassDescriptionItem>
//     <GlassDescriptionItem label="Arrives">{arrives}</GlassDescriptionItem>
//   </GlassDescriptionList>
//   <GlassDescriptionList columns={3} variant="bare">…</GlassDescriptionList>
//
// One column has the names beside the values; two or three have them above. `columns` is the most there
// are: it goes by the width of the place, so three are two under 720 px and one under 480, and works before
// the script does. `copy` puts a button for the value at its end. What can be changed is a
// GlassEditableText in place of the text, or a button of yours in `action`.
//
// It is a real <dl> on a pane of glass (GlassPanel) or, `bare`, on a GlassCard or a panel of yours.
// The button that copies is GlassCopyButton's soft one. Without WebGL2 the pane is a plain frosted one.
// COPY VERBATIM. MIT, see LICENSE.

import { createContext, useContext, useMemo, type HTMLAttributes, type ReactNode } from 'react'

import { GlassCopyButton } from './glass-copy-button'
import { GlassPanel } from './glass-panel'
import { fills, QUIET } from './glass-parts'

export type GlassDescriptionListSize = 'sm' | 'md' | 'lg'

export type GlassDescriptionListProps = {
  /** GlassDescriptionItems. */
  children?: ReactNode
  /** The most columns there are: two from 480 px of room, three from 720. Default 1. */
  columns?: 1 | 2 | 3
  /** Where the names stand: `beside` the values, or `above` them. Default: beside in one column, above in more. */
  layout?: 'beside' | 'above'
  /** `panel`: on a GlassPanel of its own. `bare`: with nothing under it, for a GlassCard or a panel of yours. Default `panel`. */
  variant?: 'panel' | 'bare'
  /** Rows of 36, 44 or 52 px where the names stand beside; the text goes along. Default `md`. */
  size?: GlassDescriptionListSize
  /** What stands for a value that is not there. Default a dash. */
  empty?: ReactNode
  /** What a screen reader says for it. Default `None`. */
  emptyLabel?: string
  /** On the list: its width (that of its place by default), its room (`px-*`), its corners (`rounded-*`). */
  className?: string
} & Omit<HTMLAttributes<HTMLDListElement>, 'children' | 'className'>

export type GlassDescriptionItemProps = {
  /** The name of the value. */
  label: ReactNode
  /** The value. Nothing (`null`, an empty text) is the list's `empty`. */
  children?: ReactNode
  /** A button at its end copies it: `true` for a value that is text, or the text to copy. Default false. */
  copy?: boolean | string
  /** What that button is called, before the name of the value. Default `Copy`. */
  copyLabel?: string
  /** At its end: a button of yours, such as Change. */
  action?: ReactNode
  /** It has the whole row in a list of more than one column. Default false. */
  wide?: boolean
  className?: string
} & Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'className'>

const SIZE: Record<GlassDescriptionListSize, { row: string; name: string; tall: string; stack: string }> = {
  sm: { row: 'text-[13px] leading-5', name: 'text-[13px]', tall: 'py-2', stack: 'py-2.5' },
  md: { row: 'text-sm leading-5', name: 'text-sm', tall: 'py-3', stack: 'py-3' },
  lg: { row: 'text-[15px] leading-6', name: 'text-[15px]', tall: 'py-3.5', stack: 'py-3.5' },
}

/** The hairline over a cell. (A shadow, so that it takes no room.) */
const HAIRLINE = 'shadow-[inset_0_1px_color-mix(in_srgb,currentColor_15%,transparent)]'
/** How many columns there are at each width of the place, which cells a `wide` one takes, and which cells are in the first row and so have no line over them. */
const COLUMNS = {
  1: { list: '*:first:shadow-none', wide: '' },
  2: {
    list: '*:first:shadow-none @min-[480px]/list:grid-cols-2 @min-[480px]/list:[&>:first-child:not([data-wide])+:not([data-wide])]:shadow-none',
    wide: '@min-[480px]/list:col-span-2',
  },
  3: {
    list: '*:first:shadow-none @min-[480px]/list:grid-cols-2 @min-[480px]/list:[&>:first-child:not([data-wide])+:not([data-wide])]:shadow-none @min-[720px]/list:grid-cols-3 @min-[720px]/list:[&>:first-child:not([data-wide])+:not([data-wide])+:not([data-wide])]:shadow-none',
    wide: '@min-[480px]/list:col-span-2 @min-[720px]/list:col-span-3',
  },
}

type Shape = Required<Pick<GlassDescriptionListProps, 'columns' | 'layout' | 'variant' | 'size' | 'emptyLabel'>> & { empty: ReactNode }
const List = createContext<Shape>({ columns: 1, layout: 'beside', variant: 'bare', size: 'md', empty: '–', emptyLabel: 'None' })

export function GlassDescriptionList({ children, columns = 1, layout = columns === 1 ? 'beside' : 'above', variant = 'panel', size = 'md', empty = '–', emptyLabel = 'None', className = '', ...rest }: GlassDescriptionListProps) {
  const shape = useMemo(() => ({ columns, layout, variant, size, empty, emptyLabel }), [columns, layout, variant, size, empty, emptyLabel])
  const has = (what: string) => new RegExp(`(^|\\s)!?${what}-`).test(className)
  const width = fills(className)
  const list = (
    <div className="@container/list">
      <dl className={`grid grid-cols-[minmax(0,1fr)] gap-x-8 ${COLUMNS[columns].list}`} {...rest}>
        <List.Provider value={shape}>{children}</List.Provider>
      </dl>
    </div>
  )
  if (variant === 'bare') return <div className={`not-prose min-w-0 ${width} [:where(&)]:text-start ${className}`}>{list}</div>
  return <GlassPanel className={`min-w-0 ${width} ${has('p') || has('px') ? '' : 'px-4'} [:where(&)]:text-start ${className}`}>{list}</GlassPanel>
}

/** One name and its value. */
export function GlassDescriptionItem({ label, children, copy = false, copyLabel = 'Copy', action, wide = false, className = '', ...rest }: GlassDescriptionItemProps) {
  const { columns, layout, variant, size, empty, emptyLabel } = useContext(List)
  const s = SIZE[size]
  const beside = layout === 'beside'
  const nothing = children == null || typeof children === 'boolean' || children === ''
  const text = typeof copy === 'string' ? copy : typeof children === 'string' || typeof children === 'number' ? String(children) : ''
  const copies = copy !== false && !nothing && !!text
  return (
    <div
      data-wide={wide ? '' : undefined}
      className={`min-w-0 ${HAIRLINE} ${s.row} ${beside ? `grid grid-cols-[minmax(min-content,2fr)_minmax(0,3fr)] gap-x-4 ${s.tall}` : `flex flex-col gap-0.5 ${s.stack}`} ${wide ? COLUMNS[columns].wide : ''} ${className}`}
      {...rest}
    >
      <dt className={`${beside ? "max-w-[55cqw]" : ""} text-pretty wrap-break-word ${s.name} ${variant === 'panel' ? QUIET : 'opacity-70'}`}>{label}</dt>
      <dd className="flex min-w-0 items-start gap-2">
        {/* (A chip is no taller here than a line of text.) */}
        <div className="min-w-0 flex-1 font-medium text-pretty wrap-anywhere *:data-glass-chip:-my-0.5">
          {nothing ? (
            <>
              <span aria-hidden className={`font-normal ${variant === 'panel' ? QUIET : 'opacity-70'}`}>
                {empty}
              </span>
              <span className="sr-only">{emptyLabel}</span>
            </>
          ) : typeof children === 'string' || typeof children === 'number' ? (
            // (A phone number, or one under nought, reads its own way on a page that runs the other.)
            <bdi>{children}</bdi>
          ) : (
            children
          )}
        </div>
        {/* (No taller than the line they stand on, so a row that has one is as tall as the rest.) */}
        {copies && <GlassCopyButton variant="soft" size="sm" iconOnly value={text} label={typeof label === 'string' ? `${copyLabel} ${label}` : copyLabel} className="-my-1" />}
        {action && <div className="-my-1.5 flex shrink-0 items-center">{action}</div>}
      </dd>
    </div>
  )
}

export default GlassDescriptionList

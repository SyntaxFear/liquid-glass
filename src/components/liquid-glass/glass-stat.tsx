'use client'

// GlassStat — one figure that matters: what it is, how much, and which way it goes.
//
//   <GlassStat label="Bookings" value={1284} change={0.12} note="from last month" />
//   <GlassStat label="Income" value={48200} format={{ style: 'currency', currency: 'EUR' }} />
//   <GlassStat label="Cancelled" value={31} change={-0.08} goodWhen="down" />          // fewer is better: green
//   <GlassStat label="Guests" value={612} chart={<GlassSparkline data={weeks} area />} />
//
//   <GlassStatGroup aria-label="This month">                                           // one to four across
//     <GlassStat … /> <GlassStat … /> <GlassStat … />
//   </GlassStatGroup>
//
// The digits roll to a new value (GlassCounter), the way it went. `change` is a share, 0.12 for 12%, or
// whatever `changeFormat` writes. Its arrow says up or down and its colour good or bad, which `goodWhen`
// turns round; a screen reader hears it in words ("Up 12%"). In a group the figures stand one, two, three or
// four across, by the room the group has, with hairlines between them.
// It is read, not touched, so it lies plainly on the page. `variant="glass"` puts it, or the whole group,
// on a GlassCard, for over a picture.
//
// A `<dl>`: a list of names and what they are. It needs UI SDK's packages, which the page's language
// (glass-dates.ts) is built on. Under reduced motion the new number is simply there. Without WebGL2 the
// card is a plain frosted panel. COPY VERBATIM. MIT — https://github.com/bilalgursen/liquid-glass

import { Children, createContext, useContext, useLayoutEffect, useRef, type HTMLAttributes, type ReactNode } from 'react'

import { GlassCard } from './glass-card'
import { GlassCounter } from './glass-counter'
import { usePageLocale } from './glass-dates'
import { Glyph, INK, fills, PICKED_GREEN, PICKED_RED, QUIET, TONE } from './glass-parts'

export type GlassStatSize = 'sm' | 'md' | 'lg'
type Format = Intl.NumberFormatOptions | ((value: number) => string)

export type GlassStatProps = {
  /** What the figure is of. */
  label: ReactNode
  /** The figure. `null`: there is none yet, and a dash stands in its place. */
  value: number | null
  /** How it is written: the options of Intl.NumberFormat (`{ style: 'currency', currency: 'EUR' }`), or a function. */
  format?: Format
  /** How far it has moved: a share, 0.12 for 12% up and -0.05 for 5% down. */
  change?: number | null
  /** How the change is written, without its sign, which the arrow says. Default: a percentage with one decimal at most. */
  changeFormat?: Format
  /** Which way is good news, and green: `down` for what there should be less of. Default `up`. */
  goodWhen?: 'up' | 'down'
  /** What the change is on, after it: "from last month". */
  note?: ReactNode
  /** Before the label. */
  icon?: ReactNode
  /** Beside the figure, or under it where there is no room: a GlassSparkline. */
  chart?: ReactNode
  /** The figure at 20, 28 or 40 px. Default `md`; in a group, the group's. */
  size?: GlassStatSize
  /** `glass`: on a GlassCard, for over a picture. In a group, the group's. Default `plain`. */
  variant?: 'plain' | 'glass'
  /** The language of the numbers. Default: the page's (`<html lang>`). */
  locale?: string
  /** What a screen reader says before a change that is up. Default `Up`. */
  upLabel?: string
  /** The same for one that is down. Default `Down`. */
  downLabel?: string
  /** What it says for a change of nothing. Default `No change`. */
  sameLabel?: string
  /** What it says where there is no figure. Default `No data`. */
  emptyLabel?: string
  /** On the whole of it: its width, its place. */
  className?: string
} & Omit<HTMLAttributes<HTMLElement>, 'children' | 'className'>

export type GlassStatGroupProps = {
  /** GlassStats. */
  children?: ReactNode
  /** The most that stand side by side, where there is room. Default: by how many there are. */
  columns?: 1 | 2 | 3 | 4
  /** The size of all of them. Default `md`. */
  size?: GlassStatSize
  /** `glass`: all of them on one GlassCard. Default `plain`. */
  variant?: 'plain' | 'glass'
  /** On the whole of it: its width, its place. */
  className?: string
} & Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'className'>

const SIZES: Record<GlassStatSize, { label: string; value: string; note: string }> = {
  sm: { label: 'text-[13px] leading-5', value: 'text-xl', note: 'text-xs' },
  md: { label: 'text-[13px] leading-5', value: 'text-[28px]', note: 'text-[13px] leading-5' },
  lg: { label: 'text-[15px] leading-6', value: 'text-[40px]', note: 'text-sm' },
}
/** Good and bad on glass: coloured words would not read over every picture, so there the colour is a disc behind the arrow, deep enough for a white one. */
const DISC = { green: PICKED_GREEN, red: PICKED_RED, none: 'bg-current/15' }
/** How many stand side by side, by the width of the group: about 150 px for each, and more for a long figure, whose column takes it from the others. */
const COLUMNS = {
  1: '',
  2: '@min-[280px]:grid-cols-[repeat(2,minmax(min-content,1fr))]',
  3: '@min-[450px]:grid-cols-[repeat(3,minmax(min-content,1fr))]',
  4: '@min-[280px]:grid-cols-[repeat(2,minmax(min-content,1fr))] @min-[600px]:grid-cols-[repeat(4,minmax(min-content,1fr))]',
}
/** Each figure draws the line before it and the line over it. Those of the first column and the first row lie outside the group, which cuts them off. */
const LINES = 'relative px-5 py-4 before:absolute before:inset-y-4 before:-start-px before:w-px before:bg-current/15 after:absolute after:inset-x-5 after:-top-px after:h-px after:bg-current/15'

const Group = createContext<{ size: GlassStatSize; glass: boolean } | null>(null)

const writer = (format: Format | undefined, locale: string) => (typeof format === 'function' ? format : new Intl.NumberFormat(locale, { signDisplay: 'negative' as 'auto', ...format }).format)
const isWords = (what: ReactNode) => what != null && what !== '' && typeof what !== 'boolean'
const isNumber = (value: number | null | undefined): value is number => value != null && !Number.isNaN(value)

export function GlassStat({
  label,
  value,
  format,
  change,
  changeFormat = { style: 'percent', maximumFractionDigits: 1 },
  goodWhen = 'up',
  note,
  icon,
  chart,
  size: ownSize,
  variant = 'plain',
  locale: ownLocale,
  upLabel = 'Up',
  downLabel = 'Down',
  sameLabel = 'No change',
  emptyLabel = 'No data',
  className = '',
  ...rest
}: GlassStatProps) {
  const group = useContext(Group)
  const locale = usePageLocale(ownLocale)
  const s = SIZES[group?.size ?? ownSize ?? 'md']
  const glass = group ? group.glass : variant === 'glass'
  // (On clear glass 70% would not read over every picture: 4.15:1.)
  const quiet = glass ? '' : QUIET

  const write = writer(changeFormat, locale)
  const moved = isNumber(change)
  const by = moved ? write(Math.abs(change)) : ''
  // (What rounds to nothing is no change.)
  const way = !moved || by === write(0) ? 'same' : change > 0 ? 'up' : 'down'
  const tone = way === 'same' ? 'none' : way === goodWhen ? 'green' : 'red'
  const arrow = way === 'same' ? 'minus' : way === 'up' ? 'arrow-up' : 'arrow-down'

  const inside = (
    <>
      <dt className={`flex min-w-0 items-center gap-1.5 font-medium [&_svg]:size-4 [&_svg]:shrink-0 ${s.label} ${quiet}`}>
        {icon}
        <span className="min-w-0 wrap-anywhere">{label}</span>
      </dt>
      <dd className="mt-1 flex flex-wrap items-end justify-between gap-x-4 gap-y-2">
        <span className={`font-semibold tracking-tight whitespace-nowrap tabular-nums ${s.value}`}>
          {isNumber(value) ? (
            <GlassCounter value={value} text={writer(format, locale)(value)} follow className="block leading-[1.2]" />
          ) : (
            <span className="block leading-[1.2]">
              <span aria-hidden>–</span>
              <span className="sr-only">{emptyLabel}</span>
            </span>
          )}
        </span>
        {chart}
      </dd>
      {(moved || isWords(note)) && (
        <dd className={`mt-1 flex flex-wrap items-center gap-x-1.5 ${s.note}`}>
          {moved && (
            <span className={`inline-flex items-center font-medium transition-colors duration-150 ${glass ? 'gap-1.5' : `gap-0.5 ${tone === 'none' ? QUIET : TONE[tone].text}`}`}>
              {glass ? (
                <span className={`grid size-4 place-items-center rounded-full transition-colors duration-150 ${DISC[tone]}`}>
                  <Glyph name={arrow} strokeWidth={3} className="size-2.5" />
                </span>
              ) : (
                <Glyph name={arrow} strokeWidth={2.5} className="-ms-0.5 size-3.5" />
              )}
              <span aria-hidden>
                <GlassCounter value={Math.abs(change)} text={by} follow className="block leading-[inherit]" />
              </span>
              <span className="sr-only">{way === 'same' ? sameLabel : `${way === 'up' ? upLabel : downLabel} ${by}`}</span>
            </span>
          )}
          {isWords(note) && <span className={`min-w-0 ${quiet}`}>{note}</span>}
        </dd>
      )}
    </>
  )
  if (group)
    return (
      <div className={`not-prose min-w-0 ${LINES} ${className}`} {...rest}>
        {inside}
      </div>
    )
  if (glass)
    return (
      <GlassCard className={`p-5 ${className}`} {...rest}>
        <dl>{inside}</dl>
      </GlassCard>
    )
  return (
    <dl className={`not-prose min-w-0 ${INK} ${className}`} {...rest}>
      {inside}
    </dl>
  )
}

/** Figures too long for their row are not cut: there stand two in it then, or one. (What a column needs, CSS cannot ask.) */
function useFewer(across: number) {
  const list = useRef<HTMLDListElement>(null)
  const width = useRef<HTMLSpanElement>(null)
  useLayoutEffect(() => {
    const el = list.current!
    if (across === 1) return
    const fit = () => {
      for (const most of across === 4 ? ['', '2', '1'] : ['', '1']) {
        el.dataset.most = most
        const all = el.getBoundingClientRect()
        const rows = [...el.children].map((one) => one.getBoundingClientRect())
        if (rows.every(({ left, right }) => left > all.left - 1 && right < all.right + 1)) break
      }
    }
    fit()
    const room = new ResizeObserver(fit)
    room.observe(width.current!)
    // (A new number is new drums.)
    const figures = new MutationObserver(fit)
    figures.observe(el, { childList: true, characterData: true, subtree: true })
    return () => {
      room.disconnect()
      figures.disconnect()
      delete el.dataset.most
    }
  }, [across])
  return { list, width }
}

/** Several of them side by side, as many as there is room for, with hairlines between. */
export function GlassStatGroup({ children, columns, size = 'md', variant = 'plain', className = '', ...rest }: GlassStatGroupProps) {
  const glass = variant === 'glass'
  const many = Children.toArray(children).length
  // As many as leave no lonely one behind: six are two rows of three, eight two of four.
  const across = columns ?? (many <= 4 ? (Math.max(1, many) as 1 | 2 | 3 | 4) : many % 4 === 0 || many % 4 === 3 || many % 3 === 1 ? 4 : 3)
  const { list: rows, width } = useFewer(across)
  const list = (
    // (On the page the first of a row begins where the page does: the room around the figures lies outside.)
    <div className="@container flow-root overflow-clip rounded-[inherit]">
      {/* (As wide as the group and of no height, so that only its width is watched.) */}
      <span ref={width} className="block" />
      <dl ref={rows} className={`grid grid-cols-1 ${COLUMNS[across]} data-[most='2']:grid-cols-[repeat(2,minmax(min-content,1fr))]! data-[most='1']:grid-cols-1! ${glass ? '' : `-mx-5 -my-4 ${INK}`}`}>
        {children}
      </dl>
    </div>
  )
  // (A name of yours wants something to be the name of.)
  const root = { role: rest['aria-label'] || rest['aria-labelledby'] ? 'group' : undefined, className: `not-prose ${fills(className)} ${className}`, ...rest }
  return <Group.Provider value={{ size, glass }}>{glass ? <GlassCard {...root}>{list}</GlassCard> : <div {...root}>{list}</div>}</Group.Provider>
}

export default GlassStat

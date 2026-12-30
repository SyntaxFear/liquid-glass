'use client'

// GlassSeatPicker — the seats of a hall, a train or a plane, seen from above, to press the ones you want.
//
//          ╭────────── Stage ──────────╮
//     A   [1][2]   [3][4][×][×]   [7][8]   A      a press takes a seat and gives it back
//     B   [1][2]   [3][▓][▓][6]   [7][8]   B      with the keyboard: the arrow keys, in all four directions
//          ▢ Free   ▣ Taken   ■ Yours
//
//   <GlassSeatPicker
//     aria-label="Seats"
//     rows={[{ label: 'A', seats: ['A1', 'A2', null, 'A3', 'A4'] }, { label: 'B', seats: ['B1', 'B2', null, 'B3', 'B4'] }]}
//     taken={['A3']}
//     max={4}
//     onValueChange={setSeats}
//   />
//
// A row is a list of seats from left to right, `null` where there is none: an aisle, a corner. A seat is its id, or
// `{ id, label, tier, icon, detail }`. `tiers` gives kinds of seats a colour, a name and a price. The value is the list
// of ids, in the order they were picked.
// `taken` may change while it is there: a picked seat that somebody else gets is let go, and `onValueChange` hears of it.
//
// The plan is as the place is: it does not turn round where the text runs from right to left. Wider than its room it
// scrolls sideways by itself. Hundreds of seats are hundreds of plain buttons: it draws no glass of its own, so it goes on
// a GlassCard or a panel, which a press lights where it lands. The kit owns the behaviour; UI SDK has no such part. Its
// Field around it gives it a name. Needs @ui-sdk/react. COPY VERBATIM. MIT, see LICENSE.

import { useFieldControl } from '@ui-sdk/react/field'
import { memo, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type ComponentProps, type FocusEvent, type KeyboardEvent, type ReactNode } from 'react'

import { useAsked } from './glass-asked'
import { FOCUS, Glyph, INK, INPUT_SHAKE, noWider, OFF_AROUND, PICKED, PLATE, PRESS, QUIET, SHAPED, TONE, type GlassTone } from './glass-parts'
import { GlassScrollBar, NO_BARS } from './glass-scroll-bar'

export type GlassSeat = {
  /** What the value and the form have for it. No two seats have the same. */
  id: string
  /** What stands on it. Default: its id, without the row's label before it. */
  label?: string
  /** The `id` of one of `tiers`. */
  tier?: string
  /** Stands on it instead of the label: a wheelchair, a table. */
  icon?: ReactNode
  /** What else a screen reader says of it: `Wheelchair space`. */
  detail?: string
}

export type GlassSeatRow = {
  /** The row's name, at both of its ends: a letter, a number. */
  label?: string
  /** Its seats from left to right. `null`: none there. */
  seats: (string | GlassSeat | null)[]
  /** Room before it: a passage across, another block. Default false. */
  gap?: boolean
}

export type GlassSeatTier = {
  id: string
  /** Its name in the legend, and for a screen reader: `Balcony`. */
  label: string
  /** What such a seat costs, as it is to be read: `$40`. */
  price?: string
  /** Its colour: `neutral` (default, as a seat without one), `green`, `orange`, `red` or `blue`, which is close to that of the picked ones. */
  tone?: GlassTone
}

export type GlassSeatPickerSize = 'sm' | 'md' | 'lg'

export type GlassSeatPickerProps = {
  /** The seats, row by row, the first one next to the stage. */
  rows: GlassSeatRow[]
  /** The ids of the picked seats, when they are yours to keep. */
  value?: string[]
  /** The picked seats at first, when it keeps them itself, and those a form's reset goes back to. Default none. */
  defaultValue?: string[]
  /** Runs with the ids, in the order they were picked. */
  onValueChange?: (value: string[]) => void
  /** The ids of the seats somebody else has. */
  taken?: string[]
  /** So many seats at most. With 1 another seat takes the place of the picked one; with more a further press gives the seat a shake. Default: any number. */
  max?: number
  /** Kinds of seats, with their colour, name and price. */
  tiers?: GlassSeatTier[]
  /** What lies before the first row, at the top of the plan. Default `'Stage'`; `false` for nothing. */
  stage?: string | false
  /** Under the plan, what the colours say. Default true. */
  legend?: boolean
  /** Seats of 26, 32 or 40 px. Default `md`. */
  size?: GlassSeatPickerSize
  /** The form gets every picked id under this name. Default: the name of the GlassField around it. */
  name?: string
  /** The id of a form elsewhere on the page. */
  form?: string
  /** Nothing can be picked, and it is dimmed. Default false. */
  disabled?: boolean
  /** It can be read and gone through, and not changed: a ticket. Default false. */
  readOnly?: boolean
  /** What a free seat is called in the legend, where there are no tiers. Default `'Free'`. */
  freeLabel?: string
  /** What a taken one is called there, and for a screen reader. Default `'Taken'`. */
  takenLabel?: string
  /** What the picked ones are called there. Default `'Yours'`. */
  pickedLabel?: string
  /** Said by a screen reader when a press would be one too many. Default `'You cannot pick more seats'`. */
  maxLabel?: string
  /** Said, after the seat, when somebody else gets a picked one. Default `'is no longer free'`. */
  goneLabel?: string
  /** On the whole of it: its width and its place. */
  className?: string
} & Omit<ComponentProps<'div'>, 'children' | 'className' | 'defaultValue' | 'onChange'>

const SIZES: Record<GlassSeatPickerSize, { seat: string; none: string; gap: string; text: string; cross: string }> = {
  sm: { seat: 'size-6.5 rounded-[8px] after:-inset-0.5', none: 'w-6.5', gap: 'gap-1', text: 'text-[11px]', cross: 'size-3' },
  md: { seat: 'size-8 rounded-[10px] after:-inset-[3px]', none: 'w-8', gap: 'gap-1.5', text: 'text-xs', cross: 'size-3.5' },
  lg: { seat: 'size-10 rounded-[12px] after:-inset-1', none: 'w-10', gap: 'gap-2', text: 'text-[13px]', cross: 'size-4' },
}

/** The edge of a seat with a tier: the washes alone are too close to each other on coloured glass. */
const EDGE: Record<Exclude<GlassTone, 'neutral'>, string> = { blue: 'ring-[#0088ff]', green: 'ring-[#34c759]', orange: 'ring-[#ff8d28]', red: 'ring-[#ff383c]' }
/** A free seat: a small plate, in the wash of its tier. */
const free = (tone: GlassTone = 'neutral') => (tone === 'neutral' ? PLATE : `${TONE[tone].wash} ring-1 ring-inset ${EDGE[tone]}`)
const TAKEN = 'bg-current/5'

const NONE: string[] = []
const keyOf = (ids: string[]) => ids.join('\n')
const seatOf = (seat: string | GlassSeat): GlassSeat => (typeof seat === 'string' ? { id: seat } : seat)
const labelOf = ({ id, label }: GlassSeat, row = '') => label ?? (row && id.startsWith(row) && id.length > row.length ? id.slice(row.length).replace(/^[\s-]+/, '') : id)
/** As it is said: the row, then the seat. */
const nameOf = (seat: GlassSeat, row = '') => [row, labelOf(seat, row)].filter(Boolean).join(' ')

type SeatProps = { id: string; text: string; name: string; hint?: string; icon?: ReactNode; tone?: GlassTone; size: GlassSeatPickerSize; on: boolean; taken: boolean; off: boolean; readOnly: boolean; press: (id: string, el: HTMLElement) => void }

/** (Kept: of hundreds only the one that was pressed is drawn again.) */
const Seat = memo(function Seat({ id, text, name, hint, icon, tone, size, on, taken, off, readOnly, press }: SeatProps) {
  const s = SIZES[size]
  return (
    // kit-ok: hundreds of small plates on a plan, as the days of Calendar are; each is one of the kit's `PLATE`s
    <button
      type="button"
      role="checkbox"
      aria-checked={on}
      aria-label={name}
      aria-disabled={taken || undefined}
      aria-readonly={readOnly || undefined}
      disabled={off}
      tabIndex={-1}
      data-seat={id}
      data-glass-pick=""
      data-disabled={taken || readOnly ? '' : undefined}
      onClick={(event) => press(id, event.currentTarget)}
      className={`relative grid shrink-0 place-items-center font-medium tabular-nums select-none after:absolute [-webkit-tap-highlight-color:transparent] ${s.seat} ${s.text} ${FOCUS} focus-visible:z-1 ${
        on ? PICKED : taken ? TAKEN : `${free(tone)} ${SHAPED}`
      } ${taken || readOnly ? (taken ? 'cursor-not-allowed' : 'cursor-default') : `cursor-pointer disabled:cursor-not-allowed ${PRESS} ${on ? '' : 'before:pointer-events-none before:absolute before:inset-0 before:rounded-[inherit] before:transition-colors before:duration-150 enabled:hover:before:bg-current/8'}`}`}
    >
      {/* (The hint is on what lies in it: on the button a screen reader would say the tier twice.) */}
      <span title={hint} className="absolute inset-0 grid grid-cols-[minmax(0,1fr)] place-items-center overflow-hidden rounded-[inherit]">
        {taken ? <Glyph name="close" className={`${s.cross}! opacity-40`} /> : (icon ?? <span className="max-w-full truncate px-0.5">{text}</span>)}
      </span>
    </button>
  )
})

export function GlassSeatPicker({
  rows,
  value: given,
  defaultValue,
  onValueChange,
  taken = NONE,
  max = Infinity,
  tiers,
  stage = 'Stage',
  legend = true,
  size = 'md',
  name,
  form,
  disabled = false,
  readOnly = false,
  freeLabel = 'Free',
  takenLabel = 'Taken',
  pickedLabel = 'Yours',
  maxLabel = 'You cannot pick more seats',
  goneLabel = 'is no longer free',
  className = '',
  ref,
  ...others
}: GlassSeatPickerProps) {
  const field = useFieldControl()
  const off = disabled || !!field?.disabled
  const root = useRef<HTMLDivElement>(null)
  const plan = useRef<HTMLDivElement>(null)
  const [said, say] = useState('')
  const { value, now, ask, end } = useAsked<string[]>({ given, initial: defaultValue ?? NONE, resets: defaultValue !== undefined, keyOf, onChange: onValueChange, root, inputs: '[data-seats]' })
  const picked = useMemo(() => new Set(value), [value])
  const gone = useMemo(() => new Set(taken), [taken])

  // One stop for Tab: the seat it was left on, else the first that is picked, else the first that is free. (`useRoving` would
  // begin with the first of all, which may be taken.)
  const stop = useRef<{ el?: HTMLElement; at: number; held: boolean }>({ at: 0, held: false })
  const settle = useCallback(() => {
    const s = stop.current
    const seats = [...plan.current!.querySelectorAll<HTMLElement>('[data-seat]')]
    const isTaken = (el: HTMLElement) => el.hasAttribute('aria-disabled')
    const lost = !!s.el && !s.el.isConnected
    if (lost && s.held && seats.length) {
      s.el = seats[Math.min(s.at, seats.length - 1)]
      s.el.focus()
    } else if (!s.el || lost || (isTaken(s.el) && s.el !== document.activeElement)) s.el = undefined
    const to = s.el ?? seats.find((el) => el.ariaChecked === 'true') ?? seats.find((el) => !isTaken(el)) ?? seats[0]
    if (s.el) s.at = seats.indexOf(s.el)
    for (const el of seats) if (el.tabIndex !== (el === to ? 0 : -1)) el.tabIndex = el === to ? 0 : -1
  }, [])
  useLayoutEffect(settle)
  const onFocus = (event: FocusEvent<HTMLDivElement>) => {
    const { target } = event
    if (target.dataset.seat === undefined) return
    Object.assign(stop.current, { el: target, held: true })
    settle()
  }

  const latest = useRef({ now, ask, end, max, gone, readOnly, maxLabel })
  latest.current = { now, ask, end, max, gone, readOnly, maxLabel }
  const press = useCallback((id: string, el: HTMLElement) => {
    const { now, ask, end, max, gone, readOnly, maxLabel } = latest.current
    const at = now()
    const on = at.includes(id)
    if (readOnly || (gone.has(id) && !on)) return
    if (!on && at.length >= max && max !== 1) {
      // (Words that are the same twice are said once.)
      say((was) => (was === maxLabel ? `${maxLabel}\u00a0` : maxLabel))
      if (!matchMedia('(prefers-reduced-motion: reduce)').matches) el.animate(INPUT_SHAKE.x.map((x) => ({ transform: `translateX(${x / 2}px)`, easing: INPUT_SHAKE.ease })), { duration: INPUT_SHAKE.ms })
      return
    }
    say('')
    ask(on ? at.filter((other) => other !== id) : max === 1 ? [id] : [...at, id])
    end()
  }, [])

  // Somebody else gets one of them while it is picked. (One that is both from the start is yours and booked: it stays.)
  const before = useRef(gone)
  const had = useRef(value)
  const names = useRef(new Map<string, string>())
  useEffect(() => {
    const was = before.current
    before.current = gone
    const at = latest.current.now()
    const lost = at.filter((id) => gone.has(id) && !was.has(id) && had.current.includes(id))
    if (!lost.length || latest.current.readOnly) return
    say(`${lost.map((id) => names.current.get(id) ?? id).join(', ')} ${goneLabel}`)
    latest.current.ask(at.filter((id) => !lost.includes(id)))
    latest.current.end()
  }, [gone, goneLabel])
  useEffect(() => void (had.current = value))

  // ← and → go along the row, ↑ and ↓ to the seat that lies nearest in the next one, past those that are taken.
  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const { key, target } = event
    if (event.metaKey || event.altKey || !(target instanceof HTMLElement) || target.dataset.seat === undefined) return
    const at = target.getBoundingClientRect()
    const free = (row: Element) => [...row.querySelectorAll<HTMLElement>('[data-seat]:not([aria-disabled])')]
    const lines = [...event.currentTarget.querySelectorAll('[data-row]')]
    const line = lines.findIndex((row) => row.contains(target))
    let to: HTMLElement | undefined
    if (key === 'ArrowRight') to = free(lines[line]).find((el) => el.getBoundingClientRect().left > at.left + 1)
    else if (key === 'ArrowLeft') to = free(lines[line]).filter((el) => el.getBoundingClientRect().left < at.left - 1).at(-1)
    else if (key === 'Home') to = event.ctrlKey ? lines.flatMap(free)[0] : free(lines[line])[0]
    else if (key === 'End') to = (event.ctrlKey ? lines.flatMap(free) : free(lines[line])).at(-1)
    else if (key === 'ArrowDown' || key === 'ArrowUp') {
      const next = (key === 'ArrowDown' ? lines.slice(line + 1) : lines.slice(0, line).reverse()).map(free).find((seats) => seats.length)
      const far = (el: HTMLElement) => Math.abs(el.getBoundingClientRect().left - at.left)
      to = next?.reduce((best, el) => (far(el) < far(best) ? el : best))
    } else return
    event.preventDefault()
    to?.focus()
  }

  const s = SIZES[size]
  const kinds = new Map(tiers?.map((tier) => [tier.id, tier]))
  names.current.clear()
  const side = (label: string | undefined) => <span aria-hidden className={`w-6 shrink-0 truncate text-center text-xs font-medium ${QUIET}`}>{label}</span>
  const sample = (look: string, words: ReactNode, key: string, cross = false) => (
    <li key={key} className="flex items-center gap-2">
      <span aria-hidden className={`grid size-4 shrink-0 place-items-center rounded-[5px] ${look}`}>{cross && <Glyph name="close" className="size-2.5! opacity-40" />}</span>
      <span>{words}</span>
    </li>
  )
  const props = field ? field.props(others) : others
  return (
    <div
      role="group"
      {...props}
      // (By this a Field takes the whole for its control, and not the first seat: its label would name that one, and a press on the label pick it.)
      data-slot="checkbox-group"
      ref={(el) => {
        root.current = el
        if (typeof ref === 'function') return ref(el)
        if (ref) ref.current = el
      }}
      className={`flex flex-col gap-4 ${noWider(className)} min-w-0 ${off ? 'opacity-40' : OFF_AROUND} ${INK} ${className}`}
    >
      <div className="relative min-w-0">
        {/* (A box that scrolls cuts what stands out over its edge: room for the ring of a seat.) */}
        <div ref={plan} onKeyDownCapture={onKeyDown} onFocus={onFocus} onBlur={(event) => event.target.isConnected && (stop.current.held = false)} data-carousel-no-drag="" className={`-m-1 scroll-px-10 overflow-x-auto overscroll-x-contain p-1 ${NO_BARS}`}>
          {/* (The plan is as the place is, on every page.) */}
          <div dir="ltr" className={`mx-auto flex w-max flex-col ${s.gap}`}>
            {stage !== false && (
              <div className="mb-3 flex flex-col items-center px-8">
                <svg aria-hidden viewBox="0 0 100 12" preserveAspectRatio="none" fill="none" className="h-3 w-full overflow-visible">
                  <path d="M0 11Q50 -7 100 11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" vectorEffect="non-scaling-stroke" className="opacity-40 forced-colors:opacity-100" />
                </svg>
                <span dir="auto" className={`text-xs font-medium ${QUIET}`}>{stage}</span>
              </div>
            )}
            {rows.map(({ label, seats, gap }, line) => (
              <div key={line} data-row="" className={`flex items-center justify-center ${s.gap} ${gap && line ? 'mt-5' : ''}`}>
                {side(label)}
                {seats.map((one, i) => {
                  if (one === null) return <span key={i} className={`shrink-0 ${s.none}`} />
                  const seat = seatOf(one)
                  const tier = kinds.get(seat.tier ?? '')
                  const on = picked.has(seat.id)
                  const isTaken = gone.has(seat.id) && !on
                  const own = nameOf(seat, label)
                  names.current.set(seat.id, own)
                  return (
                    <Seat
                      key={i}
                      id={seat.id}
                      text={labelOf(seat, label)}
                      name={[own, tier?.label, tier?.price, seat.detail, isTaken && takenLabel].filter(Boolean).join(', ')}
                      hint={tier && [tier.label, tier.price].filter(Boolean).join(' ')}
                      icon={seat.icon}
                      tone={tier?.tone}
                      size={size}
                      on={on}
                      taken={isTaken}
                      off={off}
                      readOnly={readOnly}
                      press={press}
                    />
                  )
                })}
                {side(label)}
              </div>
            ))}
          </div>
        </div>
        <GlassScrollBar axis="x" />
      </div>
      {legend && (
        <ul className={`flex flex-wrap justify-center gap-x-4 gap-y-2 text-[13px] leading-5 ${QUIET}`}>
          {tiers?.length ? tiers.map((tier) => sample(`${free(tier.tone)} ${SHAPED}`, tier.price ? <>{tier.label} <span className="font-medium">{tier.price}</span></> : tier.label, tier.id)) : sample(`${free()} ${SHAPED}`, freeLabel, 'free')}
          {sample(TAKEN, takenLabel, 'taken', true)}
          {sample(PICKED, pickedLabel, 'picked')}
        </ul>
      )}
      <span role="status" className="sr-only fixed!">{said}</span>
      {/* (The first is what tells the form that something has changed; the others are what it sends.) */}
      <input type="hidden" data-seats="" value={keyOf(value)} form={form} disabled={off} />
      {value.map((id) => <input key={id} type="hidden" name={name ?? field?.name} value={id} form={form} disabled={off} />)}
    </div>
  )
}

export default GlassSeatPicker

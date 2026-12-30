'use client'

// GlassChip — a short word in a capsule that marks a thing, or narrows a list.
//
//   <GlassChip tone="green" dot>Paid</GlassChip>                              // marks
//   <GlassChip pressed={on} onPressedChange={setOn}>Dogs welcome</GlassChip>  // filters: a check draws in
//   <GlassChip onRemove={() => take('Lisbon')}>Lisbon</GlassChip>             // can be taken away
//   <GlassChip icon={<GlassAvatar size="xs" name="Ana Beridze" />}>Ana</GlassChip>
//
//   <GlassChipGroup aria-label="Filters">…chips…</GlassChipGroup>
//
// It is plain: chips come in dozens, and most are read. At its usual size it is the chip of Search's
// field, in the colour of the words around it, on the page and on glass alike. A press fills it with blue while the word
// steps aside for a check, or the check takes the place of the dot or the icon; either way it keeps
// its width, so nothing beside it moves and no row breaks elsewhere.
// GlassChipGroup lays them out and wraps them. In it a chip that goes shrinks away and the ones
// after it slide into its place, whoever took it away (its own button, or "Clear all"); a chip that
// comes fades in. The group is one tab stop, the arrow keys move along it, and when the chip with
// the focus goes, the one in its place has it. Delete and Backspace take a chip away too.
//
// News that flows by is a GlassBadge, and what does something is a GlassButton. No glass and no
// packages: React alone. Under reduced motion chips change, come and go where they stand.
// COPY VERBATIM. MIT, see LICENSE.

import { Children, createContext, isValidElement, useContext, useId, useLayoutEffect, useRef, type ComponentProps, type HTMLAttributes, type KeyboardEvent, type ReactNode, type RefObject } from 'react'

import { EASE, FOCUS, FOCUS_INSIDE, givesWay, Glyph, inPlace, PICKED, SHAPED, SLIDE, TONE, heightOf, noWider, slideHeight, tellGlass, useValue, type GlassTone, hugs } from './glass-parts'
import { useRoving } from './glass-roving'

export type GlassChipSize = 'sm' | 'md' | 'lg'

export type GlassChipProps = {
  children?: ReactNode
  /** The colour of a chip that marks: `neutral`, `blue`, `green`, `orange` or `red`. Default `neutral`. */
  tone?: GlassTone
  /** 24, 28 or 32 px tall. Default `md`; in a GlassChipGroup, the group's. */
  size?: GlassChipSize
  /** A dot in the tone's colour before the word. */
  dot?: boolean
  /** An icon before the word, or a GlassAvatar (`xs`; `sm` in an `lg` chip). */
  icon?: ReactNode
  /** Whether it is on, for a chip that filters: yours to keep, with `onPressedChange`. */
  pressed?: boolean
  /** Whether it is on at first, for a chip that keeps it itself. Default false. */
  defaultPressed?: boolean
  /** Runs with the new state when it is pressed. Any of these three makes the chip a button that stays down. */
  onPressedChange?: (pressed: boolean) => void
  /** Gives it a button that takes it away, and runs when it is pressed (or Delete is): leave the chip out of your list then. */
  onRemove?: () => void
  /** What a screen reader says for that button, before the chip's own words. Default `Remove`. */
  removeLabel?: string
  /** Whether Tab reaches that button. Default true; a field with keys of its own for the chips in it (GlassMultiSelect) says false. */
  tabStop?: boolean
  /** It cannot be pressed or taken away. Default false. */
  disabled?: boolean
  /** On the capsule: corners or a colour of your own (`rounded-*`, `bg-*`). */
  className?: string
} & Omit<ComponentProps<'button'>, 'children' | 'className' | 'type' | 'value' | 'onChange'>

export type GlassChipGroupProps = {
  children?: ReactNode
  /** The size of the chips in it, where they give none. Default `md`. */
  size?: GlassChipSize
  /** On the row: its width, its gaps (`gap-*`, 8 px by default). */
  className?: string
} & Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'className'>

/**
 * `shift` is how far the word steps aside for the check: the room at both ends is then the same as
 * before, seen with the eye. A chip that can be taken away keeps room for the button (`end`).
 */
const SIZE: Record<GlassChipSize, { box: string; pad: string; tight: string; end: string; dot: string; check: string; at: string; shift: string; close: string }> = {
  sm: { box: 'h-6 text-xs [&_svg]:size-3', pad: 'px-3', tight: 'ps-2 has-[[data-glass-avatar]]:ps-0.5', end: 'pe-5.5', dot: 'size-1.5', check: 'size-2.5!', at: 'start-[5px]', shift: 'translate-x-[6px] rtl:-translate-x-[6px]', close: 'end-1' },
  md: { box: 'h-7 text-[13px] [&_svg]:size-3.5', pad: 'px-3', tight: 'ps-2 has-[[data-glass-avatar]]:ps-1', end: 'pe-6', dot: 'size-2', check: 'size-2.5!', at: 'start-[5px]', shift: 'translate-x-[6px] rtl:-translate-x-[6px]', close: 'end-1.5' },
  lg: { box: 'h-8 text-sm [&_svg]:size-4', pad: 'px-4', tight: 'ps-3 has-[[data-glass-avatar]]:ps-1', end: 'pe-6.5', dot: 'size-2', check: 'size-3.5!', at: 'start-[6.5px]', shift: 'translate-x-[7px] rtl:-translate-x-[7px]', close: 'end-2' },
}
/** What a chip lies on where it is no tone: Search's, on the page and on glass alike. A press on any other colour is told by a shade more of its own words. */
const GROUND = 'bg-current/10 has-[>[data-glass-chip-main]:enabled:hover]:bg-current/15'
/** On, as a solid soft button under the pointer. */
const LIT = 'has-[>[data-glass-chip-main]:enabled:hover]:brightness-95 dark:has-[>[data-glass-chip-main]:enabled:hover]:brightness-110'
const SHADE = 'before:absolute before:inset-0 before:rounded-[inherit] before:bg-current/5 before:opacity-0 before:transition-opacity before:duration-150 enabled:hover:before:opacity-100 group-data-on/chip:before:hidden'
/** The colours in a `className`: they are the chip's while it is off, and give way to `PICKED`. */
const COLOURS = /(^|\s)(\S+:)?!?(bg|text)-(?!\[?\d|xs|sm|base|lg|xl)\S+/g

const Size = createContext<GlassChipSize>('md')

/** Whether a chip with these props is a button that stays down. */
const turns = ({ pressed, defaultPressed, onPressedChange }: GlassChipProps) => pressed !== undefined || defaultPressed !== undefined || onPressedChange !== undefined

export function GlassChip(props: GlassChipProps) {
  const around = useContext(Size)
  const { children, tone = 'neutral', size = around, dot = false, icon, pressed, defaultPressed = false, onPressedChange, onRemove, removeLabel = 'Remove', tabStop = true, disabled = false, className = '', onClick, ...rest } = props
  const [on, setOn] = useValue(pressed, defaultPressed, onPressedChange)
  const id = useId()
  const s = SIZE[size]
  const filters = turns(props)
  const lit = filters && on
  // (A chip with a press of your own, like one that opens a list, is a button too.)
  const Main = filters || onClick ? 'button' : 'span'
  const lead = dot ? <span className={`rounded-full ${s.dot} ${TONE[tone].solid}`} /> : icon

  const has = (what: string) => new RegExp(`(^|\\s)!?${what}-`).test(className)
  /** A chip of no colour. */
  const plain = tone === 'neutral' && !has('bg')
  // (Its line is 20 units long, and the glyph's path inherits the dash that draws it in.)
  const check = (
    <span className={`absolute grid place-content-center ${lead ? 'inset-0' : `inset-y-0 ${s.at}`} opacity-0 transition-opacity duration-150 group-data-on/chip:opacity-100`}>
      <span className={`flex transition-[stroke-dashoffset] [stroke-dasharray:20] [stroke-dashoffset:20] group-data-on/chip:[stroke-dashoffset:0] ${EASE}`}>
        <Glyph name="check" strokeWidth={3.4} className={s.check} />
      </span>
    </span>
  )
  const main = {
    className: `inline-flex min-w-0 items-center gap-1.5 rounded-[inherit] ${s.pad} ${onRemove ? s.end : ''} ${icon ? s.tight : ''} ${Main === 'button' ? `relative cursor-pointer disabled:cursor-not-allowed ${plain ? '' : SHADE} ${FOCUS}` : ''}`,
    children: (
      <>
        {lead && (
          <span className="relative grid shrink-0 place-items-center">
            <span className={`grid transition-[opacity,scale] duration-150 ${filters ? 'group-data-on/chip:scale-50 group-data-on/chip:opacity-0 motion-reduce:scale-100!' : ''}`}>{lead}</span>
            {filters && check}
          </span>
        )}
        {filters && !lead && check}
        {/* (With a cross at its end there is room for the step, on or off, or the word would touch it.) */}
        <span id={id} className={`truncate transition-[translate] ${filters && !lead && onRemove ? 'me-1.5' : ''} ${EASE} ${lit && !lead ? s.shift : ''}`}>
          {children}
        </span>
      </>
    ),
  }
  const removes = (event: KeyboardEvent) => {
    if ((event.key !== 'Delete' && event.key !== 'Backspace') || !(event.target instanceof HTMLButtonElement) || event.defaultPrevented) return
    event.preventDefault()
    onRemove?.()
  }
  return (
    <span
      data-glass-chip=""
      data-on={lit ? '' : undefined}
      onKeyDown={onRemove && !disabled ? removes : undefined}
      className={`group/chip [:where(&)]:relative [:where(&)]:inline-flex ${SHAPED} ${hugs(className)} ${noWider(className)} shrink-0 ${givesWay(className)} align-middle font-medium whitespace-nowrap transition-[background-color,color,scale,filter] duration-150 motion-reduce:scale-100! ${s.box} ${has('rounded') ? '' : 'rounded-full'} ${lit ? `${PICKED} ${LIT}` : `${plain ? GROUND : has('bg') ? '' : TONE[tone].wash} ${TONE[tone].text}`} ${Main === 'button' ? 'select-none has-[>[data-glass-chip-main]:enabled:active]:scale-[0.97]' : ''} has-[>:disabled]:opacity-40 ${disabled ? 'opacity-40' : ''} ${lit ? className.replace(COLOURS, '') : className}`}
    >
      {Main === 'button' ? (
        // It fills the capsule, which is the button one sees; the one that takes it away lies beside it.
        <button
          {...rest}
          {...main}
          type="button"
          data-glass-pick=""
          data-glass-chip-main=""
          disabled={disabled}
          aria-pressed={filters ? on : undefined}
          onClick={(event) => {
            onClick?.(event)
            if (filters && !event.defaultPrevented) setOn(!on)
          }}
        />
      ) : (
        <span {...(rest as ComponentProps<'span'>)} {...main} />
      )}
      {onRemove && (
        // 16 px to see and 24 to press, in a chip of 28, which is as tall as the smallest soft button.
        <button
          type="button"
          data-glass-pick=""
          id={`${id}x`}
          aria-label={removeLabel}
          aria-labelledby={`${id}x ${id}`}
          tabIndex={tabStop ? undefined : -1}
          disabled={disabled}
          onClick={() => onRemove()}
          className={`absolute inset-y-0 my-auto grid size-4 cursor-pointer place-items-center rounded-full opacity-70 transition-[opacity,scale] duration-150 after:absolute after:-inset-1 hover:opacity-100 focus-visible:opacity-100 motion-safe:active:scale-[0.97] disabled:cursor-not-allowed ${s.close} ${FOCUS_INSIDE}`}
        >
          <Glyph name="close" className="size-3!" />
        </button>
      )}
    </span>
  )
}

/** How a chip leaves, how the others take its place, and how one comes. */
const LEAVE = { duration: 150, easing: 'cubic-bezier(0.23,1,0.32,1)', fill: 'forwards' } as const

/**
 * Chips that come and go, in place of a list that jumps. The row remembers where each chip stands;
 * when React has taken one away or put one in, before the page is drawn again, the ones that are
 * now elsewhere start from where they were seen (a slide still on its way goes on from there), and
 * the one that is gone is put back where it stood, out of reach, for as long as it takes to go.
 * `lands`: one that comes has a way in of its own. `folds`: with a line more or less the row goes to
 * its new height with them, and what stands under it goes along. (Not in a field, whose glass does that.)
 * `ends`: the end of one is what is followed, where something before its chip comes and goes with the others (the "and" of a condition).
 */
export function useComings(row: RefObject<HTMLElement | null>, { lands = false, folds = false, ends = false } = {}) {
  useLayoutEffect(() => {
    const el = row.current
    if (!el) return
    const places = new Map<Node, { x: number; y: number; w: number }>()
    const slides = new WeakMap<Node, Animation>()
    const chips = () => ([...el.children] as HTMLElement[]).filter((chip) => !chip.inert)
    // How the row was laid out: how wide, how tall, which way, and how far a field's row stood out (GlassMultiSelect's `LINES`: only while there are chips in it).
    let was: { width: string; height?: number; rtl: boolean; out: number } = { width: '', rtl: false, out: 0 }
    const look = () => {
      const { width, direction, marginLeft, marginRight } = getComputedStyle(el)
      const rtl = direction === 'rtl'
      // (Only what is less than nothing: a margin that is `auto` changes with the window.)
      return { width, height: heightOf(el), rtl, out: Math.min(0, parseFloat(rtl ? marginRight : marginLeft)) || 0 }
    }
    /**
     * How far the row itself has gone to the left by this change, in its own px: one as wide as its chips that stands
     * in the middle, one that stands out no more, one whose end was in sight in a box that scrolls. It is given
     * its old width for a moment and measured with it and without, here and now: where it was seen last says
     * nothing, since a window or what is beside it may have moved it since.
     */
    const shift = () => {
      const { cssText } = el.style
      Object.assign(el.style, { transition: 'none', flex: 'none', width: was.width, minWidth: '0', maxWidth: 'none' })
      const before = el.getBoundingClientRect()
      el.style.cssText = `${cssText};transition:none`
      const after = el.getBoundingClientRect()
      const now = look()
      el.style.cssText = cssText
      if (!cssText) el.removeAttribute('style')
      return (before.left - after.left) / (after.width / el.offsetWidth || 1) + (was.out - now.out) * (now.rtl ? -1 : 1)
    }
    const note = () => {
      places.clear()
      was = look()
      for (const chip of chips()) {
        places.set(chip, { x: chip.offsetLeft, y: chip.offsetTop, w: chip.offsetWidth })
        size.observe(chip)
      }
    }
    // (A new width, a font that has come: they stand elsewhere, and nothing slides.)
    const size = new ResizeObserver(note)
    size.observe(el)
    note()

    const watch = new MutationObserver((changes) => {
      // (Not those on their way out, which are put in and taken away here.)
      if (changes.every(({ type, addedNodes, removedNodes }) => type === 'childList' && [...addedNodes, ...removedNodes].every((node) => (node as HTMLElement).inert))) return
      // (Other classes, another way to read: they stand elsewhere at once.)
      if (changes.every((change) => change.type === 'attributes') || was.rtl !== (getComputedStyle(el).direction === 'rtl')) return note()
      const seen = was.height
      // (It was out of sight: they are where they are.)
      if (seen === undefined) return note()
      const gone = new Set(changes.flatMap((change) => [...change.removedNodes])) as Set<HTMLElement>
      const { rtl } = was
      const moved = shift()
      const still = matchMedia('(prefers-reduced-motion: reduce)').matches
      for (const chip of chips()) {
        const was = places.get(chip)
        if (!was) {
          if (!lands) chip.animate([{ opacity: 0, ...(still ? {} : { scale: '0.8' }) }, {}], { duration: LEAVE.duration, easing: 'ease-out' })
          continue
        }
        const [x = 0, y = 0] = getComputedStyle(chip).translate.split(' ').map((part) => parseFloat(part) || 0)
        // (From where it starts to where it starts: the input among the chips of a field is as wide as what they leave.)
        const start = rtl !== ends ? was.w - chip.offsetWidth : 0
        const from = { x: was.x + start + moved + x - chip.offsetLeft, y: was.y + y - chip.offsetTop }
        if (still || Math.abs(from.x) + Math.abs(from.y) < 1) continue
        slides.get(chip)?.cancel()
        slides.set(chip, chip.animate([{ translate: `${from.x}px ${from.y}px` }, { translate: '0px 0px' }], SLIDE))
      }
      for (const chip of gone) {
        const was = places.get(chip)
        if (!was || chip.isConnected) continue
        size.unobserve(chip)
        chip.inert = true
        // (As wide as it was too: out of the row, a share of the row's width or a cut word would be measured anew.)
        Object.assign(chip.style, { position: 'absolute', left: `${was.x + moved}px`, top: `${was.y}px`, width: `${was.w}px`, maxWidth: 'none', margin: '0' })
        el.append(chip)
        chip.animate([{}, { opacity: 0, ...(still ? {} : { scale: '0.8' }) }], LEAVE).finished.then(() => chip.remove(), () => {})
      }
      note()
      if (folds && slideHeight(el, seen)) tellGlass(el)
    })
    watch.observe(el, { childList: true, attributeFilter: ['class'] })
    return () => {
      watch.disconnect()
      size.disconnect()
    }
  }, [row, lands, folds, ends])
}

export function GlassChipGroup({ children, size = 'md', className = '', ...rest }: GlassChipGroupProps) {
  const row = useRef<HTMLDivElement>(null)
  useRoving(row, 'button:enabled:not([inert] *)')
  useComings(row, { folds: true })
  // A row of buttons is a toolbar to a screen reader (it says the arrow keys work); a row of marks is not.
  const pressed = Children.toArray(children).some((child) => isValidElement<GlassChipProps>(child) && (turns(child.props) || child.props.onRemove || child.props.onClick))
  return (
    <div ref={row} role={pressed ? 'toolbar' : 'group'} className={`[:where(&)]:relative flex ${inPlace(className)} min-w-0 flex-wrap ${/(^|\s)gap-/.test(className) ? '' : 'gap-2'} ${className}`} {...rest}>
      <Size.Provider value={size}>{children}</Size.Provider>
    </div>
  )
}

export default GlassChip

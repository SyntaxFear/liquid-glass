'use client'

// GlassNumberInput — a number in a field of glass, with a minus and a plus at its two ends.
//
//   ( [−]      12      [+] )      `split`: press, or hold to run; the figure rolls to its new value
//   ( 72 kg            [⌃⌄] )      `stacked`: two chevrons at the end, for a row of narrow fields
//
//   <GlassNumberInput aria-label="Guests" defaultValue={2} min={1} max={12} />
//   <GlassNumberInput aria-label="Budget" format={{ style: 'currency', currency: 'EUR' }} step={50} />
//   <GlassNumberInput aria-label="Weight" layout="stacked" format={{ style: 'unit', unit: 'kilogram' }} />
//
// While nobody writes in it the figure is GlassCounter's drums, which turn the way the value went.
// Put the caret in it and it is a plain field; reached with Tab, its text is selected, ready for
// another number.
// A step from the arrow keys (Shift or Page Up and Down: ten steps; Alt: a tenth), from the wheel while
// the field has the focus, or from a button brings the drums back. At `min` or `max` a further step
// gives the field a small nudge, Input's shake at half its width, and it stops there; so does a
// number written past them.
//
// It stands on GlassInputGroup: its glass, its sizes, its soft buttons, its shake for a value that
// fails its check. Put it in a GlassField for a label and errors. UI SDK's Number Input owns the
// behaviour (reading and writing numbers in the page's language, the steps, the holding, the
// keys, the wheel, the hidden input a form reads: the number as it is, `1234.5`); the kit owns the
// glass, the drums and the nudge. Needs @ui-sdk/core and @ui-sdk/react. Without WebGL2 it is a plain
// frosted field; the drums turn there too. COPY VERBATIM. MIT, see LICENSE.

import { useFieldControl } from '@ui-sdk/react/field'
import { NumberInput, NumberInputControl, NumberInputDecrement, NumberInputIncrement, type NumberInputOptions } from '@ui-sdk/react/number-input'
import { useEffect, useRef, useState, type ComponentProps, type KeyboardEvent } from 'react'

import { usePageLocale } from './glass-dates'
import { GlassCounter } from './glass-counter'
import { INPUT_SHAKE, type GlassInputSize } from './glass-input'
import { GlassInputGroup, GlassInputGroupButton, type GlassInputGroupProps } from './glass-input-group'
import { AUTOFILL, Glyph, type GlyphName, keepsTap, upTo } from './glass-parts'

export { createNumberInputController } from '@ui-sdk/react/number-input'

type Options = Omit<NumberInputOptions, 'debug'>

export type GlassNumberInputProps = {
  /** Where the buttons stand. `split` (default): minus at the start, plus at the end, the figure between them. `stacked`: two chevrons at the end, the figure at the start. */
  layout?: 'split' | 'stacked'
  /** The minus's accessible name. Write it in the page's language. Default `'Decrease'`. */
  decrementLabel?: string
  /** The plus's accessible name. Default `'Increase'`. */
  incrementLabel?: string
  /** On the glass: its width (`w-56`, `w-full`; 8, 10 or 12rem by `size`), its corners (`rounded-*`) and, for tinted glass, its `bg-*`. */
  className?: string
  /** On the native input inside. */
  inputClassName?: string
} & Options &
  Pick<GlassInputGroupProps, 'size' | 'variant' | 'material' | 'surface' | 'shake'> &
  Omit<ComponentProps<typeof NumberInputControl>, keyof Options | 'className' | 'render' | 'size'>

const widths: Record<GlassInputSize, string> = { sm: 'w-32', md: 'w-40', lg: 'w-48' }
// Two halves of one soft capsule, 4 px in from the field's edge with a hairline of glass between
// them. Each can be pressed over half the field's whole height: small enough as it is.
const stacks: Record<GlassInputSize, string> = { sm: 'w-6 [&_svg]:size-3', md: 'w-7 [&_svg]:size-3.5', lg: 'w-8 [&_svg]:size-4' }
const HALF =
  'relative grid min-h-0 flex-1 cursor-pointer place-items-center select-none before:absolute before:inset-x-0 before:bg-current/10 hover:before:bg-current/15 before:transition-colors before:duration-150 [&_svg]:relative aria-disabled:cursor-not-allowed aria-disabled:opacity-40 group-has-[input:disabled]/glass:opacity-100!'
const halves = {
  up: `${HALF} pt-1 before:top-1 before:bottom-[0.5px] before:rounded-t-full`,
  down: `${HALF} pb-1 before:top-[0.5px] before:bottom-1 before:rounded-b-full`,
}

/** How much of Input's shake an end of the range gives. */
const NUDGE = 0.5

const NOTHING = { button: false, steps: 0, further: false, met: false }

/** `drums`: nobody writes in it. `keys`: the same, stepped from the keyboard: the caret stays, to say where the focus is. `text`: a plain field. */
type Mode = 'drums' | 'keys' | 'text'

/** What lies over the field's own text. It says when a new value is on the page. */
function Drums({ value, onValue, ...rest }: { value: number; onValue: () => void } & ComponentProps<'span'>) {
  const tell = useRef(onValue)
  tell.current = onValue
  useEffect(() => tell.current(), [value])
  return <span aria-hidden {...rest} />
}

export function GlassNumberInput({
  value,
  defaultValue,
  onValueChange,
  onValueCommit,
  min,
  max,
  step,
  largeStep,
  smallStep,
  format,
  locale,
  wheel = true,
  disabled,
  readOnly,
  required,
  name,
  form,
  controller,
  size = 'md',
  layout = 'split',
  variant,
  material,
  surface,
  shake,
  decrementLabel = 'Decrease',
  incrementLabel = 'Increase',
  className = '',
  inputClassName = '',
  onFocus,
  onBlur,
  onPointerDown,
  onKeyDown,
  ...rest
}: GlassNumberInputProps) {
  const lang = usePageLocale(locale)
  const [mode, setMode] = useState<Mode>('drums')
  // Drums that come back after a number was written are new ones, at rest on it.
  const [written, setWritten] = useState(0)
  const host = useRef<HTMLDivElement>(null)
  useEffect(() => keepsTap(host.current), [])
  /** The press or key that is down: how many steps it has made, whether an end would stop the last one, and whether it has met one already. */
  const held = useRef(NOTHING)
  const release = () => void (held.current = { ...NOTHING })

  /** The end of the range: once for a press or a key, however long it is held. */
  const nudge = () => {
    if (held.current.met) return
    held.current.met = true
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    host.current?.animate(INPUT_SHAKE.x.map((x) => ({ transform: `translateX(${x * NUDGE}px)`, easing: INPUT_SHAKE.ease })), { duration: INPUT_SHAKE.ms })
  }
  const atEnd = (way: 'up' | 'down') => !!host.current?.querySelector(`[data-step=${way}][data-at-bound]`)

  const change: Options['onValueChange'] = (next, details) => {
    onValueChange?.(next, details)
    const { reason } = details
    if (reason === 'input-change') return setMode('text')
    const step = reason === 'increment-press' || reason === 'decrement-press' || reason === 'step-key' || reason === 'wheel'
    if (step) setMode(reason === 'step-key' ? 'keys' : 'drums')
    // What meets an end: a number written past it, which is put back to it, and a step that is not the first of its press.
    held.current.further = reason === 'input-commit' || (step && ++held.current.steps > 1)
  }
  /** The field shows its new value. (UI SDK knows where the range ends: before `max`, where that lies between two steps.) */
  const meet = () => {
    const { further } = held.current
    held.current.further = false
    if (!atEnd('up') && !atEnd('down')) held.current.met = false
    else if (further) nudge()
  }

  const keys = (event: KeyboardEvent<HTMLInputElement>) => {
    onKeyDown?.(event)
    if (event.defaultPrevented) return
    const { key } = event
    if (!event.repeat) release()
    if ((key === 'ArrowUp' || key === 'PageUp') && atEnd('up')) nudge()
    else if ((key === 'ArrowDown' || key === 'PageDown') && atEnd('down')) nudge()
    // The caret is wanted: the plain field comes back under it.
    else if (key === 'ArrowLeft' || key === 'ArrowRight') setMode('text')
  }

  const split = layout === 'split'
  const turnedOff = useFieldControl()?.disabled || disabled
  const button = (way: 'up' | 'down', glyph: GlyphName) => {
    const Step = way === 'up' ? NumberInputIncrement : NumberInputDecrement
    return (
      <Step
        data-step={way}
        data-glass-pick=""
        aria-label={way === 'up' ? incrementLabel : decrementLabel}
        // (At an end it says so but is not turned off: a press there is answered by the nudge.)
        render={({ disabled: spent, ...props }, state) => {
          const off = turnedOff || (spent && !state.atBound)
          if (split) return <GlassInputGroupButton {...props} disabled={off} className="px-0" />
          // Half of one soft capsule, which no button of the kit is; its fill and its press are GlassSoftButton's
          return <button {...props} disabled={off} className={halves[way]} />
        }}
        // (Before UI SDK steps and puts the focus in the field.)
        onPointerDownCapture={() => {
          release()
          held.current.button = true
          if (atEnd(way)) nudge()
        }}
        onPointerUp={release}
        onPointerCancel={release}
      >
        <Glyph name={glyph} />
      </Step>
    )
  }

  const still = mode !== 'text'
  const width = upTo(className, widths[size])
  return (
    <NumberInput
      {...{ value, defaultValue, onValueCommit, min, max, step, largeStep, smallStep, format, locale: lang, wheel, disabled, readOnly, required, name, form, controller }}
      onValueChange={change}
      render={<GlassInputGroup ref={host} size={size} disabled={disabled} variant={variant} material={material} surface={surface} shake={shake} className={`${width} ${className}`} />}
    >
      {split && button('down', 'minus')}
      <NumberInputControl
        {...rest}
        onKeyDown={keys}
        onPointerDown={(event) => {
          onPointerDown?.(event)
          release()
          setMode('text')
        }}
        onFocus={(event) => {
          onFocus?.(event)
          // (A mouse on a button puts the focus here too; it is stepping, not writing.)
          if (!held.current.button) setMode('text')
        }}
        onBlur={(event) => {
          onBlur?.(event)
          // (What was written has just been taken: it may still meet an end.)
          held.current = { ...NOTHING, further: held.current.further }
          if (mode === 'text') setWritten((n) => n + 1)
          setMode('drums')
        }}
        render={({ defaultValue: text, ...props }, state) => (
          // (A number reads from the left in every language, in the input as on the drums; it still stands at the field's start, and one too long for
          // the field is cut at the same end by both. The input is one line tall, so that no browser sets its text a pixel off theirs; a press over
          // or under it is the group's, and goes to it.)
          <span dir="ltr" className="relative flex h-full min-w-0 flex-1 items-center tabular-nums">
            <input
              {...props}
              defaultValue={text}
              className={`h-[1lh] w-full min-w-0 placeholder-shown:text-ellipsis bg-transparent font-medium outline-none placeholder:font-normal placeholder:text-current/50 disabled:cursor-not-allowed ${AUTOFILL} ${split ? 'text-center' : 'rtl:text-right'} ${still && state.value !== null ? `[-webkit-text-fill-color:transparent]! selection:bg-transparent ${mode === 'keys' ? '' : 'caret-transparent!'}` : ''} ${inputClassName}`}
            />
            {/* The drums, letter for letter over the field's own text: on its line, not on their 1.2em. */}
            {state.value !== null && (
              <Drums value={state.value} onValue={meet} className={`[&_.t-reel]:[--reel-cell:1lh]! pointer-events-none absolute inset-0 flex items-center overflow-clip font-medium whitespace-nowrap ${split ? 'justify-center-safe' : 'rtl:justify-end-safe'} ${still ? '' : 'opacity-0'}`}>
                <GlassCounter key={written} value={state.value} text={text} follow />
              </Drums>
            )}
          </span>
        )}
      />
      {split ? (
        button('up', 'plus')
      ) : (
        // (It stands at the field's end as a button of the group does.)
        <span data-slot="input-group-button" className={`-my-px flex h-[calc(100%+2px)] shrink-0 flex-col transition-[scale] duration-150 has-[button:active:not([aria-disabled=true],:disabled)]:scale-[0.97] motion-reduce:scale-100! ${stacks[size]}`}>
          {button('up', 'chevron-up')}
          {button('down', 'chevron-down')}
        </span>
      )}
    </NumberInput>
  )
}

export default GlassNumberInput

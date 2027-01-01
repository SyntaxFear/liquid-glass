'use client'

// GlassOtpInput — a one-time code, a cell of glass for each of its characters.
//
//   ( 4 ) ( 8 ) ( 2 )  –  ( | ) (   ) (   )      the rim of the cell that is next is lit, and moves on
//   ( 4 ) ( 8 ) ( 2 )  –  ( 1 ) ( 9 ) ( 6 )      whole: `onComplete`; right, and a light runs across
//
//   <GlassField name="code">
//     <GlassFieldLabel>Code from the message</GlassFieldLabel>
//     <GlassOtpInput groups={[3, 3]} onComplete={verify} />
//   </GlassField>
//
//   <GlassOtpInput aria-label="Code" value={code} onValueChange={setCode} invalid={wrong} success={right} />
//
// Under the cells lies one input, so that a phone offers the code out of its message, a password manager
// fills it, and a paste fills every cell, spaces and dashes left out. A digit drops into its cell; of a
// paste, one after another. `invalid` turns them red and shakes them as Input does, and takes the whole
// code, so that the next digit begins a new one. `success` turns them green, from the first to the last.
//
// UI SDK's OTP Input owns the behaviour (the input, the caret between the cells, the keys, the paste, the
// form); the kit's engine draws the glass, which is Input's. A code reads from the left in every
// language. Needs @ui-sdk/core and @ui-sdk/react. Without WebGL2 the cells are plain frosted ones.
// COPY VERBATIM. MIT, see LICENSE.

import { OTPInput, OTPInputGroup, OTPInputSeparator, OTPInputSlot, createOTPInputController, type OTPInputOptions, type OTPInputState } from '@ui-sdk/react/otp-input'
import { Fragment, useEffect, useImperativeHandle, useLayoutEffect, useRef, useState, type ComponentProps, type RefObject } from 'react'

import { useReset } from './controls/shared'
import { INPUT_GLASS, INPUT_SIZES, useInputShake, type GlassInputSize } from './glass-input'
import { GlassLayer, lightGlass } from './glass-layer'
import { glide } from './glass-listbox'
import { inlineFit, INK, noWider, onlyMost, SPRING } from './glass-parts'
import { DEFAULT_SURFACE, useGlassSurface, type GlassSurface } from './glass-surface'

export { createOTPInputController } from '@ui-sdk/react/otp-input'

/** UI SDK's own: `value`, `defaultValue`, `onValueChange`, `pattern`, `inputMode`, `autoComplete`, `disabled`, `readOnly`, `required`, `name`, `form` and `controller`. */
type Options = Omit<OTPInputOptions, 'debug' | 'maxLength' | 'onValueCommit' | 'textAlign'>

export type GlassOtpInputProps = {
  /** How many characters the code has, 4 to 8. Default 6, or as many as `groups` say. */
  length?: number
  /** How many stand together, with a dash between: `[3, 3]`. Default all of them. */
  groups?: readonly number[]
  /** Runs with the whole code when the last cell is filled, by hand, by a paste or by the phone. */
  onComplete?: (code: string) => void
  /** The code is wrong: red, shaken, and taken as a whole. A GlassField's `invalid` does it too. Default false. */
  invalid?: boolean
  /** The code is right: green, and a light runs across. Say it in words as well. Default false. */
  success?: boolean
  /** Dots in place of the characters, for a PIN. Default false. */
  mask?: boolean
  /** The cells are 36 × 44, 44 × 52 or 52 × 60 px. Default `md`. Where there is no room they get narrower. */
  size?: GlassInputSize
  /** Shake from side to side when the code fails its check, as GlassInput does; inside a Field the whole Field shakes. Default `true`. */
  shake?: boolean
  /** Which glass: `hybrid`, the kit's own `liquid` or the milky `frosted` (see glass-surface.tsx). Default: the nearest GlassSurfaceProvider's, else `hybrid`. */
  surface?: GlassSurface
  /** On the row: the room between the cells (`gap-*`, 8 px by default). */
  className?: string
  /** On each cell: a size (`w-*`, `h-*`) or corners (`rounded-*`) of your own. */
  cellClassName?: string
} & Options &
  Pick<ComponentProps<typeof OTPInput>, 'id' | 'autoFocus' | 'aria-label' | 'aria-labelledby' | 'aria-describedby'> &
  Omit<ComponentProps<'div'>, keyof Options | 'children' | 'className' | 'onChange' | 'onSelect' | 'id'>

const CELL: Record<GlassInputSize, { width: string; height: string; corners: string; text: string; caret: string; dot: string }> = {
  sm: { width: 'w-9', height: 'h-11', corners: 'rounded-[12px]', text: 'text-lg', caret: 'h-5', dot: 'size-2' },
  md: { width: 'w-11', height: 'h-13', corners: 'rounded-[14px]', text: 'text-[22px]', caret: 'h-6', dot: 'size-2.5' },
  lg: { width: 'w-13', height: 'h-15', corners: 'rounded-[16px]', text: 'text-[26px]', caret: 'h-7', dot: 'size-3' },
}

/** A digit comes from this far above its place, this small; those of a paste this long (ms) after each other. */
const DROP = { y: -10, scale: 0.6, ms: 600, gap: 35 }
/** Right: how long (ms) after each other the cells turn green and light up. */
const WAVE = 80
// A caret's own blink
const CARET = '@keyframes glass-otp-caret{50%{opacity:0}}'

/** The cells the caret is at: one, or all that are selected. */
const activeOf = (state: OTPInputState) => state.slots.filter((slot) => slot.active).length

/** The lit rim: a ring round the cell that is next, which travels from cell to cell as Listbox's highlight does. (Where several are selected each lights its own; once the code is right, `done`, none is next.) */
function Rim({ root, state, done }: { root: RefObject<HTMLElement | null>; state: OTPInputState; done: boolean }) {
  const ring = useRef<HTMLSpanElement>(null)
  const at = state.slots.findIndex((slot) => slot.active)
  const on = !done && state.focused && activeOf(state) === 1 && !state.disabled
  /** Where it was last lit; null while it is out. */
  const was = useRef<{ x: number; y: number } | null>(null)
  useLayoutEffect(() => {
    const el = ring.current
    const cell = root.current?.querySelectorAll<HTMLElement>('[data-glass-host]')[at]
    if (!on || !el || !cell) return void (was.current = null)
    // (Its place is within the row: the groups are not positioned.)
    const place = () => void Object.assign(el.style, { translate: `${cell.offsetLeft}px ${cell.offsetTop}px`, width: `${cell.offsetWidth}px`, height: `${cell.offsetHeight}px`, borderRadius: getComputedStyle(cell).borderRadius })
    // It lights where it is, and travels from there on.
    const next = { x: cell.offsetLeft, y: cell.offsetTop }
    if (was.current) {
      // (Sent on while it is on its way, as somebody types, it hurries after the caret. Over a long way the spring goes past its place by px, not by a share of it.)
      const late = el.getAnimations().some((move) => (move as CSSTransition).transitionProperty === 'translate')
      el.style.transition = `translate ${late ? '.15s cubic-bezier(0.23,1,0.32,1)' : `.6s ${glide(Math.hypot(next.x - was.current.x, next.y - was.current.y))}`}, opacity .15s ease-out`
      place()
    } else {
      el.style.transition = 'none'
      place()
      el.getBoundingClientRect()
      el.style.transition = 'opacity .15s ease-out'
    }
    was.current = next
    const size = new ResizeObserver(place)
    size.observe(cell)
    return () => size.disconnect()
  }, [root, on, at])
  return (
    // (The glass pictures the page without it.)
    <span aria-hidden data-glass-skip="" ref={ring} className={`pointer-events-none absolute top-0 left-0 motion-reduce:[transition:opacity_.15s_ease-out]! ${on ? '' : 'opacity-0'}`}>
      <span className={`absolute -inset-px rounded-[inherit] border-2 border-[#3291FF] transition-colors duration-150 ${TONES}`} />
    </span>
  )
}
/** Its characters: TONE's red and green, dark or light by the page and, once the cell has its glass, by the tone of that. */
const INKS =
  'group-has-[[aria-invalid=true]]/otp:text-red-700 dark:group-has-[[aria-invalid=true]]/otp:text-red-300 in-data-[glass-tone=light]:group-has-[[aria-invalid=true]]/otp:text-red-700! in-data-[glass-tone=dark]:group-has-[[aria-invalid=true]]/otp:text-red-300! group-data-[tone=green]/otp:text-green-800 dark:group-data-[tone=green]/otp:text-green-400 in-data-[glass-tone=light]:group-data-[tone=green]/otp:text-green-800! in-data-[glass-tone=dark]:group-data-[tone=green]/otp:text-green-400!'
/** The rim of a code that is wrong, or right. */
const TONES =
  'group-has-[[aria-invalid=true]]/otp:border-[#ff383c] group-data-[tone=green]/otp:border-[#34c759]! dark:group-has-[[aria-invalid=true]]/otp:border-[#ff4245] dark:group-data-[tone=green]/otp:border-[#30d158]!'

export function GlassOtpInput({
  groups,
  length = groups?.reduce((sum, count) => sum + count, 0) || 6,
  onComplete,
  invalid = false,
  success = false,
  mask = false,
  size = 'md',
  shake = true,
  surface,
  className = '',
  cellClassName = '',
  controller,
  value: given,
  onPointerDown,
  ref,
  ...rest
}: GlassOtpInputProps) {
  // (`null`, as a server says that there is none, is an empty one.)
  const value = given === null ? '' : given
  const s = CELL[size]
  const made = useGlassSurface(surface, DEFAULT_SURFACE)
  const root = useRef<HTMLDivElement>(null)
  useImperativeHandle(ref, () => root.current as HTMLDivElement, [])
  const [own] = useState(createOTPInputController)
  const code = controller ?? own
  useInputShake(root, shake)
  // (The browser empties the input as its form resets. A value of yours stands, and is what is sent.)
  useReset(root, value === undefined ? null : () => {
    const input = root.current?.querySelector('input')
    if (input && input.value !== value) input.value = value
  })
  const cells = () => [...(root.current?.querySelectorAll<HTMLElement>('[data-glass-host]') ?? [])]

  // Wrong: the whole code is taken, and what is written next takes its place. One that was left by then (your
  // field was off while the code was looked at) is taken as somebody comes back to it.
  useEffect(() => {
    const input = root.current?.querySelector('input')
    if (!invalid || !input) return
    const take = () => input.select()
    if (input === document.activeElement) take()
    input.addEventListener('focus', take)
    input.addEventListener('click', take, { once: true })
    return () => {
      input.removeEventListener('focus', take)
      input.removeEventListener('click', take)
    }
  }, [invalid])

  // Right: a light in each cell, one after another.
  const lit = useRef(success)
  useEffect(() => {
    if (success === lit.current) return
    lit.current = success
    if (!success || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const timers = cells().map((cell, i) => setTimeout(() => lightGlass(cell), i * WAVE))
    return () => timers.forEach(clearTimeout)
  }, [success])

  /** Which cells stand together: as `groups` say, and what is left over at the end. */
  const rows: number[][] = []
  for (let from = 0; from < length; ) {
    const count = Math.max(1, groups?.[rows.length] ?? length)
    rows.push(Array.from({ length: Math.min(count, length - from) }, (_, i) => from + i))
    from += count
  }

  const has = (what: string) => new RegExp(`(^|\\s)!?${what}-`).test(cellClassName)
  const cell = `group/cell [:where(&)]:relative grid min-w-0 shrink place-items-center font-medium tabular-nums select-none ${s.text} ${has('w') ? '' : s.width} ${has('h') ? '' : s.height} ${has('rounded') ? '' : s.corners} ${INPUT_GLASS.fallback.clear} ${cellClassName}`
  return (
    <OTPInput
      ref={root}
      // (It is the input that says so to a screen reader; a Field's own answer goes over it.)
      aria-invalid={invalid || undefined}
      dir="ltr"
      maxLength={length}
      value={value}
      controller={code}
      onValueCommit={(value) => onComplete?.(value)}
      data-tone={success ? 'green' : invalid ? 'red' : undefined}
      // The input lies over the cells, so the press lights the one it goes to: the one that is next, or one that is filled.
      onPointerDown={(event) => {
        onPointerDown?.(event)
        const all = cells()
        const pressed = all.findIndex((one) => one.getBoundingClientRect().right >= event.clientX)
        const hit = all[Math.min(pressed < 0 ? length : pressed, code.getValue().length, length - 1)]
        if (!hit.hasAttribute('data-disabled')) lightGlass(hit)
      }}
      // (With a most of yours alone it is a grid, whose columns may be less than the cells: a row is never less, and stood out of a place with less room.)
      className={`group/otp ${onlyMost(className) ? `${inlineFit(className, 'grid')} auto-cols-[minmax(0,max-content)] grid-flow-col` : `${inlineFit(className)} ${noWider(className)}`} items-center align-middle [&_input]:forced-color-adjust-none [&_input]:autofill:[transition:background-color_999999s_step-end] data-disabled:opacity-40 has-[input:disabled]:opacity-40 ${/(^|\s)!?gap-/.test(className) ? '' : 'gap-2'} ${className}`}
      {...rest}
    >
      {(state) => (
        <>
          <style href="glass-otp-input" precedence="default">
            {CARET}
          </style>
          <Drops root={root} value={state.value} />
          {rows.map((row, g) => (
            <Fragment key={g}>
              {g > 0 && <OTPInputSeparator className={`h-0.5 w-2.5 shrink-0 rounded-full bg-current opacity-40 ${INK}`} />}
              <OTPInputGroup className="flex min-w-0 gap-[inherit]">
                {row.map((i) => (
                  <OTPInputSlot key={i} index={i} data-glass-host="" className={cell}>
                    {({ char, active, hasFakeCaret }) => (
                      <>
                        {/* The glass must be the host's first child. Its light and its shadow are those of an Input of the size. */}
                        <GlassLayer surface={made} tint={INPUT_GLASS.tint} blur={INPUT_GLASS.blur} swell={false} restHeight={INPUT_SIZES[size].h} optics={INPUT_GLASS.optics} />
                        <span
                          data-glass-skip=""
                          style={{ transitionDelay: success ? `${i * WAVE}ms` : undefined }}
                          className={`pointer-events-none absolute -inset-px rounded-[inherit] border-[1.5px] transition-colors duration-150 ${active && activeOf(state) > 1 ? 'border-[#3291FF]' : 'border-transparent'} ${TONES}`}
                        />
                        {char !== null && (
                          <span
                            data-otp-char=""
                            style={{ transitionDelay: success ? `${i * WAVE}ms` : undefined }}
                            className={`relative grid place-items-center transition-colors duration-150 ${INKS}`}
                          >
                            {mask ? <span className={`rounded-full bg-current ${s.dot}`} /> : char}
                          </span>
                        )}
                        {hasFakeCaret && <span className={`relative w-0.5 rounded-full bg-current motion-safe:animate-[glass-otp-caret_1.06s_ease-in-out_infinite] ${s.caret}`} />}
                      </>
                    )}
                  </OTPInputSlot>
                ))}
              </OTPInputGroup>
            </Fragment>
          ))}
          <Rim root={root} state={state} done={success} />
        </>
      )}
    </OTPInput>
  )
}

/** What is new in the cells drops into them, one after another. Nothing plays for what was there from the start. */
function Drops({ root, value }: { root: RefObject<HTMLElement | null>; value: string }) {
  const had = useRef(value)
  useLayoutEffect(() => {
    const before = had.current
    had.current = value
    if (before === value) return
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    let turn = 0
    root.current?.querySelectorAll<HTMLElement>('[data-otp-char]').forEach((char, i) => {
      if (value[i] === before[i]) return
      const wait = { delay: DROP.gap * turn++, fill: 'backwards' } as const
      char.animate({ opacity: [0, 1] }, { duration: 150, easing: 'ease-out', ...wait })
      if (!still) char.animate({ translate: [`0 ${DROP.y}px`, '0 0'], scale: [DROP.scale, 1] }, { duration: DROP.ms, easing: SPRING, ...wait })
    })
  }, [root, value])
  return null
}

export default GlassOtpInput

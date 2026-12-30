'use client'

// GlassStepper — the steps of a longer task, and where in it you are. Round wells joined by a tube:
// go on, and the check draws itself in the step you leave while the tube fills up to the next one,
// which lights as the fill gets there.
//
//   (✓)━━━━━━━(✓)━━━━━━━(3)───────( 4 )
//  Address   Delivery   Payment    Review
//
//   const steps = [{ value: 'address', label: 'Address' }, { value: 'payment', label: 'Payment', description: 'Card or cash' }]
//
//   <GlassStepper steps={steps} value={step} onValueChange={setStep} aria-label="Checkout">
//     <GlassStepperPanel value="address">…</GlassStepperPanel>
//     <GlassStepperPanel value="payment">…</GlassStepperPanel>
//     <GlassStepperPrevious />
//     <GlassStepperNext />
//   </GlassStepper>
//
// Everything before the current step is done, and a done step can be pressed to go back to it; those
// ahead wait for Next, unless `linear={false}`. A step says for itself when it is not so simple:
// `done`, `error`, `disabled`. With `value` and no `onValueChange` it only shows where things stand
// (an order on its way), and nothing in it can be pressed.
// `orientation="vertical"` stands the steps under each other and opens each GlassStepperPanel, a
// direct child of the stepper, under its own step. The horizontal one shows only the current step's
// name in a container under 480 px.
// The wells are RadioGroup's (Checkbox's cap of glass, `useGlassCap`) and the tube is Progress', on
// their own renderer. There is no such part in UI SDK: the list, its buttons and the ARIA are the
// kit's own; Next and Back are GlassButtons, which need UI SDK's packages. Without WebGL2 the wells
// and the tube are plain CSS. COPY VERBATIM. MIT, see LICENSE.

import { Children, createContext, isValidElement, useContext, useEffect, useId, useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type HTMLAttributes, type ReactNode } from 'react'

import { useGlassCap } from './controls/Checkbox'
import { roundRect } from './controls/glass/draw'
import { pressedLens, saturate, sliderOptics, stepSpring, type Spring } from './controls/glass/physics'
import { glassTokens } from './controls/glass/tokens'
import { ControlCanvas, useGlassCanvas } from './controls/glass/useGlassCanvas'
import { useElementSize } from './controls/shared'
import { GlassButton, type GlassButtonProps } from './glass-button'
import { GlassSwap, followGlass } from './glass-layer'
import { EASE, FILLED, INK, fills, giveWay, QUIET, TONE, TRACED, useValue } from './glass-parts'
import { AT_WORK, SpinnerOver } from './glass-spinner'

export type GlassStep<T extends string = string> = {
  value: T
  label: ReactNode
  /** A few words under the label. */
  description?: ReactNode
  /** Whether it is done. Default: every step before the current one is. */
  done?: boolean
  /** Something in it has to be looked at again: its well turns red. */
  error?: boolean
  /** It cannot be gone to, by a press or with Next and Back. */
  disabled?: boolean
}

export type GlassStepperProps<T extends string = string> = {
  steps: readonly GlassStep<T>[]
  /** The current step. */
  value?: T
  /** The step it starts on, when it keeps its own. Default: the first. */
  defaultValue?: T
  /** Called with the step that was pressed, or gone to with Next and Back. */
  onValueChange?: (value: T) => void
  /** Side by side (default), or under each other with each step's panel under it. */
  orientation?: 'horizontal' | 'vertical'
  /** The steps ahead cannot be pressed: they are reached one by one, with Next. Default `true`. */
  linear?: boolean
  /** The wells: 24, 28 or 36 px. Default `md`. */
  size?: 'sm' | 'md' | 'lg'
  /** Colour of the wells and the fill: a hex, rgb() or named colour, not a CSS variable. Defaults to the kit's blue, a shade darker for the white number on it (4.5:1). */
  color?: string
  /** Read out after the name of a done step. Default `'Completed'`. */
  doneLabel?: string
  /** Read out after the name of a step with an `error`. Default `'Needs attention'`. */
  errorLabel?: string
  /** The panels, Next and Back, wherever you want them. */
  children?: ReactNode
  className?: string
} & Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'className' | 'defaultValue' | 'color' | 'onChange'>

export type GlassStepperPanelProps = {
  /** The step it belongs to. */
  value: string
  /** Keep it in the page while another step is current, so its fields keep what was written in them. Default `true`. */
  keepMounted?: boolean
  className?: string
} & Omit<HTMLAttributes<HTMLDivElement>, 'className'>

/** `well`, `tube`: across, in px. `level`: beside a well, what puts the label's first line at its middle. */
const sizes = {
  sm: { well: 24, tube: 4, number: 'text-xs', label: 'text-[13px] leading-[18px]', description: 'text-xs', level: 'py-[3px]' },
  md: { well: 28, tube: 6, number: 'text-[13px]', label: 'text-sm leading-5', description: 'text-[13px] leading-[18px]', level: 'py-1' },
  lg: { well: 36, tube: 8, number: 'text-[15px]', label: 'text-[15px] leading-6', description: 'text-sm leading-5', level: 'py-1.5' },
}
/** From a well to the tube (px): clear of the cap, which is a little larger than its well, and of the tube's own glass. */
const GAP = 10
/** The least a vertical tube is long (px), and with it the least a step is tall. */
const SHORTEST = 20
const least = (size: keyof typeof sizes) => sizes[size].well + 2 * GAP + SHORTEST
const ERROR = '#ff383c'
/** `PICKED`'s: white numbers of 13 px read on it, and the tube between two wells is the same. */
const BLUE = '#1e6ef4'
/** Going on, the next well lights this long (ms) after the tube before it began to fill: as the fill gets there. */
const REACH = 280

/** Progress' design units: a 32-unit track in a tube of 68, and the room its glass and its shadow take around the track. */
const TRACK = 32
const TUBE = 68
const ROOM = { x: 40, top: 34, bottom: 134 }
/** Progress' spring. */
const FILL = { omega: 9, zeta: 0.85 }

type Stepper = {
  steps: readonly GlassStep[]
  index: number
  id: string
  size: keyof typeof sizes
  color?: string
  vertical: boolean
  /** `from`: the step it was asked on. Someone who has left it since is not moved. */
  go: (step: GlassStep | undefined, from: number) => void
}
const StepperContext = createContext<Stepper | null>(null)
const useStepper = () => {
  const stepper = useContext(StepperContext)
  if (!stepper) throw new Error('GlassStepper parts belong inside a <GlassStepper>.')
  return stepper
}

/** The nearest step that can be gone to, on (1) or back (-1). */
function nextTo({ steps, index }: Pick<Stepper, 'steps' | 'index'>, way: 1 | -1) {
  let i = index + way
  while (steps[i]?.disabled) i += way
  return steps[i]
}

/** How far the fill has come. On, one step at a time as it runs along the tube; back, at once. */
function useReached(index: number) {
  const [reached, setReached] = useState(index)
  if (index < reached) setReached(index)
  useLayoutEffect(() => {
    if (index <= reached) return
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return setReached(index)
    const timer = setTimeout(() => setReached(reached + 1), REACH)
    return () => clearTimeout(timer)
  }, [index, reached])
  return reached
}

/** The tube to the next step: Progress' track in its tube of glass, either way up. */
function Tube({ full, vertical, thickness, color, style }: { full: boolean; vertical: boolean; thickness: number; color?: string; style: CSSProperties }) {
  const [ref, box] = useElementSize<HTMLSpanElement>()
  const unit = thickness / TRACK
  const length = vertical ? box.height : box.width
  const fill = useRef<Spring>({ x: full ? 1 : 0, v: 0 })
  const { canvasRef, failed } = useGlassCanvas({
    width: box.width + 2 * ROOM.x * unit,
    height: box.height + (ROOM.top + ROOM.bottom) * unit,
    unit,
    cursorLight: true,
    step(dt, reduced) {
      if (reduced) fill.current = { x: full ? 1 : 0, v: 0 }
      return !reduced && stepSpring(fill.current, full ? 1 : 0, FILL.omega, FILL.zeta, dt)
    },
    draw(bg, _fg, tokens) {
      const x = ROOM.x * unit
      const y = ROOM.top * unit
      const track = (long: number, colour: string) => {
        roundRect(bg, x, y, vertical ? thickness : long, vertical ? long : thickness, thickness / 2)
        bg.fillStyle = colour
        bg.fill()
      }
      track(length, tokens.track)
      const filled = saturate(fill.current.x)
      if (filled > 0) track(Math.max(thickness, filled * length), color ?? tokens.accent)
      const long = length / unit
      const lens = pressedLens(0, { w: long + (TUBE - TRACK), h: TUBE }, { w: long, h: TUBE }, 0, sliderOptics)
      return { ...lens, ...(vertical && { hx: lens.hy, hy: lens.hx }), x: ROOM.x + box.width / unit / 2, y: ROOM.top + box.height / unit / 2, stretchX: 1, stretchY: 1, shiftX: 0, visible: long > 1 }
    },
  })
  return (
    <span ref={ref} aria-hidden className={`pointer-events-none absolute ${vertical ? '' : 'rtl:-scale-x-100'}`} style={style}>
      {/* (Its size is a share of the tube's, not a number: a tube that is getting longer has it on the same frame.) */}
      <ControlCanvas
        ref={canvasRef}
        className="absolute max-w-none"
        style={{ left: -ROOM.x * unit, top: -ROOM.top * unit, width: `calc(100% + ${2 * ROOM.x * unit}px)`, height: `calc(100% + ${(ROOM.top + ROOM.bottom) * unit}px)`, visibility: failed ? 'hidden' : undefined }}
      />
      {/* Without WebGL2: the same track and fill in plain CSS. */}
      {failed && (
        <span className={`absolute inset-0 overflow-hidden rounded-full bg-[#c6c5c9] dark:bg-[#34353b] ${TRACED}`}>
          <span
            className={`absolute inset-0 rounded-full ${FILLED} transition-transform ${EASE} ${vertical ? 'origin-top' : 'origin-left'}`}
            style={{ transform: `scale${vertical ? 'Y' : 'X'}(${full ? 1 : 0})`, background: color ?? glassTokens.light.accent }}
          />
        </span>
      )}
    </span>
  )
}

/** A step's well: its number, a check that draws itself once it is done, or a mark that says to look again. */
function Well({ number, lit, done, error, pressed, still }: { number: number; lit: boolean; done: boolean; error: boolean; pressed: () => boolean; still: boolean }) {
  const { size, color } = useStepper()
  const { well, number: text } = sizes[size]
  const on = lit || error
  const cap = useGlassCap({ box: well, radius: 50, on, pressed, swell: 1.18, color: error ? ERROR : (color ?? BLUE), drawMark: () => {}, mark: null })
  const shown = 'absolute inset-0 grid place-items-center transition-opacity duration-150'
  return (
    <span
      aria-hidden
      data-disabled={still ? '' : undefined}
      className={`relative block shrink-0 rounded-full font-semibold transition-colors duration-150 group-focus-visible/step:outline-2 group-focus-visible/step:outline-offset-2 group-focus-visible/step:outline-[#3291FF] ${text} ${on ? 'text-white [print-color-adjust:exact] forced-colors:forced-color-adjust-none forced-colors:text-[HighlightText]' : 'text-neutral-600 dark:text-neutral-400 in-data-[glass-tone]:text-inherit!'}`}
      style={{ width: well, height: well }}
    >
      {cap}
      <span className={`${shown} tabular-nums ${done || error ? 'opacity-0' : ''}`}>{number}</span>
      <span className={`${shown} ${done && !error ? '' : 'opacity-0'}`}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" className="size-[58%]">
          {/* The kit's own check (`glass-draw` of glass-layer.tsx, its time and its curve), as a transition, so that it only plays when a step gets done */}
          <path pathLength={1} strokeDasharray={1} strokeDashoffset={done ? 0 : 1} d="m5 12.5 4.5 4.5L19 7.5" className={done ? 'motion-safe:transition-[stroke-dashoffset] motion-safe:duration-[420ms] motion-safe:ease-[cubic-bezier(0.65,0,0.35,1)]' : ''} />
        </svg>
      </span>
      {/* Glyph has this mark only in a circle of its own, and the well is one */}
      <span className={`${shown} ${error ? '' : 'opacity-0'}`}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" className="size-[58%]">
          <path d="M12 5v8.5M12 18.5h.01" />
        </svg>
      </span>
    </span>
  )
}

export function GlassStepper<T extends string>({
  steps,
  value,
  defaultValue,
  onValueChange,
  orientation = 'horizontal',
  linear = true,
  size = 'md',
  color,
  doneLabel = 'Completed',
  errorLabel = 'Needs attention',
  children,
  className = '',
  'aria-label': name,
  ...rest
}: GlassStepperProps<T>) {
  const id = useId()
  const root = useRef<HTMLDivElement>(null)
  const pressed = useRef(-1)
  const [current, setCurrent] = useValue<T | undefined>(value, defaultValue, (next) => next !== undefined && onValueChange?.(next))
  const index = steps.findIndex((step, i) => (current === undefined ? i === 0 : step.value === current))
  const reached = useReached(index)
  const vertical = orientation === 'vertical'
  const live = value === undefined || !!onValueChange
  const s = sizes[size]

  /** The step on the page now, for an answer that comes late (-2: none, it has been taken out). */
  const at = useRef(index)
  useEffect(() => {
    at.current = index
    return () => void (at.current = -2)
  }, [index])

  const stepper = useMemo<Stepper>(
    () => ({ steps, index, id, size, color, vertical, go: (step, from) => step && from === at.current && setCurrent(step.value as T) }),
    [steps, index, id, size, color, vertical, setCurrent],
  )

  const before = useRef(index)
  useLayoutEffect(() => {
    if (before.current === index || !root.current) return
    // The focus of someone who pressed Next inside a panel goes along to the next one: shut, a panel would drop it.
    const panel = (i: number) => root.current?.querySelector<HTMLElement>(`[role=group][aria-labelledby="${id}-${i}"]`)
    if (panel(before.current)?.contains(document.activeElement)) panel(index)?.focus({ preventScroll: true })
    // A panel that opens moves what is under it: the glass there follows.
    if (vertical) followGlass(root.current)
    before.current = index
  }, [index, vertical, id])

  const all = Children.toArray(children)
  // (A panel is told by its `value`, not by its type: handed over by a server component it has another one.)
  const stepOf = (child: ReactNode) => (isValidElement<{ value?: unknown }>(child) ? steps.findIndex((step) => step.value === child.props.value) : -1)
  const passed = Math.min(index, reached + 1)
  const Step = live ? 'button' : 'span'

  return (
    <div ref={root} className={`not-prose @container ${fills(className)} [:where(&)]:text-start ${className}`} {...rest}>
      <StepperContext.Provider value={stepper}>
        <ol aria-label={name} className={vertical ? 'flex flex-col' : 'flex'}>
          {steps.map((step, i) => {
            const isCurrent = i === index
            const isDone = step.done ?? i < index
            const open = live && !isCurrent && !step.disabled && (!linear || isDone || step.error)
            // What it shows follows the fill; what it is does not wait.
            const done = step.done ?? i < passed
            const words = (
              <span className={`flex min-w-0 flex-col ${vertical ? `text-start ${s.level}` : 'max-w-full items-center text-center @max-[480px]:sr-only'}`}>
                <span id={`${id}-${i}`} className={`max-w-full font-medium text-pretty break-words transition-colors duration-150 ${s.label} ${isCurrent ? INK : `${QUIET} ${open ? 'group-hover/step:text-neutral-900 dark:group-hover/step:text-white in-data-[glass-tone]:group-hover/step:text-inherit!' : ''}`}`}>
                  {step.label}
                </span>
                {step.description && <span className={`max-w-full text-pretty break-words ${QUIET} ${s.description}`}>{step.description}</span>}
                {(isDone || step.error) && <span className="sr-only">{step.error ? errorLabel : doneLabel}</span>}
              </span>
            )
            const last = i === steps.length - 1
            return (
              <li key={step.value} aria-current={isCurrent ? 'step' : undefined} className={vertical ? 'relative' : 'relative flex min-w-0 flex-1 flex-col items-center px-1'} style={vertical && !last ? { minHeight: least(size) } : undefined}>
                {!last && (
                  <Tube
                    full={done}
                    vertical={vertical}
                    thickness={s.tube}
                    color={color ?? BLUE}
                    style={
                      vertical
                        ? { insetInlineStart: (s.well - s.tube) / 2, top: s.well + GAP, bottom: GAP, width: s.tube }
                        : { insetInlineStart: `calc(50% + ${s.well / 2 + GAP}px)`, top: (s.well - s.tube) / 2, width: `calc(100% - ${s.well + 2 * GAP}px)`, height: s.tube }
                    }
                  />
                )}
                {/* (Pressed 8 px past its edge too: on a phone a step is its well alone. Standing, it gives way towards its well, which stays over the tube.) */}
                <Step
                  {...(live && { type: 'button' as const, 'aria-disabled': open ? undefined : true, tabIndex: open ? undefined : -1 })}
                  onClick={open ? () => setCurrent(step.value) : undefined}
                  data-glass-pick={open ? '' : undefined}
                  onPointerDown={() => (pressed.current = open ? i : -1)}
                  onPointerUp={() => (pressed.current = -1)}
                  onPointerLeave={() => (pressed.current = -1)}
                  onPointerCancel={() => (pressed.current = -1)}
                  className={`group/step relative flex max-w-full outline-none select-none before:absolute before:-inset-2 transition-[scale] duration-150 ${open ? 'cursor-pointer motion-safe:active:scale-[0.97]' : 'cursor-default'} ${vertical ? 'origin-left items-start gap-3 rtl:origin-right' : 'flex-col items-center gap-2'} ${step.disabled ? 'opacity-40' : ''}`}
                >
                  <Well number={i + 1} lit={done || i <= Math.min(index, reached)} done={done} error={!!step.error} pressed={() => pressed.current === i} still={!open} />
                  {words}
                </Step>
                {vertical && all.filter((child) => stepOf(child) === i)}
              </li>
            )
          })}
        </ol>
        {/* The current step, for a container with no room for every name, and read out when it changes. */}
        <p aria-live="polite" className={`mt-3 text-center ${vertical ? 'sr-only' : '@min-[480px]:sr-only'}`}>
          <span className={`block font-medium ${INK} ${s.label}`}>{steps[index]?.label}</span>
          {steps[index]?.description && <span className={`block ${QUIET} ${s.description}`}>{steps[index].description}</span>}
        </p>
        {vertical ? all.filter((child) => stepOf(child) < 0) : children}
      </StepperContext.Provider>
    </div>
  )
}

/** What a step holds, shown while it is the current one. In a vertical stepper it opens under its step. */
export function GlassStepperPanel({ value, keepMounted = true, className = '', children, ...rest }: GlassStepperPanelProps) {
  const { steps, index, id, vertical, size } = useStepper()
  const i = steps.findIndex((step) => step.value === value)
  const current = i >= 0 && i === index
  // Without `keepMounted` what it holds goes when it has shut, not while it closes: what is under it would jump.
  const [held, setHeld] = useState(current)
  if (current && !held) setHeld(true)
  useEffect(() => {
    if (current) return
    const timer = setTimeout(() => setHeld(false), 300)
    return () => clearTimeout(timer)
  }, [current])
  // What a shut step has to spare for its tube goes as its panel comes: under one that shuts and one that opens, nothing dips.
  const last = i === steps.length - 1
  const [spare, setSpare] = useState(0)
  useLayoutEffect(() => {
    const words = vertical && !last && document.getElementById(`${id}-${i}`)?.parentElement
    if (!words) return setSpare(0)
    const measure = () => setSpare(Math.max(0, least(size) - Math.max(sizes[size].well, words.offsetHeight)))
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(words)
    return () => observer.disconnect()
  }, [vertical, last, id, i, size])
  const group = { role: 'group', tabIndex: -1, 'aria-labelledby': i < 0 ? undefined : `${id}-${i}` }
  const inside = (keepMounted || held) && children
  if (!vertical) {
    return (
      <div {...group} hidden={!current} className={`outline-none transition-opacity duration-150 starting:opacity-0 ${giveWay(className, 'pt-6')} ${className}`} {...rest}>
        {inside}
      </div>
    )
  }
  return (
    // (Visible at once on its way in, so that it can take the focus.)
    <div
      className={`grid ${EASE} ${current ? 'grid-rows-[1fr] transition-[grid-template-rows,margin-bottom]' : 'invisible grid-rows-[0fr] transition-[grid-template-rows,margin-bottom,visibility]'}`}
      style={{ paddingInlineStart: sizes[size].well + 12, marginBottom: current ? 0 : spare }}
    >
      {/* (Cut while it opens, with 16 px to spare for the glass inside, which reaches a little past its edge.) */}
      <div className="-mx-4 min-h-0 overflow-hidden">
        <div {...group} className={`px-4 pt-2 pb-6 outline-none transition-opacity duration-150 ${current ? '' : 'opacity-0'} ${className}`} {...rest}>
          {inside}
        </div>
      </div>
    </div>
  )
}

const Says = createContext<Pick<GlassButtonProps, 'children' | 'icon' | 'iconPosition'>>({})
/** What Next says, with its icon, or the spinner in the place of both. (By context: the GlassSwap of GlassButton would build it anew as one piece whenever the words change.) */
function Words() {
  const { children, icon, iconPosition } = useContext(Says)
  return (
    <SpinnerOver>
      {icon && iconPosition === 'start' && <GlassSwap>{icon}</GlassSwap>}
      <GlassSwap>{children}</GlassSwap>
      {icon && iconPosition === 'end' && <GlassSwap>{icon}</GlassSwap>}
    </SpinnerOver>
  )
}

/**
 * On to the next step: a GlassButton, with its props. `onClick` runs first: return `false`, or a
 * Promise of it, to stay; a Promise keeps the button pending until it settles, and one that fails
 * stays too, and so does one that settles after the step was left another way. On the last step it
 * only runs your `onClick`, or sends the form with `type="submit"` (without either it is disabled there).
 * It is Apple's blue, unless you bring a `bg-*` of your own or `material="clear"`.
 */
export function GlassStepperNext({ children = 'Next', material = 'tinted', icon, iconPosition = 'end', className = '', onClick, disabled, ...rest }: GlassButtonProps) {
  const stepper = useStepper()
  const to = nextTo(stepper, 1)
  const colour = material === 'tinted' && !/(^|\s)!?bg-/.test(className) ? TONE.blue.solid : ''
  return (
    <Says.Provider value={{ children, icon, iconPosition }}>
      <GlassButton
        focusableWhenDisabled
        material={material}
        icon={rest.asChild ? icon : undefined}
        iconPosition={iconPosition}
        className={`${AT_WORK} ${colour} ${className}`}
        disabled={disabled || (!to && !onClick && rest.type !== 'submit')}
        onClick={(event, ...more) => {
          const go = (stay: unknown) => void (stay !== false && !event.defaultPrevented && stepper.go(to, stepper.index))
          const answer: unknown = onClick?.(event, ...more)
          return typeof (answer as PromiseLike<unknown> | undefined)?.then === 'function' ? Promise.resolve(answer).then(go) : go(answer)
        }}
        {...rest}
      >
        {/* (An element of yours is the button itself, with what is in it, and an icon stands beside that.) */}
        {rest.asChild ? children : <Words />}
      </GlassButton>
    </Says.Provider>
  )
}

/** Back to the step before: a GlassButton, with its props. Disabled on the first step. */
export function GlassStepperPrevious({ children = 'Back', onClick, disabled, ...rest }: GlassButtonProps) {
  const stepper = useStepper()
  const to = nextTo(stepper, -1)
  return (
    <GlassButton
      focusableWhenDisabled
      disabled={disabled || !to}
      onClick={(event, ...more) => {
        const answer = onClick?.(event, ...more)
        if (!event.defaultPrevented) stepper.go(to, stepper.index)
        return answer
      }}
      {...rest}
    >
      {children}
    </GlassButton>
  )
}

export default GlassStepper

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
// and the tube are plain CSS. COPY VERBATIM. MIT — https://github.com/bilalgursen/liquid-glass

import { Children, createContext, isValidElement, useContext, useEffect, useId, useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type HTMLAttributes, type ReactElement, type ReactNode } from 'react'

import { useGlassCap } from './controls/Checkbox'
import { roundRect } from './controls/glass/draw'
import { pressedLens, saturate, sliderOptics, stepSpring, type Spring } from './controls/glass/physics'
import { glassTokens } from './controls/glass/tokens'
import { useGlassCanvas } from './controls/glass/useGlassCanvas'
import { useElementSize } from './controls/shared'
import { GlassButton, type GlassButtonProps } from './glass-button'
import { followGlass } from './glass-layer'
import { EASE, useValue } from './glass-parts'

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
  /** Colour of the wells and the fill: a hex, rgb() or named colour, not a CSS variable. Defaults to the kit's blue. */
  color?: string
  /** Read out after the name of a done step. Default `'Completed'`. */
  doneLabel?: string
  /** Read out after the name of a step with an `error`. Default `'Needs attention'`. */
  errorLabel?: string
  /** The panels, Next and Back, wherever you want them. */
  children?: ReactNode
  className?: string
} & Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'className' | 'defaultValue' | 'color'>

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
/** The least a vertical tube is long (px). */
const SHORTEST = 20
const ERROR = '#ff383c'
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
  go: (step: GlassStep | undefined) => void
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
      <canvas
        ref={canvasRef}
        className="absolute max-w-none"
        style={{ left: -ROOM.x * unit, top: -ROOM.top * unit, width: `calc(100% + ${2 * ROOM.x * unit}px)`, height: `calc(100% + ${(ROOM.top + ROOM.bottom) * unit}px)`, visibility: failed ? 'hidden' : undefined }}
      />
      {/* Without WebGL2: the same track and fill in plain CSS. */}
      {failed && (
        <span className="absolute inset-0 overflow-hidden rounded-full bg-[#c6c5c9] dark:bg-[#34353b]">
          <span
            className={`absolute inset-0 rounded-full motion-safe:transition-transform motion-safe:duration-300 ${vertical ? 'origin-top' : 'origin-left'}`}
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
  const cap = useGlassCap({ box: well, radius: 50, on: lit || error, pressed, swell: 1.18, color: error ? ERROR : color, drawMark: () => {}, mark: null })
  const shown = 'absolute inset-0 grid place-items-center transition-opacity duration-150'
  return (
    <span
      aria-hidden
      data-disabled={still ? '' : undefined}
      className={`relative block shrink-0 rounded-full font-semibold transition-colors duration-150 group-focus-visible/step:outline-2 group-focus-visible/step:outline-offset-2 group-focus-visible/step:outline-[#3291FF] ${text} ${lit || error ? 'text-white' : 'text-neutral-600 dark:text-neutral-400'}`}
      style={{ width: well, height: well }}
    >
      {cap}
      <span className={`${shown} tabular-nums ${done || error ? 'opacity-0' : ''}`}>{number}</span>
      <span className={`${shown} ${done && !error ? '' : 'opacity-0'}`}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" className="size-[58%]">
          <path pathLength={1} strokeDasharray={1} strokeDashoffset={done ? 0 : 1} d="m5 12.5 4.5 4.5L19 7.5" className={done ? 'motion-safe:transition-[stroke-dashoffset] motion-safe:duration-[420ms] motion-safe:ease-[cubic-bezier(0.65,0,0.35,1)]' : ''} />
        </svg>
      </span>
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
  const [current, setCurrent] = useValue<T | undefined>(value, defaultValue ?? steps[0]?.value, (next) => next !== undefined && onValueChange?.(next))
  const index = steps.findIndex((step) => step.value === current)
  const reached = useReached(index)
  const vertical = orientation === 'vertical'
  const live = value === undefined || !!onValueChange
  const s = sizes[size]

  const stepper = useMemo<Stepper>(() => ({ steps, index, id, size, color, vertical, go: (step) => step && setCurrent(step.value as T) }), [steps, index, id, size, color, vertical, setCurrent])

  // A panel that opens moves what is under it: the glass there follows.
  const before = useRef(index)
  useEffect(() => {
    if (before.current !== index && vertical && root.current) followGlass(root.current)
    before.current = index
  }, [index, vertical])

  const all = Children.toArray(children)
  const isPanel = (child: ReactNode): child is ReactElement<GlassStepperPanelProps> => isValidElement(child) && child.type === GlassStepperPanel
  const passed = Math.min(index, reached + 1)
  const Step = live ? 'button' : 'span'

  return (
    <div ref={root} className={`@container w-full ${className}`} {...rest}>
      <StepperContext.Provider value={stepper}>
        <ol aria-label={name} className={vertical ? 'flex flex-col' : 'flex'}>
          {steps.map((step, i) => {
            const isCurrent = i === index
            const isDone = step.done ?? i < index
            const open = live && !isCurrent && !step.disabled && (!linear || isDone || step.error)
            // What it shows follows the fill; what it is does not wait.
            const done = step.done ?? i < passed
            const words = (
              <span className={`flex min-w-0 flex-col ${vertical ? `text-start ${s.level}` : 'max-w-full items-center text-center @max-[479px]:sr-only'}`}>
                <span id={`${id}-${step.value}`} className={`font-medium text-pretty transition-colors duration-150 ${s.label} ${isCurrent ? 'text-neutral-900 dark:text-white' : `text-neutral-600 dark:text-neutral-400 ${open ? 'group-hover/step:text-neutral-900 dark:group-hover/step:text-white' : ''}`}`}>
                  {step.label}
                </span>
                {step.description && <span className={`text-pretty text-neutral-600 dark:text-neutral-400 ${s.description}`}>{step.description}</span>}
                {(isDone || step.error) && <span className="sr-only">{step.error ? errorLabel : doneLabel}</span>}
              </span>
            )
            const last = i === steps.length - 1
            return (
              <li key={step.value} aria-current={isCurrent ? 'step' : undefined} className={vertical ? 'relative' : 'relative flex min-w-0 flex-1 flex-col items-center px-1'} style={vertical && !last ? { minHeight: s.well + 2 * GAP + SHORTEST } : undefined}>
                {!last && (
                  <Tube
                    full={done}
                    vertical={vertical}
                    thickness={s.tube}
                    color={color}
                    style={
                      vertical
                        ? { insetInlineStart: (s.well - s.tube) / 2, top: s.well + GAP, bottom: GAP, width: s.tube }
                        : { insetInlineStart: `calc(50% + ${s.well / 2 + GAP}px)`, top: (s.well - s.tube) / 2, width: `calc(100% - ${s.well + 2 * GAP}px)`, height: s.tube }
                    }
                  />
                )}
                {/* (Pressed 8 px past its edge too: on a phone a step is its well alone.) */}
                <Step
                  {...(live && { type: 'button' as const, 'aria-disabled': open ? undefined : true, tabIndex: open ? undefined : -1 })}
                  onClick={open ? () => setCurrent(step.value) : undefined}
                  onPointerDown={() => (pressed.current = open ? i : -1)}
                  onPointerUp={() => (pressed.current = -1)}
                  onPointerLeave={() => (pressed.current = -1)}
                  onPointerCancel={() => (pressed.current = -1)}
                  className={`group/step relative flex max-w-full outline-none select-none before:absolute before:-inset-2 ${open ? 'cursor-pointer' : 'cursor-default'} ${vertical ? 'items-start gap-3' : 'flex-col items-center gap-2'} ${step.disabled ? 'opacity-40' : ''}`}
                >
                  <Well number={i + 1} lit={done || i <= Math.min(index, reached)} done={done} error={!!step.error} pressed={() => pressed.current === i} still={!open} />
                  {words}
                </Step>
                {vertical && all.filter((child) => isPanel(child) && child.props.value === step.value)}
              </li>
            )
          })}
        </ol>
        {/* The current step, for a container with no room for every name, and read out when it changes. */}
        <p aria-live="polite" className={`mt-3 text-center ${vertical ? 'sr-only' : '@min-[480px]:sr-only'}`}>
          <span className={`block font-medium text-neutral-900 dark:text-white ${s.label}`}>{steps[index]?.label}</span>
          {steps[index]?.description && <span className={`block text-neutral-600 dark:text-neutral-400 ${s.description}`}>{steps[index].description}</span>}
        </p>
        {vertical ? all.filter((child) => !isPanel(child)) : children}
      </StepperContext.Provider>
    </div>
  )
}

/** What a step holds, shown while it is the current one. In a vertical stepper it opens under its step. */
export function GlassStepperPanel({ value, keepMounted = true, className = '', children, ...rest }: GlassStepperPanelProps) {
  const { steps, index, id, vertical, size } = useStepper()
  const current = steps[index]?.value === value
  if (!vertical) {
    if (!current && !keepMounted) return null
    return (
      <div role="group" aria-labelledby={`${id}-${value}`} hidden={!current} className={`transition-opacity duration-200 starting:opacity-0 ${className}`} {...rest}>
        {children}
      </div>
    )
  }
  return (
    <div className={`grid transition-[grid-template-rows,visibility] ${EASE} ${current ? 'grid-rows-[1fr]' : 'invisible grid-rows-[0fr]'}`} style={{ paddingInlineStart: sizes[size].well + 12 }}>
      {/* (Cut while it opens, with 16 px to spare for the glass inside, which reaches a little past its edge.) */}
      <div className="-mx-4 min-h-0 overflow-hidden">
        <div role="group" aria-labelledby={`${id}-${value}`} className={`px-4 pt-2 pb-6 transition-opacity duration-150 ${current ? '' : 'opacity-0'} ${className}`} {...rest}>
          {(current || keepMounted) && children}
        </div>
      </div>
    </div>
  )
}

/**
 * On to the next step: a GlassButton, with its props. `onClick` runs first: return `false`, or a
 * Promise of it, to stay; a Promise keeps the button pending until it settles, and one that fails
 * stays too. On the last step it only runs your `onClick` (without one it is disabled there).
 */
export function GlassStepperNext({ children = 'Next', onClick, disabled, ...rest }: GlassButtonProps) {
  const stepper = useStepper()
  const to = nextTo(stepper, 1)
  return (
    <GlassButton
      focusableWhenDisabled
      disabled={disabled || (!to && !onClick)}
      onClick={(event, ...more) => {
        const go = (stay: unknown) => void (stay !== false && !event.defaultPrevented && stepper.go(to))
        const answer: unknown = onClick?.(event, ...more)
        return answer instanceof Promise ? answer.then(go) : go(answer)
      }}
      {...rest}
    >
      {children}
    </GlassButton>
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
        onClick?.(event, ...more)
        if (!event.defaultPrevented) stepper.go(to)
      }}
      {...rest}
    >
      {children}
    </GlassButton>
  )
}

export default GlassStepper

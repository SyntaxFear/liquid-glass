'use client'

// GlassToggle — a button that stays down: Bold, Mute, Favourite. Pressed, blue glass floods it from
// where the press landed; pressed again, the blue runs back to the point of that press.
//
//   <GlassToggle icon={<Star />} pressedIcon={<StarFilled />} aria-label="Favourite" />   // a square
//   <GlassToggle icon={<Mic />} pressedIcon={<MicOff />} tone="red">Mute</GlassToggle>
//   <GlassToggle pressed={pinned} onPressedChange={setPinned}>Pin</GlassToggle>
//
// It is a GlassButton, with its sizes, its swell and its light. `tone` is the colour it takes, and
// `pressedIcon` the icon that takes the other's place (an outline that fills). A toggle that is an
// icon alone is square and needs an `aria-label`. Its name stays the same pressed or not: a screen
// reader says which it is, so write Mute and Mute, not Mute and Unmute.
// A setting that is on or off is a Switch; a toggle is the state of a tool, or of the thing beside
// it. Several that belong together are a GlassToggleGroup.
// UI SDK's Toggle owns the behaviour (the state, the keys, ARIA); the kit's engine owns the glass.
// Needs @ui-sdk/core and @ui-sdk/react. Under reduced motion the colour fades in where it stands.
// Without WebGL2 it is a plain frosted button that fills with the flat colour in the same way.
// COPY VERBATIM. MIT, see LICENSE.

import { Toggle, type ToggleOptions } from '@ui-sdk/react/toggle'
import { createContext, useContext, useLayoutEffect, useRef, type ComponentProps, type ReactNode, type RefObject } from 'react'

import { BUTTON_SQUARE, GlassButton, type GlassButtonProps, type GlassButtonSize } from './glass-button'
import { GlassLayer } from './glass-layer'
import { FRAMED, PICKED, PICKED_RED, SLIDE, type GlassTone } from './glass-parts'

export { createToggleController } from '@ui-sdk/react/toggle'

export type GlassToggleProps = {
  /** Its word. Without one it is a square for its icon, and needs an `aria-label`. */
  children?: ReactNode
  /** An icon element (e.g. a Hugeicons icon). */
  icon?: ReactNode
  /** The icon while it is pressed, coming in out of a blur in the other's place. Default: `icon`. */
  pressedIcon?: ReactNode
  /** The side of the word the icon stands on. Default `start`. */
  iconPosition?: 'start' | 'end'
  /** The glass it takes while it is pressed: `blue`, `green`, `orange`, `red`, or `neutral`, the page's own black or white. Default `blue`. */
  tone?: GlassTone
  /** 32, 40, 48 or 64 px tall, as GlassButton. Default `md`. */
  size?: GlassButtonSize
  /** Whether it is pressed, when it is yours to keep. */
  pressed?: boolean
  /** Whether it is pressed at first, when it keeps that itself. Default false. */
  defaultPressed?: boolean
  /** Runs with the new state; `details.cancel()` leaves it as it was. */
  onPressedChange?: ToggleOptions['onPressedChange']
  /** Dimmed, and it keeps its state. Default false. */
  disabled?: boolean
  /** Presses it from anywhere; made with `createToggleController()`. */
  controller?: ToggleOptions['controller']
  /** On the button: a width or corners of your own. */
  className?: string
} & Pick<GlassButtonProps, 'surface' | 'tint' | 'pull' | 'tempo'> &
  Omit<ComponentProps<typeof Toggle>, 'children' | 'className' | 'render'>

/** The colour of what is pressed, and the words on it (4.5:1 on each): GlassToggleGroup's too. */
export const TOGGLE_TONE: Record<GlassTone, { fill: string; ink: string }> = {
  // Neutral is the page's own black or white, solid as the other tones are.
  neutral: { fill: 'bg-neutral-900 dark:bg-white', ink: 'data-pressed:text-white! dark:data-pressed:text-neutral-900!' },
  blue: { fill: PICKED, ink: 'data-pressed:text-white!' },
  green: { fill: 'bg-[#34c759] dark:bg-[#30d158]', ink: 'data-pressed:text-neutral-950!' },
  orange: { fill: 'bg-[#ff8d28] dark:bg-[#ff9230]', ink: 'data-pressed:text-neutral-950!' },
  red: { fill: PICKED_RED, ink: 'data-pressed:text-white!' },
}

/** In as a plain part that moves (EASE), out as whatever leaves. */
const FLOOD = { in: SLIDE, out: { duration: 150, easing: 'cubic-bezier(0.23,1,0.32,1)' } }
/** A change that comes this long after a press (ms) is that press's. */
const ITS_OWN = 500

/**
 * What fills a pressed control lies under its words. Off (`data-off`) it is not there, but for a
 * control about to be pressed: it is cut to nothing then, and glass in it is drawn in time.
 */
export const FLOODS = `${FRAMED} pointer-events-none absolute -z-1 data-off:hidden data-off:[clip-path:circle(0)] [:is(:hover,:active,:focus-visible)>&]:block`
/**
 * How it comes and goes (`fill`, the control's child with `FLOODS`): a circle that grows from where
 * the press landed until it covers the control, and closes on the point of the press that lets go.
 * From the middle for a key, or a change your code made. One turned round half way goes on from
 * where it is; what was pressed from the start is there from the start.
 */
export function useFlood(fill: RefObject<HTMLElement | null>, on: boolean) {
  const was = useRef(on)
  const landed = useRef({ x: 0, y: 0, at: -Infinity })
  const run = useRef<Animation>(undefined)

  useLayoutEffect(() => {
    const control = fill.current?.parentElement
    const press = (event: MouseEvent) => {
      // (A key's click lands nowhere.)
      landed.current = { x: event.clientX, y: event.clientY, at: event.detail ? performance.now() : -Infinity }
    }
    control?.addEventListener('click', press, true)
    return () => control?.removeEventListener('click', press, true)
  }, [fill])

  useLayoutEffect(() => {
    const el = fill.current
    if (!el || was.current === on) return
    was.current = on
    // (It is there until it has run dry.)
    el.style.display = 'block'
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    const running = run.current?.playState === 'running'
    const now = getComputedStyle(el)
    const from = still ? (running ? now.opacity : on ? '0' : '1') : running ? now.clipPath : ''
    const box = el.getBoundingClientRect()
    const press = landed.current
    // (The control may be swollen: the circle is measured in the control's own px.)
    const scale = box.width / Math.max(1, el.offsetWidth)
    const own = performance.now() - press.at < ITS_OWN
    const x = own ? (press.x - box.left) / scale : el.offsetWidth / 2
    const y = own ? (press.y - box.top) / scale : el.offsetHeight / 2
    // (Its furthest corner, and what the glass swells past it.)
    const far = Math.hypot(Math.max(x, el.offsetWidth - x), Math.max(y, el.offsetHeight - y)) + 8
    const circle = (r: number) => `circle(${r}px at ${x}px ${y}px)`
    const frames = still
      ? [
          { opacity: from, clipPath: 'none' },
          { opacity: on ? '1' : '0', clipPath: 'none' },
        ]
      : [{ clipPath: from || circle(on ? 0 : far) }, { clipPath: circle(on ? far : 0) }]
    run.current?.cancel()
    const next = el.animate(frames, { ...(on ? FLOOD.in : FLOOD.out), ...(still ? { duration: 150 } : {}), fill: 'forwards' })
    run.current = next
    next.onfinish = () => {
      el.style.display = ''
      next.cancel()
    }
  }, [fill, on])
  useLayoutEffect(() => () => run.current?.cancel(), [])
}

/**
 * The blue glass over the clear one: a second glass in the same button, which hears the button's
 * pointer and so swells exactly as the first does (its own scale is the button's already, hence
 * none). Off, it is in no other glass's picture of the page, and the flash of a press belongs to the
 * clear glass (`data-disabled`). GlassFollowButton's too, which has it the other way round.
 */
export function Flood() {
  const { on, tone } = useContext(Pressed)
  const fill = useRef<HTMLSpanElement>(null)
  useFlood(fill, on)
  return (
    <span ref={fill} aria-hidden data-glass-host="" data-off={on ? undefined : ''} data-glass-skip={on ? undefined : ''} data-disabled={on ? undefined : ''} className={`${FLOODS} -inset-px rounded-[inherit] [scale:none]! ${TOGGLE_TONE[tone].fill}`}>
      <GlassLayer material="tinted" trigger="button" pull={false} />
    </span>
  )
}
/** By context, not by props: GlassButton's GlassSwap builds anew whatever is given something else. */
export const Pressed = createContext<{ on: boolean; tone: GlassTone }>({ on: false, tone: 'blue' })

/** Covered, the clear glass goes: its shadow and its rim would show round the blue. It is back at once as the blue runs out. */
const COVERED = '[&>glass-canvas]:transition-opacity [&>glass-canvas]:duration-0 data-pressed:[&>glass-canvas]:opacity-0 data-pressed:[&>glass-canvas]:delay-150 data-pressed:[&>glass-canvas]:duration-150'

export function GlassToggle({ children, icon, pressedIcon, iconPosition = 'start', tone = 'blue', size = 'md', surface, tint, pull, tempo, className = '', ...rest }: GlassToggleProps) {
  const alone = children === undefined || children === null
  const square = alone && !/(^|\s)!?w-/.test(className) ? BUTTON_SQUARE[size] : ''
  return (
    <Toggle
      {...rest}
      render={(props, { pressed }) => {
        const mark = pressed ? (pressedIcon ?? icon) : icon
        return (
          <Pressed.Provider value={{ on: pressed, tone }}>
            <GlassButton
              {...props}
              size={size}
              icon={alone ? undefined : mark}
              iconPosition={iconPosition}
              surface={surface}
              tint={tint}
              pull={pull}
              tempo={tempo}
              className={`transition-[color] duration-150 ${COVERED} ${TOGGLE_TONE[tone].ink} ${square} ${className}`}
            >
              <Flood />
              {alone ? mark : children}
            </GlassButton>
          </Pressed.Provider>
        )
      }}
    />
  )
}

export default GlassToggle

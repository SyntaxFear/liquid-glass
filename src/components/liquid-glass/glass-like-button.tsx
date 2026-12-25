'use client'

// GlassLikeButton — a heart and how many have pressed it. Pressed, the heart fills from its middle and
// swells, and the number turns to one more; pressed again, both go back.
//
//   <GlassLikeButton count={1283} />
//   <GlassLikeButton count={post.likes} defaultPressed={post.liked} onPressedChange={(liked) => save(post.id, liked)} />
//   <GlassLikeButton variant="soft" size="sm" count={12} />        // in a card, a row, a comment
//   <GlassLikeButton icon={<ThumbIcon />} tone="blue" label="Helpful" showLabel count={48} />
//
// `count` is how many there are, the visitor's own among them if it is pressed. A press adds one or takes
// it away here, until you give another `count`: so it is right whether you count again yourself, fetch
// the number anew, or do nothing.
// It is shown at once. Return a promise from `onPressedChange`, and if that fails the heart and the
// number go back, the button shakes, and a screen reader hears `errorLabel`.
// `variant` is where it stands: `glass`, a GlassButton on the page; `soft`, a GlassSoftButton inside
// something that is glass or a panel already, or in a long list: it has no canvas of its own.
// UI SDK's Toggle owns the behaviour (the state, the keys, ARIA). Its name stays the same pressed or not:
// a screen reader says which it is. Needs @ui-sdk/core and @ui-sdk/react. Under reduced motion the colour
// fades in and nothing swells. Without WebGL2 it is a plain frosted button.
// COPY VERBATIM. MIT, see LICENSE.

import { Toggle, type ToggleOptions } from '@ui-sdk/react/toggle'
import { createContext, useContext, useImperativeHandle, useLayoutEffect, useRef, useState, type ComponentProps, type ReactNode, type RefObject } from 'react'

import { BUTTON_SQUARE, GlassButton, type GlassButtonProps } from './glass-button'
import { GlassCounter } from './glass-counter'
import { usePageLocale } from './glass-dates'
import { FULL, SPRING, SWELL, ownWidth, still, type GlassTone } from './glass-parts'
import { usePressed, useRefusal, type PressedOptions } from './glass-pressed'
import { GlassSoftButton } from './glass-soft-button'

export { createToggleController } from '@ui-sdk/react/toggle'

export type GlassLikeButtonSize = 'sm' | 'md' | 'lg'

type Details = Parameters<NonNullable<ToggleOptions['onPressedChange']>>[1]

export type GlassLikeButtonProps = {
  /** How many there are, the visitor's own among them if it is pressed. Without it the button is a square for its icon. */
  count?: number | null
  /** Whether it is pressed, when it is yours to keep. */
  pressed?: boolean
  /** Whether it is pressed at first, when it keeps that itself. Default false. */
  defaultPressed?: boolean
  /** Runs with the new state; `details.cancel()` leaves it as it was. Return a promise, and one that fails takes the press back. */
  onPressedChange?: PressedOptions<Details>['onPressedChange']
  /** Runs with the reason when that promise fails. */
  onPressError?: (error: unknown) => void
  /** What it does, for a screen reader, and in words with `showLabel`. Default `Like`. */
  label?: string
  /** The label beside the icon, before the number. Default false. */
  showLabel?: boolean
  /** What the number is called. Default `1,283 likes`. */
  countLabel?: (count: number) => string
  /** What a screen reader hears when it could not be kept. Default `Not saved`. */
  errorLabel?: string
  /** Something else than a heart: an svg drawn in the text's colour, an outline that is filled when it is pressed. */
  icon?: ReactNode
  /** The colour it fills with. Default `red`. */
  tone?: GlassTone | 'yellow'
  /** `glass`: a button on the page. `soft`: a GlassSoftButton, inside another surface. Default `glass`. */
  variant?: 'glass' | 'soft'
  /** 32, 40 or 48 px tall; `soft`, which stands inside something, 28, 32 or 40, as GlassSoftButton's. Default `md`. */
  size?: GlassLikeButtonSize
  /** How the number is written: `Intl.NumberFormat` options. Default: short from a thousand on, 1.2K. */
  format?: Intl.NumberFormatOptions
  /** The language of the number. Default: the page's. */
  locale?: string
  /** Dimmed, and it keeps its state. Default false. */
  disabled?: boolean
  /** Presses it from anywhere; made with `createToggleController()`. */
  controller?: ToggleOptions['controller']
  /** On the button: its place, a width or corners of your own. */
  className?: string
} & Pick<GlassButtonProps, 'surface' | 'tint' | 'pull'> &
  Omit<ComponentProps<typeof Toggle>, 'children' | 'className' | 'render' | 'onPressedChange' | 'value'>

const HEART = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 20.4 4.3 12.6A4.9 4.9 0 0 1 11.2 5.7L12 6.5l.8-.8a4.9 4.9 0 0 1 6.9 6.9z" />
  </svg>
)

const SHORT: Intl.NumberFormatOptions = { notation: 'compact', maximumFractionDigits: 1 }

type Look = { on: boolean; icon: ReactNode; tone: GlassTone | 'yellow'; label: string; showLabel: boolean; count?: { value: number; text: string; name: string; most: string[] }; mark: RefObject<HTMLSpanElement | null> }
const Shown = createContext<Look | null>(null)

/** The icon and the number. (By context, not by props: GlassButton's GlassSwap builds anew whatever is given something else.) */
function Face() {
  const { on, icon, tone, label, showLabel, count, mark } = useContext(Shown)!
  return (
    <span className="flex items-center gap-[inherit]">
      <span ref={mark} aria-hidden className="relative inline-flex shrink-0">
        {/* (Covered, the outline goes: its edge would show round the colour.) */}
        <span className={`inline-flex transition-opacity ${on ? 'opacity-0 delay-150 duration-150' : 'duration-0'}`}>{icon}</span>
        <span
          className={`absolute inset-0 inline-flex transition-[opacity,scale] motion-reduce:scale-100! motion-reduce:duration-150! ${FULL[tone]} ${on ? 'scale-100 opacity-100 duration-[250ms] ease-[cubic-bezier(0.2,0.8,0.2,1)]' : 'scale-0 opacity-0 duration-150 ease-[cubic-bezier(0.23,1,0.32,1)]'}`}
        >
          {icon}
        </span>
      </span>
      <span className={showLabel ? '' : 'sr-only fixed!'}>{label}</span>
      {count && (
        <>
          <span aria-hidden className="grid justify-items-start tabular-nums *:col-start-1 *:row-start-1">
            <GlassCounter value={count.value} text={count.text} follow className="inline-flex" />
            {/* (Unseen: as wide as the number is before and after a press, so that nothing beside it moves.) */}
            {count.most.map((text, i) => (
              <span key={i} className="invisible h-0">
                {text}
              </span>
            ))}
          </span>
          <span className="sr-only fixed!">{count.name}</span>
        </>
      )}
    </span>
  )
}

/** The swell of a star of GlassRating as the press fills the icon; let go of half way, it goes back from where it is. */
function useSwell(on: boolean, asked: RefObject<boolean>) {
  const mark = useRef<HTMLSpanElement>(null)
  const run = useRef<Animation>(undefined)
  const was = useRef(on)
  useLayoutEffect(() => {
    const el = mark.current
    if (!el || was.current === on) return
    was.current = on
    const from = run.current?.playState === 'running' ? getComputedStyle(el).scale : '1'
    run.current?.cancel()
    // (Only for a press: a page whose posts learn what the visitor has liked would swell all over.)
    if (still() || (on && !asked.current)) return
    if (on) run.current = el.animate([{ scale: from, easing: 'ease-out' }, { scale: SWELL.by, offset: SWELL.up / SWELL.ms, easing: SPRING }, { scale: 1 }], SWELL.ms)
    else if (from !== '1' && from !== 'none') run.current = el.animate([{ scale: from }, { scale: 1 }], { duration: 150, easing: 'cubic-bezier(0.23,1,0.32,1)' })
  }, [on, asked])
  return mark
}

/** How many to show: `given` counts the press that was there when it came, and each press since is one more or one less. */
function useCount(given: number | null | undefined, on: boolean) {
  const [at, setAt] = useState({ given, on })
  const now = Object.is(at.given, given) ? at : { given, on }
  if (now !== at) setAt(now)
  if (typeof given !== 'number' || !Number.isFinite(given)) return null
  const others = Math.max(0, Math.trunc(given) - (now.on ? 1 : 0))
  return { value: others + (on ? 1 : 0), others }
}

export function GlassLikeButton({
  count: given,
  pressed: yours,
  defaultPressed,
  onPressedChange,
  onPressError,
  label = 'Like',
  showLabel = false,
  countLabel,
  errorLabel = 'Not saved',
  icon = HEART,
  tone = 'red',
  variant = 'glass',
  size = 'md',
  format = SHORT,
  locale: ownLocale,
  surface,
  tint,
  pull,
  ref,
  className = '',
  ...rest
}: GlassLikeButtonProps) {
  const locale = usePageLocale(ownLocale)
  const [on, change, failed] = usePressed<Details>({ pressed: yours, defaultPressed, onPressedChange, onPressError })
  const button = useRefusal(failed)
  useImperativeHandle(ref, () => button.current!, [button])
  const asked = useRef(false)
  const mark = useSwell(on, asked)
  const number = useCount(given, on)
  const write = (n: number, how?: Intl.NumberFormatOptions) => new Intl.NumberFormat(locale, how).format(n)
  const count = number
    ? {
        value: number.value,
        text: write(number.value, format),
        name: countLabel ? countLabel(number.value) : `${write(number.value)} ${number.value === 1 ? 'like' : 'likes'}`,
        most: [write(number.others, format), write(number.others + 1, format)],
      }
    : undefined
  const alone = !count && !showLabel
  return (
    <Shown.Provider value={{ on, icon, tone, label, showLabel, count, mark }}>
      <Toggle
        {...rest}
        ref={button}
        pressed={on}
        onPressedChange={(next, details) => {
          asked.current = next
          change(next, details)
        }}
        render={(props) =>
          variant === 'soft' ? (
            <GlassSoftButton {...props} size={size} iconOnly={alone && !ownWidth(className)} className={className}>
              <Face />
            </GlassSoftButton>
          ) : (
            <GlassButton {...props} size={size} surface={surface} tint={tint} pull={pull} className={`${alone && !ownWidth(className) ? BUTTON_SQUARE[size] : ''} ${className}`}>
              <Face />
            </GlassButton>
          )
        }
      />
      <span role="status" className="sr-only fixed! select-none">
        {failed ? errorLabel : ''}
      </span>
    </Shown.Provider>
  )
}

export default GlassLikeButton

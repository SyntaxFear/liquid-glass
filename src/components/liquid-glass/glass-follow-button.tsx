'use client'

// GlassFollowButton — Follow, in blue glass; pressed, the blue runs out to the point of the press and
// clear glass is left that says Following. Come back to it with the mouse or the keyboard, and it says
// what a press does now, in red: Unfollow.
//
//   <GlassFollowButton aria-label="Follow Ana Beridze" />
//   <GlassFollowButton defaultPressed={person.followed} onPressedChange={(on) => follow(person.id, on)} />
//   <GlassFollowButton variant="soft" size="sm" />                 // in a panel, a row, a card
//   <GlassFollowButton label="Join" pressedLabel="Joined" undoLabel="Leave" />
//
// It is as wide as the longest of its three words from the start, so nothing beside it moves. Right
// after the press it says Following and not yet Unfollow, though the mouse is still on it.
// It is shown at once. Return a promise from `onPressedChange`, and if that fails the button goes back
// and shakes, and a screen reader hears `errorLabel`.
// `variant` is where it stands: `glass`, a GlassButton on the page; `soft`, a GlassSoftButton inside
// something that is glass or a panel already, or in a long list: it has no canvas of its own.
// UI SDK's Toggle owns the behaviour (the state, the keys, ARIA). Its name stays the same pressed or not:
// a screen reader says which it is; `aria-label` says whom. Needs @ui-sdk/core and @ui-sdk/react.
// Under reduced motion the blue fades. Without WebGL2 it is a plain frosted button with the flat blue.
// COPY VERBATIM. MIT, see LICENSE.

import { Toggle, type ToggleOptions } from '@ui-sdk/react/toggle'
import { Fragment, createContext, useContext, useEffect, useImperativeHandle, useRef, useState, type ComponentProps, type ReactElement, type ReactNode } from 'react'

import { BUTTON_SQUARE, GlassButton, type GlassButtonProps } from './glass-button'
import { GlassSwap } from './glass-layer'
import { Glyph, TONE, ownWidth, type GlassTone } from './glass-parts'
import { usePressed, useRefusal, type PressedOptions } from './glass-pressed'
import { GlassSoftButton } from './glass-soft-button'
import { FLOODS, Flood, Pressed, TOGGLE_TONE, useFlood } from './glass-toggle'

export { createToggleController } from '@ui-sdk/react/toggle'

export type GlassFollowButtonSize = 'sm' | 'md' | 'lg'

type Details = Parameters<NonNullable<ToggleOptions['onPressedChange']>>[1]

export type GlassFollowButtonProps = {
  /** Whether it is followed, when it is yours to keep. */
  pressed?: boolean
  /** Whether it is followed at first, when it keeps that itself. Default false. */
  defaultPressed?: boolean
  /** Runs with the new state; `details.cancel()` leaves it as it was. Return a promise, and one that fails takes the press back. */
  onPressedChange?: PressedOptions<Details>['onPressedChange']
  /** Runs with the reason when that promise fails. */
  onPressError?: (error: unknown) => void
  /** What it says before, and its name for a screen reader (`aria-label` for a fuller one). Default `Follow`. */
  label?: string
  /** What it says once pressed. Default `Following`. */
  pressedLabel?: string
  /** What it says then under the mouse or the keyboard's focus, in red. Default `Unfollow`. */
  undoLabel?: string
  /** What a screen reader hears when it could not be kept. Default `Not saved`. */
  errorLabel?: string
  /** The icon before the word; `null` for words alone. Default a plus. */
  icon?: ReactNode
  /** The icon once it is pressed. Default a check. */
  pressedIcon?: ReactNode
  /** The icon alone, in a circle. Default false. */
  iconOnly?: boolean
  /** The glass it is before it is pressed, as GlassToggle's. Default `blue`. */
  tone?: GlassTone
  /** `glass`: a button on the page. `soft`: a GlassSoftButton, inside another surface. Default `glass`. */
  variant?: 'glass' | 'soft'
  /** 32, 40 or 48 px tall; `soft`, which stands inside something, 28, 32 or 40, as GlassSoftButton's. Default `md`. */
  size?: GlassFollowButtonSize
  /** Dimmed, and it keeps its state. Default false. */
  disabled?: boolean
  /** Presses it from anywhere; made with `createToggleController()`. */
  controller?: ToggleOptions['controller']
  /** On the button: its place, a width or corners of your own. */
  className?: string
} & Pick<GlassButtonProps, 'surface' | 'tint' | 'pull'> &
  Omit<ComponentProps<typeof Toggle>, 'children' | 'className' | 'render' | 'onPressedChange' | 'value'>

/** The words on each tone while it is not pressed: GlassToggle has them for when it is. */
const INK: Record<GlassTone, string> = {
  neutral: 'not-data-pressed:text-white! dark:not-data-pressed:text-neutral-900!',
  blue: 'not-data-pressed:text-white!',
  green: 'not-data-pressed:text-neutral-950!',
  orange: 'not-data-pressed:text-neutral-950!',
  red: 'not-data-pressed:text-white!',
}
/** Covered, the clear glass goes, as under GlassToggle's blue; it is back at once as the blue runs out. */
const COVERED = '[&>glass-canvas]:transition-opacity [&>glass-canvas]:duration-0 not-data-pressed:[&>glass-canvas]:opacity-0 not-data-pressed:[&>glass-canvas]:delay-150 not-data-pressed:[&>glass-canvas]:duration-150'

type Says = 'follow' | 'following' | 'undo'
type Look = { says: Says; words: Record<Says, string>; icons: Record<Says, ReactNode> | null; iconOnly: boolean }
const Shown = createContext<Look | null>(null)

/** The same while it says the same, whatever your icon is made of anew. */
const sameSays = (a: ReactNode, b: ReactNode) => (a as ReactElement).key === (b as ReactElement).key

/** The icon and the word. (By context, not by props: GlassButton's GlassSwap builds anew whatever is given something else.) */
function Face() {
  const { says, words, icons, iconOnly } = useContext(Shown)!
  const mark = icons && (
    <GlassSwap same={sameSays}>
      <Fragment key={says}>{icons[says]}</Fragment>
    </GlassSwap>
  )
  if (iconOnly) return <span aria-hidden className={`pointer-events-none inline-flex transition-colors duration-150 ${says === 'undo' ? TONE.red.text : ''}`}>{mark}</span>
  return (
    <span aria-hidden className="pointer-events-none relative grid *:col-start-1 *:row-start-1">
      {/* (Unseen: as wide as the longest of the three. The word itself takes no room: its letters come in one by one, and so set they are a hair wider.) */}
      {(['follow', 'following', 'undo'] as const).map((each) => (
        <span key={each} className="invisible flex items-center gap-1.5">
          {icons?.[each]}
          {words[each]}
        </span>
      ))}
      <span className={`absolute inset-0 flex items-center justify-center gap-1.5 transition-colors duration-150 ${says === 'undo' ? TONE.red.text : ''}`}>
        {mark}
        <span>
          <GlassSwap>{words[says]}</GlassSwap>
        </span>
      </span>
    </span>
  )
}

/** `soft`: the flat colour, which comes and goes as the glass one does. */
function SoftFlood() {
  const { on, tone } = useContext(Pressed)
  const fill = useRef<HTMLSpanElement>(null)
  useFlood(fill, on)
  return <span ref={fill} aria-hidden data-off={on ? undefined : ''} className={`${FLOODS} inset-0 rounded-[inherit] ${TOGGLE_TONE[tone].fill}`} />
}

export function GlassFollowButton({
  pressed: yours,
  defaultPressed,
  onPressedChange,
  onPressError,
  label = 'Follow',
  pressedLabel = 'Following',
  undoLabel = 'Unfollow',
  errorLabel = 'Not saved',
  icon = <Glyph name="plus" />,
  pressedIcon = <Glyph name="check" />,
  iconOnly = false,
  tone = 'blue',
  variant = 'glass',
  size = 'md',
  disabled,
  surface,
  tint,
  pull,
  ref,
  className = '',
  ...rest
}: GlassFollowButtonProps) {
  const [on, change, failed] = usePressed<Details>({ pressed: yours, defaultPressed, onPressedChange, onPressError })
  const button = useRefusal(failed)
  useImperativeHandle(ref, () => button.current!, [button, variant])
  // Somebody has come to it: with a mouse, or with the keyboard. A press ends that, until they come anew.
  const [near, setNear] = useState(false)
  useEffect(() => {
    const el = button.current
    if (!el) return
    const come = (event: PointerEvent | FocusEvent) => {
      // (A finger is on it only to press.)
      if (event instanceof PointerEvent ? event.pointerType !== 'touch' : el.matches(':focus-visible')) setNear(true)
    }
    const go = () => setNear(false)
    el.addEventListener('pointerenter', come)
    el.addEventListener('focus', come)
    el.addEventListener('pointerleave', go)
    el.addEventListener('blur', go)
    return () => {
      el.removeEventListener('pointerenter', come)
      el.removeEventListener('focus', come)
      el.removeEventListener('pointerleave', go)
      el.removeEventListener('blur', go)
    }
  }, [button, variant])
  const says: Says = !on ? 'follow' : near && !disabled ? 'undo' : 'following'
  const icons = icon === null ? null : { follow: icon, following: pressedIcon, undo: <Glyph name="close" /> }
  const own = ownWidth(className)
  return (
    <Shown.Provider value={{ says, words: { follow: label, following: pressedLabel, undo: undoLabel }, icons, iconOnly }}>
      <Pressed.Provider value={{ on: !on, tone }}>
        <Toggle
          aria-label={rest['aria-labelledby'] ? undefined : label}
          {...rest}
          ref={button}
          disabled={disabled}
          pressed={on}
          onPressedChange={(next, details) => {
            setNear(false)
            change(next, details)
          }}
          render={(props) =>
            variant === 'soft' ? (
              <GlassSoftButton
                {...props}
                size={size}
                iconOnly={iconOnly && !own}
                className={`isolate not-data-pressed:hover:brightness-95 dark:not-data-pressed:hover:brightness-110 ${INK[tone]} ${className}`}
              >
                <SoftFlood />
                <Face />
              </GlassSoftButton>
            ) : (
              <GlassButton {...props} size={size} surface={surface} tint={tint} pull={pull} className={`transition-[color] duration-150 ${COVERED} ${INK[tone]} ${iconOnly && !own ? BUTTON_SQUARE[size] : ''} ${className}`}>
                <Flood />
                <Face />
              </GlassButton>
            )
          }
        />
      </Pressed.Provider>
      <span role="status" className="sr-only fixed! select-none">
        {failed ? errorLabel : ''}
      </span>
    </Shown.Provider>
  )
}

export default GlassFollowButton

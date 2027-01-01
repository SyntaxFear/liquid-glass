'use client'

// glass-keys — what a pad of keys is made of, for GlassNumberKeypad, GlassVirtualKeyboard and GlassCalculator:
// one key (a soft button of its size), and how a pad of them is pressed.
//
//   const { ref, down, handlers } = usePad({ press, read, runs: ['Backspace'] })
//   <div ref={ref} {...handlers}><PadKey value="7" size="md">7</PadKey></div>
//
// Two thumbs write faster than one lifts: a second key goes down before the first is let go, and of two such
// touches a browser sends no click. So a key answers as the finger that is on it is lifted, each finger by
// itself, and a click only counts where no finger was (Enter, Space, a screen reader).
// COPY VERBATIM. MIT, see LICENSE.

import { useEffect, useLayoutEffect, useRef, useState, type ComponentProps, type KeyboardEvent, type MouseEvent, type PointerEvent } from 'react'

import { giveWay, keepsTap, softButton, type SoftVariant } from './glass-parts'
import { useRoving } from './glass-roving'

export type PadSize = 'sm' | 'md' | 'lg'

/** 40, 48 or 64 px: GlassButton's heights. A figure on it is as large as in an OTP Input of the size. The pane's corners run round those of the keys: half a key and the 8 px around it. */
export const PAD_SIZES: Record<PadSize, { text: string; word: string; icon: string; rows: string; pane: string }> = {
  sm: { text: 'text-[17px]!', word: 'text-sm!', icon: 'size-[18px]!', rows: 'auto-rows-[minmax(40px,1fr)]', pane: 'rounded-[28px]' },
  md: { text: 'text-[min(1.25rem,7cqw)]!', word: 'text-[15px]!', icon: 'size-5!', rows: 'auto-rows-[minmax(48px,1fr)]', pane: 'rounded-[32px]' },
  // kit-ok: 26 px is GlassOtpInput's large figure
  lg: { text: 'text-[26px]!', word: 'text-lg!', icon: 'size-6!', rows: 'auto-rows-[minmax(64px,1fr)]', pane: 'rounded-[40px]' },
}

export type PadKeyProps = {
  /** What it writes or does. */
  value: string
  size: PadSize
  variant?: SoftVariant
  /** Its key on a real keyboard is down. */
  down?: boolean
  /** It can do nothing now, and keeps the focus. */
  off?: boolean
  /** It carries a word and not a figure: GlassButton's size for one. */
  word?: boolean
} & Omit<ComponentProps<'button'>, 'value'>

/** One key: as wide and as high as its place in the grid. */
export function PadKey({ value, size, variant = 'quiet', down = false, off = false, word = false, className = '', ...rest }: PadKeyProps) {
  const pressed = variant === 'quiet' ? 'data-down:bg-current/15 data-held:bg-current/15' : 'data-down:opacity-100 data-held:opacity-100'
  return (
    // kit-ok: softButton() itself: a key's figure stands still and may have a second line, and GlassSoftButton has its words roll
    <button
      type="button"
      data-glass-key={value}
      data-glass-pick=""
      data-down={down && !off ? '' : undefined}
      aria-disabled={off || undefined}
      className={`${giveWay('h-full w-full p-0', softButton('xl', variant))} h-full w-full min-w-0 touch-manipulation data-down:scale-[0.97] data-held:scale-[0.97] motion-reduce:data-down:scale-100 motion-reduce:data-held:scale-100 ${pressed} ${word ? PAD_SIZES[size].word : PAD_SIZES[size].text} ${className}`}
      {...rest}
    />
  )
}

/** Held this long (ms) a key begins to run, and then runs this often: UI SDK's own for the buttons of a number field. */
const RUN = { after: 400, every: 60 }
/** The click of a press comes at most this long (ms) after the finger is lifted. */
const CLICK = 700

const isField = (el: Element | null) => el instanceof HTMLElement && (el.matches('input,textarea,select') || el.isContentEditable)
const keyOf = (el: EventTarget | null) => (el instanceof Element ? el.closest<HTMLElement>('[data-glass-key]') : null)
const middle = (el: Element) => {
  const box = el.getBoundingClientRect()
  return { x: box.left + box.width / 2, y: box.top + box.height / 2 }
}
type Finger = { key: HTMLElement; timer?: number; /** It has written already. */ ran?: boolean; /** Where it came down, and where the key was. */ from: { x: number; y: number }; stood: { x: number; y: number } }
/**
 * Whether the finger pulls what the pad lies on (a sheet, a carousel): the key goes along under it, and that is no press.
 * (A thumb that rolls on its key is one, and so is one that keeps still while the page moves the key: a field over it that has got taller.)
 */
const pulls = ({ key, from, stood }: Finger, { clientX, clientY }: { clientX: number; clientY: number }) => {
  const now = middle(key)
  return Math.hypot(clientX - from.x, clientY - from.y) > 6 && Math.hypot(now.x - stood.x, now.y - stood.y) > 4
}
const isOff = (key: HTMLElement) => key.matches(':disabled,[aria-disabled=true]')

export function usePad({
  press,
  read,
  runs = [],
  early = [],
  lifted,
  leavesFocus,
  off = false,
}: {
  /** A key was pressed. */
  press: (key: string) => void
  /** Which key of the pad a key of a real keyboard is, while the focus is on the pad. */
  read: (event: KeyboardEvent) => string | undefined
  /** The keys that run while they are held. */
  runs?: readonly string[]
  /** The keys that answer as a finger comes down on them, and are told when it is lifted: what is held while another is pressed. */
  early?: readonly string[]
  lifted?: (key: string) => unknown
  /** A press never takes the focus: it stays in the field that is written in. */
  leavesFocus?: boolean
  /** The whole pad is off: the focus comes back to it afterwards. */
  off?: boolean
}) {
  const ref = useRef<HTMLDivElement>(null)
  /** (Of this pad: one in a dialog out of its corner lies in it too.) */
  const keyAt = (el: EventTarget | null) => {
    const key = keyOf(el)
    return key?.closest('[data-glass-pad]') === ref.current ? key : null
  }
  const [down, setDown] = useState<string | null>(null)
  const latest = useRef(press)
  latest.current = press
  /** The keys under a finger, by the finger. */
  const fingers = useRef(new Map<number, Finger>())
  const answered = useRef(-Infinity)

  useRoving(ref, '[data-glass-key]:not(:disabled):not(:scope [data-glass-pad] *)')
  const fire = (key: HTMLElement) => {
    if (key.isConnected && !isOff(key)) latest.current(key.dataset.glassKey ?? '')
  }
  const lift = (id: number) => {
    const finger = fingers.current.get(id)
    clearTimeout(finger?.timer)
    fingers.current.delete(id)
    // (By hand and not by `:active`: Firefox has none where the press is kept from taking the focus.)
    finger?.key.removeAttribute('data-held')
    if (finger && early.includes(finger.key.dataset.glassKey ?? '')) lifted?.(finger.key.dataset.glassKey ?? '')
    return finger
  }

  useEffect(() => {
    const held = fingers.current
    // (What is pressed may take the pad away: the click of that press is not for what lies under it.)
    keepsTap(ref.current)
    const still = () => {
      for (const { timer } of held.values()) clearTimeout(timer)
    }
    window.addEventListener('blur', still)
    return () => {
      still()
      window.removeEventListener('blur', still)
      held.clear()
    }
  }, [])

  // A key that is turned off loses the focus and the browser does not say so.
  const had = useRef<HTMLElement | null>(null)
  useLayoutEffect(() => {
    if (off) return
    const key = had.current
    had.current = null
    if (key?.isConnected && (document.activeElement === document.body || !document.activeElement)) key.focus({ preventScroll: true, focusVisible: answered.current === -Infinity } as FocusOptions)
  }, [off])

  const handlers = {
    'data-glass-pad': '',
    onPointerDown(event: PointerEvent<HTMLElement>) {
      const key = keyAt(event.target)
      if (!key || event.button !== 0) return
      const finger: Finger = { key, from: { x: event.clientX, y: event.clientY }, stood: middle(key) }
      fingers.current.set(event.pointerId, finger)
      if (!isOff(key)) key.setAttribute('data-held', '')
      if (early.includes(key.dataset.glassKey ?? '')) {
        finger.ran = true
        fire(key)
      }
      if (!runs.includes(key.dataset.glassKey ?? '')) return
      const run = () => {
        finger.ran = true
        // (Off by now, and on again later: it is not to go on by itself.)
        if (isOff(key)) return
        fire(key)
        finger.timer = window.setTimeout(run, RUN.every)
      }
      finger.timer = window.setTimeout(run, RUN.after)
    },
    onPointerUp(event: PointerEvent<HTMLElement>) {
      const finger = lift(event.pointerId)
      if (!finger || pulls(finger, event)) return
      answered.current = event.timeStamp
      // (Lifted somewhere else: no press. A finger's events stay with the key it began on.)
      const at = document.elementFromPoint(event.clientX, event.clientY)
      if (!at || !finger.key.contains(at)) return
      // Safari gives a button no focus: with it what is typed goes on from there. Whoever is writing in a field stays in it.
      if (!leavesFocus && (leavesFocus === false || !isField(document.activeElement)) && !finger.key.matches(':disabled')) finger.key.focus({ preventScroll: true, focusVisible: false } as FocusOptions)
      if (!finger.ran) fire(finger.key)
    },
    onPointerCancel: (event: PointerEvent<HTMLElement>) => void lift(event.pointerId),
    onPointerMove(event: PointerEvent<HTMLElement>) {
      // Off the key, or the key off its place: it runs no longer. (Asked for here, for a finger's `pointerout` only comes as it is lifted.)
      const finger = fingers.current.get(event.pointerId)
      if (!finger) return
      const box = finger.key.getBoundingClientRect()
      const on = event.clientX >= box.left && event.clientX <= box.right && event.clientY >= box.top && event.clientY <= box.bottom
      if (on && !pulls(finger, event)) return
      clearTimeout(finger.timer)
      finger.key.removeAttribute('data-held')
    },
    // (A mouse is not captured: once it is off the pad nothing moves here.)
    onPointerLeave(event: PointerEvent<HTMLElement>) {
      const finger = fingers.current.get(event.pointerId)
      if (!finger || event.pointerType !== 'mouse') return
      clearTimeout(finger.timer)
      finger.key.removeAttribute('data-held')
    },
    onMouseDown(event: MouseEvent<HTMLElement>) {
      if (keyAt(event.target) && (leavesFocus ?? isField(document.activeElement))) event.preventDefault()
    },
    onClick(event: MouseEvent<HTMLElement>) {
      const key = keyAt(event.target)
      if (key && (event.detail === 0 || event.timeStamp - answered.current > CLICK)) fire(key)
    },
    onKeyDown(event: KeyboardEvent<HTMLElement>) {
      answered.current = -Infinity
      const from = keyAt(event.target)
      if (!from || event.defaultPrevented || event.nativeEvent.isComposing || event.ctrlKey || event.metaKey || event.altKey) return
      const up = event.key === 'ArrowUp'
      if (up || event.key === 'ArrowDown') {
        event.preventDefault()
        return void next(ref.current, from, up ? -1 : 1)?.focus()
      }
      const value = read(event)
      if (value === undefined) return
      event.preventDefault()
      const key = [...(ref.current?.querySelectorAll<HTMLElement>('[data-glass-key]') ?? [])].find((one) => one.dataset.glassKey === value)
      // (One that is not on the pad now, a letter while it shows signs, is written all the same.)
      if (!key) return void latest.current(value)
      setDown(value)
      fire(key)
    },
    onKeyUp: () => setDown(null),
    onFocus: (event: { target: EventTarget }) => void (had.current = keyAt(event.target)),
    onBlur(event: { relatedTarget: EventTarget | null }) {
      setDown(null)
      // (It went somewhere: it is not to come back.)
      if (event.relatedTarget) had.current = null
    },
  }
  return { ref, down, handlers }
}

/** The key over or under this one: in the next row, the one whose middle is nearest. */
function next(pad: HTMLElement | null, from: HTMLElement, way: 1 | -1) {
  const at = middle(from)
  let best: { key: HTMLElement; x: number; y: number } | undefined
  for (const key of pad?.querySelectorAll<HTMLElement>('[data-glass-key]:not(:disabled)') ?? []) {
    const to = middle(key)
    const [x, y] = [Math.abs(to.x - at.x), (to.y - at.y) * way]
    if (y < 4) continue
    if (!best || y < best.y - 4 || (y < best.y + 4 && x < best.x)) best = { key, x, y }
  }
  return best?.key
}

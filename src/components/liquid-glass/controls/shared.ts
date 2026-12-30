'use client'

import { useEffect, useRef, useState, type RefObject } from 'react'

/** Per-component theme override; omit it to follow the page (data-theme="dark" or class="dark"). */
export type Theme = 'light' | 'dark'

// Mirrors a prop into local state so a component stays interactive on the
// canvas without a handler, yet still follows the prop when it changes. A form
// that resets puts the prop back: what the control began with, or where the
// value is yours, what you say.
export function useSyncedState<T>(value: T, onChange: ((value: T) => void) | undefined, root: RefObject<HTMLElement | null>, given = true) {
  const [state, setState] = useState(value)
  // (While it renders, not in an effect after it: a value that moves on every frame, a video's time, would be a render
  // behind each time, and where frames are late React takes the effects for a loop, "Maximum update depth exceeded".)
  const [from, setFrom] = useState(value)
  if (!Object.is(from, value)) {
    setFrom(value)
    setState(value)
  }
  const update = (next: T) => {
    // (With a value and a handler of yours the value is yours: one your code refuses is not shown.)
    if (!given || !onChange) setState(next)
    onChange?.(next)
  }
  useReset(root, () => Object.is(state, value) || update(value))
  return [state, update] as const
}

/** How large it is seen, against its own px: in a box the page draws smaller, the pointer's px are not its own. (`offsetWidth` is a whole number: less than a px apart they are the same.) */
export const zoomOf = (el: HTMLElement) => {
  const { width } = el.getBoundingClientRect()
  return Math.abs(width - el.offsetWidth) < 1 ? 1 : width / (el.offsetWidth || 1) || 1
}

/** A form that resets puts back what a control in `root` began with (`back`; null where the value is yours alone). UI SDK does it for a value it keeps itself, and not for one that is kept here. */
export function useReset(root: RefObject<HTMLElement | null>, back: (() => void) | null, form?: string) {
  const latest = useRef(back)
  latest.current = back
  useEffect(() => {
    const onReset = (event: Event) => {
      // (Any of its inputs: with a `form` elsewhere on the page only the one that is sent may know it. Or the `form` itself, where that one stands outside of `root`.)
      if (!(form && (event.target as Element).id === form) && ![...(root.current?.querySelectorAll('input') ?? [])].some((input) => input.form === event.target)) return
      // (Somebody may still stop it.)
      setTimeout(() => event.defaultPrevented || latest.current?.())
    }
    document.addEventListener('reset', onReset, true)
    return () => document.removeEventListener('reset', onReset, true)
  }, [root, form])
}

/**
 * A pointer that moves the kit's own knob or thumb sets the value past UI SDK, which tells the form
 * around the control of every other change. This one tells it too, from the input the form reads:
 * `input` as the value changes, `change` once it is let go.
 */
export function tellForm(from: Element | null | undefined, ...types: ('input' | 'change')[]) {
  queueMicrotask(() => {
    if (from?.isConnected) for (const type of types) from.dispatchEvent(new Event(type, { bubbles: true }))
  })
}

export const focusRing =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3291FF]'

// Tracks an element's border-box size (0 × 0 until mounted).
export function useElementSize<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  const [size, setSize] = useState({ width: 0, height: 0 })
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const update = () => setSize({ width: el.offsetWidth, height: el.offsetHeight })
    update()
    const observer = new ResizeObserver(update)
    observer.observe(el)
    return () => observer.disconnect()
  }, [])
  return [ref, size] as const
}

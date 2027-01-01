'use client'

// A value that a hand or a key is changing, between the moment it is asked for and the moment it stands:
// for a control of the kit that moves its value itself (GlassXYPad, GlassEqualizer, GlassGradientPicker).
// With a `value` of yours it is yours: it may come late (a request, a transition), rounded, or not at all.
// The next step of a key goes on from what was asked for, not from what is still shown; a value that is
// refused is forgotten; the form hears `input` once a value stands; and `onCommit` runs once for a whole
// drag, with what it came to.
// COPY VERBATIM. MIT, see LICENSE.

import { useCallback, useEffect, useRef, useState, type RefObject } from 'react'

import { tellForm, useReset } from './controls/shared'
import { useAnswers } from './glass-parts'

type Asked<T> = {
  /** The value, when it is the user's. */
  given: T | undefined
  /** The value at first, and after a form's reset. */
  initial: T
  /** With a value of yours too, a form’s reset asks for `initial` again: you gave a `defaultValue` beside it. */
  resets?: boolean
  /** Two values that say the same have the same key. */
  keyOf: (value: T) => string
  onChange?: (value: T) => void
  onCommit?: (value: T) => void
  /** The control, and which of its inputs the form reads: those that changed are said to have. */
  root: RefObject<HTMLElement | null>
  inputs: string
}

export function useAsked<T>({ given, initial, resets, keyOf, onChange, onCommit, root, inputs }: Asked<T>) {
  const [own, setOwn] = useState(initial)
  const value = given === undefined ? own : given
  // (Yours until it is `undefined`: what is shown then stays.)
  if (given !== undefined && keyOf(own) !== keyOf(given)) setOwn(given)

  /** What was asked for last; that is the value, unless it is still on its way. */
  const asked = useRef(value)
  /** `open`: asked for and not heard of again. `from`: the value a gesture began with, `ends` once that is over. */
  const state = useRef({ open: false, from: null as string | null, ends: false, told: true })
  /** What each input held when the form last heard `input`, and when it last heard `change`. */
  const heard = useRef({ input: new Map<HTMLInputElement, string>(), change: new Map<HTMLInputElement, string>() })
  const latest = useRef({ value, keyOf, onChange, onCommit, inputs, yours: given !== undefined })
  latest.current = { value, keyOf, onChange, onCommit, inputs, yours: given !== undefined }

  const settle = useCallback(() => {
    const { value, keyOf, onCommit, inputs } = latest.current
    const s = state.current
    if (!s.open) asked.current = value
    if (keyOf(asked.current) !== keyOf(value)) return
    const tell = (type: 'input' | 'change', loud: boolean) =>
      root.current?.querySelectorAll<HTMLInputElement>(inputs).forEach((input) => {
        const was = heard.current[type].get(input)
        heard.current[type].set(input, input.value)
        if (loud && was !== undefined && was !== input.value) tellForm(input, type)
      })
    const { open } = s
    s.open = false
    tell('input', open && s.told)
    if (s.from !== null && !s.ends) return
    const changed = s.from !== null && s.from !== keyOf(value)
    Object.assign(s, { ends: false, from: null })
    // (Changed by nobody here, a `value` of yours or a reset: no `change` either.)
    tell('change', changed && s.told)
    if (changed) onCommit?.(value)
  }, [root])
  const answers = useAnswers(
    given === undefined ? undefined : keyOf(given),
    () => keyOf(asked.current),
    () => {
      // Refused, or another one than was asked for: that is the value, then, and the form has nothing to hear of.
      asked.current = latest.current.value
      state.current.open = false
      settle()
    },
  )
  useEffect(settle)

  // (No change by the visitor: nobody is told.)
  const first = useRef(initial)
  useReset(root, () => {
    if (latest.current.yours) return void (resets && keyOf(first.current) !== keyOf(latest.current.value) && latest.current.onChange?.(first.current))
    asked.current = first.current
    Object.assign(state.current, { open: false, from: null, ends: false })
    setOwn(first.current)
  })

  const now = useCallback(() => asked.current, [])
  /** Before the first change of a drag, or of a key that is held. */
  const begin = useCallback(() => {
    const s = state.current
    if (s.from === null) s.from = latest.current.keyOf(asked.current)
    s.ends = false
  }, [])
  const ask = (next: T, told = true) => {
    if (keyOf(next) === keyOf(asked.current)) return
    begin()
    asked.current = next
    Object.assign(state.current, { open: true, told })
    if (given === undefined) setOwn(next)
    answers(keyOf(next))
    latest.current.onChange?.(next)
  }
  /** It is over: `onCommit` runs as soon as the value stands. */
  const end = useCallback(() => {
    if (state.current.from === null) return
    state.current.ends = true
    settle()
  }, [settle])
  return { value, now, begin, ask, end }
}

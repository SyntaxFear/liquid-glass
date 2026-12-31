'use client'

// Whether a button stays down, for one whose press is sent somewhere: a like, a follow. It is shown at
// once, before the answer; where the answer is no, the button goes back to what stands.
// GlassLikeButton and GlassFollowButton keep themselves with it. COPY VERBATIM. MIT, see LICENSE.

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'

import { INPUT_SHAKE, startNow, still, useValue } from './glass-parts'

/** What of UI SDK's change this reads: whether you have called it off, and whether somebody pressed. */
type Details = { readonly canceled: boolean; readonly reason: string }
/** How long a parent that keeps `pressed` may take to answer (ms): a press before that is on what the last one asked for, as `useAnswers` has it for text. */
const ANSWER = 300

export type PressedOptions<D extends Details> = {
  pressed?: boolean
  defaultPressed?: boolean
  /** May return a promise: one that fails takes the press back. */
  onPressedChange?: (pressed: boolean, details: D) => unknown
  onPressError?: (error: unknown) => void
}

const isPromise = (work: unknown): work is PromiseLike<unknown> => typeof (work as PromiseLike<unknown> | null)?.then === 'function'

/**
 * `[on, change, failed]`: whether it is down; what goes to UI SDK's `onPressedChange`; and whether the last
 * press could not be kept, until the next one. A `pressed` of yours is yours: the button shows
 * that and nothing else, and a promise that fails is only told of.
 */
export function usePressed<D extends Details>({ pressed, defaultPressed = false, onPressedChange, onPressError }: PressedOptions<D>) {
  const [on, setOn] = useValue(pressed, defaultPressed)
  const [failed, setFailed] = useState(false)
  const latest = useRef({ onPressedChange, onPressError, yours: pressed !== undefined })
  latest.current = { onPressedChange, onPressError, yours: pressed !== undefined }
  const alive = useRef(true)
  useEffect(() => {
    alive.current = true
    return () => void (alive.current = false)
  }, [])
  /** What the last press that was kept left (and which press that was), and the number of the last one. */
  const stands = useRef({ on, press: 0 })
  const last = useRef(0)
  /** The last press that was refused. */
  const gone = useRef(-1)
  if (last.current === stands.current.press) stands.current.on = on

  /** What was asked of a parent, and when. */
  const told = useRef({ on, at: -Infinity })
  const shown = useRef(on)
  // (Once it is there to be seen: React may draw it in a transition and be stopped by the next press.)
  useLayoutEffect(() => void (shown.current = on))
  const change = useCallback(
    (asked: boolean, details: D) => {
      const { on: before, at } = told.current
      const waits = latest.current.yours && details.reason === 'press' && before !== shown.current && performance.now() - at < ANSWER
      const next = waits ? !before : asked
      told.current = { on: next, at: performance.now() }
      const work = latest.current.onPressedChange?.(next, details)
      if (details.canceled) return
      const press = ++last.current
      setFailed(false)
      setOn(next)
      const kept = () => {
        // (Answers may come in another order than the presses went out: a later press has the last word.)
        if (press > stands.current.press) stands.current = { on: next, press }
      }
      if (!isPromise(work)) return kept()
      const back = () => {
        if (alive.current && !latest.current.yours) setOn(stands.current.on)
      }
      Promise.resolve(work).then(
        () => {
          kept()
          // (The press after it has been refused already: this one is what stands.)
          if (gone.current === last.current) back()
        },
        (error) => {
          if (press === last.current) {
            gone.current = press
            back()
            if (alive.current) setFailed(true)
          }
          latest.current.onPressError?.(error)
        },
      )
    },
    [setOn],
  )
  return [on, change, failed] as const
}

/** The shake of what could not be kept: that of a field whose value fails its check. */
export function useRefusal(failed: boolean) {
  const button = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    if (!failed || still()) return
    const run = button.current?.animate(
      INPUT_SHAKE.x.map((x) => ({ transform: `translateX(${x}px)`, easing: INPUT_SHAKE.ease })),
      INPUT_SHAKE.ms,
    )
    if (run) startNow(run)
    return () => run?.cancel()
  }, [failed])
  return button
}

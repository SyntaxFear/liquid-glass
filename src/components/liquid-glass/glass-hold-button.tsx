'use client'

// GlassHoldButton — for what cannot be undone: a colour runs over the button for as long as it is held,
// and only once it has reached the end does the thing happen. Let go sooner, and it runs back.
//
//   <GlassHoldButton onConfirm={() => remove(project.id)}>Hold to delete</GlassHoldButton>
//   <GlassHoldButton icon={<Trash />} pendingLabel="Deleting" successLabel="Deleted" onConfirm={remove}>Hold to delete</GlassHoldButton>
//   <GlassHoldButton variant="soft" tone="blue" duration={800}>Hold to approve</GlassHoldButton>   // in a panel, a dialog
//
//   idle      [ Hold to delete ]
//   held      [███ld to delete ]      the words change colour where the fill passes them
//   pending   [███ ◌ Deleting ██]     while the promise of `onConfirm` runs
//   success   [███ ✓ Deleted ███]     it stays so, unless `resetAfter` is set
//
// If the action throws, the fill runs back, the button shakes and `errorLabel` stands there until the next press.
// Space and Enter hold as a finger does; Escape, or a finger that moves off, lets go. Who cannot hold (a screen
// reader, a switch, a voice send one click and no press) is asked to press again instead: `againLabel`.
// It is as wide as the longest thing it says, so nothing beside it moves.
//
// `variant` is where it stands: `glass`, a GlassButton on the page; `soft`, a GlassSoftButton inside something
// that is glass or a panel already. The press is UI SDK's `bindHold`; needs @ui-sdk/core and @ui-sdk/react.
// Under reduced motion the colour comes up all over instead of running. Without WebGL2 it is a plain frosted
// button with the flat colour. COPY VERBATIM. MIT, see LICENSE.

import { bindHold } from '@ui-sdk/core'
import { createContext, useContext, useEffect, useImperativeHandle, useLayoutEffect, useRef, useState, type CSSProperties, type ReactElement, type ReactNode } from 'react'

import { BUTTON_SQUARE, GlassButton, type GlassButtonProps } from './glass-button'
import { GlassLayer, GlassSwap } from './glass-layer'
import { Glyph, ownWidth, still, type GlassTone } from './glass-parts'
import { useRefusal } from './glass-pressed'
import { GlassSoftButton } from './glass-soft-button'
import { GlassSpinner } from './glass-spinner'
import { FLOODS, TOGGLE_TONE } from './glass-toggle'

export type GlassHoldButtonSize = 'sm' | 'md' | 'lg'
export type GlassHoldState = 'idle' | 'pending' | 'success'

export type GlassHoldButtonProps = {
  /** What to do and what it does: `Hold to delete`. */
  children: string
  /** Runs once it has been held to the end. Return a promise to stay pending until it settles. */
  onConfirm: () => unknown
  /** Runs with the reason when `onConfirm` throws or rejects; the fill runs back. */
  onConfirmError?: (error: unknown) => void
  /** How long it is held (ms). Default 1200. */
  duration?: number
  /** Written beside the spinner while `onConfirm` runs. Default: the words it has. */
  pendingLabel?: string
  /** Written beside the check once it is done. Default: the words it has. */
  successLabel?: string
  /** Takes the place of the words after a failure, until the next press. Default: the words stay. */
  errorLabel?: string
  /** What it says to someone who sent a click and cannot hold: a second one confirms. Default `Press again`. */
  againLabel?: string
  /** Milliseconds after a success before it can be held again. Default 0: it stays done. */
  resetAfter?: number
  /** An icon before the words. */
  icon?: ReactNode
  /** The icon alone, in a circle; the words are its name. Default false. */
  iconOnly?: boolean
  /** The colour that runs over it, as GlassToggle's. Default `red`. */
  tone?: GlassTone
  /** `glass`: a button on the page. `soft`: a GlassSoftButton, inside another surface. Default `glass`. */
  variant?: 'glass' | 'soft'
  /** 32, 40 or 48 px tall; `soft`, which stands inside something, 28, 32 or 40, as GlassSoftButton's. Default `md`. */
  size?: GlassHoldButtonSize
  /** Dimmed, and it cannot be held. Default false. */
  disabled?: boolean
  /** On the button: its place, a width or corners of your own. */
  className?: string
  /** On the button. */
  style?: CSSProperties
} & Omit<GlassButtonProps, 'children' | 'style' | 'className' | 'size' | 'type' | 'onClick' | 'material' | 'asChild' | 'iconPosition' | 'backdrop' | 'slack' | 'tempo'>

/** Let go, the colour is gone in this time (ms), however far it had come. */
const BACK = 250
/** How far a finger may wander while it holds (px): a hand is not still for a second. */
const WANDER = 24
/** How long it waits for the second click of someone who cannot hold (ms). */
const AGAIN = 6000
/** Glass draws past its box (its swell): the front starts and ends this far out (px). */
const PAST = 12
/** And its shadow further still: nothing else is cut nearer than this (px). */
const OUT = 60

/** The words on each fill. */
const INK: Record<GlassTone, string> = {
  neutral: 'text-white dark:text-neutral-900',
  blue: 'text-white',
  green: 'text-neutral-950',
  orange: 'text-neutral-950',
  red: 'text-white',
}
/** Covered, the clear glass goes, as under GlassToggle's blue; it is back at once as the fill runs out. */
const COVERED = '[&>glass-canvas]:transition-opacity [&>glass-canvas]:duration-0 data-full:[&>glass-canvas]:opacity-0 data-full:[&>glass-canvas]:delay-150 data-full:[&>glass-canvas]:duration-150'

type Look = { state: GlassHoldState; label: string; labels: string[]; icon: ReactNode; iconOnly: boolean; tone: GlassTone; full: boolean; glass: boolean }
const Shown = createContext<Look | null>(null)

/** The same while it is the same state's, whatever your icon is made of anew. */
const sameKey = (a: ReactNode, b: ReactNode) => (a as ReactElement).key === (b as ReactElement).key

/** The icon and the words, once in the button's colour and once in the fill's. */
function Words() {
  const { state, label, icon, iconOnly } = useContext(Shown)!
  const mark = state === 'pending' ? <GlassSpinner key="pending" size="sm" label="" /> : state === 'success' ? <Glyph key="success" name="check" /> : icon ? <span key="idle" className="inline-flex">{icon}</span> : <i key="none" className="hidden" />
  return (
    <>
      <GlassSwap same={sameKey}>{mark}</GlassSwap>
      {!iconOnly && (
        <span>
          <GlassSwap>{label}</GlassSwap>
        </span>
      )}
    </>
  )
}

const ROW = 'flex items-center justify-center gap-1.5'

/** (By context, not by props: GlassButton's GlassSwap builds anew whatever is given something else.) */
function Face() {
  const { labels, icon, iconOnly, tone, full, glass } = useContext(Shown)!
  return (
    <>
      <span
        aria-hidden
        data-hold="fill"
        data-glass-host={glass ? '' : undefined}
        data-off={full ? undefined : ''}
        data-glass-skip={full ? undefined : ''}
        data-disabled={full ? undefined : ''}
        className={`${FLOODS} rounded-[inherit] [scale:none]! ${glass ? '-inset-px' : 'inset-0'} ${TOGGLE_TONE[tone].fill}`}
      >
        {glass && <GlassLayer material="tinted" trigger="button" pull={false} />}
      </span>
      {/* (Unseen: as wide as the longest thing it says, with an icon where it has or gets one.) */}
      {!iconOnly && (
        <span aria-hidden className="invisible grid *:col-start-1 *:row-start-1">
          {labels.map((label, i) => (
            <span key={i} className={ROW}>
              {(icon || i === 1 || i === 2) && <Glyph name="check" />}
              {label}
            </span>
          ))}
        </span>
      )}
      <span aria-hidden data-hold="ink" className={`absolute inset-0 ${ROW} ${full ? 'invisible' : ''}`}>
        <Words />
      </span>
      <span aria-hidden data-hold="lit" className={`absolute inset-0 ${ROW} ${INK[tone]} ${full ? '' : 'invisible'}`}>
        <Words />
      </span>
    </>
  )
}

/** A click that no finger, mouse or key has made: a screen reader's, which some send with a pointer that has no size. */
const isUnfelt = (event: Event) => event instanceof PointerEvent && ((event.width === 0 && event.height === 0) || (event.width === 1 && event.height === 1 && event.pressure === 0 && event.detail === 0 && event.pointerType === 'mouse'))

/** The key that has held it to the end is still down: whatever has the focus now (a dialog that shut gave it back) is not pressed by it. */
function spend(el: HTMLElement, code: string) {
  const on = (event: KeyboardEvent) => {
    if (event.type === 'keydown' && !event.repeat) return done()
    if (event.target !== el) {
      event.preventDefault()
      event.stopImmediatePropagation()
    }
    if (event.type === 'keyup' && event.code === code) done()
  }
  const done = () => {
    removeEventListener('keydown', on, true)
    removeEventListener('keyup', on, true)
    removeEventListener('blur', done)
  }
  addEventListener('keydown', on, true)
  addEventListener('keyup', on, true)
  addEventListener('blur', done)
}

export function GlassHoldButton({
  children,
  onConfirm,
  onConfirmError,
  duration = 1200,
  pendingLabel,
  successLabel,
  errorLabel,
  againLabel = 'Press again',
  resetAfter = 0,
  icon,
  iconOnly = false,
  tone = 'red',
  variant = 'glass',
  size = 'md',
  disabled = false,
  surface,
  tint,
  pull,
  ref,
  className = '',
  ...rest
}: GlassHoldButtonProps) {
  const [state, setState] = useState<GlassHoldState>('idle')
  const [failed, setFailed] = useState(false)
  const [again, setAgain] = useState(false)
  const button = useRefusal(failed)
  useImperativeHandle(ref, () => button.current!, [button, variant])

  const alive = useRef(true)
  useEffect(() => {
    alive.current = true
    return () => void (alive.current = false)
  }, [])

  const confirm = () => {
    setAgain(false)
    setFailed(false)
    setState('pending')
    // (An action that throws at once fails as one whose promise rejects does.)
    let work: unknown
    try {
      work = onConfirm()
    } catch (error) {
      work = Promise.reject(error)
    }
    if (typeof (work as PromiseLike<unknown> | null)?.then !== 'function') return setState('success')
    Promise.resolve(work).then(
      () => alive.current && setState('success'),
      (error) => {
        if (alive.current) {
          setState('idle')
          setFailed(true)
        }
        onConfirmError?.(error)
      },
    )
  }

  /** How far the fill has come, 0 to 1, and what moves it. */
  const way = useRef<{ runs: Animation[]; from: number; to: number }>({ runs: [], from: 0, to: 0 })
  const go = useRef((to: 0 | 1, ms: number, done?: () => void) => {
    const el = button.current
    if (!el) return
    const { runs, from, to: goal } = way.current
    // (It is back already.)
    if (!to && !goal && !runs.length) return
    const at = runs[0]?.playState === 'running' ? from + (goal - from) * (runs[0].effect?.getComputedTiming().progress ?? 1) : goal
    const parts = ['fill', 'lit', 'ink'].map((name) => el.querySelector<HTMLElement>(`[data-hold=${name}]`)!)
    const [fill, lit] = parts
    fill.style.display = 'block'
    lit.style.visibility = 'visible'
    parts[2].style.visibility = 'visible'
    const fades = still()
    const back = getComputedStyle(el).direction === 'rtl'
    const inset = (ahead: string, behind: string) => (back ? `inset(-${OUT}px ${behind} -${OUT}px ${ahead})` : `inset(-${OUT}px ${ahead} -${OUT}px ${behind})`)
    const frame = (name: number, p: number): Keyframe => {
      if (fades) return { opacity: name === 2 ? 1 - p : p, clipPath: 'none' }
      const front = `calc(${p * 100}% + ${(2 * p - 1) * PAST}px)`
      const rest = `calc(${(1 - p) * 100}% - ${(2 * p - 1) * PAST}px)`
      return { clipPath: name === 2 ? inset(`-${OUT}px`, front) : inset(rest, `-${OUT}px`) }
    }
    const next = parts.map((part, i) => part.animate([frame(i, at), frame(i, to)], { duration: ms, easing: to ? 'linear' : 'cubic-bezier(0.23,1,0.32,1)', fill: 'forwards' }))
    runs.forEach((run) => run.cancel())
    way.current = { runs: next, from: at, to }
    next[0].onfinish = () => {
      if (!to) rests.current()
      done?.()
    }
  })
  /** The classes say it all: nothing runs, nothing is held. */
  const rests = useRef(() => {
    way.current.runs.forEach((run) => run.cancel())
    way.current.runs = []
    for (const part of button.current?.querySelectorAll<HTMLElement>('[data-hold]') ?? []) part.style.display = part.style.visibility = ''
  })

  const full = state !== 'idle'
  const was = useRef(full)
  useLayoutEffect(() => {
    if (was.current === full) return
    was.current = full
    if (full) rests.current()
    else {
      way.current.to = 1
      go.current(0, BACK)
    }
    way.current.to = full ? 1 : 0
  }, [full])

  const live = useRef({ confirm, off: disabled || full, again })
  live.current = { confirm, off: disabled || full, again }
  /** The press under way counts no more: it was switched off meanwhile. */
  const spoilt = useRef(false)
  useEffect(() => {
    if (!disabled) return
    spoilt.current = true
    setAgain(false)
    if (way.current.runs.length) go.current(0, BACK)
  }, [disabled])

  useEffect(() => {
    const el = button.current
    if (!el) return
    const off = () => live.current.off || el.matches(':disabled')
    /** When a press of a finger, a mouse or a key was let go of too soon: the click after it is that press's. */
    let letGo = -Infinity
    const unbind = bindHold(el, {
      delay: Math.max(0, duration),
      tolerance: WANDER,
      disabled: off,
      onPress: ({ event }) => {
        if (isUnfelt(event)) return false
        spoilt.current = false
        setAgain(false)
        setFailed(false)
        go.current(1, Math.max(0, duration))
      },
      onHold: ({ event }) => {
        if (spoilt.current) return false
        if ('code' in event) spend(el, event.code)
        live.current.confirm()
      },
      onEnd: ({ held }) => {
        letGo = performance.now()
        if (!held || spoilt.current) go.current(0, BACK)
      },
    })
    const click = () => {
      if (off() || performance.now() - letGo < 400) return
      if (live.current.again) go.current(1, BACK, () => live.current.confirm())
      else setAgain(true)
    }
    el.addEventListener('click', click)
    const { current: stop } = rests
    return () => {
      unbind()
      el.removeEventListener('click', click)
      stop()
    }
  }, [button, duration, variant])

  useEffect(() => {
    if (!again) return
    const id = setTimeout(() => setAgain(false), AGAIN)
    return () => clearTimeout(id)
  }, [again])
  useEffect(() => {
    if (state !== 'success' || !resetAfter) return
    const id = setTimeout(() => setState('idle'), resetAfter)
    return () => clearTimeout(id)
  }, [state, resetAfter])

  const label = state === 'pending' ? (pendingLabel ?? children) : state === 'success' ? (successLabel ?? children) : again ? againLabel : failed ? (errorLabel ?? children) : children
  const labels = [children, pendingLabel ?? children, successLabel ?? children, errorLabel ?? children, againLabel]
  const own = ownWidth(className)
  const all = {
    ...rest,
    ref: button,
    disabled,
    'data-state': state,
    'data-full': full ? '' : undefined,
    'aria-disabled': full || undefined,
    'aria-label': rest['aria-label'] ?? (rest['aria-labelledby'] ? undefined : children),
  }
  return (
    <Shown.Provider value={{ state, label, labels, icon, iconOnly, tone, full, glass: variant === 'glass' }}>
      {variant === 'soft' ? (
        <GlassSoftButton {...all} type="button" size={size} iconOnly={iconOnly && !own} className={`isolate aria-disabled:not-disabled:cursor-default! aria-disabled:not-disabled:opacity-100! ${className}`}>
          <Face />
        </GlassSoftButton>
      ) : (
        <GlassButton {...all} type="button" size={size} surface={surface} tint={tint} pull={pull} className={`aria-disabled:not-disabled:cursor-default! aria-disabled:not-disabled:opacity-100! ${COVERED} ${iconOnly && !own ? BUTTON_SQUARE[size] : ''} ${className}`}>
          <Face />
        </GlassButton>
      )}
      <span role="status" className="sr-only fixed! select-none">
        {state !== 'idle' || again || failed ? label : ''}
      </span>
    </Shown.Provider>
  )
}

export default GlassHoldButton

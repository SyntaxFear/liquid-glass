'use client'

// GlassShortcutRecorder — a field that takes a shortcut by hearing it pressed.
//
//   (  Record a shortcut            )      press it, and it listens
//   (  [⌘] [⇧] Press the keys  [esc] )      what is held is seen at once
//   (  [⌘] [⇧] [K]                 × )      the first key that is no modifier ends it
//
//   <GlassField name="search">
//     <GlassFieldLabel>Open search</GlassFieldLabel>
//     <GlassShortcutRecorder defaultValue="mod+k" />
//   </GlassField>
//
//   useShortcut(keys, openSearch)      // its value is written as UI SDK's shortcuts are
//
// `mod` is ⌘ on a Mac and Ctrl elsewhere, so what is recorded on one is right on the other. While it listens no
// key reaches the page: the shortcut that is there already does not run, and the browser does not save the page.
// Escape alone leaves it as it was, Backspace alone empties it, Tab goes on to the next field. What is not a
// shortcut, and what `refuse` says no to, is not taken: it says why and goes on listening.
//
// The field is GlassInputGroup, the keys are GlassKbd's. Some keys no page ever hears of (⌘ Q, Ctrl W): they
// belong to the browser. Needs @ui-sdk/core and @ui-sdk/react. COPY VERBATIM. MIT, see LICENSE.

import { isApple } from '@ui-sdk/core/renderer'
import { ariaKeyshortcuts, matchesShortcut } from '@ui-sdk/core/shortcuts'
import { useFieldControl } from '@ui-sdk/react/field'
import { useEffect, useId, useImperativeHandle, useLayoutEffect, useRef, useState, type Ref } from 'react'

import { tellForm, useReset } from './controls/shared'
import { GlassInputGroup, type GlassInputGroupProps } from './glass-input-group'
import { GlassKbd } from './glass-kbd'
import { INPUT_SHAKE, startNow, still, useAnswers } from './glass-parts'

export type GlassShortcutRecorderLabels = {
  /** While it listens and nothing is held. */
  press: string
  /** To a letter alone. Default: `Add ⌘, ⌃ or ⌥` on a Mac, `Add Ctrl or Alt` elsewhere. */
  modifier?: string
  /** To a key that no shortcut can be written with, such as `+`. */
  cannot: string
  /** The cross that empties it, for a screen reader. */
  clear: string
}
const LABELS: GlassShortcutRecorderLabels = { press: 'Press the keys', cannot: 'That key cannot be used', clear: 'Clear' }

export type GlassShortcutRecorderProps = {
  /** The shortcut, when it is yours to keep: `mod+shift+k`. Empty: none. */
  value?: string
  /** The one it begins with. */
  defaultValue?: string
  /** Runs as another one was recorded, and with `''` as it was emptied. */
  onValueChange?: (keys: string) => void
  /** Why a shortcut cannot be had (`Used by Search`), or nothing where it can. */
  refuse?: (keys: string) => string | null | undefined | false
  /** Takes a key without a modifier too, for a page whose shortcuts are single letters. Default false: only F1 to F24. */
  bare?: boolean
  /** Runs as it begins and ends to listen. */
  onRecordingChange?: (recording: boolean) => void
  /** What stands in it while it is empty. Default `Record a shortcut`. */
  placeholder?: string
  /** Its name in a form. A GlassField brings its own. */
  name?: string
  /** The id of a form it is not in. */
  form?: string
  /** The form is not sent while it is empty. Default false. */
  required?: boolean
  /** Its own words. */
  labels?: Partial<GlassShortcutRecorderLabels>
  /** The button in it. */
  ref?: Ref<HTMLButtonElement>
} & Omit<GlassInputGroupProps, 'children' | 'defaultValue' | 'droplet' | 'onChange' | 'ref'>

type Keys = Pick<KeyboardEvent, 'metaKey' | 'ctrlKey' | 'altKey' | 'shiftKey'>
/** The modifiers that are held, in the order they are written. */
const modifiers = ({ metaKey, ctrlKey, altKey, shiftKey }: Keys, apple: boolean) =>
  [(apple ? metaKey : ctrlKey) && 'mod', apple && ctrlKey && 'ctrl', altKey && 'alt', shiftKey && 'shift', !apple && metaKey && 'meta'].filter(Boolean) as string[]

/** Keys that write nothing by themselves, or say that a letter is not done yet. */
const SILENT = /^(Meta|Control|Alt|AltGraph|Shift|CapsLock|NumLock|ScrollLock|Fn|FnLock|Hyper|Super|Symbol|SymbolLock|OS|Process|Unidentified)$/
/** As short as UI SDK takes them. */
const SHORT: Record<string, string> = { Escape: 'esc', ' ': 'space', ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right' }

/** The key as a shortcut has it. Where Option or another alphabet makes something else of a letter, it is the letter on the key. */
function nameOf({ key, code }: KeyboardEvent) {
  if (/^[a-z0-9]$/i.test(key)) return key.toLowerCase()
  const cap = /^(?:Key|Digit)([A-Z0-9])$/.exec(code)
  if (cap && (key.length === 1 || key === 'Dead')) return cap[1].toLowerCase()
  return SHORT[key] ?? key.toLowerCase()
}

/** Said, not seen. */
const spoken = (keys: string, apple: boolean) => ariaKeyshortcuts(keys, apple).replaceAll('+', ' ').replace('Meta', 'Command')

/** How long it says why a key was not taken (ms). */
const SAYS = 2400

export function GlassShortcutRecorder({
  value: given,
  defaultValue,
  onValueChange,
  refuse,
  bare = false,
  onRecordingChange,
  placeholder = 'Record a shortcut',
  name,
  form,
  required = false,
  disabled = false,
  labels: own,
  size = 'md',
  id,
  ref,
  className = '',
  'aria-label': label,
  'aria-labelledby': labelledBy,
  'aria-describedby': describedBy,
  ...rest
}: GlassShortcutRecorderProps) {
  const labels = { ...LABELS, ...own }
  // (`null`, as a server says that there is none, is an empty one.)
  const value = given === undefined ? undefined : (given ?? '')
  const [keys, setKeys] = useState(value ?? defaultValue ?? '')
  const latest = useRef(keys)
  latest.current = keys
  const tell = useAnswers(value, () => latest.current, () => value !== undefined && setKeys(value))

  const field = useFieldControl()
  const off = disabled || !!field?.disabled
  const host = useRef<HTMLDivElement>(null)
  const button = useRef<HTMLButtonElement>(null)
  const sent = useRef<HTMLInputElement>(null)
  useImperativeHandle(ref, () => button.current as HTMLButtonElement, [])
  const fill = () => {
    if (sent.current) sent.current.value = keys
  }
  useLayoutEffect(fill, [keys])
  const [first] = useState(keys)
  useReset(host, () => {
    fill()
    setKeys(value ?? first)
    if (value !== undefined && defaultValue !== undefined && defaultValue !== value) onValueChange?.(defaultValue)
  })

  const [recording, setRecording] = useState(false)
  /** The modifiers that are held while it listens. */
  const [held, setHeld] = useState('')
  const [why, setWhy] = useState('')
  const [said, setSaid] = useState('')
  useEffect(() => {
    if (!why) return
    const timer = setTimeout(() => setWhy(''), SAYS)
    return () => clearTimeout(timer)
  }, [why])

  const set = (next: string) => {
    if (next === latest.current) return
    latest.current = next
    setKeys(next)
    tell(next)
    onValueChange?.(next)
    setTimeout(() => latest.current === next && tellForm(sent.current, 'input', 'change'))
  }
  const empty = () => {
    set('')
    setSaid('')
  }

  // ── Listening ──
  /** Ends it, and what is left to do until the last key is let go of. */
  const ends = useRef<(() => void) | null>(null)
  const swallows = useRef<(() => void) | null>(null)
  const hear = useRef<(event: KeyboardEvent) => void>(() => {})
  const stop = () => {
    if (!ends.current) return
    ends.current()
    ends.current = null
    setRecording(false)
    setHeld('')
    setWhy('')
    onRecordingChange?.(false)
  }
  const start = () => {
    if (off || ends.current) return
    swallows.current?.()
    // (Safari gives a button no focus as it is pressed.)
    button.current?.focus({ preventScroll: true })
    const on = (event: KeyboardEvent) => hear.current(event)
    // (Before everybody else: the page's own shortcuts, and the dialog that Escape would shut.)
    addEventListener('keydown', on, true)
    addEventListener('keyup', on, true)
    ends.current = () => {
      removeEventListener('keydown', on, true)
      removeEventListener('keyup', on, true)
    }
    setRecording(true)
    setSaid(labels.press)
    onRecordingChange?.(true)
  }
  /** The key is still down: neither its repeats nor its end are for the page. (Space would press the button again, and Ctrl S save the page.) */
  const swallow = (code: string) => {
    const on = (event: KeyboardEvent) => {
      if (event.type === 'keydown' && !event.repeat) return done()
      event.preventDefault()
      event.stopImmediatePropagation()
      // (While ⌘ is held a Mac does not say that another key was let go of.)
      if (event.type === 'keyup' && (event.code === code || event.key === 'Meta')) done()
    }
    const done = () => {
      removeEventListener('keydown', on, true)
      removeEventListener('keyup', on, true)
      removeEventListener('blur', done)
      swallows.current = null
    }
    addEventListener('keydown', on, true)
    addEventListener('keyup', on, true)
    addEventListener('blur', done)
    swallows.current = done
  }
  const no = (reason: string) => {
    setWhy(reason)
    // (The same reason twice is said twice.)
    setSaid((was) => (was === reason ? `${reason}\u00a0` : reason))
    if (host.current && !still())
      startNow(
        host.current.animate(
          INPUT_SHAKE.x.map((x) => ({ transform: `translateX(${x}px)`, easing: INPUT_SHAKE.ease })),
          { duration: INPUT_SHAKE.ms },
        ),
      )
  }
  hear.current = (event) => {
    // (A browser that fills in a form tells of a key without a name.)
    if (!event.key) return
    const apple = isApple()
    const mods = modifiers(event, apple)
    // Tab is the way out for somebody without a mouse: the page has it.
    if (event.key === 'Tab' && !mods.some((mod) => mod !== 'shift')) return event.type === 'keydown' ? stop() : undefined
    event.preventDefault()
    event.stopImmediatePropagation()
    setHeld(mods.join('+'))
    if (event.type === 'keyup' || event.repeat || event.isComposing || SILENT.test(event.key)) return
    if (!mods.length && /^(Escape|Backspace|Delete)$/.test(event.key)) {
      swallow(event.code)
      stop()
      if (event.key !== 'Escape') empty()
      else setSaid('')
      return
    }
    const key = nameOf(event)
    const next = [...mods, key].join('+')
    // Only what UI SDK hears again as the same keys. (A `+` is what stands between two of them, and a dead key has no sign to show.)
    if (key === 'dead' || key.includes('+') || !matchesShortcut(event, next, apple)) return no(labels.cannot)
    if (!bare && !/^f\d+$/.test(key) && !mods.some((mod) => mod !== 'shift')) return no(labels.modifier ?? (apple ? 'Add ⌘, ⌃ or ⌥' : 'Add Ctrl or Alt'))
    const reason = next !== latest.current && refuse?.(next)
    if (reason) return no(reason)
    swallow(event.code)
    stop()
    set(next)
    setSaid(spoken(next, apple))
  }
  const leave = useRef(stop)
  leave.current = stop
  useEffect(
    () => () => {
      leave.current()
      swallows.current?.()
    },
    [],
  )

  // Turned off: it listens no longer. On again: the focus is where it was.
  const had = useRef(false)
  useLayoutEffect(() => {
    if (off) return stop()
    if (had.current && (document.activeElement === document.body || !document.activeElement)) button.current?.focus({ preventScroll: true })
    had.current = false
  }, [off])

  // Four modifiers and a long word in a narrow field: the caps are made smaller. Cut, one shortcut would look like another. (Words keep their size, and end in dots.)
  const caps = useRef<HTMLSpanElement>(null)
  useLayoutEffect(() => {
    const el = caps.current
    const room = button.current
    if (!el || !room) return
    const fit = () => {
      el.style.zoom = ''
      const [has, wants] = [room.clientWidth, el.scrollWidth]
      if (has && wants > has) el.style.zoom = String(Math.floor((has / wants) * 100) / 100)
    }
    fit()
    const watch = new ResizeObserver(fit)
    watch.observe(room)
    return () => watch.disconnect()
  }, [keys, held, recording, why, size])

  const made = useId()
  const at = { button: id ?? made, name: `${made}-name`, keys: `${made}-keys` }
  const props = field?.props({ id: at.button, 'aria-describedby': describedBy }) as { 'aria-labelledby'?: string; 'aria-describedby'?: string; 'aria-invalid'?: 'true' } | undefined
  const names = labelledBy ?? (label ? at.name : (props?.['aria-labelledby'] ?? ''))
  const shown = (which: string) => (
    // (As high as the line, or smaller caps would stand at its top.)
    <span className="flex h-full shrink-0 items-center">
      <span ref={caps} className="flex w-max">
        <GlassKbd keys={which} size={size === 'sm' ? 'sm' : 'md'} />
      </span>
    </span>
  )
  return (
    <GlassInputGroup
      ref={host}
      size={size}
      disabled={off}
      droplet={{
        out: !!keys && !recording,
        'aria-label': labels.clear,
        onClick: () => {
          empty()
          button.current?.focus({ preventScroll: true })
        },
      }}
      className={`outline-[#3291FF] has-[[data-glass-recorder]:focus-visible]:outline-2 has-[[data-glass-recorder]:focus-visible]:outline-offset-2 has-[[data-glass-recorder]:focus-visible]:outline-solid ${recording ? 'outline-2 outline-offset-2 outline-solid' : ''} ${className}`}
      {...rest}
    >
      {/* What a form reads and checks, and where a Field's label and the browser point. */}
      <input
        ref={sent}
        id={(field?.props({}) as { id?: string } | undefined)?.id}
        name={name ?? field?.name}
        form={form}
        required={required}
        disabled={off}
        defaultValue={keys}
        autoComplete="off"
        aria-hidden
        tabIndex={-1}
        onFocus={() => button.current?.focus()}
        className="pointer-events-none absolute bottom-0 left-1/2 size-px opacity-0"
      />
      {/* kit-ok: the field itself is pressed, over all of its glass; it is GlassInput's text and no button to look at */}
      <button
        ref={button}
        id={at.button}
        type="button"
        data-glass-recorder=""
        data-recording={recording ? '' : undefined}
        disabled={off}
        aria-labelledby={names ? `${names} ${at.keys}` : undefined}
        aria-describedby={props?.['aria-describedby'] ?? describedBy}
        aria-invalid={props?.['aria-invalid']}
        onClick={() => (recording ? stop() : start())}
        onFocus={() => void (had.current = true)}
        onBlur={({ relatedTarget }) => {
          if (relatedTarget) had.current = false
          stop()
        }}
        onKeyDown={(event) => {
          if (event.defaultPrevented || !keys || !/^(Backspace|Delete)$/.test(event.key)) return
          event.preventDefault()
          empty()
        }}
        className="flex h-full min-w-0 flex-1 cursor-pointer items-center text-start outline-none select-none after:absolute after:inset-0 after:rounded-[inherit] disabled:cursor-not-allowed"
      >
        {label && (
          <span id={at.name} className="sr-only">
            {label}
          </span>
        )}
        {/* (One line high: words that have no room beside the caps go to the next, out of sight.) */}
        <span id={at.keys} className={`flex min-w-0 flex-1 flex-wrap items-center gap-2 overflow-clip [overflow-clip-margin:3px] ${size === 'sm' ? 'h-5 leading-5' : 'h-6 leading-6'}`}>
          {recording ? (
            <>
              {held && !why && shown(held)}
              <span title={why || undefined} className={`min-w-0 truncate ${why ? 'font-medium' : 'text-current/50'}`}>{why || labels.press}</span>
            </>
          ) : keys ? (
            shown(keys)
          ) : (
            <span className="min-w-0 truncate text-current/50">{placeholder}</span>
          )}
        </span>
      </button>
      {/* (Escape is the way out alone, and not with a key that is held.) */}
      {recording && !held && !why && <GlassKbd keys="esc" size="sm" aria-hidden className="shrink-0 opacity-60" />}
      <span role="status" className="sr-only">
        {said}
      </span>
    </GlassInputGroup>
  )
}

export default GlassShortcutRecorder

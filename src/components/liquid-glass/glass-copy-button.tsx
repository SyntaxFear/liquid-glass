'use client'

// GlassCopyButton — copies a text, and says so on itself: its two sheets give way to a check that
// draws itself in, Copy to Copied, and two seconds later they are back.
//
//   <GlassCopyButton value="https://tide.app/i/7QK2" label="Copy link" />
//   <GlassCopyButton value={code} variant="soft" iconOnly />          // in a card, a dialog, a code block
//   <p>Your booking is <GlassCopyButton value="NX-4821" variant="text" />.</p>   // the text itself
//   <GlassCopyButton value={() => fetchInvite()} label="Copy invite" />          // made when it is pressed
//
// `variant` is where it stands: `glass`, a GlassButton on the page; `soft`, a quiet fill inside
// something that is glass or a panel already; `text`, a word of the sentence that is pressed itself.
// If the text could not be copied (no permission, a request that failed) the button says that, never
// Copied. A screen reader hears either, once.
// The button has room for both words from the start, so nothing beside it moves.
// It writes to the clipboard with the browser's own API, and where that is missing or refused (a page
// without https) with the old command. A value that is a promise is handed over as one, or Safari
// would take the press for spent by the time the text is there.
// The glass one is a GlassButton, which needs UI SDK's packages. Under reduced motion the check is
// there at once. Without WebGL2 it is a plain frosted button.
// COPY VERBATIM. MIT — https://github.com/bilalgursen/liquid-glass

import { createContext, useContext, useEffect, useRef, useState, type ButtonHTMLAttributes, type MouseEvent, type ReactNode } from 'react'

import { BUTTON_SQUARE, GlassButton, type GlassButtonProps } from './glass-button'
import { GlassStyles, GlassSwap } from './glass-layer'
import { FOCUS, Glyph, PRESS, SOFT } from './glass-parts'
import { GlassSpinner } from './glass-spinner'

export type GlassCopyButtonSize = 'sm' | 'md' | 'lg'

export type GlassCopyButtonProps = {
  /** The text to copy, or a function that gives it, at once or as a promise. */
  value: string | (() => string | Promise<string>)
  /** `glass`: a button on the page. `soft`: a quiet fill, inside another surface. `text`: the text itself, in a line of text. Default `glass`. */
  variant?: 'glass' | 'soft' | 'text'
  /** What it says. With `variant="text"` and `iconOnly` a screen reader says it. Default `Copy`. */
  label?: string
  /** What it says once the text is copied. Default `Copied`. */
  copiedLabel?: string
  /** What it says when it could not be. Default `Not copied`. */
  errorLabel?: string
  /** The icon alone, in a square; the labels are for a screen reader then. Default false. */
  iconOnly?: boolean
  /** With `variant="text"`: the words to show, when they are not the value. */
  children?: ReactNode
  /** 32, 40 or 48 px tall; `soft`, which stands inside something, 28, 32 or 40. `text` is as large as the text around it. Default `md`. */
  size?: GlassCopyButtonSize
  /** How long it says so (ms); `0` stays, as on GlassActionButton. Default 2000. */
  resetAfter?: number
  /** Runs with the text once it is copied. */
  onCopied?: (text: string) => void
  /** Runs with the reason when it could not be. */
  onCopyError?: (error: unknown) => void
  className?: string
} & Pick<GlassButtonProps, 'material' | 'surface' | 'tint' | 'pull' | 'tempo'> &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'className' | 'value'>

/** In a surface it is as tall as an item of a GlassButtonGroup, which lies in one too. */
const SOFT_SIZE: Record<GlassCopyButtonSize, { box: string; square: string }> = {
  sm: { box: 'h-7 gap-1.5 px-3 text-[13px] [&_svg]:size-3.5', square: 'w-7 px-0!' },
  md: { box: 'h-8 gap-1.5 px-3.5 text-[13px] [&_svg]:size-4', square: 'w-8 px-0!' },
  lg: { box: 'h-10 gap-2 px-4.5 text-[15px] [&_svg]:size-[18px]', square: 'w-10 px-0!' },
}
/** A value that takes longer than this to come (ms) is waited for with a spinner. */
const PATIENCE = 200

type Said = 'idle' | 'busy' | 'copied' | 'failed'

/** The old way, for a page the clipboard API is not open to: a field is filled, selected and copied, where the button stands (in a dialog, nothing outside it can be selected). */
function copyByCommand(text: string, button: HTMLElement) {
  const field = document.createElement('textarea')
  field.value = text
  // (Read-only, a phone brings no keyboard; 16 px, it does not zoom in.)
  field.readOnly = true
  field.style.cssText = 'position:fixed;inset:0 auto auto 0;width:1px;height:1px;padding:0;border:0;opacity:0;font-size:16px'
  const focused = document.activeElement
  button.after(field)
  field.select()
  field.setSelectionRange(0, text.length)
  const done = document.execCommand('copy')
  field.remove()
  if (focused instanceof HTMLElement) focused.focus({ preventScroll: true })
  if (!done) throw new Error('The browser did not copy the text.')
}

async function copy(made: string | Promise<string>, button: HTMLElement) {
  const clipboard = navigator.clipboard as Clipboard | undefined
  if (typeof made !== 'string' && clipboard?.write && typeof ClipboardItem !== 'undefined') {
    // (One that fails is told below, and is not an error of the page's besides.)
    const blob = made.then((text) => new Blob([text], { type: 'text/plain' }))
    blob.catch(() => {})
    try {
      await clipboard.write([new ClipboardItem({ 'text/plain': blob })])
      return await made
    } catch {
      // (Refused, or a browser that takes no promise here: once more, with the text.)
    }
  }
  const text = await made
  try {
    if (!clipboard) throw new Error('No clipboard here.')
    await clipboard.writeText(text)
  } catch {
    copyByCommand(text, button)
  }
  return text
}

const Look = createContext<{ said: Said; iconOnly: boolean; labels: Record<Said, string> }>({ said: 'idle', iconOnly: false, labels: { idle: '', busy: '', copied: '', failed: '' } })

function Mark() {
  const { said } = useContext(Look)
  return (
    <GlassSwap>
      {said === 'copied' ? (
        <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" className="size-4 shrink-0">
          <path data-glass-draw="" d="m5 12.5 4.5 4.5L19 7.5" />
        </svg>
      ) : said === 'busy' ? (
        <GlassSpinner size="sm" label="" />
      ) : (
        <Glyph name={said === 'failed' ? 'error' : 'copy'} />
      )}
    </GlassSwap>
  )
}

/** The icon and the word. (By context, not by props: GlassButton's GlassSwap builds anew whatever is given something else.) */
function Face() {
  const { said, iconOnly, labels } = useContext(Look)
  if (iconOnly) return <Mark />
  return (
    <span className="grid gap-[inherit] *:col-start-1 *:row-start-1">
      <span className="flex items-center justify-center gap-[inherit]">
        <Mark />
        <span>
          <GlassSwap>{labels[said]}</GlassSwap>
        </span>
      </span>
      {/* (Unseen: the width of what it says before and after.) */}
      {[labels.idle, labels.copied].map((words, i) => (
        <span key={i} aria-hidden className="invisible flex h-0 items-center gap-[inherit]">
          <Glyph name="copy" />
          {words}
        </span>
      ))}
    </span>
  )
}

export function GlassCopyButton({
  value,
  variant = 'glass',
  label = 'Copy',
  copiedLabel = 'Copied',
  errorLabel = 'Not copied',
  iconOnly = false,
  children,
  size = 'md',
  resetAfter = 2000,
  onCopied,
  onCopyError,
  onClick,
  material,
  surface,
  tint,
  pull,
  tempo,
  className = '',
  ...rest
}: GlassCopyButtonProps) {
  const [said, setSaid] = useState<Said>('idle')
  const alive = useRef(true)
  const running = useRef(false)
  const timer = useRef(0)
  useEffect(() => {
    alive.current = true
    return () => {
      alive.current = false
      clearTimeout(timer.current)
    }
  }, [])

  // (What it says is of the text it has copied. Given another one, it has not copied that.)
  const text = typeof value === 'string' ? value : null
  useEffect(() => {
    clearTimeout(timer.current)
    setSaid('idle')
  }, [text])

  const press = (event: MouseEvent<HTMLElement>) => {
    onClick?.(event as MouseEvent<HTMLButtonElement>)
    if (event.defaultPrevented || running.current) return
    const button = event.currentTarget
    running.current = true
    clearTimeout(timer.current)
    const say = (what: Said) => {
      running.current = false
      if (!alive.current) return
      clearTimeout(timer.current)
      setSaid(what)
      if (resetAfter > 0 && resetAfter < Infinity) timer.current = window.setTimeout(() => setSaid('idle'), resetAfter)
    }
    // (All of it in the press itself: a browser lets a page copy only then. A function that throws fails as one whose promise does.)
    const work = (async () => {
      const made = typeof value === 'function' ? value() : value
      if (typeof made !== 'string') timer.current = window.setTimeout(() => setSaid('busy'), PATIENCE)
      return copy(made, button)
    })()
    work.then(
      (text) => {
        say('copied')
        onCopied?.(text)
      },
      (error) => {
        say('failed')
        onCopyError?.(error)
      },
    )
  }

  const labels = { idle: label, busy: label, copied: copiedLabel, failed: errorLabel }
  const common = { type: 'button' as const, 'aria-busy': said === 'busy' || undefined, 'data-state': said, onClick: press, ...rest }
  // (Its name stays: what has happened is said once, by the status.)
  const named = { 'aria-label': label, ...common }
  const soft = SOFT_SIZE[size]
  return (
    <Look.Provider value={{ said, iconOnly, labels }}>
      {variant === 'glass' ? (
        <GlassButton size={size} material={material} surface={surface} tint={tint} pull={pull} tempo={tempo} className={`${iconOnly ? BUTTON_SQUARE[size] : ''} ${className}`} {...named}>
          <Face />
        </GlassButton>
      ) : variant === 'soft' ? (
        // (A press lights the glass it lies in, as a choice in a menu does.)
        <button
          data-glass-pick=""
          data-glass-tempo={tempo}
          className={`relative inline-flex shrink-0 cursor-pointer items-center justify-center rounded-full font-semibold whitespace-nowrap select-none before:absolute before:inset-x-0 before:-inset-y-1.5 disabled:cursor-not-allowed disabled:opacity-40 [&_svg]:shrink-0 ${soft.box} ${iconOnly ? soft.square : ''} ${SOFT} ${PRESS} ${FOCUS} ${className}`}
          {...named}
        >
          <GlassStyles />
          <Face />
        </button>
      ) : (
        <button
          data-glass-tempo={tempo}
          className={`-mx-1 inline max-w-full cursor-pointer rounded-md px-1 text-start font-medium [font-size:inherit] wrap-anywhere text-current transition-[background-color] duration-150 hover:bg-current/10 disabled:cursor-not-allowed disabled:opacity-40 [&_svg]:size-[0.9em]! ${FOCUS} ${className}`}
          {...common}
        >
          <GlassStyles />
          <span className="sr-only">{label} </span>
          {children ?? (typeof value === 'string' ? value : null)}
          {/* (It stays with the last word.) */}
          <span className="ms-1.5 inline-flex align-[-0.08em] opacity-70">
            <Mark />
          </span>
        </button>
      )}
      <span role="status" className="sr-only">
        {said === 'copied' ? copiedLabel : said === 'failed' ? errorLabel : ''}
      </span>
    </Look.Provider>
  )
}

export default GlassCopyButton

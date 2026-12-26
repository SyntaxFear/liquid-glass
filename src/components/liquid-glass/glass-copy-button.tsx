'use client'

// GlassCopyButton — copies a text, and says so on itself: its two sheets give way to a check that
// draws itself in, Copy to Copied, and two seconds later they are back.
//
//   <GlassCopyButton value="https://tide.app/i/7QK2" label="Copy link" />
//   <GlassCopyButton value={code} variant="soft" iconOnly />          // in a card, a dialog, a code block
//   <p>Your booking is <GlassCopyButton value="NX-4821" variant="text" />.</p>   // the text itself
//   <GlassCopyButton value={() => fetchInvite()} label="Copy invite" />          // made when it is pressed
//
// `variant` is where it stands: `glass`, a GlassButton on the page; `soft`, a GlassSoftButton
// inside something that is glass or a panel already; `text`, a word of the sentence that is pressed itself.
// If the text could not be copied (no permission, a request that failed) the button says that, never
// Copied. A screen reader hears either, once.
// The button has room for all it may say from the start, so nothing beside it moves.
// It writes to the clipboard with the browser's own API, and where that is missing or refused (a page
// without https) with the old command. A value that is a promise is handed over as one, or Safari
// would take the press for spent by the time the text is there.
// The glass one is a GlassButton, which needs UI SDK's packages. Under reduced motion the check is
// there at once. Without WebGL2 it is a plain frosted button.
// COPY VERBATIM. MIT, see LICENSE.

import { createContext, useContext, useEffect, useRef, useState, type ButtonHTMLAttributes, type HTMLAttributes, type KeyboardEvent, type MouseEvent, type MouseEventHandler, type ReactNode } from 'react'

import { BUTTON_SQUARE, GlassButton, type GlassButtonProps } from './glass-button'
import { GlassStyles, GlassSwap } from './glass-layer'
import { FOCUS_INSIDE, Glyph } from './glass-parts'
import { GlassSoftButton } from './glass-soft-button'
import { GlassSpinner } from './glass-spinner'

export type GlassCopyButtonSize = 'sm' | 'md' | 'lg'

export type GlassCopyButtonProps = {
  /** The text to copy, or a function that gives it, at once or as a promise. */
  value: string | (() => string | Promise<string>)
  /** `glass`: a button on the page. `soft`: a GlassSoftButton, inside another surface. `text`: the text itself, in a line of text. Default `glass`. */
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
  /** 32, 40 or 48 px tall; `soft`, which stands inside something, 28, 32 or 40, as GlassSoftButton's. `text` is as large as the text around it. Default `md`. */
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

/** Copies a text, or one that is still on its way. To be called in the press itself: a browser lets a page copy only then. `button` is where it was pressed. */
export async function copy(made: string | Promise<string>, button: HTMLElement) {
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
        // (The dash that draws it in is inherited by the glyph's path.)
        <span data-glass-draw="" className="inline-flex shrink-0">
          <Glyph name="check" />
        </span>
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
      {/* (Unseen: the width of what it says before and after. When a copy fails, which is rare, it may grow: room for that at all times would leave `Copy` lost in its button.) */}
      {[labels.idle, labels.copied].map((words, i) => (
        <span key={i} aria-hidden className="invisible flex h-0 items-center gap-[inherit]">
          <Glyph name="copy" />
          {words}
        </span>
      ))}
    </span>
  )
}

/**
 * The text itself, pressed: a word of the sentence, as large as the text and wrapping with it. It is no `<button>`:
 * a browser lays one out as a block of its own, and what follows a long text would stand beside that block and
 * not after the last word.
 */
function Word({ disabled, type: _, className = '', onKeyDown, onKeyUp, onClick, ...rest }: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <span
      role="button"
      tabIndex={disabled ? undefined : 0}
      aria-disabled={disabled || undefined}
      data-glass-pick=""
      // (No button of the browser's: a label or a link around it would take the press for its own.)
      onClick={(event) => {
        if (!disabled) (onClick as unknown as MouseEventHandler)?.(event)
        event.preventDefault()
      }}
      // (The keys of a button: Enter as it goes down, the space bar as it comes up.)
      onKeyDown={(event: KeyboardEvent<HTMLSpanElement>) => {
        onKeyDown?.(event as unknown as KeyboardEvent<HTMLButtonElement>)
        if (event.defaultPrevented || disabled || (event.key !== 'Enter' && event.key !== ' ')) return
        event.preventDefault()
        if (event.key === 'Enter' && !event.repeat) event.currentTarget.click()
      }}
      onKeyUp={(event: KeyboardEvent<HTMLSpanElement>) => {
        onKeyUp?.(event as unknown as KeyboardEvent<HTMLButtonElement>)
        if (!event.defaultPrevented && !disabled && event.key === ' ') event.currentTarget.click()
      }}
      className={`-mx-1 cursor-pointer rounded-[0.5em] px-1 font-medium wrap-anywhere transition-[background-color] duration-150 hover:bg-current/10 aria-disabled:cursor-not-allowed aria-disabled:opacity-40 aria-disabled:hover:bg-transparent [&_svg]:size-[0.9em]! ${FOCUS_INSIDE} focus-visible:outline-offset-0! ${className}`}
      {...(rest as HTMLAttributes<HTMLSpanElement>)}
    />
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
  return (
    <Look.Provider value={{ said, iconOnly, labels }}>
      {variant === 'glass' ? (
        <GlassButton size={size} material={material} surface={surface} tint={tint} pull={pull} tempo={tempo} className={`${iconOnly ? BUTTON_SQUARE[size] : ''} ${className}`} {...named}>
          <Face />
        </GlassButton>
      ) : variant === 'soft' ? (
        <GlassSoftButton size={size} iconOnly={iconOnly} data-glass-tempo={tempo} className={className} {...named}>
          <GlassStyles />
          <Face />
        </GlassSoftButton>
      ) : (
        <Word data-glass-tempo={tempo} className={className} {...common}>
          <GlassStyles />
          {/* (Drawn by CSS: who copies the sentence by hand copies only what is seen.) */}
          <span data-label={`${label} `} className="sr-only before:content-[attr(data-label)]" />
          {/* (A number, a code or an address reads its own way on a page that runs the other. A long one still wraps.) */}
          <bdi>{children ?? (typeof value === 'string' ? value : null)}</bdi>
          {/* (It stays with the last word.) */}
          <span className="ms-1.5 inline-flex align-[-0.08em] opacity-60">
            <Mark />
          </span>
        </Word>
      )}
      <span role="status" className="sr-only fixed! select-none">
        {said === 'copied' ? copiedLabel : said === 'failed' ? errorLabel : ''}
      </span>
    </Look.Provider>
  )
}

export default GlassCopyButton

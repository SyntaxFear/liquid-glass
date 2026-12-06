'use client'

// GlassKbd — the keys to press, drawn as the caps they are on, with the visitor's own signs.
//
//   <GlassKbd keys="mod+shift+k" />          // ⌘ ⇧ K on a Mac, Ctrl Shift K elsewhere
//   <GlassKbd keys="mod+k" listen />         // each cap goes down while its key is held
//   <GlassKbd>fn</GlassKbd>                  // one cap with what you write
//
// `keys` is written as UI SDK's shortcuts are (`mod`, `shift`, `alt`, `enter`, `esc`, `up`…), so one
// string both binds a key and shows it: GlassTooltip's `shortcut`, `useShortcut('mod+k', open)` and
// this. It only shows them. A screen reader hears words: "Command Shift K".
// A server does not know whose keyboard it is writing for. It writes both, and one line of script
// beside them shows the right one before the page is first drawn: nothing changes under the
// reader's eyes. (Where a policy forbids inline scripts, a Mac shows Ctrl until React has started.)
// It is read, not pressed, so it is plain: an edge, and a lip of 1 px under it that goes when the
// cap does. Needs @ui-sdk/core and @ui-sdk/react. Under reduced motion a cap that is held darkens
// and does not move. COPY VERBATIM. MIT — https://github.com/bilalgursen/liquid-glass

import { isApple } from '@ui-sdk/core/renderer'
import { ariaKeyshortcuts, formatShortcut } from '@ui-sdk/react/shortcuts'
import { useEffect, useState, useSyncExternalStore, type HTMLAttributes, type ReactNode } from 'react'

export type GlassKbdSize = 'sm' | 'md'

export type GlassKbdProps = {
  /** The keys, joined with `+`: `mod+shift+k`, `esc`, `up`. `mod` is ⌘ on a Mac and Ctrl elsewhere. */
  keys?: string
  /** What stands on one cap, for a key that `keys` has no name for. */
  children?: ReactNode
  /** 20 or 24 px. Default `md` (24); `sm` stands in a line of text. */
  size?: GlassKbdSize
  /** Each cap goes down while the real key is held. Default false. */
  listen?: boolean
  /** What a screen reader says in place of the names of the keys, in the page's language. Default: `Command Shift K`. */
  label?: string
  className?: string
} & Omit<HTMLAttributes<HTMLElement>, 'children' | 'className'>

const SIZE: Record<GlassKbdSize, { cap: string; word: string }> = {
  sm: { cap: 'h-5 min-w-5 rounded-[6px] text-[11px]', word: 'px-1' },
  md: { cap: 'h-6 min-w-6 rounded-[7px] text-xs', word: 'px-1.5' },
}
/** A cap: an edge, and the lip under it. Down, it has gone the lip's one pixel, at once; it comes back slower. */
const CAP =
  'inline-grid place-items-center border border-black/12 bg-white leading-none font-medium text-neutral-700 shadow-[0_1px_0_rgb(0_0_0/0.14)] transition-[translate,box-shadow,background-color] duration-150 ease-out dark:border-white/14 dark:bg-white/10 dark:text-neutral-200 dark:shadow-[0_1px_0_rgb(255_255_255/0.2)] data-down:bg-neutral-200 data-down:shadow-[0_0_0_transparent] data-down:duration-50 motion-safe:data-down:translate-y-px dark:data-down:bg-white/20'

const noChange = () => () => {}

/** The names of the keys, as `KeyboardEvent` has them; and how each is written, and said. */
const namesOf = (keys: string, apple: boolean) => keys.split('+').flatMap((key) => (key ? ariaKeyshortcuts(key, apple) : []))
// (An arrow is an arrow on every keyboard. UI SDK wraps what it writes in marks of direction.)
const written = (name: string, apple: boolean) => formatShortcut(name, apple || name.startsWith('Arrow')).slice(1, -1)
const said = (name: string, apple: boolean) => (apple && name === 'Meta' ? 'Command' : apple && name === 'Alt' ? 'Option' : name.replace(/^Arrow(.*)/, '$1 arrow').replace(/^Page/, 'Page '))

/** The keys whose sign Shift changes, by where they are: held with it, they are still the same cap. */
const MARKS: Record<string, string> = { Slash: '/', Comma: ',', Period: '.', Semicolon: ';', Quote: "'", BracketLeft: '[', BracketRight: ']', Backslash: '\\', Minus: '-', Equal: '=', Backquote: '`' }

/** Which of these keys are held now, as their names. */
function useHeld(names: string, on: boolean) {
  const [held, setHeld] = useState('')
  useEffect(() => {
    if (!on) return
    // By where the key is: what it types changes with Shift, and may by the time it is let go of.
    const down = new Map<string, string>()
    const show = () => setHeld([...down.values()].join(' '))
    const press = (event: KeyboardEvent) => {
      // (A browser that fills in a form tells of a key without a name.)
      if (!event.key) return
      const typed = event.key === ' ' ? 'Space' : event.key.length === 1 ? event.key.toUpperCase() : event.key
      const name = names.split(' ').find((one) => one === typed || event.code === `Key${one}` || event.code === `Digit${one}` || MARKS[event.code] === one)
      if (!name || down.has(event.code)) return
      down.set(event.code, name)
      show()
    }
    const release = (event: KeyboardEvent) => {
      // (While ⌘ is held a Mac does not say that another key was let go of: they all go with it.)
      if (event.key === 'Meta') down.clear()
      else down.delete(event.code)
      show()
    }
    const clear = () => {
      down.clear()
      show()
    }
    const options = { capture: true, passive: true }
    addEventListener('keydown', press, options)
    addEventListener('keyup', release, options)
    addEventListener('blur', clear)
    return () => {
      removeEventListener('keydown', press, options)
      removeEventListener('keyup', release, options)
      removeEventListener('blur', clear)
      setHeld('')
    }
  }, [names, on])
  return held.split(' ')
}

/** One cap. A sign (⌘, ⇧, an arrow) is drawn small in every font: a little larger, it is as tall as a letter. */
function Cap({ size, down = false, children, ...rest }: { size: GlassKbdSize; down?: boolean } & HTMLAttributes<HTMLElement>) {
  const { cap, word } = SIZE[size]
  const text = typeof children === 'string' ? children : ''
  return (
    <kbd data-down={down ? '' : undefined} className={`font-sans ${CAP} ${cap} ${text.length === 1 ? '' : word}`} {...rest}>
      {/[\u2190-\u2bff]/.test(text) ? <span className="text-[1.2em]">{text}</span> : children}
    </kbd>
  )
}

/** Run by the browser as it reads the page, on the element it is written in. */
const WHOSE = `if(/Mac|iPhone|iPad|iPod/.test(navigator.platform||navigator.userAgent))document.currentScript.parentNode.dataset.apple=''`

export function GlassKbd({ keys = '', children, size = 'md', listen = false, label, className = '', ...rest }: GlassKbdProps) {
  // Null on the server, and in the browser until it has taken over what the server wrote.
  const apple = useSyncExternalStore<boolean | null>(noChange, isApple, () => null)
  const held = useHeld(namesOf(keys, !!apple).join(' '), listen && !!keys)
  const caps = (on: boolean) => (
    <>
      <span className="sr-only">{label ?? namesOf(keys, on).map((name) => said(name, on)).join(' ')}</span>
      {namesOf(keys, on).map((name, i) => (
        <Cap key={i} aria-hidden size={size} down={held.includes(name)}>
          {written(name, on)}
        </Cap>
      ))}
    </>
  )
  const both = apple === null && [true, false].map((on) => namesOf(keys, on).map((name) => written(name, on)).join())
  return (
    // (The script may have written on it before React came. The keys of one shortcut stand in the order they are written, in a right-to-left page too.)
    <kbd dir={keys ? 'ltr' : undefined} suppressHydrationWarning className={`relative inline-flex items-center gap-[3px] align-middle font-sans select-none ${className}`} {...rest}>
      {!keys ? (
        <Cap size={size}>{children}</Cap>
      ) : both && both[0] !== both[1] ? (
        <>
          {/* (html-ok: a line of this file's own, nothing of yours in it.) */}
          <script dangerouslySetInnerHTML={{ __html: WHOSE }} />
          <span className="hidden in-data-apple:contents">{caps(true)}</span>
          <span className="contents in-data-apple:hidden">{caps(false)}</span>
        </>
      ) : (
        caps(!!apple)
      )}
    </kbd>
  )
}

export default GlassKbd

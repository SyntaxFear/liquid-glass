'use client'

// The button in a shop's cards that asks a server and says on itself what came of it: Add to cart, then
// Added. GlassSoftButton, with GlassCopyButton's way of saying it. No page of its own: Product Card,
// Shopping Cart, Coupon and Pricing Table share it. Its words go over to a spinner once the answer takes
// longer than a moment, then a check draws itself in, and after two seconds it is as it was. One that
// failed says so, and is asked again by the next press. COPY VERBATIM. MIT, see LICENSE.

import { createContext, useContext, useEffect, useId, useLayoutEffect, useRef, useState, type MouseEvent, type ReactNode } from 'react'

import { GlassStyles, GlassSwap } from './glass-layer'
import { Glyph } from './glass-parts'
import { GlassSoftButton, type GlassSoftButtonProps } from './glass-soft-button'
import { GlassSpinner } from './glass-spinner'

export type GlassAskButtonProps = {
  /** What it does. */
  label: string
  /** What it says while a Promise runs. */
  pendingLabel: string
  /** What it says once it is done. */
  successLabel: string
  /** What it says when it failed: `onAsk` returned `false` or threw, or its Promise did. */
  errorLabel: string
  /** Runs when it is pressed. Return a Promise and the button waits for it. */
  onAsk?: (event: MouseEvent<HTMLButtonElement>) => unknown
  /** Before the word. The check and the spinner take its place. */
  icon?: ReactNode
  /** The id of what it is about, said after its name: there are many of these on a page. */
  about?: string
  /** What it is asked for: a product's address and price, a code. When this is another it has not been asked for that yet: it is as at first, and an answer that is still on its way is not shown. */
  of?: string | number
  /** It has been done, and stays so: it says that, and cannot be pressed. */
  done?: boolean
  /** There is nothing to press: it keeps the focus, and does nothing. */
  off?: boolean
  /** How long it says that it is done (ms). `0` stays. Default 2000. */
  resetAfter?: number
} & Omit<GlassSoftButtonProps, 'children' | 'asChild' | 'iconOnly' | 'onClick' | 'disabled'>

/** A Promise that takes longer than this (ms) is waited for with a spinner. */
const PATIENCE = 200

type Said = 'idle' | 'busy' | 'done' | 'failed'
const Look = createContext<{ said: Said; words: Record<Said, string>; icon?: ReactNode }>({ said: 'idle', words: { idle: '', busy: '', done: '', failed: '' } })

/** (By context, not by props: GlassSoftButton's GlassSwap would build it anew at each change.) */
function Face() {
  const { said, words, icon } = useContext(Look)
  const mark =
    said === 'done' ? (
      // (The dash that draws it in is inherited by the glyph's path.)
      <span key="done" data-glass-draw="" className="inline-flex shrink-0">
        <Glyph name="check" />
      </span>
    ) : said === 'busy' ? (
      <GlassSpinner key="busy" size="sm" label="" />
    ) : said === 'failed' ? (
      <Glyph key="failed" name="error" />
    ) : (
      icon
    )
  return (
    <span className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-[inherit] *:col-start-1 *:row-start-1">
      <span className="flex min-w-0 items-center justify-center gap-[inherit]">
        {mark && <GlassSwap>{mark}</GlassSwap>}
        <span dir="auto" className="min-w-0 truncate">
          <GlassSwap>{words[said]}</GlassSwap>
        </span>
      </span>
      {/* (Unseen: the width of all it says when it goes well, so that nothing beside it moves.) */}
      {[words.idle, words.busy, words.done, words.failed].map((word, i) => (
        <span key={i} aria-hidden className="invisible flex h-0 min-w-0 items-center gap-[inherit] overflow-clip">
          <span className="size-4 shrink-0" />
          {word}
        </span>
      ))}
    </span>
  )
}

export function GlassAskButton({ label, pendingLabel, successLabel, errorLabel, onAsk, icon, about, of, done = false, off = false, resetAfter = 2000, id: ownId, ...rest }: GlassAskButtonProps) {
  const made = useId()
  const id = ownId ?? made
  const [said, setSaid] = useState<Said>('idle')
  const alive = useRef(true)
  const running = useRef(false)
  const timer = useRef(0)
  /** Which press the answer belongs to. */
  const turn = useRef(0)
  const [asked, setAsked] = useState(of)
  if (asked !== of) {
    setAsked(of)
    setSaid('idle')
  }
  // (Done, and taken back by the page: nothing of it is said any more.)
  const [was, setWas] = useState(done)
  if (was !== done) {
    setWas(done)
    if (!done) setSaid((now) => (now === 'done' ? 'idle' : now))
  }
  useLayoutEffect(
    () => () => {
      turn.current++
      running.current = false
      clearTimeout(timer.current)
    },
    [of],
  )
  useEffect(() => {
    alive.current = true
    // (Hidden meanwhile with an answer on its way, or with one just said, as an <Activity> hides a route: nobody will take that back any more.)
    setSaid('idle')
    // (A page the browser had kept, left for another with the answer still on its way.)
    const back = (event: PageTransitionEvent) => {
      if (!event.persisted || !running.current) return
      turn.current++
      running.current = false
      clearTimeout(timer.current)
      setSaid('idle')
    }
    window.addEventListener('pageshow', back)
    return () => {
      window.removeEventListener('pageshow', back)
      alive.current = false
      clearTimeout(timer.current)
    }
  }, [])

  const press = (event: MouseEvent<HTMLButtonElement>) => {
    if (off || done || running.current) return
    running.current = true
    clearTimeout(timer.current)
    const mine = ++turn.current
    const say = (what: Said) => {
      if (!alive.current || mine !== turn.current) return
      running.current = false
      clearTimeout(timer.current)
      setSaid(what)
      if (resetAfter > 0 && resetAfter < Infinity) timer.current = window.setTimeout(() => setSaid('idle'), resetAfter)
    }
    let work: unknown
    try {
      work = onAsk?.(event)
    } catch (error) {
      say('failed')
      throw error
    }
    if (typeof (work as PromiseLike<unknown> | null | undefined)?.then !== 'function') return say(work === false ? 'failed' : 'done')
    timer.current = window.setTimeout(() => setSaid('busy'), PATIENCE)
    // (A failure is still your log's to hear of: nobody else waits for this Promise.)
    void Promise.resolve(work).then(
      (answer) => say(answer === false ? 'failed' : 'done'),
      (error) => {
        // (Called off, as the browser says it: nothing went wrong and nothing was done.)
        if ((error as Error | undefined)?.name === 'AbortError') return say('idle')
        say('failed')
        throw error
      },
    )
  }

  const words = { idle: label, busy: pendingLabel, done: successLabel, failed: errorLabel }
  return (
    <Look value={{ said: done ? 'done' : said, words, icon }}>
      {/* (Its name stays: what has happened is said once, by the status.) */}
      <GlassSoftButton {...rest} id={id} aria-label={done ? successLabel : label} aria-labelledby={about ? `${id} ${about}` : undefined} aria-busy={said === 'busy' || undefined} aria-disabled={off || done || undefined} data-state={done ? 'done' : said} onClick={press}>
        <GlassStyles />
        <Face />
      </GlassSoftButton>
      <span role="status" className="sr-only fixed! select-none">
        {said === 'busy' ? pendingLabel : said === 'done' ? successLabel : said === 'failed' ? errorLabel : ''}
      </span>
    </Look>
  )
}

export default GlassAskButton

'use client'

// GlassMessage — one turn of a conversation: a friend's, yours, or an assistant's long answer.
//
//   (AB)  Ana
//         ( Are you at the gate?          )
//         ( I have the tickets            )  ☺ ⧉ ↩      what can be done with it, under the pointer
//          ❤️ 2
//                                ( Two minutes. )
//                                      Read 14:03
//
//   <GlassMessage name="Ana Beridze" avatar={<GlassAvatar name="Ana Beridze" aria-hidden />} time="14:02">Are you at the gate?</GlassMessage>
//   <GlassMessage from="me" time="14:03" status="read">Two minutes.</GlassMessage>
//   <GlassMessage variant="plain" streaming={writing}><Markdown>{answer}</Markdown></GlassMessage>
//
// Yours stand at the end in blue, theirs at the start on a thin white plate; `variant="plain"` is an answer with no
// bubble, set as GlassProse. Messages that follow one another as siblings and are by the same author join by
// themselves: they stand closer, the corners between them are small, the name is over the first, the picture
// and the time are at the last. (`joined` says it yourself, when an hour has passed.)
//
// `streaming` is a message on its way. With nothing in it yet it is three dots: somebody is typing, or
// thinking. Then its words come in out of nothing as they arrive, with a caret after the last. Nothing is
// wrapped in anything for that, so Markdown may come in too: the words have their place at once, and what
// fades is their colour (the CSS Custom Highlight API; without it they are simply there).
//
// `actions` and the button for a reaction come beside a bubble under the pointer, on the keyboard's focus,
// and over it when it is tapped; under a plain answer they are always there. They are only put in the page
// then, and nothing in a message is glass but the bar of reactions and the names of its buttons (one GlassTooltip), while they are open: a conversation may have
// thousands. That bar is GlassReactionBar, and the pane it
// opens in is UI SDK's Popover. Needs @ui-sdk/core and @ui-sdk/react.
// Under reduced motion nothing travels. Without WebGL2 the bar is a plain frosted one.
// COPY VERBATIM. MIT, see LICENSE.

import { Popover, PopoverContent, PopoverTrigger } from '@ui-sdk/react/popover'
import { TooltipTrigger } from '@ui-sdk/react/tooltip'
import { cloneElement, createContext, createElement, useContext, useEffect, useId, useLayoutEffect, useRef, useState, type ButtonHTMLAttributes, type ComponentProps, type HTMLAttributes, type MouseEvent, type ReactNode, type RefObject } from 'react'

import { useComings } from './glass-chip'
import { GlassCounter } from './glass-counter'
import { GlassReactionBar } from './glass-emoji-picker'
import { GlassStyles, GlassSwap } from './glass-layer'
import { FROST_PILL, GlassMarkerAction } from './glass-marker'
import { FOCUS, Glyph, INK, PICKED, PLATE, POP, PRESS, QUIET, SLIDE, SPRING, TONE, still, onlyChild } from './glass-parts'
import { GlassSoftButton } from './glass-soft-button'
import { GlassTooltip, GlassTooltipContent, createTooltipController } from './glass-tooltip'
import { GlassProse } from './glass-typography'

export type GlassMessageReaction = {
  emoji: string
  /** How many have answered with it. Default 1. */
  count?: number
  /** Whether you are one of them. */
  mine?: boolean
  /** Who they are: read out, and shown in a GlassTooltip when the pointer rests on it. */
  label?: string
}

export type GlassMessageLabels = {
  /** Who `me` is, for a screen reader, unless there is a `name`. */
  me: string
  sending: string
  sent: string
  read: string
  failed: string
  /** The button that sends it again. */
  retry: string
  /** What a screen reader says for the three dots. */
  typing: string
  /** The button that opens the reactions. */
  react: string
}

export type GlassMessageProps = {
  /** What is said: text, or anything. A line break in a string is kept. */
  children?: ReactNode
  /** Whose it is: `me`, at the end in blue, or `them`, at the start. Default `them`. */
  from?: 'me' | 'them'
  /** `bubble`, or `plain`: no bubble and the whole width, for an assistant's long answers. Default `bubble`. */
  variant?: 'bubble' | 'plain'
  /** Who says it: over the first message of a run, and read out with each. */
  name?: string
  /** Their picture, a GlassAvatar: at the last message of a run. */
  avatar?: ReactNode
  /** When it was said, written as you want it. Under the last message of a run; beside the others under the pointer. */
  time?: ReactNode
  /** What became of yours: a word under the last of a run. `failed` stays with its message. */
  status?: 'sending' | 'sent' | 'read' | 'failed'
  /** Sends one that has failed again: with it there is a button. */
  onRetry?: () => void
  /** It is on its way: three dots while there is nothing in it, then its words fade in as they come. Default false. */
  streaming?: boolean
  /** Files and pictures that go with it, over the bubble: a GlassAttachmentGroup. */
  attachments?: ReactNode
  /** The emoji it was answered with. */
  reactions?: readonly GlassMessageReaction[]
  /** Runs with an emoji that was pressed, to give it or to take it back. With it there is a button for one. */
  onReact?: (emoji: string) => void
  /** What can be done with it: a few GlassMessageActions, one of them round a GlassCopyButton (`asChild`). */
  actions?: ReactNode
  /** Whether it goes on from the message right above it. Default: when that one is by the same author. */
  joined?: boolean
  /** The words it brings itself, in the page's language. Default: English. */
  labels?: Partial<GlassMessageLabels>
  /** On the bubble, or on the text of a plain one: its colours (`bg-*`, `text-*`), its corners. */
  bubbleClassName?: string
  /** On the whole row: its margins. */
  className?: string
} & Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'className'>

export type GlassMessageActionProps = {
  /** What it does, for a screen reader, and shown in a GlassTooltip when the pointer rests on it. */
  label: string
  /** An icon. */
  children?: ReactNode
  /** Render it on the single child, a button of its own: a GlassCopyButton (`variant="soft" size="sm" iconOnly`). Default false. */
  asChild?: boolean
  className?: string
} & Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'className' | 'aria-label'>

const LABELS: GlassMessageLabels = { me: 'You', sending: 'Sending', sent: 'Sent', read: 'Read', failed: 'Not sent', retry: 'Retry', typing: 'Typing', react: 'React' }

// ── How messages stand together ─────────────────────────────────────────────

const ONE = '[data-glass-message]'
/** One that goes on from the message above it. (`data-glass-apart`: same side, another author.) */
const NEXT = ['me', 'them'].map((who) => `[data-glass-message=${who}]+[data-glass-message=${who}]:not([data-glass-apart])`)
/** One that is gone on from. The attribute says so once the script has seen it; `:has` is for the page as the server wrote it, since with it every message is styled again whenever one comes. */
const FOLLOWED = ['[data-glass-followed]', ...['me', 'them'].map((who) => `[data-glass-message=${who}]:not([data-glass-met]):has(+[data-glass-message=${who}]:not([data-glass-apart]))`)]
/** The shades a word goes through as it comes in, the first of them nothing at all. */
const SHADES = 9
/**
 * A sheet, since it is about what stands next to what: that way a run is joined in the page as the server
 * wrote it. It lies under every class of yours. The corners are Messages': 20 px, and 6 between two of a run. (2 px are seen between two of them, whose lines lie outside: 4 of theirs.)
 */
const MESSAGE_CSS = `@layer properties,theme,base,components,utilities;@layer utilities.glass-message{
:where(${ONE}){--glass-message-head:20px;--glass-message-foot:20px}
:where(*+${ONE}){margin-top:12px}
:where(${NEXT}){--glass-message-head:6px;margin-top:2px}
:where([data-glass-message=them]+[data-glass-message=them]:not([data-glass-apart])){margin-top:4px}
:where(*+${ONE}[data-glass-plain],[data-glass-plain]+${ONE}){margin-top:24px}
:where(${FOLLOWED}){--glass-message-foot:6px}
:where([data-glass-message-bubble]){border-radius:20px}
:where([data-glass-message=them] [data-glass-message-bubble]){border-start-start-radius:var(--glass-message-head);border-end-start-radius:var(--glass-message-foot)}
:where([data-glass-message=me] [data-glass-message-bubble]){border-start-end-radius:var(--glass-message-head);border-end-end-radius:var(--glass-message-foot)}
:where(${NEXT}) :where([data-glass-message-name]){position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
:where(${FOLLOWED}) :where([data-glass-message-avatar]){visibility:hidden}
:where([data-glass-message-meta]){display:flex}
:where(${FOLLOWED}) :where([data-glass-message-meta]:not([data-glass-keep])),:where([data-glass-message-when]){display:none}
:where(${FOLLOWED}) :where([data-glass-message-when]){display:block}
:where([data-glass-message-body] a){--glass-message-ink:var(--glass-prose-link)}
}
@keyframes glass-typing{0%,60%,to{opacity:.35;scale:.8}30%{opacity:.9;scale:1}}
@keyframes glass-typing-still{0%,60%,to{opacity:.35}30%{opacity:.9}}
[data-glass-typing]{animation:glass-typing 1.2s ease-in-out infinite both}
@media (prefers-reduced-motion:reduce){[data-glass-typing]{animation-name:glass-typing-still}}
${Array.from({ length: SHADES }, (_, i) => `[data-glass-fresh]::highlight(glass-fresh-${i}),[data-glass-fresh] ::highlight(glass-fresh-${i}){color:color-mix(in srgb,var(--glass-message-ink) ${Math.round(100 * (1 - (1 - (i && i - 0.5) / (SHADES - 1)) ** 2))}%,transparent)}`).join('\n')}`

/** Says of a message on the page whether the one above it, on the same side, is by somebody else (CSS cannot compare two names), and of that one whether it is gone on from. */
function part(one: Element | null | undefined) {
  const isMessage = (el: Element | null | undefined): el is HTMLElement => el instanceof HTMLElement && el.matches(ONE)
  const below = isMessage(one) ? one : undefined
  const above = below?.previousElementSibling
  if (!below) return
  below.toggleAttribute('data-glass-met', true)
  const { glassJoined, glassAuthor, glassMessage } = below.dataset
  const apart = glassJoined ? glassJoined === 'false' : isMessage(above) && above.dataset.glassAuthor !== glassAuthor
  below.toggleAttribute('data-glass-apart', apart)
  if (isMessage(above)) above.toggleAttribute('data-glass-followed', !apart && above.dataset.glassMessage === glassMessage)
}

// ── Words on their way ──────────────────────────────────────────────────────

/** How long a word takes to come in, how often its shade is drawn again, and how far apart the words set off, all that wait within `most` (ms). */
const FADE = { time: 320, every: 40, apart: 24, most: 240 }
/** The caret is still while words come, and breathes this long after the last (ms). */
const REST = 500

let shades: Highlight[] | undefined
/** One for each shade, from nothing to the full colour, for all messages of the page. */
function shadesOf() {
  shades ??=
    typeof Highlight === 'undefined' || !CSS.highlights
      ? []
      : Array.from({ length: SHADES }, (_, i) => {
          const shade = new Highlight()
          CSS.highlights.set(`glass-fresh-${i}`, shade)
          return shade
        })
  return shades
}

/**
 * While `on`: what is new in the text fades in, word by word, the caret stands after the last one, and a bubble
 * that held three dots opens to its first words. It reads the page, not React: the text may come from anywhere.
 */
function useArriving(body: RefObject<HTMLElement | null>, caret: RefObject<HTMLElement | null>, on: boolean) {
  useLayoutEffect(() => {
    const el = body.current
    const mark = caret.current
    if (!on || !el || !mark) return
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    const bubble = el.closest<HTMLElement>('[data-glass-message-bubble]')
    let fresh: { from: number; to: number; born: number }[] = []
    let drawn: [Highlight | undefined, Range][] = []
    /** The length of the text, and without what is empty at its end. */
    let length = 0
    let solid = 0
    let done = false
    let timer = 0
    let dots: DOMRect | undefined

    const texts = () => document.createTreeWalker(el, NodeFilter.SHOW_TEXT)
    /** The caret goes with the words that have set off, not with those still waiting. */
    const place = () => {
      const now = performance.now()
      const waiting = fresh.find((word) => word.born > now)
      const upTo = waiting ? waiting.from : solid
      mark.hidden = !upTo
      if (!solid) return void (dots = bubble?.getBoundingClientRect())
      const walk = texts()
      let start = length
      for (let node = walk.lastChild() as Text | null; node; node = walk.previousNode() as Text | null) {
        start -= node.data.length
        if (start >= upTo) continue
        const range = new Range()
        range.setStart(node, upTo - start - 1)
        range.setEnd(node, upTo - start)
        const last = [...range.getClientRects()].pop()
        if (!last) return
        const box = mark.parentElement!.getBoundingClientRect()
        const x = getComputedStyle(node.parentElement!).direction === 'rtl' ? last.left - 4 : last.right + 2
        mark.style.height = `${last.height}px`
        mark.style.transform = `translate(${(x - box.left).toFixed(1)}px,${(last.top - box.top).toFixed(1)}px)`
        return
      }
    }
    const paint = () => {
      clearTimeout(timer)
      for (const [shade, range] of drawn) shade?.delete(range)
      drawn = []
      const now = performance.now()
      fresh = fresh.filter((word) => now - word.born < FADE.time)
      if (!done) place()
      // (Only where there is one: a style for a highlight is worked out for every element that may have it.)
      el.toggleAttribute('data-glass-fresh', fresh.length > 0)
      if (!fresh.length) return
      // From the end of the text back, as far as anything is new.
      const walk = texts()
      let end = length
      let i = fresh.length - 1
      for (let node = walk.lastChild() as Text | null; node && i >= 0; node = walk.previousNode() as Text | null) {
        const start = end - node.data.length
        for (; i >= 0 && fresh[i].to > start; i--) {
          const { from, to, born } = fresh[i]
          const shade = shadesOf()[born > now ? 0 : 1 + Math.floor(((now - born) / FADE.time) * (SHADES - 1))]
          const range = new Range()
          range.setStart(node, Math.max(from, start) - start)
          range.setEnd(node, Math.min(to, end) - start)
          shade?.add(range)
          drawn.push([shade, range])
          if (from < start) break
        }
        end = start
      }
      timer = window.setTimeout(paint, FADE.every)
    }

    const read = () => {
      const text = el.textContent ?? ''
      const now = performance.now()
      if (text.length > length) {
        const words = [...text.slice(length).matchAll(/\s*\S+/g)]
        // (Those that still wait count too, and are called sooner: a fast writer would be ever further ahead of what is seen.)
        const waiting = fresh.filter((word) => word.born > now)
        const apart = Math.min(FADE.apart, FADE.most / (waiting.length + words.length))
        for (const [i, word] of waiting.entries()) word.born = Math.min(word.born, now + (i + 1) * apart)
        const first = Math.max(now, (fresh.at(-1)?.born ?? 0) + apart)
        for (const [i, word] of words.entries()) fresh.push({ from: length + word.index, to: length + word.index + word[0].length, born: first + i * apart })
      } else fresh = fresh.filter((word) => word.to <= text.length)
      length = text.length
      solid = text.trimEnd().length
      paint()
    }

    const blink = still ? undefined : mark.animate([{ opacity: 1 }, { opacity: 0.1 }, { opacity: 1 }], { duration: 1100, iterations: Infinity, easing: 'ease-in-out', delay: REST })
    const change = () => {
      el.style.setProperty('--glass-message-ink', getComputedStyle(el).color)
      read()
      if (blink) blink.currentTime = 0
      if (dots && length && bubble) {
        // The bubble has the size of its words at once. What is seen of it opens from where the dots were.
        const box = bubble.getBoundingClientRect()
        const wide = Math.max(0, box.width - dots.width)
        const far = getComputedStyle(bubble).borderRadius
        const toRight = (bubble.closest<HTMLElement>(ONE)?.dataset.glassMessage === 'me') === (getComputedStyle(bubble).direction === 'rtl')
        // (A plate's thin line and its hair of shadow lie outside its box, and are not cut.)
        const out = -3
        const from = `inset(${out}px ${out + (toRight ? wide : 0)}px ${out + Math.max(0, box.height - dots.height)}px ${out + (toRight ? 0 : wide)}px round ${far})`
        if (!still) bubble.animate([{ clipPath: from }, { clipPath: `inset(${out}px round ${far})` }], { duration: 250, easing: 'cubic-bezier(0.2,0.8,0.2,1)' })
        dots = undefined
      }
    }
    // (What stood there before it is written on, or as one comes back to it, does not come anew.)
    length = el.textContent?.length ?? 0
    solid = el.textContent?.trimEnd().length ?? 0
    change()
    const watch = new MutationObserver(change)
    watch.observe(el, { childList: true, characterData: true, subtree: true })
    const size = new ResizeObserver(place)
    size.observe(el)
    return () => {
      watch.disconnect()
      size.disconnect()
      blink?.cancel()
      // (The last words come with the word that it is done: they still fade in.)
      done = true
      read()
    }
  }, [body, caret, on])
}

// ── The parts ───────────────────────────────────────────────────────────────

/** One tooltip for all that can be pressed in a message. */
const Tips = createContext<ReturnType<typeof createTooltipController> | undefined>(undefined)
/** Its words are those of what was reached last; its pane is in the page once somebody was near. */
function Tip({ controller, near }: { controller: ReturnType<typeof createTooltipController>; near: boolean }) {
  const [words, setWords] = useState<unknown>()
  return (
    <GlassTooltip controller={controller} type="description" onPayloadChange={setWords}>
      {near && <GlassTooltipContent>{words as string}</GlassTooltipContent>}
    </GlassTooltip>
  )
}

/** A small round button for `actions`: an icon and its name, on GlassSoftButton's `sm`. */
export function GlassMessageAction({ label, children, asChild = false, className = '', ...rest }: GlassMessageActionProps) {
  const controller = useContext(Tips)
  // (The tooltip shows the name the button already has: a screen reader is not told it twice.)
  if (asChild) {
    const child = onlyChild<ComponentProps<'button'>>(children)
    // (The child's own handlers go to the trigger, which runs them beside its own.)
    return <TooltipTrigger controller={controller} payload={label} aria-label={label} {...rest} {...child.props} render={({ 'aria-describedby': _, ...props }: ComponentProps<'button'>) => cloneElement(child, props)} />
  }
  return (
    <TooltipTrigger
      controller={controller}
      payload={label}
      aria-label={label}
      {...rest}
      render={({ 'aria-describedby': _, ...props }) => <GlassSoftButton {...props} size="sm" iconOnly className={className} />}
    >
      {children}
    </TooltipTrigger>
  )
}

const SMILE = (
  <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M8.5 14.2a4.2 4.2 0 0 0 7 0M9 9.6h.01M15 9.6h.01M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0" />
  </svg>
)

/** The button for a reaction, and the bar it opens. */
function ReactButton({ label, mine, me, open: asked, setOpen, onReact }: { label: string; mine?: string; me: boolean; open: boolean; setOpen: (open: boolean) => void; onReact: (emoji: string) => void }) {
  return (
    <Popover open={asked} onOpenChange={setOpen}>
      <PopoverTrigger render={<GlassMessageAction label={label} />}>{SMILE}</PopoverTrigger>
      <PopoverContent data-glass-skip="" aria-label={label} side="top" align={me ? 'end' : 'start'} sideOffset={8} collisionPadding={8} className={`w-max outline-none ${POP}`}>
        <GlassReactionBar
          size="md"
          value={mine ?? null}
          onValueChange={(emoji) => {
            setOpen(false)
            // (The same one again: it is taken back.)
            const pressed = emoji ?? mine
            if (pressed) onReact(pressed)
          }}
        />
      </PopoverContent>
    </Popover>
  )
}

/** What stands on the edge of a bubble, half on it: opaque, as the disc on Toast's corner is, and with its hair of shadow. */
const ON_EDGE =
  'shadow-[0_0_0_0.5px_rgb(0_0_0/0.12),0_2px_6px_rgb(0_0_0/0.12)] dark:shadow-[0_0_0_0.5px_rgb(255_255_255/0.2),0_2px_6px_rgb(0_0_0/0.3)] [[data-glass-tone=light]_&]:shadow-[0_0_0_0.5px_rgb(0_0_0/0.12),0_2px_6px_rgb(0_0_0/0.12)] [[data-glass-tone=dark]_&]:shadow-[0_0_0_0.5px_rgb(255_255_255/0.2),0_2px_6px_rgb(0_0_0/0.3)]'
const FACE = {
  // Opaque, as Toast's disc: it lies half on the bubble and half on the page
  theirs: 'bg-white dark:bg-neutral-800 [[data-glass-tone=light]_&]:bg-white [[data-glass-tone=dark]_&]:bg-neutral-800',
  mine: 'bg-[color-mix(in_srgb,#0088ff_14%,#fff)] dark:bg-[color-mix(in_srgb,#0091ff_30%,#262626)] [[data-glass-tone=light]_&]:bg-[color-mix(in_srgb,#0088ff_14%,#fff)] [[data-glass-tone=dark]_&]:bg-[color-mix(in_srgb,#0091ff_30%,#262626)]',
}

/** One emoji and how many gave it, on the edge of the bubble. One that comes later lands there. */
/** The number on one's own reaction: TONE's blue, a shade lighter in the dark, where the ground of `mine` is blue itself (4.5:1). */
const MINE_INK = 'text-blue-700 dark:text-blue-300 in-data-[glass-tone=light]:text-blue-700! in-data-[glass-tone=dark]:text-blue-300!'

function Reaction({ emoji, count = 1, mine = false, label, lands, onReact }: GlassMessageReaction & { lands: boolean; onReact?: (emoji: string) => void }) {
  const pill = useRef<HTMLElement>(null)
  const tips = useContext(Tips)
  const came = useRef(lands)
  // (The drum of a digit is a dozen elements, and there may be a thousand messages: it has them once somebody comes to press it.)
  const [near, setNear] = useState(false)
  // (Before the page is drawn, or it would be there for a frame before it lands.)
  useLayoutEffect(() => {
    if (!came.current) return
    came.current = false
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    pill.current?.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 150, easing: 'ease-out' })
    if (!still) pill.current?.animate([{ scale: 0.7 }, { scale: 1 }], { duration: 600, easing: SPRING })
  }, [])
  const look = `inline-flex h-6 shrink-0 items-center gap-1 rounded-full px-2 text-[13px] leading-none font-medium tabular-nums ${ON_EDGE} ${mine ? `${FACE.mine} ${MINE_INK}` : `${FACE.theirs} ${INK}`}`
  const face = (
    <>
      <span>{emoji}</span>
      {count > 1 && <span className="pe-0.5">{near ? <GlassCounter value={count} follow /> : count}</span>}
      {label && <span className="sr-only">{label}</span>}
    </>
  )
  // (A count of 24 px on the bubble's edge, opaque, which no soft button is.)
  const own = onReact
    ? { type: 'button' as const, 'data-glass-pick': '', 'aria-pressed': mine, onPointerEnter: () => setNear(true), onFocus: () => setNear(true), onClick: () => onReact(emoji), className: `relative cursor-pointer before:absolute before:-inset-y-2 before:inset-x-0 hover:brightness-95 dark:hover:brightness-110 ${look} ${PRESS} transition-[background-color,scale,filter]! ${FOCUS}` }
    : { className: look }
  const what = onReact ? 'button' : 'span'
  if (!label) return createElement(what, { ref: pill, ...own }, face)
  return (
    // (Who they are is read out with the emoji already.)
    <TooltipTrigger controller={tips} payload={label} ref={pill as RefObject<HTMLButtonElement>} {...own} render={({ 'aria-describedby': _, type, ...props }) => createElement(what, onReact ? { type, ...props } : props)}>
      {face}
    </TooltipTrigger>
  )
}

/** The row of them: the ones that stay move up as one comes or goes. Its room opens for the first that comes later, and closes as the last one goes. */
function Reactions({ list, lands, me, plain, onReact }: { list: readonly GlassMessageReaction[]; lands: boolean; me: boolean; plain: boolean; onReact?: (emoji: string) => void }) {
  const some = list.length > 0
  const [there, setThere] = useState(some)
  if (some && !there) setThere(true)
  return there ? <ReactionRow {...{ list, lands, me, plain, onReact }} onGone={() => setThere(false)} /> : null
}

function ReactionRow({ list, lands, me, plain, onReact, onGone }: Parameters<typeof Reactions>[0] & { onGone: () => void }) {
  const row = useRef<HTMLDivElement>(null)
  const came = useRef(lands)
  const some = list.length > 0
  useComings(row, { lands: true })
  useLayoutEffect(() => {
    const el = row.current
    // (One of them is one line.)
    const room = [{ height: '0px', marginTop: '0px', marginBottom: '0px' }, { height: '24px' }]
    if (some) {
      if (came.current && el && !still()) el.animate(room, SLIDE)
      came.current = false
      return
    }
    // (Its last one is still in it, on its way out: `useComings`.)
    const run = el?.animate(still() ? { height: ['24px', '24px'] } : room.reverse(), { ...SLIDE, duration: 150, fill: 'forwards' })
    run?.finished.then(onGone, () => {})
    return () => run?.cancel()
  }, [some])
  return (
    // (As wide as the message whoever it is from, so that those that stay are not moved by its edge.)
    <div ref={row} className={`pointer-events-none relative z-1 flex w-full flex-wrap gap-1 px-2.5 *:pointer-events-auto ${me ? 'justify-end' : ''} ${plain ? '' : '-mt-1.5 mb-1'}`}>
      {list.map((one) => (
        <Reaction key={one.emoji} {...one} lands={lands} onReact={onReact} />
      ))}
    </div>
  )
}

/** What is said of its way, in the place of something else said before (`comes`): it rises in, as a label that changes. */
function Word({ comes, children, ...rest }: { comes: boolean } & HTMLAttributes<HTMLSpanElement>) {
  const [came] = useState(comes)
  return (
    <span data-glass-in={came ? '' : undefined} {...rest}>
      {came && <GlassStyles />}
      {children}
    </span>
  )
}

/** What each side has where. */
const SIDE = {
  them: { row: 'grid-cols-[auto_minmax(0,1fr)]', avatar: 'col-start-1 me-2', main: 'col-start-2', items: 'items-start', tray: 'start-0 [@media(hover:hover)]:start-full [@media(hover:hover)]:ps-2', fill: `${PLATE} ${INK}` },
  me: { row: 'grid-cols-[minmax(0,1fr)_auto]', avatar: 'col-start-2 ms-2', main: 'col-start-1', items: 'items-end [&_[data-glass-attachments]]:justify-end', tray: 'end-0 flex-row-reverse [@media(hover:hover)]:end-full [@media(hover:hover)]:pe-2', fill: PICKED },
}
/**
 * Where there is a pointer the actions stand beside the bubble, which leaves them the room. Where there is
 * none they lie on Marker's frosted pill over it, once it was tapped (which gives it the focus).
 */
const TRAY =
  'invisible absolute bottom-full z-1 mb-1 flex w-max items-center gap-1 p-1 opacity-0 transition-[opacity,visibility] duration-150 group-focus-within/message:visible group-focus-within/message:opacity-100 starting:opacity-0! [@media(hover:hover)]:inset-y-0 [@media(hover:hover)]:mb-0 [@media(hover:hover)]:border-0! [@media(hover:hover)]:bg-transparent! [@media(hover:hover)]:p-0 [@media(hover:hover)]:shadow-none! [@media(hover:hover)]:[backdrop-filter:none]! group-hover/message:visible group-hover/message:opacity-100'

export function GlassMessage({
  children,
  from = 'them',
  variant = 'bubble',
  name,
  avatar,
  time,
  status,
  onRetry,
  streaming = false,
  attachments,
  reactions,
  onReact,
  actions,
  joined,
  labels,
  bubbleClassName = '',
  className = '',
  onClick,
  onFocus,
  onPointerEnter,
  ...rest
}: GlassMessageProps) {
  const id = useId()
  const root = useRef<HTMLDivElement>(null)
  const body = useRef<HTMLDivElement>(null)
  const caret = useRef<HTMLSpanElement>(null)
  const words = { ...LABELS, ...labels }
  const me = from === 'me'
  const plain = variant === 'plain'
  const s = SIDE[from]
  const author = name ?? (me ? words.me : undefined)
  const said = streaming || (children != null && typeof children !== 'boolean' && children !== '')
  useArriving(body, caret, streaming)

  // Whether it, and the one under it, goes on from the one above. (Also when one of them comes or goes.)
  useLayoutEffect(() => {
    const el = root.current
    if (!el?.nextElementSibling?.matches(ONE)) el?.removeAttribute('data-glass-followed')
    part(el)
    part(el?.nextElementSibling)
  })
  useLayoutEffect(() => {
    const el = root.current
    return () => {
      const [above, below] = [el?.previousElementSibling, el?.nextElementSibling]
      queueMicrotask(() => {
        // (In development React's StrictMode does this once to what stays.)
        if (el?.isConnected) return
        above?.removeAttribute('data-glass-followed')
        part(below)
      })
    }
  }, [])

  // What can be done with it is in the page from the first time somebody is near.
  const [near, setNear] = useState(false)
  const [reacting, setReacting] = useState(false)
  const does = !!(actions || onReact) && !streaming
  const buttons = (
    <>
      {onReact && <ReactButton label={words.react} mine={reactions?.find((one) => one.mine)?.emoji} me={me} open={reacting} setOpen={setReacting} onReact={onReact} />}
      {actions}
    </>
  )
  // (There from the start where a name can be shown at once: one that came later would have React make the button anew, under the pointer.)
  const named = near || !!reactions?.length || (plain && does)
  const tips = useRef<ReturnType<typeof createTooltipController>>(undefined)
  if (named) tips.current ??= createTooltipController()
  // Pictures that wrap take the whole width, whatever is left beside them: it is made as wide as its widest row, for the ring and for what stands beside it.
  const alone = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    const el = alone.current
    const column = el?.parentElement
    if (!near || !el || !column) return
    const fit = () => {
      el.style.width = ''
      // (By offsets: one that has just come is still growing. They leave out parts of a px, hence the one more.)
      const all = [...el.querySelectorAll<HTMLElement>('[data-glass-attachments]>:not([inert])')]
      const wide = Math.max(...all.map((one) => one.offsetLeft + one.offsetWidth)) - Math.min(...all.map((one) => one.offsetLeft)) + 1
      if (wide > 0 && wide < el.offsetWidth) el.style.width = `${wide}px`
    }
    fit()
    const size = new ResizeObserver(fit)
    size.observe(column)
    return () => size.disconnect()
  })
  // One reaction that comes later lands; those that were there do not.
  const settled = useRef(false)
  useEffect(() => void (settled.current = true), [])

  const has = (what: string) => new RegExp(`(^|\\s)!?${what}-`).test(bubbleClassName)
  const content = {
    ref: body,
    id: `${id}-body`,
    // (Each message runs the way of its own language.)
    dir: 'auto' as const,
    'data-glass-message-body': '',
    // (An answer may begin with an empty line: that is no word yet, and the dots stay.)
    children: streaming && typeof children === 'string' && !children.trim() ? '' : children,
  }
  const waits = streaming && (
    <>
      <span role="img" aria-label={words.typing} className="hidden h-5 items-center gap-1 peer-empty:flex">
        {[0, 1, 2].map((i) => (
          <span key={i} data-glass-typing="" className="size-2 rounded-full bg-current" style={{ animationDelay: `${i * 0.16}s` }} />
        ))}
      </span>
      <span ref={caret} aria-hidden hidden className={`pointer-events-none absolute top-0 left-0 w-0.5 rounded-full ${plain ? 'bg-[#0088ff]' : 'bg-current'}`} />
    </>
  )

  // (Beside what is said, or beside the pictures where nothing is.)
  const tray = does && !plain && near && (
    <div className={`${FROST_PILL} ${TRAY} ${s.tray} ${reacting ? 'visible! opacity-100!' : ''}`}>
      {buttons}
      {time && (
        <span data-glass-message-when="" className={`px-1 text-xs whitespace-nowrap tabular-nums ${QUIET}`}>
          {time}
        </span>
      )}
    </div>
  )
  const ring = 'relative max-w-full rounded-[20px] outline-offset-2 outline-[#3291FF] group-focus-visible/message:outline-2'

  return (
    <Tips value={tips.current}>
      <div
        ref={root}
        role="article"
        aria-labelledby={author ? `${id}-name` : undefined}
        aria-describedby={said ? `${id}-body` : undefined}
        aria-busy={streaming || undefined}
        tabIndex={does ? 0 : onRetry ? -1 : undefined}
        data-glass-message={from}
        data-glass-plain={plain ? '' : undefined}
        data-glass-author={author}
        data-glass-joined={joined}
        data-glass-apart={joined === false ? '' : undefined}
        onPointerEnter={(event) => {
          onPointerEnter?.(event)
          setNear(true)
        }}
        onFocus={(event) => {
          onFocus?.(event)
          setNear(true)
        }}
        onClick={(event: MouseEvent<HTMLDivElement>) => {
          onClick?.(event)
          // (A tap gives nothing the focus everywhere, and the focus is what shows the actions.)
          if (does && !plain && !event.currentTarget.contains(document.activeElement)) event.currentTarget.focus({ preventScroll: true })
        }}
        className={`group/message [:where(&)]:relative grid scroll-my-2 text-[15px] leading-5 outline-none ${s.row} ${INK} [:where(&)]:text-start ${className}`}
        {...rest}
      >
        <style href="glass-message" precedence="default">
          {MESSAGE_CSS}
        </style>
        {avatar && (
          <span data-glass-message-avatar="" className={`flex ${plain ? 'row-span-2 row-start-1' : 'row-start-2 items-end'} ${s.avatar}`}>
            {avatar}
          </span>
        )}
        {author && (
          <span id={`${id}-name`} data-glass-message-name="" className={me ? 'sr-only' : `row-start-1 text-[13px] leading-5 font-medium ${plain ? '' : `mb-0.5 ps-3.5 ${QUIET}`} ${s.main}`}>
            {author}
          </span>
        )}
        <div className={`row-start-2 flex min-w-0 flex-col gap-1 ${s.main} ${s.items} ${plain ? '' : does ? 'max-w-[85%] [@media(hover:hover)]:max-w-[min(85%,max(60%,100%-7.5rem))]' : 'max-w-[85%]'} ${me ? 'justify-self-end' : ''}`}>
          {attachments && (
            <div ref={said ? undefined : alone} className={said ? 'contents' : ring}>
              {attachments}
              {!said && tray}
            </div>
          )}
          {said && (
            <div className={`${ring} ${plain ? 'w-full outline-offset-8' : ''}`}>
              {plain ? (
                <div className="relative">
                  <GlassProse asChild className={`peer text-wrap! [&_:is(h1,h2,h3,h4)]:text-wrap! ${typeof children === 'string' ? 'whitespace-pre-wrap' : ''} ${bubbleClassName}`}>
                    <div {...content} />
                  </GlassProse>
                  {waits}
                </div>
              ) : (
                // (As wide as its words. What is as wide as its place, a Progress or a video, would be nothing in it: it is given a line of 20 rem.)
                <div data-glass-message-bubble="" data-glass-tone={from === 'me' && !has('bg') ? 'dark' : undefined} className={`max-w-full px-3.5 py-2 ${has('w') ? '' : 'w-fit has-[>div>.peer>.w-full]:before:block has-[>div>.peer>.w-full]:before:h-0 has-[>div>.peer>.w-full]:before:w-80 has-[>div>.peer>.w-full]:before:max-w-full'} ${has('bg') ? '' : s.fill} ${bubbleClassName}`}>
                  <div className="relative">
                    <div {...content} className="peer whitespace-pre-wrap wrap-anywhere" />
                    {waits}
                  </div>
                </div>
              )}
              {tray}
            </div>
          )}
          {/* (Its room is kept while the answer is still coming.) */}
          {plain && !!(actions || onReact) && (
            <div data-glass-message-actions="" className="flex min-h-8 items-center gap-1 pt-1">
              {!streaming && buttons}
            </div>
          )}
        </div>
        <div className={`row-start-3 flex min-w-0 flex-col ${s.main} ${s.items}`}>
          <Reactions list={reactions ?? []} lands={settled.current} me={me} plain={plain} onReact={onReact} />
          {(time || status) && !streaming && (
            <div data-glass-message-meta="" data-glass-keep={status === 'failed' ? '' : undefined} className={`flex-wrap items-center gap-x-1 text-xs leading-5 tabular-nums ${plain ? '' : 'px-3.5'} ${QUIET}`}>
              {status === 'failed' ? (
                <Word comes={settled.current} role="alert" className={`flex items-center gap-1 font-medium ${TONE.red.text}`}>
                  <Glyph name="error" className="size-3.5" />
                  {words.failed}
                </Word>
              ) : (
                <>
                  {status && (
                    <Word comes={settled.current} className="inline-block font-medium">
                      <GlassSwap>{words[status]}</GlassSwap>
                    </Word>
                  )}
                  {time && <span>{time}</span>}
                </>
              )}
              {status === 'failed' && onRetry && (
                <GlassMarkerAction
                  className="ms-1"
                  onClick={() => {
                    // (The button goes, and hands the focus on.)
                    root.current?.focus({ preventScroll: true })
                    onRetry()
                  }}
                >
                  {words.retry}
                </GlassMarkerAction>
              )}
            </div>
          )}
        </div>
        {named && tips.current && <Tip controller={tips.current} near={near} />}
      </div>
    </Tips>
  )
}

export default GlassMessage

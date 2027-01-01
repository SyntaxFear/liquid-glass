'use client'

// GlassBanner — one line for everybody, across the page: news, an outage, a trial that ends on Friday.
//
//   <GlassBanner
//     action={<GlassBannerAction asChild><a href="/routes">See the timetable</a></GlassBannerAction>}
//     dismissible
//     storageKey="night-trains"
//   >
//     Night trains to Batumi are back.
//   </GlassBanner>
//
//   <GlassBanner tone="orange">Payments are slow today. We are on it.</GlassBanner>
//   <GlassBanner messages={[{ text: 'Free changes until May', action: … }, { text: … }]} />
//
// Put it first in the page: it takes its own 44 px and the page begins under it, then it stays at the
// top of the window as the page goes by (`sticky={false}` lets it go too). With `side="bottom"` it
// comes last in the page and stays at the foot of the window.
// It is a strip of the kit's frosted glass, as wide as the page. With a `tone` it is one flat colour.
// Closed, it slides out and the page moves up into its place. With a `storageKey` it stays closed in
// that browser: a page from a server hides it before the first paint, so nothing jumps.
// Several `messages` take turns every six seconds. They wait while the pointer or the focus is on
// them, and a button stops them. All of them are there for a screen reader and for Tab: one whose
// link has the focus comes forward.
// What is about one thing on the page is a GlassAlert, and news that goes by itself a GlassToast.
// No packages: React alone. Under reduced motion it and its messages only fade. Without WebGL2 it is
// a plain frosted strip. COPY VERBATIM. MIT, see LICENSE.

import { createContext, useContext, useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore, type HTMLAttributes, type ReactNode } from 'react'

import { FOLD, GlassAlertAction, useFold, type GlassAlertActionProps } from './glass-alert'
import { GlassCard, type GlassCardProps } from './glass-card'
import { GlassStyles } from './glass-layer'
import { Glyph, isKept, keep, PICKED, PICKED_GREEN, PICKED_RED, TONE, Going, STAYS, useAsOpen, useStays, useWritten, type GlassTone } from './glass-parts'
import { GlassSoftButton } from './glass-soft-button'

export type GlassBannerMessage = {
  /** What it says: one line. */
  text: ReactNode
  /** What can be done about it: a GlassBannerAction. */
  action?: ReactNode
}

export type GlassBannerProps = {
  /** What it says: one line. */
  children?: ReactNode
  /** What can be done about it: one GlassBannerAction. */
  action?: ReactNode
  /** Several messages that take turns, in place of `children` and `action`. */
  messages?: readonly GlassBannerMessage[]
  /** How long each message is shown, in ms. Default 6000. */
  interval?: number
  /** One flat colour in place of the glass: `neutral`, `blue`, `green`, `orange` or `red`. */
  tone?: GlassTone
  /** Where it stands: `top`, first in the page, or `bottom`, last in it. Default `top`. */
  side?: 'top' | 'bottom'
  /** It stays at that edge of the window as the page scrolls. Default true. */
  sticky?: boolean
  /** Gives it a button that closes it. Default false. */
  dismissible?: boolean
  /** Remembers that it was closed, in this browser, under this name. News of its own needs a name of its own. */
  storageKey?: string
  /** Whether it is there: yours to keep, with `onOpenChange`. */
  open?: boolean
  /** Whether it is there at first, when it keeps that itself. Default true. */
  defaultOpen?: boolean
  /** Runs with `false` when it is closed with its button. */
  onOpenChange?: (open: boolean) => void
  /** What a screen reader says for the button that closes it. Default `Close`. */
  closeLabel?: string
  /** The same for the button that stops the messages. Default `Pause`. */
  pauseLabel?: string
  /** The same for the button that sets them going again. Default `Play`. */
  playLabel?: string
  /** On the whole of it: its place (`top-14`, under a header of yours), its layer (`z-*`). */
  className?: string
} & Pick<GlassCardProps, 'surface'> &
  Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'className'>

/** The flat colours. White words of 14 px need a deeper green and red than the system's; its orange carries dark ones. */
const SOLID: Record<GlassTone, string> = {
  neutral: TONE.neutral.solid,
  blue: PICKED,
  green: PICKED_GREEN,
  orange: 'bg-[#ff8d28] text-neutral-950 dark:bg-[#ff9230]',
  red: PICKED_RED,
}
/** It pictures this much more of the page above and below itself, and reads from that as the page goes by. */
const SLACK = { y: 128, fixedWidth: true }

const never = () => () => {}
/** Run by the browser as it reads the page, on the element it is written in: a banner that was closed is never drawn. */
const WAS_CLOSED = `try{var b=document.currentScript.parentNode;if(localStorage.getItem(b.dataset.glassBanner)==='closed')b.style.display='none'}catch(e){}`

const Flat = createContext(false)

/** Which message is in front, and whether they take turns: not while they are held, unless that was asked for. */
function useTurns(count: number, interval: number, on: boolean) {
  const [turn, setTurn] = useState({ at: 0, moved: false })
  const [over, setOver] = useState(false)
  const [within, setWithin] = useState(false)
  // What the button said last: `true` goes on under the pointer that pressed it, until that has left.
  const [asked, setAsked] = useState<boolean>()
  const held = (set: (held: boolean) => void) => (on: boolean) => {
    set(on)
    if (!on && asked) setAsked(undefined)
  }
  const at = turn.at < count ? turn.at : 0
  const goes = asked ?? !(over || within)
  useEffect(() => {
    if (!on || !goes || count < 2) return
    const timer = setTimeout(() => setTurn({ at: (at + 1) % count, moved: true }), Math.max(1000, interval || 6000))
    return () => clearTimeout(timer)
  }, [on, goes, count, at, interval])
  return { at, moved: turn.moved, show: (next: number) => next !== at && setTurn({ at: next, moved: true }), setOver: held(setOver), setWithin: held(setWithin), plays: asked ?? true, setAsked }
}

export function GlassBanner({
  children,
  action,
  messages,
  interval = 6000,
  tone: toneNow,
  side = 'top',
  sticky = true,
  dismissible = false,
  storageKey,
  open: openNow,
  defaultOpen = true,
  onOpenChange,
  closeLabel = 'Close',
  pauseLabel = 'Pause',
  playLabel = 'Play',
  surface,
  className = '',
  ...rest
}: GlassBannerProps) {
  const kept = useSyncExternalStore(never, () => isKept(storageKey), () => false)
  // (Closed is closed for this news: news with a key of its own begins anew.)
  const [own, setOwn] = useState({ key: storageKey, open: defaultOpen })
  const open = openNow ?? (own.key === storageKey ? own.open : defaultOpen)
  const asked = useRef(false)
  const close = () => {
    asked.current = true
    setOwn({ key: storageKey, open: false })
    onOpenChange?.(false)
  }
  // It is remembered once it has closed: where `open` is yours, you may have said no.
  useEffect(() => {
    if (open || !asked.current) return
    asked.current = false
    if (storageKey) keep(storageKey)
  }, [open, storageKey])
  const given = messages ?? [{ text: children, action }]
  const shown = open && !kept && given.length > 0
  // (On its way out it says what it said.)
  const { lines, tone } = useAsOpen(shown, { lines: given, tone: toneNow })
  const inner = useRef<HTMLDivElement>(null)
  const { there, folded } = useFold(inner, shown)
  useStays(inner, there)
  // As it opens it comes out from under its edge: until it is as tall as it is, it is cut there, whether its glass draws or not.
  const was = useRef(folded)
  useLayoutEffect(() => {
    const opens = was.current && !folded
    was.current = folded
    if (opens && side === 'top') inner.current?.parentElement?.animate({ clipPath: ['inset(0 0 -6rem)', 'inset(0 0 -6rem)'] }, 320)
  }, [folded, side])
  const written = useWritten()
  const many = lines.length > 1
  const { at, moved, show, setOver, setWithin, plays, setAsked } = useTurns(lines.length, interval, shown)
  if (!there) return null

  const has = (what: string) => new RegExp(`(^|\\s)!?(${what})-`).test(className)
  // (At 70% a mark on the flat colours has less than 3:1.)
  const button = { size: 'sm', variant: 'bare', iconOnly: true, className: tone ? 'opacity-100!' : '' } as const
  const List = many ? 'ul' : 'div'
  const Line = many ? 'li' : 'div'
  const row = (
    <div className={`flex min-h-11 items-center gap-2 px-2 ${has(side) ? '' : side === 'top' ? 'pt-[env(safe-area-inset-top)]' : 'pb-[env(safe-area-inset-bottom)]'}`}>
      {/* (As wide as the button at the other end: the words are in the middle of the page.) */}
      {many ? (
        <GlassSoftButton {...button} aria-label={plays ? pauseLabel : playLabel} onClick={() => setAsked(!plays)}>
          <Glyph name={plays ? 'pause' : 'play'} />
        </GlassSoftButton>
      ) : (
        dismissible && <span aria-hidden className="w-7 shrink-0 max-sm:hidden" />
      )}
      <List className="grid min-w-0 flex-1 grid-cols-[minmax(0,1fr)]">
        {lines.map((line, i) => (
          <Line
            key={i}
            // Each comes up out of a blur, as a label that changes in a button does (GlassSwap); the one before is gone sooner.
            data-glass-in={many && moved && i === at ? '' : undefined}
            onFocus={many ? () => show(i) : undefined}
            className={`col-start-1 row-start-1 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 py-2 text-center ${many ? `transition-opacity duration-150 ${i === at ? '[animation-delay:.08s]!' : 'pointer-events-none opacity-0'}` : ''}`}
          >
            <span className="min-w-0 wrap-anywhere text-balance">{line.text}</span>
            <Going open={shown}>{line.action}</Going>
          </Line>
        ))}
      </List>
      {dismissible ? (
        <GlassSoftButton {...button} aria-label={closeLabel} onClick={close}>
          <Glyph name="close" />
        </GlassSoftButton>
      ) : (
        many && <span aria-hidden className="w-7 shrink-0 max-sm:hidden" />
      )}
    </div>
  )
  return (
    <div
      role="region"
      aria-label="Announcement"
      {...rest}
      // No glass pictures it: it stands over the page, its own glass included.
      data-glass-skip=""
      data-glass-banner={storageKey ?? ''}
      data-folded={folded ? '' : undefined}
      inert={folded}
      // (A script may have hidden it before React came.)
      suppressHydrationWarning
      onPointerEnter={(event) => {
        rest.onPointerEnter?.(event)
        if (event.pointerType === 'mouse') setOver(true)
      }}
      onPointerLeave={(event) => {
        rest.onPointerLeave?.(event)
        setOver(false)
      }}
      onFocus={(event) => {
        rest.onFocus?.(event)
        setWithin(true)
      }}
      onBlur={(event) => {
        rest.onBlur?.(event)
        if (!event.currentTarget.contains(event.relatedTarget)) setWithin(false)
      }}
      // It is cut at its sides, where the glass goes on (below), and at the edge it slides out by. At the
      // top the shadow of its glass falls on the page; at the foot it would make the page longer. (Before the
      // glass draws, and where it never does, only while it folds: under a clip-path a CSS frost has no page behind it to blur.)
      className={`${FOLD} w-full text-sm leading-5 font-medium ${side === 'top' ? 'content-end overflow-x-clip has-[[data-glass-ready]]:[clip-path:inset(0_0_-6rem)] data-folded:[clip-path:inset(0_0_-6rem)]' : 'overflow-clip'} ${sticky ? 'sticky' : '[:where(&)]:relative'} ${sticky && !has(side) ? (side === 'top' ? 'top-0' : 'bottom-0') : ''} ${has('z') ? '' : 'z-40'} ${className}`}
    >
      {written && storageKey && (
        // (html-ok: a line of this file's own; the name is read from the element, not written into the script.)
        <script dangerouslySetInnerHTML={{ __html: WAS_CLOSED }} />
      )}
      <GlassStyles />
      {/* It keeps its height while the room for it goes, and slides out over the edge of the page. */}
      <div ref={inner} className={`flex min-h-0 flex-col ${STAYS} ${side === 'top' ? 'justify-end' : ''}`}>
        <Flat.Provider value={!!tone && tone !== 'neutral'}>
          {tone ? (
            <div className={`shrink-0 ${SOLID[tone]}`}>{row}</div>
          ) : (
            // (The glass is longer than the page is wide, so that its two ends are out of sight.)
            <GlassCard surface={surface} slack={SLACK} className="-mx-6 shrink-0 rounded-none border-0! px-6 [--glass-card-blur:16px]! shadow-[0_0.5px_0_rgb(0_0_0/0.15)] dark:shadow-[0_0.5px_0_rgb(255_255_255/0.2)]">
              {row}
            </GlassCard>
          )}
        </Flat.Provider>
      </div>
    </div>
  )
}

/** The one thing to press in a banner: GlassSoftButton, 28 px tall. */
export function GlassBannerAction({ className = '', ...rest }: GlassAlertActionProps) {
  // On a flat colour the fill is a shade darker, not lighter, or its white words would fall under 4.5:1.
  return <GlassAlertAction size="sm" className={`${useContext(Flat) ? 'bg-black/12! hover:bg-black/20!' : ''} ${className}`} {...rest} />
}

export default GlassBanner

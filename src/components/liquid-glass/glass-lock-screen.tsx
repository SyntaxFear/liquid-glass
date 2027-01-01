'use client'

// GlassLockScreen — a page put away behind the time and the date, until somebody slides it open.
//
//   <GlassLockScreen locked={locked} onLockedChange={setLocked} wallpaper="/bay.jpg">
//     <GlassItemGroup>
//       <GlassItem title="Ana Beridze" description="The jeep leaves at six" meta="2 min" />
//     </GlassItemGroup>
//   </GlassLockScreen>
//
//   <GlassLockScreen locked={locked} onLockedChange={setLocked} check={(code) => api.isRight(code)} />
//
// IT IS A LOOK AND NOT A LOCK. What it covers is still in the page, and whoever opens the browser's tools
// reads it. Where that matters, sign the visitor out on your server, and take what is private off the page.
//
// It covers the whole window, or with `inline` the positioned box around it (a phone drawn on a page).
// `wallpaper` is a picture or an element of yours; without one the page itself lies behind it, out of focus.
// The children stand over the slide: what has come in meanwhile. `start` and `end` are a round button on
// either side of it. With `check` it asks for a code after the slide: `true`, or a Promise of it, opens it,
// and anything else shakes the cells and lets one try again.
//
// The slide is GlassSlideToConfirm, with its keys, and the code is GlassOtpInput. UI SDK's Dialog owns the top
// layer, the inert page and the focus; Escape does not open it. It needs @ui-sdk/core and @ui-sdk/react.
// Under reduced motion it fades. Without WebGL2 its glass is plain and frosted. COPY VERBATIM. MIT, see LICENSE.

import { Dialog, DialogContent, DialogTitle } from '@ui-sdk/react/dialog'
import { useEffect, useImperativeHandle, useLayoutEffect, useRef, useState, useSyncExternalStore, type ComponentProps, type ReactNode } from 'react'

import { usePageLocale } from './glass-dates'
import { GlassOtpInput } from './glass-otp-input'
import { isShown, usePageBody, useValue } from './glass-parts'
import { GlassScrollBar, NO_BARS } from './glass-scroll-bar'
import { GlassSlideToConfirm } from './glass-slide-to-confirm'
import { GlassSoftButton } from './glass-soft-button'

export type GlassLockScreenLabels = {
  /** What a screen reader calls it. */
  locked: string
  /** In the slide, and its name. */
  slide: string
  /** Over the code. */
  code: string
  /** While `check` runs. */
  checking: string
  /** After a code that is not right. */
  wrong: string
  /** Back from the code to the time. */
  cancel: string
}

const LABELS: GlassLockScreenLabels = { locked: 'Locked', slide: 'Slide to open', code: 'Enter your code', checking: 'Checking', wrong: 'Not right. Try again.', cancel: 'Cancel' }

export type GlassLockScreenProps = Omit<ComponentProps<'div'>, 'children'> & {
  /** Whether it is locked: yours to keep, with `onLockedChange`. */
  locked?: boolean
  /** Whether it is locked at first. Default true. */
  defaultLocked?: boolean
  /** Runs with `false` as it is opened. (You lock it.) */
  onLockedChange?: (locked: boolean) => void
  /** Asks for a code after the slide and says whether it is right: `true`, or a Promise of it. */
  check?: (code: string) => boolean | PromiseLike<boolean>
  /** How many digits the code has, 4 to 8. Default 4. */
  codeLength?: number
  /** Behind it: the address of a picture, or an element that fills it. Default: the page itself, out of focus. */
  wallpaper?: ReactNode
  /** How dark the wallpaper goes, 0–1. White words stand on it: one that is nearly white needs 0.6. Default 0.5. */
  dim?: number
  /** In the positioned box around it, and not over the whole window. What else is in that box cannot be reached meanwhile. Default false. */
  inline?: boolean
  /** Another time than now. */
  time?: Date
  /** Where it is that time: `Asia/Tbilisi`. Default: the visitor's own zone. */
  timeZone?: string
  /** 12 hours or 24. Default: as the language has it. */
  hour12?: boolean
  /** The language of the date. Default: the page's. */
  locale?: string
  /** A round button before the slide: a GlassButton of size `lg` with `w-12 px-0!`. */
  start?: ReactNode
  /** And one after it. */
  end?: ReactNode
  /** Its words, in the page's language; the ones you leave out are English. */
  labels?: Partial<GlassLockScreenLabels>
  /** Over the slide: what has come in meanwhile. Where there is much of it, it scrolls. */
  children?: ReactNode
}

const MINUTE = 60_000
const onMinute = (change: () => void) => {
  let timer = 0
  const next = () => {
    timer = window.setTimeout(() => (change(), next()), MINUTE - (Date.now() % MINUTE) + 20)
  }
  // (A page that was put away holds its timers.)
  const back = () => {
    clearTimeout(timer)
    change()
    next()
  }
  next()
  document.addEventListener('visibilitychange', back)
  return () => {
    clearTimeout(timer)
    document.removeEventListener('visibilitychange', back)
  }
}
const minuteNow = () => Math.floor(Date.now() / MINUTE)
/** This minute. `null` on the server, whose clock is not the visitor's. */
const useMinute = () => useSyncExternalStore<number | null>(onMinute, minuteNow, () => null)

/** The date, and the time in large: without `am`, as a phone has it, which a screen reader still hears. */
function Clock({ time, timeZone, hour12, locale: own }: Pick<GlassLockScreenProps, 'time' | 'timeZone' | 'hour12' | 'locale'>) {
  const locale = usePageLocale(own)
  const minute = useMinute()
  const now = time && !Number.isNaN(+time) ? time : minute === null ? null : new Date(minute * MINUTE)
  const parts = now && new Intl.DateTimeFormat(locale, { hour: 'numeric', minute: '2-digit', timeZone, hour12 }).formatToParts(now)
  const half = parts?.find(({ type }) => type === 'dayPeriod')?.value
  return (
    <time dateTime={now?.toISOString()} className="flex shrink-0 flex-col items-center text-center [text-shadow:0_1px_12px_rgb(0_0_0/0.35)]">
      <span className="min-h-7 text-[20px] leading-7 font-semibold text-balance">{now && new Intl.DateTimeFormat(locale, { weekday: 'long', day: 'numeric', month: 'long', timeZone }).format(now)}</span>
      {/* (As large as its place lets it be.) */}
      <span dir="ltr" className="min-h-[1em] text-[clamp(3.5rem,26cqmin,8rem)] leading-none font-semibold tracking-tight tabular-nums">
        {parts?.map(({ type, value }) => (type === 'dayPeriod' ? '' : value)).join('').trim()}
      </span>
      {half && <span className="sr-only">{half}</span>}
    </time>
  )
}

type AskProps = { check: NonNullable<GlassLockScreenProps['check']>; length: number; words: GlassLockScreenLabels; open: () => void; back: () => void }

/** The code. */
function Ask({ check, length, words, open, back }: AskProps) {
  const [code, setCode] = useState('')
  const [state, setState] = useState<'idle' | 'checking' | 'wrong'>('idle')
  const here = useRef(false)
  useLayoutEffect(() => {
    here.current = true
    return () => void (here.current = false)
  }, [])
  const ask = async (code: string) => {
    setState('checking')
    // (A check that throws, or a server that does not answer, has not said yes.)
    const right = await Promise.resolve(code)
      .then(check)
      .catch(() => false)
    if (!here.current) return
    // (A parent that keeps it locked all the same finds a field that can be written in.)
    setState(right === true ? 'idle' : 'wrong')
    // (What was refused is gone, so that no digit of it is left in the next one. A right one stays to be seen as the pane fades.)
    const empty = () => setCode((now) => (now === code ? '' : now))
    if (right !== true) return empty()
    // (Who ends a code with Enter finds it open by then: that key is not for what has the focus again, the button that locks it.)
    const late = (event: KeyboardEvent) => {
      if (event.key !== 'Enter') return
      event.preventDefault()
      event.stopImmediatePropagation()
    }
    addEventListener('keydown', late, true)
    open()
    setTimeout(() => {
      removeEventListener('keydown', late, true)
      empty()
    }, 600)
  }
  return (
    <div
      className="flex min-h-0 w-full flex-1 flex-col items-center gap-5 pt-[8cqh] opacity-100 transition-opacity duration-200 starting:opacity-0"
      onKeyDown={(event) => {
        if (event.key === 'Escape') back()
        // (It is no field of a form around it.)
        if (event.key === 'Enter' && (event.target as Element).matches('input')) event.preventDefault()
      }}
    >
      <p className="text-[17px] leading-[22px] font-semibold">{words.code}</p>
      <GlassOtpInput
        autoFocus
        mask
        length={length}
        aria-label={words.code}
        autoComplete="off"
        value={code}
        onValueChange={(next) => {
          setCode(next)
          if (state === 'wrong') setState('idle')
        }}
        onComplete={(code) => void ask(code)}
        readOnly={state === 'checking'}
        invalid={state === 'wrong'}
      />
      <p role="status" className="min-h-5 text-[15px] leading-5 font-medium">
        {state === 'checking' ? words.checking : state === 'wrong' ? words.wrong : ''}
      </p>
      <GlassSoftButton size="lg" onClick={back}>
        {words.cancel}
      </GlassSoftButton>
    </div>
  )
}

/** Its padlock. */
const Lock = () => (
  <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mb-2 size-5 shrink-0">
    <path d="M8 10.5V7.5a4 4 0 0 1 8 0v3M7.5 10.5h9a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-9a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2" />
  </svg>
)

const CAN_FOCUS = 'a[href],button:not(:disabled),input:not(:disabled),select:not(:disabled),textarea:not(:disabled),[tabindex]:not([tabindex="-1"])'

/**
 * While it lies in a box of yours, what else is there is out of reach, as the page is under a Dialog. A focus
 * that was in there goes to the slide, and back once it is open. (One that was elsewhere stays there.)
 */
function useCovers(cover: HTMLElement | null) {
  const from = useRef<HTMLElement | null>(null)
  useLayoutEffect(() => {
    const box = cover?.parentElement
    if (!box) return
    const held = new Set<HTMLElement>()
    const had = document.activeElement
    const hold = () => {
      for (const one of box.children) {
        if (!(one instanceof HTMLElement) || one === cover || one.inert || /^(STYLE|SCRIPT|LINK)$/.test(one.tagName)) continue
        one.inert = true
        held.add(one)
      }
    }
    const within = had instanceof HTMLElement && box.contains(had) && !cover.contains(had)
    hold()
    if (within) from.current = had
    if (within) cover.querySelector<HTMLElement>('[role=slider]')?.focus({ preventScroll: true })
    // (What comes into the box later, too.)
    const watch = new MutationObserver(hold)
    watch.observe(box, { childList: true })
    return () => {
      watch.disconnect()
      for (const one of held) one.inert = false
      // (React gives a focus that moves as it writes the page back to where it was: a moment later.)
      queueMicrotask(() => {
        const now = document.activeElement
        const back = from.current?.isConnected ? from.current : [...box.querySelectorAll<HTMLElement>(CAN_FOCUS)].find((one) => !cover.contains(one) && isShown(one))
        if (!back || back.closest('[inert]')) return
        if (cover.contains(now) || (from.current && now === document.body)) back.focus({ preventScroll: true })
        from.current = null
      })
    }
  }, [cover])
}

type InsideProps = Pick<GlassLockScreenProps, 'check' | 'codeLength' | 'wallpaper' | 'dim' | 'time' | 'timeZone' | 'hour12' | 'locale' | 'start' | 'end' | 'labels' | 'children'> & { open: () => void }

/** What lies on it: new each time it is locked. */
function Inside({ open, check, codeLength = 4, wallpaper, dim = 0.5, time, timeZone, hour12, locale, start, end, labels, children }: InsideProps) {
  const words = { ...LABELS, ...labels }
  const [asks, setAsks] = useState(false)
  const foot = useRef<HTMLDivElement>(null)
  const returned = useRef(false)
  // (It may stay locked for hours: by then nobody is there to be shown that it slides.)
  const [hints, setHints] = useState(true)
  useEffect(() => {
    const timer = setTimeout(() => setHints(false), 15000)
    return () => clearTimeout(timer)
  }, [])
  useLayoutEffect(() => {
    if (!asks && returned.current) foot.current?.querySelector<HTMLElement>('input')?.focus()
  }, [asks])
  return (
    <>
      {wallpaper && (
        // (It covers the page before the picture has come, too.)
        <div aria-hidden className="absolute inset-0 -z-10 bg-neutral-900 *:absolute *:inset-0 *:size-full *:object-cover">
          {typeof wallpaper === 'string' ? <img src={wallpaper} alt="" draggable={false} /> : wallpaper}
          <span className="bg-black" style={{ opacity: Math.min(1, Math.max(0, dim)) }} />
        </div>
      )}
      <div className="flex size-full flex-col items-center px-5 pt-[max(9cqh,env(safe-area-inset-top))] pb-[max(1.5rem,env(safe-area-inset-bottom))]">
        <DialogTitle className="sr-only">{words.locked}</DialogTitle>
        <div className={`flex flex-col items-center ${asks ? '[@container_(max-height:36rem)]:hidden' : ''}`}>
          <Lock />
          <Clock {...{ time, timeZone, hour12, locale }} />
        </div>
        {asks && check ? (
          <Ask
            check={check}
            length={codeLength}
            words={words}
            open={open}
            back={() => {
              returned.current = true
              setAsks(false)
            }}
          />
        ) : (
          <>
            <div className="relative my-4 flex min-h-0 w-full max-w-sm flex-1 flex-col">
              {/* (Its glass has room for its shadow at the sides.) */}
              <div className={`-mx-5 flex min-h-0 flex-1 flex-col overflow-y-auto px-5 ${NO_BARS}`}>
                <div className="mt-auto">{children}</div>
              </div>
              <GlassScrollBar />
            </div>
            {/* (In a narrow one the buttons stand over the slide, as on a phone: it needs its way, and its words.) */}
            <div ref={foot} className="flex w-full max-w-sm shrink-0 flex-wrap items-center justify-between gap-3 @min-[28rem]:flex-nowrap">
              {start && <div className="-order-2">{start}</div>}
              <GlassSlideToConfirm size="lg" fill={false} hint={hints} onConfirm={() => (check ? setAsks(true) : open())} resetAfter={AGAIN} className={`min-w-0 basis-full @min-[28rem]:basis-0 @min-[28rem]:grow ${READ} ${wallpaper ? BED : ''}`}>
                {words.slide}
              </GlassSlideToConfirm>
              {end && <div className="-order-1 ms-auto @min-[28rem]:order-1">{end}</div>}
            </div>
          </>
        )}
      </div>
    </>
  )
}

/** The dim word under the slide's band of light, still read on a picture. */
const READ = '[&_[data-glass-slide=label]>span>span:first-child]:text-white/70!'
/** Its track on a picture, which may be bright. */
const BED = '[&_[data-glass-slide=bed]]:bg-neutral-700/60!'
/** One that you keep locked opens its slide again after this (ms). */
const AGAIN = 900

export function GlassLockScreen({ locked: given, defaultLocked = true, onLockedChange, inline = false, className = '', ref, check, codeLength, wallpaper, dim, time, timeZone, hour12, locale, start, end, labels, children, ...rest }: GlassLockScreenProps) {
  const [locked, setLocked] = useValue(given, defaultLocked, onLockedChange)
  const body = usePageBody()
  const [cover, setCover] = useState<HTMLElement | null>(null)
  useCovers(inline && locked ? cover : null)
  // (Its layer is over what is in the box, and not over the bars of the page that the box scrolls under.)
  useLayoutEffect(() => {
    const box = inline && cover?.parentElement
    if (!box) return
    const was = box.style.isolation
    box.style.isolation = 'isolate'
    return () => void (box.style.isolation = was)
  }, [inline, cover])
  // (Locked again while it still fades, it begins anew.)
  const [round, setRound] = useState({ locked, n: 0 })
  if (round.locked !== locked) setRound({ locked, n: round.n + (locked ? 1 : 0) })
  useImperativeHandle(ref, () => cover as HTMLDivElement, [cover])
  return (
    <Dialog open={locked} dismissible={false} modal={!inline}>
      <DialogContent
        {...rest}
        ref={setCover}
        inline={inline}
        container={inline ? undefined : body}
        // (In a box `useCovers` leads the focus in and out.)
        initialFocus={inline ? 'none' : 'content'}
        finalFocus={inline ? 'none' : undefined}
        data-glass-lock={inline ? 'box' : ''}
        // (The glass on it looked behind itself as it began to fade in, when there was nothing yet: it looks again.)
        onTransitionEnd={(event) => {
          rest.onTransitionEnd?.(event)
          if (event.target !== event.currentTarget || event.propertyName !== 'opacity') return
          for (const glass of event.currentTarget.querySelectorAll('[data-glass-host]')) glass.dispatchEvent(new Event('glass-measure'))
        }}
        // (Dark whatever the page is: white words and light glass lie on a picture.)
        data-theme="dark"
        className={`${inline ? 'absolute z-50' : 'fixed'} inset-0 isolate m-0 size-auto max-h-none max-w-none overflow-clip rounded-[inherit] border-0 p-0 text-white outline-none [container-type:size] ${wallpaper ? 'bg-neutral-900' : 'bg-neutral-950/75 backdrop-blur-2xl'} [transition:opacity_.25s_ease-out,scale_.25s_cubic-bezier(0.23,1,0.32,1)] data-[ending-style]:scale-[1.04] data-[ending-style]:opacity-0 data-[starting-style]:opacity-0 motion-reduce:scale-100! ${className}`}
      >
        <Inside key={round.n} {...{ check, codeLength, wallpaper, dim, time, timeZone, hour12, locale, start, end, labels }} open={() => setLocked(false)}>
          {children}
        </Inside>
      </DialogContent>
    </Dialog>
  )
}

export default GlassLockScreen

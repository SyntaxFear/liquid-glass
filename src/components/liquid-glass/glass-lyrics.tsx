'use client'

// GlassLyrics — the words of a song, line by line with the music: the line that is sung is lit and stands
// still in sight, and the others go by.
//
//   const audio = useRef<HTMLAudioElement>(null)
//   <GlassAudioPlayer ref={audio} variant="card" src="/tram.mp3" title="Night Tram" />
//   <GlassLyrics media={audio} lines={[{ time: 0.5, text: 'The last tram leaves at two' }, { time: 4.2, text: 'With nobody but you' }]} />
//   <GlassLyrics media={audio} lines={parseLyrics(lrc)} />            // an .lrc file: [00:12.50]The last tram…
//   <GlassLyrics value={seconds} onValueChange={goTo} lines={lines} />   // a clock of your own
//
// A press on a line goes there. Scroll, and it lets you read: a few seconds later it is back with the music.
// A line without words is a stretch of music, three dots that light up one by one. Lines without a `time` are a
// text to read, all of it lit. It also does for the words of a talk or a film: `media` is any <audio> or <video>.
//
// The lines are in a GlassScrollArea on a GlassPanel; `variant="bare"` has nothing under it. Needs @ui-sdk/core
// and @ui-sdk/react. Under reduced motion the lines jump, and are only lit. Without WebGL2 the panel is a plain
// frosted one. COPY VERBATIM. MIT, see LICENSE.

import { memo, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type HTMLAttributes, type KeyboardEvent, type ReactNode, type RefObject } from 'react'

import { useGlassMediaTime } from './glass-media'
import { GlassPanel } from './glass-panel'
import { FOCUS_INSIDE, INK, ROW_CORNERS, noWider, ownHeight, ownWidth, still } from './glass-parts'
import { GlassScrollArea } from './glass-scroll-area'

export type GlassLyricsLine = {
  /** When it begins (seconds). Lines that begin together are lit together. */
  time?: number
  /** Its words. None: a stretch of music. */
  text: string
  /** A quieter line under it: what it means in another language, or how it is said. */
  translation?: string
}

export type GlassLyricsProps = {
  /** The lines, in order. */
  lines: readonly GlassLyricsLine[]
  /** What is heard: the `ref` of an `<audio>` or a `<video>`, of a GlassAudioPlayer, a GlassPlaylist or a GlassVideoPlayer. */
  media?: RefObject<HTMLMediaElement | null>
  /** Where the music is (seconds), when there is no `media`. */
  value?: number
  /** Runs with the time of a line that is pressed. With neither this nor `media` the lines are only read. */
  onValueChange?: (time: number) => void
  /** Lines of 15, 20 or 28 px. Default `md`. */
  size?: 'sm' | 'md' | 'lg'
  /** `panel`: on a GlassPanel. `bare`: with nothing under it, for a panel or a page of yours. Default `panel`. */
  variant?: 'panel' | 'bare'
  /** What a screen reader calls it. Default `Lyrics`. */
  label?: string
  /** What it says for a line without words. Default `Music`. */
  pauseLabel?: string
  /** On the whole of it: its width and its height (`h-80` by default). */
  className?: string
} & Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'className'>

const SIZES = {
  sm: { line: 'px-2.5 py-1.5 text-[15px] leading-5', under: 'text-[13px] leading-[18px]', dot: 'size-1.5', dots: 'h-5 gap-1.5', room: 'p-2' },
  md: { line: 'px-3 py-2 text-[20px] leading-7', under: 'text-[15px] leading-5', dot: 'size-2', dots: 'h-7 gap-2', room: 'p-3' },
  lg: { line: 'px-3.5 py-2.5 text-[28px] leading-9', under: 'text-[17px] leading-6', dot: 'size-2.5', dots: 'h-9 gap-2.5', room: 'p-3' },
}
/** The line that is sung stands so far down the box (its middle, × the height). */
const EYE = 0.4
/** Scrolled by hand, it stays there this long (ms). */
const HANDS_OFF = 4000
/** The clock is read as finely as this (seconds). */
const GRAIN = { current: 0.05 }
const DOTS = [0, 1, 2]

/** The lines of an .lrc file: `[01:04.20]words`, several times before one line, `[offset:…]`. Without any times, the text as it is. */
export function parseLyrics(text: string): GlassLyricsLine[] {
  const TIME = /\[(\d+):(\d+(?:[.:]\d+)?)\]/g
  // (Later by so many ms, where it is less than nothing.)
  const offset = Number(/\[offset:\s*([+-]?\d+)\s*\]/i.exec(text)?.[1] ?? 0) / 1000
  const rows = text.replace(/^\uFEFF/, '').split(/\r\n|\r|\n/)
  const timed = rows.flatMap((row) => {
    // (The times of single words, `<01:04.20>`, are not used.)
    const words = row.replace(TIME, '').replace(/<\d+:\d+(?:[.:]\d+)?>/g, '').replace(/\s+/g, ' ').trim()
    return [...row.matchAll(TIME)].map(([, minutes, seconds]) => ({ time: Math.max(0, Number(minutes) * 60 + Number(seconds.replace(':', '.')) - offset), text: words }))
  })
  if (timed.length) return timed.sort((a, b) => a.time - b.time)
  return rows.filter((row) => !/^\s*\[\w+:.*\]\s*$/.test(row)).map((row) => ({ text: row.trim() }))
}

/** The element of `media` once it is there: a player may come after the words do. */
function useElement(media: RefObject<HTMLMediaElement | null> | undefined) {
  const [element, setElement] = useState<HTMLMediaElement | null>(null)
  // (After each render: a ref tells nobody.)
  useEffect(() => {
    const now = media?.current ?? null
    if (now !== element) setElement(now)
  })
  // (Nor does a player that comes by itself, with no render here: but its events pass the document.)
  useEffect(() => {
    if (!media) return
    const look = () => setElement(media.current)
    const kinds = ['loadstart', 'loadedmetadata', 'play']
    for (const kind of kinds) document.addEventListener(kind, look, true)
    return () => {
      for (const kind of kinds) document.removeEventListener(kind, look, true)
    }
  }, [media])
  return useMemo(() => ({ current: element }), [element])
}

/** Where the music is, and the time of the lines that are sung. (-1: none yet.) */
function useSung(lines: readonly GlassLyricsLine[], now: number) {
  let begun = -1
  let next = Infinity
  for (const { time } of lines) {
    if (time === undefined) continue
    if (time <= now) begun = Math.max(begun, time)
    else next = Math.min(next, time)
  }
  return { begun, share: Number.isFinite(next) ? (now - begun) / (next - begun) : 1 }
}

type LineProps = {
  line: Pick<GlassLyricsLine, 'text' | 'translation'>
  index: number
  /** It has a time and can be pressed. */
  goes: boolean
  /** It is sung now, or the text has no times. */
  lit: boolean
  sung: boolean
  /** How many of its dots are lit. */
  dots: number
  stop: boolean
  size: keyof typeof SIZES
  pauseLabel: string
  onPress: (index: number) => void
}
const Line = memo(
  function Line({ line: { text, translation }, index, goes, lit, sung, dots, stop, size, pauseLabel, onPress }: LineProps) {
    const s = SIZES[size]
    // (In its own direction, at the edge its line begins at.)
    const under = translation && (
      <span className={`flex font-medium ${lit ? 'opacity-70' : ''} ${s.under}`}>
        <span dir="auto" className="min-w-0 wrap-break-word">
          {translation}
        </span>
      </span>
    )
    const words: ReactNode = (
      // (On a span of its own, or the ring of the focus would be as faint as the words.)
      <span className={`block origin-left [transition:opacity_.15s_ease-out,scale_.25s_cubic-bezier(0.2,0.8,0.2,1)] motion-reduce:scale-100! rtl:origin-right ${lit ? '' : 'scale-[0.97] opacity-60'}`}>
        {text ? (
          <span dir="auto" className="block wrap-break-word">
            {text}
            {under}
          </span>
        ) : (
          <>
            <span className="sr-only fixed!">{pauseLabel}</span>
            <span aria-hidden className={`flex items-center ${s.dots}`}>
              {DOTS.map((i) => (
                <span key={i} className={`rounded-full bg-current transition-opacity duration-150 forced-colors:bg-[CanvasText] ${s.dot} ${lit && i >= dots ? 'opacity-40' : ''}`} />
              ))}
            </span>
            {under}
          </>
        )}
      </span>
    )
    const look = `block w-full text-start font-semibold ${ROW_CORNERS} ${s.line}`
    return (
      <li data-line={index} data-sung={sung ? '' : undefined}>
        {goes ? (
          // kit-ok: it is the line itself, as tall as its words; a soft button is one line of a set height
          <button type="button" tabIndex={stop ? 0 : -1} aria-current={sung ? 'true' : undefined} onClick={() => onPress(index)} className={`${look} cursor-pointer transition-[background-color] duration-150 active:bg-current/15 [@media(hover:hover)]:hover:bg-current/10 ${FOCUS_INSIDE}`}>
            {words}
          </button>
        ) : (
          <div aria-current={sung ? 'true' : undefined} className={look}>
            {words}
          </div>
        )}
      </li>
    )
  },
  // (Lines written in render are new ones every time.)
  (a, b) => (Object.keys(b) as (keyof LineProps)[]).every((key) => (key === 'line' ? a.line.text === b.line.text && a.line.translation === b.line.translation : Object.is(a[key], b[key]))),
)

export function GlassLyrics({ lines, media, value, onValueChange, size = 'md', variant = 'panel', label = 'Lyrics', pauseLabel = 'Music', className = '', ...rest }: GlassLyricsProps) {
  const element = useElement(media)
  const [clock, setClock] = useGlassMediaTime(element, GRAIN)
  const now = (media ? clock || media.current?.currentTime : value) ?? 0
  const { begun, share } = useSung(lines, Number.isFinite(now) ? now : 0)
  const timed = lines.some(({ time }) => time !== undefined)
  const goes = !!media || !!onValueChange
  const list = useRef<HTMLUListElement>(null)

  // ── In sight ──
  /** Until then the box is left where a hand has put it. */
  const free = useRef(0)
  const timer = useRef(0)
  const follow = useCallback((behavior: ScrollBehavior) => {
    const el = list.current
    const box = el && scrollerOf(el)
    if (!el || !box || performance.now() < free.current) return
    const line = el.querySelector<HTMLElement>('[data-sung]')
    const [a, b] = [box.getBoundingClientRect(), line?.getBoundingClientRect()]
    // (Before the first line, the beginning.)
    const to = b ? Math.max(0, Math.min(box.scrollHeight - box.clientHeight, box.scrollTop + b.top - a.top + Math.min(b.height / 2 - a.height * EYE, -32))) : 0
    if (Math.abs(to - box.scrollTop) > 1) box.scrollTo({ top: to, behavior: still() ? 'instant' : behavior })
  }, [])
  const first = useRef(true)
  // (Another song: a hand that was in the one before does not hold this one.)
  const song = lines.map(({ text }) => text).join('\n')
  // (One more line at its end, as in a talk that is written down while it is held, is the same one.)
  const before = useRef(song)
  useLayoutEffect(() => {
    if (!song.startsWith(before.current)) {
      free.current = 0
      const box = list.current && !timed && scrollerOf(list.current)
      if (box) box.scrollTop = 0
    }
    before.current = song
  }, [song, timed])
  useLayoutEffect(() => {
    if (!timed) return
    follow(first.current ? 'instant' : 'smooth')
    first.current = false
  }, [begun, timed, follow, song])
  // (Another width, other words: it stands where it stood.)
  useEffect(() => {
    if (!list.current || !timed) return
    const watch = new ResizeObserver(() => follow('instant'))
    watch.observe(list.current)
    // (Lower or higher, too.)
    const box = scrollerOf(list.current)
    if (box) watch.observe(box)
    return () => {
      watch.disconnect()
      clearTimeout(timer.current)
    }
  }, [timed, follow])
  const byHand = () => {
    if (!timed) return
    free.current = performance.now() + HANDS_OFF
    clearTimeout(timer.current)
    timer.current = window.setTimeout(() => follow('smooth'), HANDS_OFF + 20)
  }

  // (The bar may be held for as long as one likes.)
  const holdBar = () => {
    if (!timed) return
    clearTimeout(timer.current)
    free.current = Infinity
    const over = new AbortController()
    const done = () => {
      over.abort()
      if (list.current && free.current === Infinity) byHand()
    }
    for (const end of ['pointerup', 'pointercancel']) addEventListener(end, done, { signal: over.signal })
  }

  // ── A press ──
  const latest = useRef({ lines, media, onValueChange })
  latest.current = { lines, media, onValueChange }
  const press = useCallback(
    (index: number) => {
      const { lines, media, onValueChange } = latest.current
      const time = lines[index]?.time
      if (time === undefined) return
      free.current = 0
      const el = media?.current
      if (el) {
        el.currentTime = time
        setClock(time)
      }
      onValueChange?.(time)
      follow('smooth')
    },
    [setClock, follow],
  )

  // One tab stop: the line that has the focus, or the one that is sung.
  const [held, setHeld] = useState<number | null>(null)
  const can = (index: number) => goes && lines[index]?.time !== undefined
  const at = lines.findIndex(({ time }) => time !== undefined && time === begun)
  const stop = held !== null && can(held) ? held : at >= 0 ? at : lines.findIndex(({ time }) => time !== undefined)
  const onKeyDown = (event: KeyboardEvent<HTMLUListElement>) => {
    const { key } = event
    if (event.ctrlKey || event.metaKey || event.altKey || !['ArrowUp', 'ArrowDown', 'Home', 'End'].includes(key)) return
    const all = [...event.currentTarget.querySelectorAll<HTMLElement>('button')]
    const from = all.indexOf(event.target as HTMLElement)
    if (from < 0) return
    event.preventDefault()
    byHand()
    all[key === 'Home' ? 0 : key === 'End' ? all.length - 1 : Math.min(all.length - 1, Math.max(0, from + (key === 'ArrowDown' ? 1 : -1)))]?.focus()
  }

  const s = SIZES[size]
  const look = `not-prose flex min-w-0 flex-col ${noWider(className)} ${ownWidth(className) ? '' : 'w-full'} ${ownHeight(className) || /(^|\s)!?max-h-/.test(className) ? '' : 'h-80'}`
  const text = (
    <GlassScrollArea aria-label={label} className={`min-h-0 flex-1 ${variant === 'panel' ? 'rounded-[inherit]' : ''}`} contentClassName={variant === 'panel' ? s.room : ''}>
      <ul
        ref={list}
        role="list"
        onKeyDown={onKeyDown}
        onFocus={(event) => setHeld(Number(event.target.closest<HTMLElement>('[data-line]')?.dataset.line))}
        onBlur={(event) => !event.currentTarget.contains(event.relatedTarget) && setHeld(null)}
      >
        {lines.map((line, i) => {
          const sung = line.time !== undefined && line.time === begun
          return <Line key={i} line={line} index={i} goes={can(i)} lit={sung || !timed} sung={sung} dots={sung && !line.text ? Math.min(3, 1 + Math.floor(share * 3)) : 3} stop={i === stop} size={size} pauseLabel={pauseLabel} onPress={press} />
        })}
      </ul>
    </GlassScrollArea>
  )
  const hands = { onKeyDown: ({ key }: KeyboardEvent) => /^(Page|Arrow|Home|End| )/.test(key) && byHand(), onWheel: byHand, onTouchMove: byHand, onPointerDown: (event: { target: EventTarget }) => !list.current?.contains(event.target as Node) && holdBar() }
  if (variant === 'bare')
    return (
      <div {...rest} className={`${look} ${/(^|\s)!?text-/.test(className) ? '' : INK} ${className}`}>
        <div {...hands} className="flex min-h-0 flex-1 flex-col">
          {text}
        </div>
      </div>
    )
  return (
    <GlassPanel {...rest} className={`${look} ${/(^|\s)!?rounded-/.test(className) ? '' : 'rounded-[28px]'} ${className}`}>
      <div {...hands} className="flex min-h-0 flex-1 flex-col rounded-[inherit]">
        {text}
      </div>
    </GlassPanel>
  )
}

/** The box that scrolls it. */
function scrollerOf(el: HTMLElement) {
  let box = el.parentElement
  while (box && !/auto|scroll/.test(getComputedStyle(box).overflowY)) box = box.parentElement
  return box
}

export default GlassLyrics

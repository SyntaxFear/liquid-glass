'use client'

// GlassAudioPlayer — a voice note or a song: a button, and the sound itself drawn as a row of bars that is
// moved along by a drop of glass.
//
//   ( ▶ )  ı|ı||●|ıı||ı||ıı   0:12  1×
//
//   <GlassAudioPlayer src="/note.m4a" label="Voice note from Amara" />                   // compact: a chat, a list
//   <GlassAudioPlayer variant="card" src="/tram.mp3" title="Night Tram" artist="Loma & Co" cover={<img src="/tram.jpg" alt="" />} onNext={next} />
//
// Press anywhere on the bars, or drag along them: the drop swells into a lens over them and says where it
// is; the sound goes there once it is let go. What has been played is in the accent colour.
// The bars are read from the file itself once it is in sight, which fetches all of it. Where it is long, or
// comes from an address that does not allow that (CORS), give them: `peaks`, numbers from 0 to 1, as many as
// you like. Until there are any they lie flat.
// On a page one player is heard at a time, a GlassVideoPlayer among them. A new `src` goes on playing if the
// one before it did, so a list of songs is `onNext`, `onPrevious` and `onEnded`.
// `tone="current"` is for a bubble with a colour of its own: the bars are in the colour of its text and the
// button is a soft fill of it.
// A voice note lies on a thin white plate, as a message does: there may be a hundred, and none has glass but
// its drop. A song lies on a GlassPanel. The buttons on both are GlassSoftButtons.
//
// It is a native <audio>, and every prop of one goes to it. UI SDK's Slider owns the keys and the ARIA of the
// bars; the drop is drawn by the renderer of RangeSlider (`controls/`). Needs @ui-sdk/core and
// @ui-sdk/react. Under reduced motion the drop is where it is put, at once. Without WebGL2 the drop is a plain dot, and the panel a frosted one.
// COPY VERBATIM. MIT, see LICENSE.

import { Slider, SliderThumb, SliderTrack } from '@ui-sdk/react/slider'
import { useEffect, useImperativeHandle, useLayoutEffect, useRef, useState, type ComponentProps, type KeyboardEvent, type PointerEvent, type ReactNode, type RefObject } from 'react'

import { roundRect } from './controls/glass/draw'
import { PRESS, pressedLens, saturate, sliderOptics, stepSpring, type Spring } from './controls/glass/physics'
import { ControlCanvas, useGlassCanvas } from './controls/glass/useGlassCanvas'
import { useElementSize } from './controls/shared'
import { getGlassEngine, surfaceColorOf } from './engine'
import { play, setRate, useGlassClock, useGlassMedia, useGlassMediaTime } from './glass-media'
import { GlassPanel } from './glass-panel'
import { Glyph, INK, PLATE, QUIET_ON_GLASS, TONE, across, ownWidth, type GlassTone, noWider, mostly, onlyMost } from './glass-parts'
import { GlassSoftButton } from './glass-soft-button'
import { GlassSpinner } from './glass-spinner'

/** The words of the player: what its buttons are called, and what it says when the file does not come. */
export type GlassAudioPlayerLabels = {
  play: string
  pause: string
  /** The bars. */
  timeline: string
  speed: string
  previous: string
  next: string
  error: string
}

const LABELS: GlassAudioPlayerLabels = { play: 'Play', pause: 'Pause', timeline: 'Timeline', speed: 'Speed', previous: 'Previous', next: 'Next', error: 'Cannot be played' }

export type GlassAudioPlayerProps = {
  /** `compact`: one row, for a voice note in a chat or a list. `card`: a song, with its cover and its name. Default `compact`. */
  variant?: 'compact' | 'card'
  /** The address of the file. For more than one kind of file leave it out, and give `<source>` elements. */
  src?: string
  /** The audio's own `<source>` elements. */
  children?: ReactNode
  /** What a screen reader calls it. Default: `title`, where that is plain text. */
  label?: string
  /** `card`: the name of it. */
  title?: ReactNode
  /** `card`: whose it is, or what it is from. */
  artist?: ReactNode
  /** `card`: a picture, cut to a square. */
  cover?: ReactNode
  /** `card`: shows the button for the one before. Later than three seconds in, it goes back to the beginning first. */
  onPrevious?: () => void
  /** `card`: shows the button for the next one. */
  onNext?: () => void
  /** How loud it is along the way, from 0 to 1, evenly spaced, as many as you like. Default: read from the file. */
  peaks?: number[]
  /** How long it is (seconds), shown before the file says so itself. */
  duration?: number
  /** What the button of the speed goes round; an empty list takes it out. Default 1, 1.5 and 2. */
  speeds?: number[]
  /** Colour of what has been played, and of the button. `current`: that of the text, on a ground of your own colour. Default `blue`. */
  tone?: GlassTone | 'current'
  /** Its words, in the page's language; the ones you leave out are English. */
  labels?: Partial<GlassAudioPlayerLabels>
  /** The language the times are written in. Default: the page's. */
  locale?: string
  /** On the whole of it: its width, its corners, and a ground (`bg-*`) and a text colour of your own. */
  className?: string
} & Omit<ComponentProps<'audio'>, 'children' | 'className' | 'controls' | 'title' | 'src'>

// ── The numbers ─────────────────────────────────────────────────────────────

/** The bars and the space between two of them (px), and the least one is tall. */
const BAR = { width: 3, gap: 2, least: 3 }
/** How strong the bars are that have not been played (× the colour of the text). */
const AHEAD = 0.4
/** Each kind in px: the bars' height, and the drop at rest. Held, it stands `over` them on each side and is `wide` (× its height). */
const SIZES = { compact: { tall: 32, drop: 12 }, card: { tall: 48, drop: 14 } }
const HELD = { over: 5, wide: 0.72 }
/** Room round them in the canvas, for the lens and its shadow (px). */
const ROOM = { x: 26, top: 14, bottom: 26 }
/** The renderer's design units: the held drop is this tall. */
const UNITS = 120
/** How it goes after the hand (RangeSlider's), and how the bars rise once the file has been read. */
const FOLLOW = 30
const RISE = 7
/** An arrow goes so many seconds, Page Up and Shift with an arrow so many: short files, and those over a minute. */
const STEPS = [
  [1, 5],
  [5, 30],
] as const
/** Previous goes back to the beginning from here on (seconds). */
const AGAIN = 3
/** A new file that comes this soon after the end of the last (ms) is the next of a list. */
const LISTED = 500

// ── The bars, out of the file ───────────────────────────────────────────────

/** How many are kept of a file, and the longest that is read (seconds): decoded, a long one fills the memory of a phone. */
const READ = { count: 240, longest: 1200 }
/** Files that have been read already. */
const known = new Map<string, number[]>()

async function readPeaks(url: string, signal: AbortSignal) {
  const file = await (await fetch(url, { signal })).arrayBuffer()
  // (An offline context: nothing is played, and no press is needed first. At a low rate: the bars need no more.)
  const sound = await new OfflineAudioContext(1, 1, 8000).decodeAudioData(file)
  const data = sound.getChannelData(0)
  const size = data.length / READ.count
  const loud = Array.from({ length: READ.count }, (_, i) => {
    let most = 0
    // (The last share may end a hair past the last sample, by rounding: what is not there is silence.)
    for (let at = Math.floor(i * size); at < (i + 1) * size; at++) most = Math.max(most, Math.abs(data[at] || 0))
    return most
  })
  const top = Math.max(...loud, 1e-4)
  return loud.map((one) => one / top)
}

/** The bars of the file the element has chosen, once it is known and `on` the screen. */
function usePeaks(audio: RefObject<HTMLAudioElement | null>, box: RefObject<HTMLElement | null>, given: number[] | undefined, duration: number) {
  const [read, setRead] = useState<{ url: string; peaks: number[] } | null>(null)
  const wanted = !given && duration > 0 && duration <= READ.longest
  const url = wanted ? (audio.current?.currentSrc ?? '') : ''
  useEffect(() => {
    if (!url || !box.current) return
    const page = new AbortController()
    const watch = new IntersectionObserver(
      (entries) => {
        const entry = entries[entries.length - 1]
        if (!entry.isIntersecting) return
        watch.disconnect()
        const had = known.get(url)
        if (had) return setRead({ url, peaks: had })
        readPeaks(url, page.signal).then(
          (peaks) => {
            if (known.size > 100) known.clear()
            known.set(url, peaks)
            if (!page.signal.aborted) setRead({ url, peaks })
          },
          // (Not allowed to be read, or not to be decoded: it plays all the same, along a flat line.)
          () => {},
        )
      },
      { rootMargin: '200px' },
    )
    watch.observe(box.current)
    return () => {
      page.abort()
      watch.disconnect()
    }
  }, [url, box])
  return given ?? (read?.url === url ? read.peaks : undefined)
}

/** `count` bars out of as many peaks as there are: the loudest of those each one stands for. */
const spread = (peaks: number[], count: number) =>
  Array.from({ length: count }, (_, i) => {
    const from = Math.floor((i / count) * peaks.length)
    const to = Math.max(from + 1, Math.ceil(((i + 1) / count) * peaks.length))
    let most = 0
    for (let at = from; at < to; at++) most = Math.max(most, peaks[at] || 0)
    return saturate(most)
  })

/** Any CSS colour as the renderer takes it. */
const hexOf = (css: string) => {
  const rgb = getGlassEngine()?.resolveColor(css) ?? [0, 0.53, 1]
  return `#${rgb.slice(0, 3).map((part) => Math.round(part * 255).toString(16).padStart(2, '0')).join('')}`
}

type WaveProps = {
  /** Where the drop is, 0 to 1. */
  part: number
  held: boolean
  peaks?: number[]
  size: keyof typeof SIZES
  tone: GlassTone | 'current'
}

/** The bars and the drop on them, across all of the element they lie in. */
function Wave({ part, held, peaks, size, tone }: WaveProps) {
  const { tall, drop } = SIZES[size]
  const [box, { width }] = useElementSize<HTMLSpanElement>()
  const ink = useRef<HTMLSpanElement>(null)
  const sim = useRef({ at: { x: part, v: 0 } as Spring, press: { x: 0, v: 0 } as Spring, rise: { x: 0, v: 0 } as Spring })
  const count = Math.max(0, Math.floor((width + BAR.gap) / (BAR.width + BAR.gap)))
  const bars = peaks?.length ? spread(peaks, count) : undefined
  // (The last bar ends where the element does.)
  const pitch = count > 1 ? (width - BAR.width) / (count - 1) : 0
  const heightOf = (i: number, rise = 1) => Math.max(BAR.least, (bars?.[i] ?? 0) * tall * rise)

  const lensTall = tall + 2 * HELD.over
  const unit = lensTall / UNITS
  const canvas = { width: width + 2 * ROOM.x, height: tall + ROOM.top + ROOM.bottom }
  const placeOf = (at: number) => drop / 2 + saturate(at) * Math.max(0, width - drop)

  const { canvasRef, invalidate, failed } = useGlassCanvas({
    ...canvas,
    unit,
    cursorLight: true,
    step(dt, reduced) {
      const s = sim.current
      if (reduced) {
        s.at = { x: part, v: 0 }
        s.press = { x: held ? 1 : 0, v: 0 }
        s.rise = { x: bars ? 1 : 0, v: 0 }
        return false
      }
      const moves = [stepSpring(s.at, part, FOLLOW, 1, dt), stepSpring(s.press, held ? 1 : 0, PRESS.omega, PRESS.zeta, dt), stepSpring(s.rise, bars ? 1 : 0, RISE, 1, dt)]
      return moves.includes(true)
    },
    draw(bg) {
      const s = sim.current
      const x = ROOM.x + placeOf(s.at.x)
      const y = ROOM.top + tall / 2
      const text = box.current ? getComputedStyle(box.current).color : ''
      const own = tone !== 'current' && ink.current ? getComputedStyle(ink.current).backgroundColor : text
      const row = (from: number, to: number, colour: string, alpha: number) => {
        bg.save()
        bg.beginPath()
        bg.rect(from, 0, to - from, canvas.height)
        bg.clip()
        bg.globalAlpha = alpha
        bg.fillStyle = colour
        for (let i = 0; i < count; i++) {
          const high = heightOf(i, s.rise.x)
          roundRect(bg, ROOM.x + i * pitch, y - high / 2, BAR.width, high, BAR.width / 2)
          bg.fill()
        }
        bg.restore()
      }
      // (From one end to the other, not from the middle of the drop: at the beginning nothing has been played.)
      const until = ROOM.x + saturate(s.at.x) * width
      row(until, canvas.width, text, AHEAD)
      row(0, until, own, 1)
      const lens = pressedLens(s.press.x, { w: drop / unit, h: drop / unit }, { w: UNITS * HELD.wide, h: UNITS }, 1, { ...sliderOptics, cornerRadius: UNITS, magnification: 0.18, bevelWidth: 46 })
      const speed = Math.min(0.12, Math.abs(s.at.v) * width * 2e-4)
      const colour = hexOf(own)
      return { ...lens, x: x / unit, y: y / unit, stretchX: 1 + speed, stretchY: 1 - speed * 0.45, shiftX: 0, frostCenter: colour, frostEdge: colour }
    },
  })

  // The glass around it finds out only once it draws whether it is light or dark, and may change its mind: so do the bars, which take the colour of the words.
  useEffect(() => {
    const host = box.current?.closest('[data-glass-host]')
    if (!host) return
    const watch = new MutationObserver(invalidate)
    watch.observe(host, { attributeFilter: ['data-glass-tone'] })
    return () => watch.disconnect()
  }, [box, invalidate])

  // What the lens stands on: the ground of the player, or the page's.
  useLayoutEffect(() => {
    if (held) canvasRef.current?.style.setProperty('--glass-surface', hexOf(surfaceColorOf(box.current)))
  }, [held, box, canvasRef])

  const solid = tone === 'current' ? 'bg-current' : TONE[tone].solid
  return (
    <span ref={box} aria-hidden className="pointer-events-none absolute inset-0">
      {/* (Only here to say what the tone is in the theme of its page.) */}
      {tone !== 'current' && <span ref={ink} className={`hidden ${TONE[tone].solid}`} />}
      <ControlCanvas ref={canvasRef} className="absolute max-w-none" style={{ left: -ROOM.x, top: -ROOM.top, ...canvas, visibility: failed ? 'hidden' : undefined }} />
      {/* Without WebGL2: the same bars and a dot in plain CSS. */}
      {failed && (
        <>
          {Array.from({ length: count }, (_, i) => (
            <span key={i} className={`absolute top-1/2 -translate-y-1/2 rounded-full ${i * pitch + BAR.width / 2 > part * width ? 'bg-current opacity-40' : solid}`} style={{ left: i * pitch, width: BAR.width, height: heightOf(i) }} />
          ))}
          <span className={`absolute top-1/2 -translate-1/2 rounded-full ${solid}`} style={{ left: placeOf(part), width: drop, height: drop }} />
        </>
      )}
    </span>
  )
}

/** One tap goes on to the next speed. `dark`: on a ground of its own colour a lighter fill would take from its words. */
function Speed({ speeds, rate, label, dark, say, onRate }: { speeds: number[]; rate: number; label: string; dark: boolean; say: (rate: number) => string; onRate: (rate: number) => void }) {
  if (!speeds.length) return null
  const next = speeds[(speeds.indexOf(rate) + 1) % speeds.length]
  return (
    // Black at 12% on a blue bubble: white at 10% would leave its white words at 3.8:1
    <GlassSoftButton size="sm" dir="ltr" aria-label={`${label}, ${say(rate)}`} onClick={() => onRate(next)} className={`min-w-[50px] tabular-nums ${dark ? 'bg-black/12! hover:bg-black/20!' : ''}`}>
      {say(rate)}
    </GlassSoftButton>
  )
}

const SKIP = 'M7 6.2v11.6L16 12zM17.5 6v12'

export function GlassAudioPlayer({
  variant = 'compact',
  src,
  children,
  label,
  title,
  artist,
  cover,
  onPrevious,
  onNext,
  peaks: given,
  duration: said = 0,
  speeds = [1, 1.5, 2],
  tone = 'blue',
  labels: ownLabels,
  locale,
  className = '',
  ref,
  ...rest
}: GlassAudioPlayerProps) {
  const audio = useRef<HTMLAudioElement>(null)
  useImperativeHandle(ref, () => audio.current!, [])
  const media = useGlassMedia(audio)
  const clock = useGlassClock(locale)
  const words = { ...LABELS, ...ownLabels }
  const duration = media.duration || said
  const pad = useRef<HTMLDivElement>(null)
  const peaks = usePeaks(audio, pad, given, media.duration)

  // A recording made in a browser does not say how long it is before it has been read to its end: it is sent there once, and back.
  useEffect(() => {
    const el = audio.current
    if (!el || !media.live || !el.currentSrc.startsWith('blob:')) return
    const back = () => (el.currentTime = 0)
    el.addEventListener('durationchange', back, { once: true })
    el.currentTime = 1e101
    return () => el.removeEventListener('durationchange', back)
  }, [media.live])

  // A new file goes on playing if the one before it did, or has just come to its end.
  const going = useRef({ src, playing: false, ended: -Infinity })
  useLayoutEffect(() => {
    const was = going.current
    if (was.src === src) return void (was.playing = media.playing)
    was.src = src
    if (was.playing || performance.now() - was.ended < LISTED) play(audio.current)
  }, [src, media.playing])
  useEffect(() => {
    if (media.ended) going.current.ended = performance.now()
  }, [media.ended])

  // ── The hand ──
  // The sound plays on under it, and goes to where it is let go.
  const [hand, setHand] = useState<number | null>(null)
  const drag = useRef<number | null>(null)
  // (Another song, or one that does not come: what was under the hand is gone.)
  useEffect(() => {
    drag.current = null
    setHand(null)
  }, [src, media.failed])
  const grain = useRef(0)
  grain.current = duration / 1000
  const [time, setTime] = useGlassMediaTime(audio, grain)
  const shown = Math.min(duration, hand ?? time)
  const goTo = (to: number) => {
    const el = audio.current
    if (!el || !duration) return
    const next = Math.min(duration, Math.max(0, to))
    el.currentTime = next
    setTime(next)
  }
  const under = (event: PointerEvent<HTMLDivElement>) => {
    const { left, width } = event.currentTarget.getBoundingClientRect()
    const { drop } = SIZES[variant]
    return saturate((event.clientX - left - drop / 2) / Math.max(1, width - drop)) * duration
  }
  const letGo = (event: PointerEvent<HTMLDivElement>) => {
    if (drag.current !== event.pointerId) return
    drag.current = null
    setHand(null)
    // (A touch the page took for a scroll leaves it where it was.)
    if (event.type === 'pointerup') goTo(under(event))
  }

  const toggle = () => {
    const el = audio.current
    if (el?.paused) play(el)
    else el?.pause()
  }
  // (k from every control, as in GlassVideoPlayer; the space bar on a button is that button's.)
  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.altKey || event.repeat || (event.key === ' ' ? event.target instanceof HTMLButtonElement : event.key.toLowerCase() !== 'k')) return
    event.preventDefault()
    toggle()
  }

  const card = variant === 'card'
  const { tall } = SIZES[variant]
  const [step, large] = STEPS[duration > 60 ? 1 : 0]
  const has = (what: string) => new RegExp(`(^|\\s)!?(${what})-`).test(className)
  const name = label ?? (typeof title === 'string' ? title : undefined)
  const dead = media.failed

  const button = (
    // (`bare` brings no colour of its own to argue with the tone's.)
    <GlassSoftButton
      size={card ? 'xl' : 'lg'}
      variant={tone === 'current' ? 'quiet' : 'bare'}
      iconOnly
      aria-label={media.playing ? words.pause : words.play}
      disabled={dead}
      onClick={toggle}
      className={`${tone === 'current' ? '' : `opacity-100! hover:brightness-95 disabled:opacity-40! dark:hover:brightness-110 ${TONE[tone].solid}`} ${card ? '[&_svg]:size-6!' : '[&_svg]:size-5!'}`}
    >
      {media.waiting ? <GlassSpinner key="waits" size={card ? 'md' : 'sm'} label="" /> : media.playing ? <Glyph key="pause" name="pause" /> : <Glyph key="play" name="play" className="translate-x-[4%]" />}
    </GlassSoftButton>
  )
  const bars = dead ? (
    <p role="alert" className="min-w-0 flex-1 truncate text-[13px] leading-5 font-medium">
      {words.error}
    </p>
  ) : (
    // (Time runs from the left in every language.)
    <Slider<number>
      dir="ltr"
      value={shown}
      onValueChange={(next, { reason }) => reason !== 'reset' && reason !== 'restore' && goTo(next)}
      min={0}
      max={Math.max(step, Math.ceil(duration / step) * step)}
      step={step}
      largeStep={large}
      format={clock.say}
      disabled={!duration}
      className="min-w-0 flex-1"
    >
      <SliderTrack
        data-drawer-no-drag=""
        data-carousel-no-drag=""
        ref={pad}
        onPointerDown={(event) => {
          if (event.button || drag.current !== null || !duration) return
          event.preventDefault()
          event.currentTarget.setPointerCapture(event.pointerId)
          // (The keys go on from here. A ring round it is for them alone.)
          event.currentTarget.dataset.byHand = ''
          event.currentTarget.querySelector('input')?.focus({ preventScroll: true })
          drag.current = event.pointerId
          setHand(under(event))
        }}
        onPointerMove={(event) => drag.current === event.pointerId && setHand(under(event))}
        onPointerUp={letGo}
        onPointerCancel={letGo}
        onLostPointerCapture={letGo}
        onKeyDown={(event) => delete event.currentTarget.dataset.byHand}
        onBlur={(event) => delete event.currentTarget.dataset.byHand}
        className="relative w-full cursor-pointer touch-pan-y rounded-[8px] select-none [-webkit-tap-highlight-color:transparent] data-[disabled]:cursor-default data-[disabled]:opacity-40 not-data-by-hand:has-[:focus-visible]:outline-2 not-data-by-hand:has-[:focus-visible]:outline-offset-4 not-data-by-hand:has-[:focus-visible]:outline-[#3291FF]"
        style={{ height: tall }}
      >
        <Wave part={duration ? shown / duration : 0} held={hand !== null} peaks={peaks} size={variant} tone={tone} />
        <SliderThumb aria-label={words.timeline} className="pointer-events-none size-px" />
      </SliderTrack>
    </Slider>
  )
  const speed = !dead && (
    <Speed speeds={speeds} rate={media.rate} dark={tone === 'current'} label={words.speed} say={clock.rate} onRate={(rate) => setRate(audio.current, rate)} />
  )
  const beside = (way: 'previous' | 'next', go?: () => void) =>
    go && (
      <GlassSoftButton size="lg" variant="bare" iconOnly aria-label={words[way]} onClick={go} className="[&_svg]:size-6!">
        <svg aria-hidden viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round" className={way === 'previous' ? '-scale-x-100' : ''}>
          <path d={SKIP} />
        </svg>
      </GlassSoftButton>
    )
  const width = ownWidth(className) ? across(className) : onlyMost(className) ? mostly(className, 'w-[min(20rem,100%)]') : 'w-80'
  const digits = 'shrink-0 text-[13px] leading-5 font-medium tabular-nums'
  const sound = (
    <audio ref={audio} src={src || undefined} preload="metadata" {...rest}>
      {children}
    </audio>
  )

  if (!card)
    return (
      <div
        role="group"
        aria-label={name}
        data-glass-audio=""
        onKeyDown={onKeyDown}
        className={`[:where(&)]:relative flex ${noWider(className)} min-w-0 items-center gap-3 py-2 ps-2 pe-3 ${width} ${has('rounded') ? '' : 'rounded-[28px]'} ${has('bg') ? '' : PLATE} ${has('text') ? '' : INK} [:where(&)]:text-start ${className}`}
      >
        {sound}
        {button}
        {bars}
        {/* (How long it is, until it is played. The bars say the time to a screen reader.) */}
        {!dead && (
          <span aria-hidden className={digits}>
            {clock.show(media.started || hand !== null ? shown : duration)}
          </span>
        )}
        {speed}
      </div>
    )
  // (On a ground of yours there is no glass: it would cover it.)
  const Body = has('bg') ? 'div' : GlassPanel
  return (
    <Body
      role="group"
      aria-label={name}
      data-glass-audio=""
      onKeyDown={onKeyDown}
      className={`[:where(&)]:relative flex ${noWider(className)} min-w-0 flex-col gap-4 p-4 ${width} ${has('rounded') ? '' : 'rounded-[28px]'} ${has('bg') && !has('text') ? INK : ''} [:where(&)]:text-start ${className}`}
    >
      {sound}
      {(cover || title || artist) && (
        <div className="flex items-center gap-3.5">
          {cover && <div className="size-16 shrink-0 overflow-hidden rounded-[12px] *:size-full *:object-cover">{cover}</div>}
          <div className="min-w-0 flex-1">
            {title && <p className="truncate text-[17px] leading-6 font-semibold">{title}</p>}
            {artist && <p className={`truncate text-sm leading-5 ${QUIET_ON_GLASS}`}>{artist}</p>}
          </div>
        </div>
      )}
      <div>
        <div className="flex h-12 items-center">{bars}</div>
        <div dir="ltr" className={`mt-1.5 grid grid-cols-[1fr_auto_1fr] items-center ${digits} ${dead ? 'invisible' : ''}`}>
          <span aria-hidden className={QUIET_ON_GLASS}>
            {clock.show(shown)}
          </span>
          {speed}
          <span aria-hidden className={`col-start-3 text-end ${QUIET_ON_GLASS}`}>
            {clock.show(duration)}
          </span>
        </div>
      </div>
      {/* (The controls of a player do not turn with the text.) */}
      <div dir="ltr" className="flex items-center justify-center gap-4">
        {beside('previous', onPrevious && (() => (shown > AGAIN ? goTo(0) : onPrevious())))}
        {button}
        {beside('next', onNext)}
      </div>
    </Body>
  )
}

export default GlassAudioPlayer

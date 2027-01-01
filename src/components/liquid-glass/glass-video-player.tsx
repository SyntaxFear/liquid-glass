'use client'

// GlassVideoPlayer — a video with its controls in one pill of glass that lies on the moving picture and
// bends it, and a lens in the middle that melts into the picture as it begins to play.
//
//   <GlassVideoPlayer src="/walk.mp4" poster="/walk.jpg" label="A walk along the pier" />
//
//   <GlassVideoPlayer poster="/walk.jpg" label="A walk along the pier">
//     <source src="/walk.webm" type="video/webm" />
//     <source src="/walk.mp4" type="video/mp4" />
//     <track kind="captions" srcLang="en" label="English" src="/walk.en.vtt" default />
//   </GlassVideoPlayer>
//
// It is a native <video>, and every prop of one goes to it (`loop`, `muted`, `preload`, `crossOrigin`,
// `onEnded`, `ref`). In the pill: play, the time, a timeline that says what is there already and what
// time is under the pointer, the sound, captions, the speed, picture in picture and the whole screen;
// where the player is narrow, what has no room moves into the menu. Captions are written by the player,
// so they step up when the pill comes. While it plays, the controls go after two and a half seconds in
// which nothing moves.
// From the keyboard, anywhere in the player: k or the space bar plays and pauses, ← and → go five
// seconds, j and l ten, ↑ and ↓ are the sound, m silence, c captions, f the whole screen. A finger brings the
// controls with a tap and goes ten seconds with a double tap on either side. On a page one player is heard
// at a time, a GlassAudioPlayer among them.
//
// The glass reads the frames of the video as they come. It can only do that with a file it is allowed to
// read: one from another address needs `crossOrigin="anonymous"` here and CORS there. Without that
// the controls keep their plain, frosted look. The timeline is RangeSlider, the menu GlassMenu; the rest of
// the behaviour is the kit's own. Needs UI SDK's packages, which those are built on. Under reduced motion things only
// fade. Without WebGL2 the pill is frosted. COPY VERBATIM. MIT, see LICENSE.

import { useShortcutHint } from '@ui-sdk/react/shortcuts'
import { TooltipTrigger } from '@ui-sdk/react/tooltip'
import { cloneElement, useCallback, useContext, useEffect, useImperativeHandle, useRef, useState, type ComponentProps, type KeyboardEvent, type MouseEvent, type PointerEvent, type ReactElement, type ReactNode, type RefObject } from 'react'

import { RangeSlider } from './controls/RangeSlider'
import { getGlassEngine, stepSpring, type Spring } from './engine'
import { GlassEmptyState } from './glass-empty-state'
import { GlassLayer } from './glass-layer'
import { play, setRate, useGlassClock, useGlassMedia, useGlassMediaTime, type GlassMediaState } from './glass-media'
import { FROST_PILL } from './glass-marker'
import { GlassMenu, GlassMenuCheckboxItem, GlassMenuContent, GlassMenuGroup, GlassMenuItem, GlassMenuLabel, GlassMenuRadioGroup, GlassMenuRadioItem, GlassMenuSeparator, GlassMenuTrigger } from './glass-menu'
import { zoomOf } from './controls/shared'
import { Glyph, fills } from './glass-parts'
import { GlassPopupAnchor, GlassPopupContext } from './glass-popup'
import { GlassSoftButton } from './glass-soft-button'
import { GlassSpinner } from './glass-spinner'
import { GlassStatusDot } from './glass-status-dot'
import { GlassTooltip, GlassTooltipContent, GlassTooltipShortcut, createTooltipController } from './glass-tooltip'

/** The words of the player: what its buttons are called, and what it says when something is wrong. */
export type GlassVideoPlayerLabels = {
  play: string
  pause: string
  replay: string
  /** The timeline. */
  timeline: string
  mute: string
  unmute: string
  volume: string
  captions: string
  /** In the menu, where there is more than one language: none of them. */
  captionsOff: string
  /** The button of the menu. */
  options: string
  speed: string
  pictureInPicture: string
  fullscreen: string
  exitFullscreen: string
  /** In place of the timeline, for a broadcast or a camera: what has no end. */
  live: string
  loading: string
  error: string
}

const LABELS: GlassVideoPlayerLabels = {
  play: 'Play',
  pause: 'Pause',
  replay: 'Play again',
  timeline: 'Timeline',
  mute: 'Mute',
  unmute: 'Unmute',
  volume: 'Volume',
  captions: 'Captions',
  captionsOff: 'Off',
  options: 'Options',
  speed: 'Speed',
  pictureInPicture: 'Picture in picture',
  fullscreen: 'Full screen',
  exitFullscreen: 'Exit full screen',
  live: 'Live',
  loading: 'Loading',
  error: 'This video cannot be played',
}

export type GlassVideoPlayerProps = {
  /** What the video shows, in a few words: its name for a screen reader. */
  label: string
  /** The address of the file. For more than one kind of file leave it out, and give `<source>` elements. */
  src?: string
  /** The picture that stands there until it plays. */
  poster?: string
  /** The video's own `<source>` and `<track>` elements. */
  children?: ReactNode
  /** The speeds in the menu; an empty list takes them out. Default 0.5, 1, 1.25, 1.5 and 2. */
  speeds?: number[]
  /** Colour of the timeline's filled part: a hex, rgb() or named colour, not a CSS variable. Default: the kit's blue. */
  color?: string
  /** Its words, in the page's language; the ones you leave out are English. */
  labels?: Partial<GlassVideoPlayerLabels>
  /** The language the times are written in. Default: the page's. */
  locale?: string
  /** On the whole of it: its shape (`aspect-video` by default), its width, its corners (`rounded-[32px]` by default). */
  className?: string
} & Omit<ComponentProps<'video'>, 'children' | 'className' | 'controls' | 'poster' | 'src'>

// ── The numbers ─────────────────────────────────────────────────────────────

/** The controls go after this long without a move (ms). */
const STILL = 2500
/** So many seconds for an arrow, for j and l and for a double tap; and so much sound for ↑ and ↓. */
const STEP = { arrow: 5, letter: 10, sound: 0.05 }
/** A second tap this soon (ms) makes a double one; what it says stays so long after the last. */
const TAP = 280
const SAID = 700
/**
 * The lens in the middle. At rest it is a dome: how far it bends at the rim, how much it magnifies, and how
 * dark it is, so that a white mark reads on a white picture (3:1). As it melts all of that runs out while it
 * widens, until what is left is the picture itself; it comes back a little slower than it goes.
 */
const LENS = { bend: 1.1, zoom: 1.22, tint: 0.42, wide: 0.45, out: { omega: 15, zeta: 1 }, in: { omega: 12, zeta: 0.8 } }

/** The pill is clear glass, as dark as white words of 13 px need it over a white picture (4.7:1). */
const PILL = { color: '#0000008c' }

const ROOT = '[data-glass-video]'
const STAGE = '[data-video-stage]'

// ── The pill's parts ────────────────────────────────────────────────────────

const ICONS = {
  volume: 'M11 5.5 7 9H4a.8.8 0 0 0-.8.8v4.4A.8.8 0 0 0 4 15h3l4 3.5zM15 9.3a4 4 0 0 1 0 5.4M17.7 6.7a7.6 7.6 0 0 1 0 10.6',
  quiet: 'M11 5.5 7 9H4a.8.8 0 0 0-.8.8v4.4A.8.8 0 0 0 4 15h3l4 3.5zM15 9.3a4 4 0 0 1 0 5.4',
  muted: 'M11 5.5 7 9H4a.8.8 0 0 0-.8.8v4.4A.8.8 0 0 0 4 15h3l4 3.5zM15.5 9.7l4.6 4.6M20.1 9.7l-4.6 4.6',
  captions: 'M5.5 5h13a2.5 2.5 0 0 1 2.5 2.5v9a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 16.5v-9A2.5 2.5 0 0 1 5.5 5M10.5 10.5a2 2 0 1 0 0 3M17 10.5a2 2 0 1 0 0 3',
  pip: 'M20.5 10V7.5A2.5 2.5 0 0 0 18 5H6a2.5 2.5 0 0 0-2.5 2.5v8A2.5 2.5 0 0 0 6 18h3.5M14 13.5h5.5a1 1 0 0 1 1 1V18a1 1 0 0 1-1 1H14a1 1 0 0 1-1-1v-3.5a1 1 0 0 1 1-1',
  fullscreen: 'M4.5 9V6.5a2 2 0 0 1 2-2H9M15 4.5h2.5a2 2 0 0 1 2 2V9M19.5 15v2.5a2 2 0 0 1-2 2H15M9 19.5H6.5a2 2 0 0 1-2-2V15',
  exit: 'M9 4.5V7a2 2 0 0 1-2 2H4.5M19.5 9H17a2 2 0 0 1-2-2V4.5M15 19.5V17a2 2 0 0 1 2-2h2.5M4.5 15H7a2 2 0 0 1 2 2v2.5',
} as const

const Mark = ({ name }: { name: keyof typeof ICONS }) => (
  <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round" className="size-5!">
    <path d={ICONS[name]} />
  </svg>
)

/** What a control in the pill has besides GlassSoftButton's own: it is as tall as the pill for a finger, and one that is on, or has its menu open, says so by a fill. */
const CONTROL = 'after:absolute after:-inset-x-0.5 after:-inset-y-1 aria-pressed:bg-current/15 aria-pressed:opacity-100 data-[open]:bg-current/15 data-[open]:opacity-100'
/** The speed is a word and not a mark: it never steps back (4.5:1), so the pointer is answered by a fill, as in a row. */
const WORD = 'w-auto! min-w-10 px-1! opacity-100! tabular-nums hover:bg-current/10'

type Tips = ReturnType<typeof createTooltipController>
type Hint = { label: string; shortcut?: string }
/** One tooltip for all the controls, as Toolbar has it: it says the name and the key of the one that was reached last. */
function Tip({ controller }: { controller: Tips }) {
  const [hint, setHint] = useState<Hint | null>(null)
  return (
    <GlassTooltip controller={controller} type="description" onPayloadChange={(next) => setHint(next as Hint)}>
      <GlassTooltipContent sideOffset={12}>
        {hint?.label}
        {hint?.shortcut && <GlassTooltipShortcut shortcut={hint.shortcut} />}
      </GlassTooltipContent>
    </GlassTooltip>
  )
}

/** A control with its name and its key in the tooltip. */
function Named({ tips, label, shortcut, children }: Hint & { tips: Tips; children: ReactElement<ComponentProps<'button'>> }) {
  // (Any key will do where there is none: it is not written then.)
  const keys = useShortcutHint(shortcut || 'escape')
  return (
    <TooltipTrigger
      {...children.props}
      controller={tips}
      payload={{ label, shortcut }}
      aria-keyshortcuts={shortcut ? keys.ariaKeyshortcuts : undefined}
      // (It has its name already: a screen reader is not told it twice.)
      render={({ 'aria-describedby': _, ...props }: ComponentProps<'button'>) => cloneElement(children, props)}
    />
  )
}

function Control({ tips, label, shortcut, className = '', ...rest }: Hint & { tips: Tips } & ComponentProps<'button'>) {
  return (
    <Named tips={tips} label={label} shortcut={shortcut}>
      <GlassSoftButton size="lg" variant="bare" iconOnly aria-label={label} className={`${CONTROL} ${className}`} {...rest} />
    </Named>
  )
}

/** Where the menu grows out of. */
function Anchor() {
  const popup = useContext(GlassPopupContext)
  return (
    <span aria-hidden className="pointer-events-none absolute inset-0">
      {popup && <GlassPopupAnchor popup={popup} bare />}
    </span>
  )
}

type TimelineProps = {
  video: RefObject<HTMLVideoElement | null>
  media: GlassMediaState
  clock: ReturnType<typeof useGlassClock>
  label: string
  color?: string
  /** A hand is on it: the video waits until it has gone, and goes on if it was playing. */
  onHold: (held: boolean) => void
}

/** The time, the line it moves along, and how long it all is. It alone renders as the video goes on. */
function Timeline({ video, media, clock, label, color, onHold }: TimelineProps) {
  const { duration, buffered } = media
  const held = useRef(false)
  const finger = useRef(-1)
  const grain = useRef(0)
  // (Half a px on a line of 500.)
  grain.current = duration / 1000
  const [time, setTime] = useGlassMediaTime(video, grain, held)
  const wanted = useRef<number | null>(null)
  const [under, setUnder] = useState<{ x: number; time: number } | null>(null)

  // A drag asks for many places: the next one is asked for once the last one is there to be seen.
  const seek = (to: number) => {
    const el = video.current
    if (!el) return
    setTime(to)
    if (el.seeking && held.current) wanted.current = to
    else el.currentTime = to
  }
  useEffect(() => {
    const el = video.current
    const next = () => {
      const to = wanted.current
      wanted.current = null
      if (el && to !== null) el.currentTime = to
    }
    el?.addEventListener('seeked', next)
    return () => el?.removeEventListener('seeked', next)
  }, [video])

  const point = (event: PointerEvent<HTMLDivElement>) => {
    const { left, width } = event.currentTarget.getBoundingClientRect()
    if (!duration || (event.pointerType !== 'mouse' && !held.current)) return
    const x = Math.min(width, Math.max(0, event.clientX - left))
    setUnder({ x: x / zoomOf(event.currentTarget), time: (x / width) * duration })
  }
  const release = () => {
    if (!held.current) return
    held.current = false
    const to = wanted.current
    wanted.current = null
    if (to !== null && video.current) video.current.currentTime = to
    onHold(false)
  }
  // (Another finger that comes or goes is none of its business.)
  const letGo = (event: PointerEvent<HTMLDivElement>) => event.pointerId === finger.current && release()
  // (Taken away under the hand, it lets go.)
  const latest = useRef(release)
  latest.current = release
  useEffect(() => () => latest.current(), [])
  return (
    <>
      <span className="shrink-0 ps-1.5 text-[13px] leading-5 font-medium tabular-nums">{clock.show(time)}</span>
      <div
        data-video-timeline=""
        className="relative mx-2 min-w-0 flex-1 *:max-w-none"
        onPointerDownCapture={(event) => {
          if (event.button || !duration || held.current) return
          held.current = true
          finger.current = event.pointerId
          onHold(true)
        }}
        onPointerMove={point}
        onPointerLeave={() => !held.current && setUnder(null)}
        onPointerUp={(event) => {
          letGo(event)
          if (event.pointerType !== 'mouse' && !held.current) setUnder(null)
        }}
        onPointerCancel={letGo}
        onLostPointerCapture={letGo}
      >
        <RangeSlider
          label=""
          ariaLabel={label}
          showValue={false}
          size="sm"
          theme="dark"
          color={color}
          trackColor="rgb(255 255 255 / 0.24)"
          min={0}
          max={duration || 1}
          step={0.01}
          value={Math.min(time, duration)}
          buffered={buffered}
          format={clock.say}
          disabled={!duration}
          onChange={seek}
        />
        {under && (
          <span
            aria-hidden
            data-video-preview=""
            className={`pointer-events-none absolute bottom-full left-0 mb-4 flex h-7 items-center px-2.5 text-[13px] font-medium tabular-nums transition-opacity duration-150 starting:opacity-0 ${FROST_PILL}`}
            style={{ translate: `calc(${under.x}px - 50%)` }}
          >
            {clock.show(under.time)}
          </span>
        )}
      </div>
      <span className="hidden shrink-0 pe-1.5 text-[13px] leading-5 font-medium tabular-nums opacity-70 @min-[480px]:block">{clock.show(duration)}</span>
    </>
  )
}

/** The lens in the middle: glass that lies on the picture while it waits, and runs out into it as it plays. */
function PlayLens({ out, disabled, children }: { out: boolean; disabled: boolean; children: ReactNode }) {
  // How far it has melted: 0 a lens, 1 nothing at all.
  const [melt, setMelt] = useState(out ? 1 : 0)
  const spring = useRef<Spring>({ x: melt, v: 0 })
  const [still, setStill] = useState(false)
  useEffect(() => {
    const engine = getGlassEngine()
    const goal = out ? 1 : 0
    const s = spring.current
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
    setStill(calm || !engine)
    if (s.x === goal) return
    const step = (dt: number) => {
      const moving = stepSpring(s, goal, out ? LENS.out : LENS.in, Math.min(dt, 1 / 30))
      // (Its last hundredths are not to be seen.)
      if (!moving || (out && s.x > 0.985)) Object.assign(s, { x: goal, v: 0 })
      setMelt(s.x)
      return s.x !== goal
    }
    if (engine) return engine.drive(step)
    Object.assign(s, { x: goal, v: 0 })
    setMelt(goal)
  }, [out])
  if (melt === 1) return null
  const left = 1 - melt
  const shape = still ? 1 : left
  return (
    <span
      data-glass-host=""
      className="absolute! top-[calc(50%-1.25rem)] left-1/2 grid size-16 -translate-1/2 place-items-center rounded-full border border-white/20 bg-black/45 text-white backdrop-blur-md @min-[480px]:top-1/2 @min-[480px]:size-20"
      style={{ opacity: Math.min(1, left * 1.6), scale: 1 + (1 - shape) * LENS.wide }}
    >
      <GlassLayer
        backdrop={ROOT}
        trigger={STAGE}
        pull={false}
        disabled={disabled}
        tint={LENS.tint * shape}
        optics={{ tintColor: '#000000', bendMode: 'bezel', bendDepth: 1, refraction: LENS.bend * shape, zoom: 1 + (LENS.zoom - 1) * shape, rimShine: shape, dispersion: 0.5 * shape, light: shape, shadow: shape }}
      />
      <span style={{ opacity: Math.max(0, 1 - melt * 2.4) }}>{children}</span>
    </span>
  )
}

/** The words that are being said, over the picture. The player writes them, so that they can step up over its pill, and over the time that stands on that. */
function Captions({ track, up }: { track?: TextTrack; up: boolean }) {
  const box = useRef<HTMLParagraphElement>(null)
  useEffect(() => {
    if (!track) return
    const write = () => {
      const lines = Array.from(track.activeCues ?? [], (cue) => {
        const line = document.createElement('span')
        // A line of subtitles has a ground that breaks with it, as every player's; a pill or a frost cannot be broken over lines.
        line.className = 'box-decoration-clone rounded-md bg-black/75 px-2 py-0.5'
        line.append((cue as VTTCue).getCueAsHTML())
        return line
      })
      box.current?.replaceChildren(...lines.flatMap((line, i) => (i ? [document.createElement('br'), line] : [line])))
    }
    write()
    track.addEventListener('cuechange', write)
    return () => {
      track.removeEventListener('cuechange', write)
      box.current?.replaceChildren()
    }
  }, [track])
  return (
    <p
      ref={box}
      lang={track?.language || undefined}
      className={`pointer-events-none absolute inset-x-0 bottom-3 px-6 text-center text-[clamp(13px,3cqi,30px)] leading-[1.55] font-medium text-pretty whitespace-pre-line transition-[translate] duration-[250ms] ease-[cubic-bezier(0.2,0.8,0.2,1)] motion-reduce:transition-none ${up ? '-translate-y-13 group-has-data-video-preview/video:-translate-y-22' : ''}`}
    />
  )
}

/** The languages the captions are there in, and the one that is read. */
function useCaptions(video: RefObject<HTMLVideoElement | null>) {
  const [tracks, setTracks] = useState<TextTrack[]>([])
  const [chosen, setChosen] = useState<TextTrack>()
  const at = chosen ? tracks.indexOf(chosen) : -1
  /** The one `c` brings back. */
  const last = useRef<TextTrack>(undefined)
  /** Somebody has turned them off: no track that comes later turns them on. */
  const off = useRef(false)
  const choose = (next: number) => {
    off.current = next < 0
    setChosen(tracks[next])
  }
  useEffect(() => void (last.current = chosen ?? last.current), [chosen])
  useEffect(() => {
    const el = video.current
    if (!el) return
    const list = () => {
      const found = Array.from(el.textTracks).filter(({ kind }) => kind === 'captions' || kind === 'subtitles')
      setTracks(found)
      const first = Array.from(el.querySelectorAll('track')).find((one) => one.default)?.track
      // (The next video's, in the language of this one's.)
      setChosen((was) => (off.current || (was && found.includes(was)) ? was : (found.find(({ language }) => language === was?.language) ?? found.find((one) => one === first))))
    }
    list()
    el.textTracks.addEventListener('addtrack', list)
    el.textTracks.addEventListener('removetrack', list)
    return () => {
      el.textTracks.removeEventListener('addtrack', list)
      el.textTracks.removeEventListener('removetrack', list)
    }
  }, [video])
  useEffect(() => {
    const el = video.current
    if (!el) return
    // (`hidden` is read and not drawn by the browser. A phone that plays full screen in a player of its own draws them.)
    let theirs = false
    const set = () => tracks.forEach((track, i) => {
      const mode = i !== at ? 'disabled' : theirs ? 'showing' : 'hidden'
      if (track.mode !== mode) track.mode = mode
    })
    const enter = () => ((theirs = true), set())
    const leave = () => ((theirs = false), set())
    set()
    // (A browser that remembers a language turns it on by itself.)
    el.textTracks.addEventListener('change', set)
    el.addEventListener('webkitbeginfullscreen', enter)
    el.addEventListener('webkitendfullscreen', leave)
    return () => {
      el.textTracks.removeEventListener('change', set)
      el.removeEventListener('webkitbeginfullscreen', enter)
      el.removeEventListener('webkitendfullscreen', leave)
    }
  }, [video, tracks, at])
  return { tracks, at, choose, toggle: () => choose(at < 0 ? Math.max(0, tracks.indexOf(last.current!)) : -1) }
}

// ── What a browser has under other names ────────────────────────────────────

type Screen = HTMLElement & { webkitRequestFullscreen?: () => void }
type Page = Document & { webkitFullscreenElement?: Element | null; webkitExitFullscreen?: () => void }
type AppleVideo = HTMLVideoElement & { webkitEnterFullscreen?: () => void }

const fullElement = () => document.fullscreenElement ?? (document as Page).webkitFullscreenElement ?? null

/** The glass can only read a file this page may read. */
function mayRead(video: HTMLVideoElement) {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 1
  const ctx = canvas.getContext('2d', { willReadFrequently: true })
  try {
    ctx?.drawImage(video, 0, 0, 1, 1)
    ctx?.getImageData(0, 0, 1, 1)
    return true
  } catch {
    return false
  }
}

export function GlassVideoPlayer({ label, src, poster, children, speeds = [0.5, 1, 1.25, 1.5, 2], color, labels: ownLabels, locale, className = '', disablePictureInPicture, ref, ...rest }: GlassVideoPlayerProps) {
  const root = useRef<HTMLDivElement>(null)
  const [tips] = useState(createTooltipController)
  const pill = useRef<HTMLDivElement>(null)
  const video = useRef<HTMLVideoElement>(null)
  useImperativeHandle(ref, () => video.current!, [])
  const media = useGlassMedia(video)
  const clock = useGlassClock(locale)
  const captions = useCaptions(video)
  const words = { ...LABELS, ...ownLabels }

  // ── What is held, and what plays on ──
  // Under a hand the video waits, and to the eye it is still playing.
  const [resumes, setResumes] = useState<boolean | null>(null)
  const hold = (held: boolean) => {
    const el = video.current
    if (!el) return
    if (held) {
      setResumes(!el.paused)
      el.pause()
    } else {
      // (Let go at its end it has ended: `play` would begin again.)
      if (resumes && !el.ended) play(el)
      setResumes(null)
      wake()
    }
  }
  const playing = media.playing || resumes === true

  // ── The controls go after a while in which nothing moves ──
  const [awake, setAwake] = useState(true)
  /** Open, the menu knows how wide the player is (what has no room is in the menu) and which way its page reads. */
  const [menu, setMenu] = useState<{ width: number; dir: string } | null>(null)
  const shown = awake || !playing || resumes !== null || !!menu
  const timer = useRef(0)
  const wake = useCallback(() => {
    setAwake(true)
    clearTimeout(timer.current)
    timer.current = window.setTimeout(() => {
      const hover = matchMedia('(hover: hover)').matches ? ', :hover' : ''
      if (pill.current?.matches(`:has(:focus-visible)${hover}`)) wake()
      else setAwake(false)
    }, STILL)
  }, [])
  const sleep = () => {
    clearTimeout(timer.current)
    setAwake(false)
  }
  useEffect(() => {
    if (playing) wake()
    return () => clearTimeout(timer.current)
  }, [playing, wake])

  // The keyboard is about to come, perhaps to here: the page scrolls to what it finds, which has to be in its place by then.
  useEffect(() => {
    if (shown) return
    const come = (event: globalThis.KeyboardEvent) => event.key === 'Tab' && wake()
    document.addEventListener('keydown', come, true)
    return () => document.removeEventListener('keydown', come, true)
  }, [shown, wake])

  // ── The glass looks at every frame of the video, and only then ──
  // (A box that scrolls with the glass in it has something else behind the glass: that is what makes it look again.)
  const [readable, setReadable] = useState(true)
  useEffect(() => {
    const el = video.current
    if (!el) return
    const test = () => el.readyState >= 2 && setReadable(mayRead(el))
    test()
    el.addEventListener('loadeddata', test)
    return () => el.removeEventListener('loadeddata', test)
  }, [])
  const { started } = media
  useEffect(() => {
    const el = video.current
    const engine = getGlassEngine()
    if (!el || !engine || !shown) return
    const look = () => root.current?.dispatchEvent(new Event('scroll'))
    look()
    if (!('requestVideoFrameCallback' in el)) return playing ? engine.drive(() => (look(), true)) : undefined
    let id = el.requestVideoFrameCallback(function next() {
      look()
      id = el.requestVideoFrameCallback(next)
    })
    return () => el.cancelVideoFrameCallback(id)
  }, [shown, playing, started])

  // ── What this browser can do ──
  const [can, setCan] = useState({ pip: true, full: true })
  const [full, setFull] = useState(false)
  useEffect(() => {
    const page = document as Page
    const el = video.current as AppleVideo | null
    setCan({
      pip: !!document.pictureInPictureEnabled && !disablePictureInPicture,
      full: !!document.fullscreenEnabled || !!page.webkitExitFullscreen || !!el?.webkitEnterFullscreen,
    })
    const change = () => setFull(!!root.current && fullElement() === root.current)
    document.addEventListener('fullscreenchange', change)
    document.addEventListener('webkitfullscreenchange', change)
    return () => {
      document.removeEventListener('fullscreenchange', change)
      document.removeEventListener('webkitfullscreenchange', change)
    }
  }, [disablePictureInPicture])
  const toggleFull = () => {
    const page = document as Page
    const box = root.current as Screen | null
    if (fullElement() === box) void (page.exitFullscreen ? page.exitFullscreen().catch(() => {}) : page.webkitExitFullscreen?.())
    else if (box?.requestFullscreen) void box.requestFullscreen().catch(() => {})
    else if (box?.webkitRequestFullscreen) box.webkitRequestFullscreen()
    else
      try {
        ;(video.current as AppleVideo | null)?.webkitEnterFullscreen?.()
      } catch {
        // (Before it knows its file a phone refuses.)
      }
  }
  const togglePip = () => void (document.pictureInPictureElement ? document.exitPictureInPicture() : video.current?.requestPictureInPicture())?.catch(() => {})

  // ── What it does ──
  // What a key or a double tap has done is said over the picture for a moment.
  const [said, setSaid] = useState({ text: '', side: 'middle' as 'left' | 'middle' | 'right', shown: false })
  const quiet = useRef(0)
  const say = (text: string, side: 'left' | 'middle' | 'right' = 'middle') => {
    clearTimeout(quiet.current)
    setSaid({ text, side, shown: true })
    quiet.current = window.setTimeout(() => setSaid((was) => ({ ...was, shown: false })), SAID)
  }
  useEffect(() => () => clearTimeout(quiet.current), [])

  const toggle = () => {
    const el = video.current
    if (el?.paused || el?.ended) play(el)
    else el?.pause()
  }
  const skip = (by: number, sum = by) => {
    const el = video.current
    if (!el || !media.duration) return
    el.currentTime = Math.min(media.duration, Math.max(0, el.currentTime + by))
    say(clock.skip(sum), by < 0 ? 'left' : 'right')
  }
  const sound = (to: number) => {
    const el = video.current
    if (!el) return
    el.volume = Math.min(1, Math.max(0, Math.round(to * 100) / 100))
    el.muted = el.volume === 0
  }
  const louder = (way: number) => {
    const el = video.current
    if (!el) return
    // (From silence, up is as loud as it was, and down is nothing.)
    if (!el.muted || way > 0) sound(el.volume + way * STEP.sound)
    say(clock.percent(el.muted ? 0 : el.volume))
  }
  const toggleSound = () => {
    const el = video.current
    if (!el) return
    // (From silence that was reached by the slider it comes back to be heard.)
    if (el.muted && !el.volume) el.volume = 0.5
    el.muted = !el.muted
  }
  const level = media.muted ? 0 : media.volume

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const target = event.target as HTMLElement
    // (What opens out of the pill is in React's tree and not in the player's box, or has keys of its own.)
    if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.altKey || !event.currentTarget.contains(target) || target.closest('[role=menu]')) return
    wake()
    // (Caps Lock makes capitals of the letters.)
    const key = event.key.length === 1 ? event.key.toLowerCase() : event.key
    const onSlider = target instanceof HTMLInputElement
    const onSound = onSlider && !target.closest('[data-video-timeline]')
    const arrow = key === 'ArrowRight' ? 1 : key === 'ArrowLeft' ? -1 : 0
    const up = key === 'ArrowUp' ? 1 : key === 'ArrowDown' ? -1 : 0
    if ((arrow || up) && onSound) return
    // (On the timeline all four arrows are its own.)
    if (arrow || (up && onSlider)) skip((arrow || up) * STEP.arrow)
    else if (up) louder(up)
    else if (key === ' ' ? !(target instanceof HTMLButtonElement) : key === 'k') !event.repeat && toggle()
    else if (key === 'j' || key === 'l') skip(key === 'j' ? -STEP.letter : STEP.letter)
    else if (key === 'm') !event.repeat && toggleSound()
    else if (key === 'f' && can.full) !event.repeat && toggleFull()
    else if (key === 'c' && captions.tracks.length) !event.repeat && captions.toggle()
    else return
    event.preventDefault()
    // (Before the slider hears of it.)
    event.stopPropagation()
  }

  // ── A press on the picture ──
  const pointer = useRef({ type: '', at: '' })
  const tap = useRef({ at: -Infinity, side: 0, sum: 0, timer: 0 })
  useEffect(() => () => clearTimeout(tap.current.timer), [])
  const onPress = (event: MouseEvent<HTMLDivElement>) => {
    if (pointer.current.type !== 'touch') return toggle()
    const { left, width } = event.currentTarget.getBoundingClientRect()
    const across = (event.clientX - left) / width
    const side = across < 1 / 3 ? -1 : across > 2 / 3 ? 1 : 0
    const was = tap.current
    const again = side !== 0 && side === was.side && event.timeStamp - was.at < (was.sum ? SAID : TAP)
    clearTimeout(was.timer)
    tap.current = { at: event.timeStamp, side, sum: again ? was.sum + side * STEP.letter : 0, timer: 0 }
    if (again) return skip(side * STEP.letter, tap.current.sum)
    const alone = () => {
      if (!playing) play(video.current)
      else if (awake) sleep()
      else wake()
    }
    // (On a side it may be the first of two.)
    if (side) tap.current.timer = window.setTimeout(alone, TAP)
    else alone()
  }

  // (Without them the menu holds only what has no room in the pill: where all has room there is none.)
  const choices = speeds.length > 0 || captions.tracks.length > 1
  const icon = media.ended ? 'retry' : playing ? 'pause' : 'play'
  const has = (what: string) => new RegExp(`(^|\\s)!?(${what})-`).test(className)
  return (
    // (Dark whatever the page is, and so is what lies on it.)
    <div
      ref={root}
      role="group"
      aria-label={label}
      tabIndex={-1}
      data-glass-video=""
      data-theme="dark"
      data-idle={shown ? undefined : ''}
      onKeyDownCapture={onKeyDown}
      // (A tap on the picture gives the focus to the whole of it, and has a say of its own.)
      onFocus={(event) => event.target !== event.currentTarget && wake()}
      onPointerDownCapture={(event) => {
        pointer.current.type = event.pointerType
        if (pill.current?.contains(event.target as Node)) wake()
      }}
      onPointerMove={(event) => {
        // (A browser tells of a pointer that has not moved, when something moves under it.)
        const at = `${event.clientX}|${event.clientY}`
        if (event.pointerType !== 'touch' && at !== pointer.current.at) wake()
        pointer.current.at = at
      }}
      onPointerLeave={(event) => event.pointerType === 'mouse' && resumes === null && sleep()}
      className={`not-prose group/video @container [:where(&)]:relative isolate overflow-clip text-white outline-none select-none [-webkit-tap-highlight-color:transparent] data-idle:cursor-none [&:fullscreen]:rounded-none! ${has('rounded') ? '' : 'rounded-[32px]'} ${fills(className)} ${has('aspect|h') ? '' : 'aspect-video'} ${className}`}
    >
      {/* (The black behind the picture, a px in: on the root itself it would be a dark line round the corners of a pale one.) */}
      <span aria-hidden className="absolute inset-px rounded-[inherit] bg-black" />
      {/* (While its poster stands there it lies under a black cover, a px inside that: a poster of another shape would show it at its sides. Never `visibility: hidden` or a clear one: Safari begins a muted `autoPlay` only once the video is visible.) */}
      <video ref={video} src={src || undefined} playsInline preload="metadata" disablePictureInPicture={disablePictureInPicture} {...rest} className="absolute inset-0 size-full object-contain has-[+[data-video-cover]+[data-video-poster]:not([hidden])]:inset-0.5 has-[+[data-video-cover]+[data-video-poster]:not([hidden])]:size-[calc(100%-4px)] has-[+[data-video-cover]+[data-video-poster]:not([hidden])]:rounded-[inherit]">
        {children}
      </video>
      {poster && !started && <span aria-hidden data-video-cover="" className="absolute inset-px rounded-[inherit] bg-black has-[+[hidden]]:hidden" />}
      {/* (An element of its own, not the video's: the glass can read this one.) */}
      {/* (One that does not come leaves the black there, not the browser's torn page.) */}
      {poster && !started && <img key={poster} data-video-poster="" src={poster} alt="" draggable={false} onError={(event) => (event.currentTarget.hidden = true)} className="absolute inset-0 size-full object-contain" />}

      <div data-video-stage="" onClick={onPress} onDoubleClick={() => pointer.current.type !== 'touch' && can.full && toggleFull()} className="absolute inset-0 touch-manipulation">
        {!media.failed && (
          <PlayLens out={playing} disabled={!readable}>
            <Glyph name={media.ended ? 'retry' : 'play'} className={`size-9 @min-[480px]:size-11 ${media.ended ? 'scale-75' : 'translate-x-[4%]'}`} />
          </PlayLens>
        )}
        {media.waiting && !media.failed && <GlassSpinner size="xl" label={words.loading} className="absolute! inset-0 m-auto w-fit" />}
        {media.failed && (
          <div className="absolute inset-0 grid place-items-center bg-black/65">
            <GlassEmptyState size="sm" kind="error" title={words.error} />
          </div>
        )}
      </div>

      <Captions track={captions.tracks[captions.at]} up={shown} />
      <div className={`pointer-events-none absolute inset-y-0 grid w-1/3 place-items-center ${said.side === 'left' ? 'left-0' : said.side === 'right' ? 'right-0' : 'left-1/3'}`}>
        <span role="status" className={`px-3.5 text-[15px] leading-9 font-semibold tabular-nums transition-opacity duration-150 ${FROST_PILL} ${said.shown ? '' : 'opacity-0'}`}>
          {said.shown || said.text ? said.text : ''}
        </span>
      </div>

      {/* Gone, the pill is not only unseen: it lies outside the box, and the engine draws nothing there. */}
      <div
        data-glass-skip=""
        className={`absolute inset-x-2 bottom-2 transition-opacity duration-150 group-data-idle/video:pointer-events-none group-data-idle/video:translate-y-[300%] group-data-idle/video:opacity-0 group-data-idle/video:[transition:opacity_.15s,translate_0s_.15s] ${media.failed ? 'hidden' : ''}`}
      >
        {/* (Time runs from the left in every language, and so do the controls of a player.) */}
        <div ref={pill} dir="ltr" data-glass-host="" className="flex items-center gap-1 rounded-full border border-white/15 bg-black/45 p-[3px] text-white backdrop-blur-md [--glass-surface:#2a2c31] [--glass-surface-dark:initial]">
          <GlassLayer surface="clear" look={PILL} backdrop={ROOT} disabled={!readable} swell={false} />
          <Control tips={tips} label={media.ended ? words.replay : playing ? words.pause : words.play} shortcut="k" onClick={toggle}>
            <Glyph name={icon} className={media.ended ? 'size-5!' : 'size-6!'} />
          </Control>
          {media.live ? (
            <span className="flex min-w-0 flex-1 px-1.5">
              <GlassStatusDot tone="red" pulse={playing} label={words.live} className="text-[13px] leading-5" />
            </span>
          ) : (
            <Timeline video={video} media={media} clock={clock} label={words.timeline} color={color} onHold={hold} />
          )}
          <Control tips={tips} label={media.muted ? words.unmute : words.mute} shortcut="m" onClick={toggleSound} className="@max-[480px]:hidden">
            <Mark name={!level ? 'muted' : level < 0.5 ? 'quiet' : 'volume'} />
          </Control>
          {/* (A phone has keys for it, and does not let a page touch it.) */}
          <div className="me-2 hidden w-20 shrink-0 *:max-w-none pointer-coarse:hidden @min-[640px]:block">
            <RangeSlider label="" ariaLabel={words.volume} showValue={false} size="sm" theme="dark" color="#ffffff" trackColor="rgb(255 255 255 / 0.24)" min={0} max={1} step={0.01} value={level} format={{ style: 'percent' }} onChange={sound} />
          </div>
          {captions.tracks.length > 0 && (
            <Control tips={tips} label={words.captions} shortcut="c" aria-pressed={captions.at >= 0} onClick={captions.toggle} className="@max-[480px]:hidden">
              <Mark name="captions" />
            </Control>
          )}
          <GlassMenu onOpenChange={(open) => setMenu(open && root.current ? { width: root.current.clientWidth, dir: getComputedStyle(root.current).direction } : null)}>
            <Named tips={tips} label={words.options}>
              <GlassMenuTrigger asChild aria-label={speeds.length ? `${words.options}, ${clock.rate(media.rate)}` : words.options}>
                <GlassSoftButton size="lg" variant="bare" iconOnly className={`${CONTROL} ${speeds.length ? WORD : ''} ${choices ? '' : can.pip ? '@min-[640px]:hidden' : '@min-[480px]:hidden'}`}>
                  <Anchor />
                  {speeds.length ? clock.rate(media.rate) : <Glyph name="more" className="size-5!" />}
                </GlassSoftButton>
              </GlassMenuTrigger>
            </Named>
            <GlassMenuContent dir={menu?.dir} side="top" align="end" sideOffset={12}>
              {speeds.length > 0 && (
                <GlassMenuGroup>
                  <GlassMenuLabel>{words.speed}</GlassMenuLabel>
                  <GlassMenuRadioGroup value={String(media.rate)} onValueChange={(next) => setRate(video.current, Number(next))}>
                    {speeds.map((speed) => (
                      <GlassMenuRadioItem closeOnSelect key={speed} value={String(speed)}>
                        {clock.rate(speed)}
                      </GlassMenuRadioItem>
                    ))}
                  </GlassMenuRadioGroup>
                </GlassMenuGroup>
              )}
              {captions.tracks.length > 1 && (
                <GlassMenuGroup>
                  <GlassMenuLabel>{words.captions}</GlassMenuLabel>
                  {/* (UI SDK files the rows of a menu by their value: 1 is a speed already.) */}
                  <GlassMenuRadioGroup value={`captions-${captions.at}`} onValueChange={(next) => captions.choose(Number(String(next).replace('captions-', '')))}>
                    <GlassMenuRadioItem closeOnSelect value="captions--1">{words.captionsOff}</GlassMenuRadioItem>
                    {captions.tracks.map((track, i) => (
                      <GlassMenuRadioItem closeOnSelect key={i} value={`captions-${i}`}>
                        {track.label || track.language}
                      </GlassMenuRadioItem>
                    ))}
                  </GlassMenuRadioGroup>
                </GlassMenuGroup>
              )}
              {menu && menu.width < 640 && (
                <>
                  {choices && <GlassMenuSeparator />}
                  {menu.width < 480 && captions.tracks.length === 1 && (
                    <GlassMenuCheckboxItem closeOnSelect value="captions" checked={captions.at >= 0} onCheckedChange={captions.toggle}>
                      {words.captions}
                    </GlassMenuCheckboxItem>
                  )}
                  {menu.width < 480 && (
                    <GlassMenuCheckboxItem closeOnSelect value="mute" checked={media.muted} onCheckedChange={toggleSound}>
                      {words.mute}
                    </GlassMenuCheckboxItem>
                  )}
                  {can.pip && <GlassMenuItem onSelect={togglePip}>{words.pictureInPicture}</GlassMenuItem>}
                </>
              )}
            </GlassMenuContent>
          </GlassMenu>
          {can.pip && (
            <Control tips={tips} label={words.pictureInPicture} onClick={togglePip} className="@max-[640px]:hidden">
              <Mark name="pip" />
            </Control>
          )}
          {can.full && (
            <Control tips={tips} label={full ? words.exitFullscreen : words.fullscreen} shortcut="f" onClick={toggleFull}>
              <Mark name={full ? 'exit' : 'fullscreen'} />
            </Control>
          )}
        </div>
        <Tip controller={tips} />
      </div>
    </div>
  )
}

export default GlassVideoPlayer

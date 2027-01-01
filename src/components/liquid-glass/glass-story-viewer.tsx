'use client'

// GlassStoryViewer — stories: a row of people with a ring round each, and what they show, one picture after
// another over the whole screen, each for a few seconds.
//
//   <GlassStoryViewer
//     people={[
//       { id: 'ana', name: 'Ana', src: '/people/ana.jpg', stories: [
//         { src: '/bay.jpg', alt: 'A boat in a bay', caption: 'Batumi, in the evening', when: '2h' },
//         { src: '/still.jpg', video: '/walk.mp4', alt: 'A walk by the sea' },
//       ] },
//     ]}
//     onSeen={(story, person) => save(person.id, story.id)}
//   />
//
// Press somebody: their stories open with the first one not seen yet, go on by themselves, and then on to the
// next person's. A press on the picture goes on, one on its first third goes back; held, it waits, with nothing
// over the picture. Swipe sideways for the next person, pull down to put it away. From the keyboard: ← and →,
// Home and End, Page Up and Page Down for people, Space to wait, Escape.
// The ring has a piece for every story, blue while it is new. It keeps what was seen for as long as the page is
// there: `seen` on a story, and `onSeen`, are for keeping it longer.
// `actions` stand at the foot of the picture: a field for a reply, a heart. While one writes, or has a menu open,
// the story waits. So it does while a picture is on its way, and while the tab is out of sight.
// `row={false}` with `open` and `person` opens it from something of your own.
//
// UI SDK's Dialog owns the top layer, the inert page, the focus and Escape; the clock is the line at the top
// itself (a Web Animation, or the film it stands for). Films begin without sound. Needs @ui-sdk/core and
// @ui-sdk/react. Under reduced motion it fades, and a story stays until you go on, or press Play. Without WebGL2
// the buttons are frosted. COPY VERBATIM. MIT, see LICENSE.

import { Dialog, DialogContent, createDialogController, type DialogProps } from '@ui-sdk/react/dialog'
import { useCallback, useEffect, useLayoutEffect, useRef, useState, type HTMLAttributes, type KeyboardEvent, type PointerEvent, type ReactNode } from 'react'

import { clamp, getGlassEngine } from './engine'
import { GlassImage } from './glass-aspect-ratio'
import { GlassAvatar } from './glass-avatar'
import { BUTTON_SQUARE, GlassButton } from './glass-button'
import { useFullWindow } from './glass-gutter'
import { EASE, FOCUS, Glyph, PRESS, heedless, ownsTap, still, useGoesAlong, useValue } from './glass-parts'
import { useRoving } from './glass-roving'
import { GlassScrollBar, NO_BARS } from './glass-scroll-bar'
import { GlassSpinner } from './glass-spinner'

export type GlassStory = {
  /** Yours for it, for `onSeen`. Default: its `src`. */
  id?: string
  /** The picture; for a film, its still. */
  src: string
  /** What it shows, for a screen reader. */
  alt: string
  /** The address of a film, which is as long as it is. It begins without sound. */
  video?: string
  /** How long a picture stays, in seconds. Default: the viewer's. */
  duration?: number
  /** A line or two at its foot. */
  caption?: ReactNode
  /** When it was put there, in your words: `2h`. */
  when?: ReactNode
  /** It was seen before. */
  seen?: boolean
}

export type GlassStoryPerson = {
  id: string
  name: string
  /** Their picture. Without one, their initials. */
  src?: string
  /** Oldest first. Somebody with none is left out. */
  stories: GlassStory[]
}

export type GlassStoryViewerLabels = {
  /** What a screen reader says for the whole of it, and for the row. Default `Stories`. */
  stories?: string
  /** Under the name of somebody whose stories are new, for a screen reader. Default `3 new`. */
  fresh?: (count: number) => string
  /** Of somebody whose stories were all seen. Default `seen`. */
  seen?: string
  /** Which one it is, read out. Default `2 of 6`. */
  count?: (position: number, count: number) => string
  close?: string
  previous?: string
  next?: string
  play?: string
  pause?: string
  soundOn?: string
  soundOff?: string
  loading?: string
  /** In place of a picture that does not come. Default `This story cannot be shown`. */
  error?: string
}

export type GlassStoryViewerProps = {
  /** Who has stories, in the order of the row. */
  people: GlassStoryPerson[]
  /** The row of people on the page. Default true. */
  row?: boolean
  /** Whether it is open: yours to keep, with `onOpenChange`. */
  open?: boolean
  /** Whether it is open at first. Default false. */
  defaultOpen?: boolean
  /** Runs when it opens or closes. `details.reason` says why (`swipe` when it was pulled down, `action` after the last story), `details.cancel()` stops it. */
  onOpenChange?: DialogProps['onOpenChange']
  /** Whose stories are shown, by `id`: yours to keep, with `onPersonChange`. */
  person?: string
  /** Whose are shown at first. Default: the first in the row. */
  defaultPerson?: string
  /** Runs with the `id` of the one whose stories come. */
  onPersonChange?: (id: string) => void
  /** Runs once for each story, when it is shown. */
  onSeen?: (story: GlassStory, person: GlassStoryPerson) => void
  /** How long a picture stays, in seconds; `Infinity`: until one goes on. Default 5. */
  duration?: number
  /** At the foot of the picture: a field for a reply, a button. Or a function that is given whose story it is, and which. */
  actions?: ReactNode | ((person: GlassStoryPerson, story: GlassStory) => ReactNode)
  /** The words of it, in the page's language. */
  labels?: GlassStoryViewerLabels
  /** On the row. */
  className?: string
} & Omit<HTMLAttributes<HTMLElement>, 'children' | 'className'>

const WORDS = {
  stories: 'Stories',
  fresh: (count: number) => `${count} new`,
  seen: 'seen',
  count: (position: number, count: number) => `${position} of ${count}`,
  close: 'Close',
  previous: 'Previous',
  next: 'Next',
  play: 'Play',
  pause: 'Pause',
  soundOn: 'Turn the sound on',
  soundOff: 'Turn the sound off',
  loading: 'Loading',
  error: 'This story cannot be shown',
}
type Words = Required<GlassStoryViewerLabels>

// ── The numbers ─────────────────────────────────────────────────────────────

/** A picture stays so long (s) where nobody says. */
const STAYS = 5
/** A press that is let go of sooner than this (ms) goes on, or back; a longer one was to look. After it, what lies over the picture goes. */
const TAP = 300
/** A finger or a pointer has to go this far (px) before it is a drag. */
const SLOP = 8
/** Pulled this far down (px), or let go of at this speed (px/s), it goes away; sideways it goes on at a third of the way, or at that speed. (Lightbox's.) */
const AWAY = { by: 96, speed: 600 }
const TURN = { by: 0.34, speed: 400 }
/** The share of the picture, from its first edge, that goes back. */
const BACK = 1 / 3
/** The space between one person's stories and the next as they go by (px). */
const GAP = 16
/** A picture that takes longer than this (ms) shows that it does. */
const LATE = 400

const ROOT = '[data-glass-story-viewer]'
/** The field somebody writes in. */
const WRITES = 'input:focus, textarea:focus, select:focus, [contenteditable]:focus'
const DISC = 'not-data-[glass-ready]:border-white/20! not-data-[glass-ready]:bg-black/45! not-data-[glass-ready]:text-white!'
/** Words over a picture have a frost of their own. (White on it is 6.9:1 over a white picture.) */
const PILL = 'bg-black/65 text-white backdrop-blur-md'
/** The viewer is a card of its own where there is room beside it, and the whole screen on a phone. */
const CARD =
  '[@media(min-width:40rem)_and_(min-height:30rem)]:h-[min(100dvh-3rem,44rem)] [@media(min-width:40rem)_and_(min-height:30rem)]:w-auto [@media(min-width:40rem)_and_(min-height:30rem)]:aspect-9/16'

const idOf = (story: GlassStory) => story.id ?? story.src
/** For React: not its number, which is another once an earlier one is taken off; the same picture twice is told apart. */
const nameOf = (stories: GlassStory[], at: number) => `${idOf(stories[at])} ${stories.slice(0, at).filter((one) => idOf(one) === idOf(stories[at])).length}`
const keyOf = (person: GlassStoryPerson, story: GlassStory) => JSON.stringify([person.id, idOf(story)])
/** How long a picture stays: `Infinity` is until one goes on. */
const stays = (value: number | undefined) => (value !== undefined && value > 0 ? value : undefined)
/** How long a film is, where it knows. */
const seconds = (value: number) => (value > 0 && value < Infinity ? value : undefined)

// ── The ring ────────────────────────────────────────────────────────────────

/** A piece for every story, round the picture of who tells them; with more than a dozen, one for all. */
function Ring({ seen }: { seen: boolean[] }) {
  const pieces = seen.length > 12 ? [seen.every(Boolean)] : seen
  const each = 100 / pieces.length
  // (Round ends stand out by half the pen: 2.5 of 68 px round.)
  const gap = pieces.length > 1 ? 4 : 0
  return (
    <svg aria-hidden viewBox="0 0 68 68" fill="none" strokeWidth={2.5} strokeLinecap="round" className="absolute -inset-1.5 size-[calc(100%+0.75rem)] -rotate-90 rtl:-scale-y-100">
      {pieces.map((was, i) => (
        <circle
          key={i}
          cx="34"
          cy="34"
          r="32"
          pathLength={100}
          strokeDasharray={gap ? `${each - gap} ${100 - each + gap}` : undefined}
          strokeDashoffset={-(i * each + gap / 2)}
          className={was ? 'stroke-current/25 forced-colors:stroke-[GrayText]' : 'stroke-[#0a7aff] dark:stroke-[#3291FF] forced-colors:stroke-[Highlight]'}
        />
      ))}
    </svg>
  )
}

// ── The clock ───────────────────────────────────────────────────────────────

/** The line of the story that is on. It is the clock itself: what is seen of it is how much has gone by. */
function Clock({ ms, runs, film, onEnd }: { ms: number; runs: boolean; film: HTMLVideoElement | null; onEnd: () => void }) {
  const line = useRef<HTMLSpanElement>(null)
  const clock = useRef<Animation>(null)
  const end = useRef(onEnd)
  end.current = onEnd
  useLayoutEffect(() => {
    const el = line.current!
    const run = el.animate({ scale: ['0 1', '1 1'] }, { duration: ms, fill: 'both' })
    run.pause()
    run.onfinish = () => end.current()
    clock.current = run
    return () => {
      // (It stays where it is, and nothing goes on moving in a dialog that closes.)
      el.style.scale = getComputedStyle(el).scale
      run.onfinish = null
      run.cancel()
    }
  }, [ms])
  useLayoutEffect(() => {
    const run = clock.current!
    // (A film may have waited for its next piece: the line goes by what was shown.)
    if (film) run.currentTime = Math.min(film.currentTime * 1000, ms - 1)
    if (runs) run.play()
    else run.pause()
  }, [runs, film, ms])
  // kit-ok: a line over a picture, white in both themes
  return <span ref={line} className="absolute inset-0 origin-left scale-x-0 rounded-full bg-white rtl:origin-right forced-colors:bg-[Highlight]" />
}

// ── One story, and one person's ─────────────────────────────────────────────

type SceneProps = {
  story: GlassStory
  /** It is the one that is looked at. */
  front: boolean
  runs: boolean
  loud: boolean
  first: boolean
  words: Words
  /** It is there (or never will be): how long it is, if it is a film. */
  onReady: (film: HTMLVideoElement | null) => void
  onMoves: (moves: boolean) => void
  onEnd: () => void
  onSilenced: () => void
}

/** The picture or the film. The one before it stays under it until it is there. */
function Scene({ story, front, runs, loud, first, words, onReady, onMoves, onEnd, onSilenced }: SceneProps) {
  const { src, alt, video } = story
  const [there, setThere] = useState(false)
  const [late, setLate] = useState(first)
  const [dead, setDead] = useState(false)
  const film = useRef<HTMLVideoElement>(null)
  useEffect(() => {
    if (there) return
    const timer = setTimeout(() => setLate(true), LATE)
    return () => clearTimeout(timer)
  }, [there])
  // (Back at one that lies there still: its picture does not load anew.)
  useEffect(() => {
    if (front && there && (!video || dead)) onReady(null)
  }, [front])
  const plays = front && runs && !dead
  const silenced = useRef(onSilenced)
  silenced.current = onSilenced
  useEffect(() => {
    const el = film.current
    if (!el) return
    if (!plays) return el.pause()
    // (A browser may let it play only without sound.)
    let on = true
    el.play().catch((error: Error) => {
      if (on && error.name === 'NotAllowedError' && !el.muted) silenced.current()
    })
    return () => {
      on = false
    }
  }, [plays, loud])
  const picture = () => {
    setThere(true)
    if (!video || dead) onReady(null)
  }
  return (
    <div className={`absolute inset-0 overflow-clip bg-neutral-900 transition-opacity duration-200 ease-out ${there || late ? '' : 'opacity-0'}`}>
      {/* (Never cut: what is of another shape than the screen has itself, out of focus, round it.) */}
      <img src={src} alt="" draggable={false} className="absolute -inset-10 size-[calc(100%+5rem)] max-w-none object-cover opacity-60 blur-2xl" />
      <GlassImage
        src={src}
        alt={alt}
        placeholder="transparent"
        errorLabel={words.error}
        draggable={false}
        className="absolute! inset-0 [--glass-fit:contain] [&>div]:text-white!"
        onLoad={picture}
        onError={picture}
      />
      {video && !dead && front && (
        <video
          ref={film}
          src={video}
          aria-label={alt}
          muted={!loud}
          playsInline
          preload="auto"
          onLoadedMetadata={(event) => onReady(event.currentTarget)}
          onPlaying={() => onMoves(true)}
          onWaiting={() => onMoves(false)}
          onPause={() => onMoves(false)}
          onEnded={onEnd}
          // (Its still stands for it then, as long as a picture does.)
          onError={() => {
            setDead(true)
            onReady(null)
          }}
          // (The press is the picture's under it, which stays: a finger's on a film that is gone as it is lifted counts as one outside, and shuts it all.)
          className="pointer-events-none absolute inset-0 size-full object-contain"
        />
      )}
      {front && !there && late && <GlassSpinner delay={first ? LATE : 0} size="lg" label={words.loading} className="absolute! inset-0 m-auto w-fit text-white drop-shadow-md" />}
    </div>
  )
}

type PartProps = Omit<SceneProps, 'story' | 'first' | 'onReady' | 'onMoves'> & {
  person: GlassStoryPerson
  at: number
  /** Another one for the same story begun again. */
  round: number
  duration: number
  /** The viewer is open, and not on its way out. */
  open: boolean
  onLook: () => void
}

/** What one person has to show: the lines at the top, who it is, the story, its words. */
function Part({ person, at, round, duration, open, front, runs, onEnd, onLook, ...rest }: PartProps) {
  const { stories } = person
  const story = stories[at]
  const key = `${nameOf(stories, at)} ${round}`
  // The one before stays under the one that comes, until that is there.
  const [layers, setLayers] = useState([{ key, story }])
  const top = layers[layers.length - 1]
  if (top.key !== key || top.story !== story) setLayers([...(top.key === key ? layers.slice(0, -1) : [top]), { key, story }])
  const [ready, setReady] = useState<{ key: string; film: HTMLVideoElement | null } | null>(null)
  const [moves, setMoves] = useState(false)
  const is = ready?.key === key ? ready : null
  const film = is?.film ?? null
  const long = film && seconds(film.duration)
  const goes = open && front && runs && !!is
  return (
    <>
      <div className="absolute inset-0">
        {layers.map((one, i) => (
          <Scene
            key={one.key}
            {...rest}
            story={one.story}
            front={front && i === layers.length - 1}
            // (A film is asked to play before it can.)
            runs={open && runs}
            first={i === 0 && layers.length === 1}
            onEnd={onEnd}
            onReady={(el) => {
              if (one.key !== key) return
              setMoves(false)
              setReady({ key, film: el })
              onLook()
            }}
            onMoves={(on) => one.key === key && setMoves(on)}
          />
        ))}
      </div>
      <div className="pointer-events-none absolute inset-x-3 top-[max(0.75rem,env(safe-area-inset-top))] transition-opacity duration-200 group-data-[quiet]/stories:opacity-0">
        <div aria-hidden className={`flex h-[3px] drop-shadow-[0_0_1px_rgb(0_0_0/0.7)] ${stories.length > 24 ? 'gap-px' : 'gap-1'}`}>
          {stories.map((_, i) => (
            <span key={nameOf(stories, i)} className="relative min-w-0 flex-1 overflow-clip rounded-full bg-neutral-500/80 forced-colors:outline-1 forced-colors:outline-solid">
              {i < at ? (
                // kit-ok: a line over a picture, white in both themes
                <span className="absolute inset-0 bg-white forced-colors:bg-[Highlight]" />
              ) : (
                i === at && front && open && <Clock key={key} ms={(long ?? stays(story.duration) ?? stays(duration) ?? STAYS) * 1000} runs={goes && (!long || moves)} film={long ? film : null} onEnd={() => !long && onEnd()} />
              )}
            </span>
          ))}
        </div>
        <div className={`mt-2.5 flex h-10 w-fit max-w-[calc(100%-var(--story-controls,6rem)-0.5rem)] items-center gap-2 rounded-full p-1 pe-3.5 text-sm font-semibold ${PILL}`}>
          <GlassAvatar aria-hidden name={person.name} src={person.src} />
          <span dir="auto" className="min-w-0 truncate">{person.name}</span>
          {story.when != null && <span className="shrink-0 font-medium opacity-70">{story.when}</span>}
        </div>
      </div>
      {story.caption && (
        <p
          dir="auto"
          className={`absolute inset-x-3 bottom-[calc(var(--story-foot,0px)+max(0.75rem,env(safe-area-inset-bottom)))] mx-auto max-h-[30%] w-fit max-w-[calc(100%-1.5rem)] overflow-y-auto rounded-2xl px-3.5 py-2.5 text-[15px] leading-5 text-pretty wrap-anywhere transition-opacity duration-200 group-data-[quiet]/stories:opacity-0 ${NO_BARS} ${PILL}`}
        >
          {story.caption}
        </p>
      )}
    </>
  )
}

// ── The viewer ──────────────────────────────────────────────────────────────

/** Which of somebody's stories: its number, and its own id, for the numbers change. */
type Place = { at: number; id: string }

type ViewerProps = {
  people: GlassStoryPerson[]
  index: number
  setPerson: (id: string) => void
  seen: (person: GlassStoryPerson, story: GlassStory) => boolean
  onShown: (person: GlassStoryPerson, story: GlassStory) => void
  open: boolean
  away: (reason: 'swipe' | 'outside-press' | 'close-press' | 'action', event?: Event) => void
  buttonOf: (id: string) => HTMLElement | undefined
  keys: { current: (event: KeyboardEvent) => void }
  duration: number
  actions: GlassStoryViewerProps['actions']
  words: Words
}

function Viewer({ people: given, index: place, setPerson, seen, onShown, open, away, buttonOf, keys, duration, actions, words }: ViewerProps) {
  const root = useRef<HTMLDivElement>(null)
  const frame = useRef<HTMLDivElement>(null)
  const page = useRef<HTMLDivElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const controls = useRef<HTMLDivElement>(null)
  const foot = useRef<HTMLDivElement>(null)
  // (A page that puts whoever was seen at the end of its row does so at once: here they stay in the order they had as it opened, and who comes is behind them.)
  const [order] = useState(() => given.map(({ id }) => id))
  const rank = ({ id }: GlassStoryPerson) => (order.includes(id) ? order.indexOf(id) : order.length)
  const people = [...given].sort((a, b) => rank(a) - rank(b))
  const person = given[place]
  const index = people.indexOf(person)
  const focusPane = () => root.current?.closest<HTMLElement>('[role=dialog]')?.focus({ preventScroll: true })

  // ── Where each of them is ──
  // It begins with the first story that was not seen when this was opened, and is kept once somebody was there.
  const [places, setPlaces] = useState<Record<string, Place>>({})
  const [starts] = useState(() => new Map<string, Place>())
  const placeOf = (one: GlassStoryPerson) => {
    const { stories } = one
    if (!starts.has(one.id)) {
      const at = Math.max(0, stories.findIndex((story) => !seen(one, story)))
      starts.set(one.id, { at, id: idOf(stories[at]) })
    }
    const { at, id } = places[one.id] ?? starts.get(one.id)!
    if (stories[at] && idOf(stories[at]) === id) return at
    // (An earlier one was taken off meanwhile, or this one: then it is the one in its place.)
    const found = stories.findIndex((story) => idOf(story) === id)
    return found < 0 ? clamp(at, 0, stories.length - 1) : found
  }
  const at = placeOf(person)
  const story = person.stories[at]
  const [round, setRound] = useState(0)
  // It slides to the one beside; to one further away, or where the row itself has changed, it is there at once.
  const [last, setLast] = useState({ id: person.id, index, count: people.length, slides: true })
  if (last.id !== person.id || last.index !== index || last.count !== people.length) setLast({ id: person.id, index, count: people.length, slides: last.id !== person.id && last.count === people.length && Math.abs(index - last.index) === 1 })

  const go = (one: GlassStoryPerson, to: number) => setPlaces((was) => ({ ...was, [person.id]: { at, id: idOf(story) }, [one.id]: { at: to, id: idOf(one.stories[to]) } }))
  const turn = (by: 1 | -1) => {
    const next = people[index + by]
    if (!next) return false
    go(next, placeOf(next))
    setPerson(next.id)
    return true
  }
  const step = (by: 1 | -1, event?: Event) => {
    if (!open) return
    if (person.stories[at + by]) go(person, at + by)
    else if (!turn(by)) {
      if (by > 0) away('action', event)
      else setRound(round + 1)
    }
  }

  // ── What makes it wait ──
  const [paused, setPaused] = useState(false)
  useLayoutEffect(() => setPaused(still()), [])
  const [held, setHeld] = useState(false)
  const [busy, setBusy] = useState(false)
  const [loud, setLoud] = useState(false)
  const [hidden, setHidden] = useState(false)
  useEffect(() => {
    const look = () => setHidden(document.hidden)
    look()
    document.addEventListener('visibilitychange', look)
    return () => document.removeEventListener('visibilitychange', look)
  }, [])
  // (Somebody writes, or has a menu of `actions` open.)
  useEffect(() => {
    const el = root.current!
    // (Or a dialog of the page's stands over it: the focus is in another one than ours.)
    const own = el.closest('[role=dialog]')
    const look = () => {
      const at = document.activeElement?.closest('[role=dialog], [role=alertdialog]')
      setBusy(!!el.querySelector('[aria-expanded=true]') || !!el.querySelector(WRITES) || (!!at && at !== own))
    }
    const later = () => queueMicrotask(look)
    const watch = new MutationObserver(look)
    watch.observe(el, { subtree: true, childList: true, attributeFilter: ['aria-expanded'] })
    document.addEventListener('focusin', look)
    document.addEventListener('focusout', later)
    return () => {
      watch.disconnect()
      document.removeEventListener('focusin', look)
      document.removeEventListener('focusout', later)
    }
  }, [])
  // (A menu shuts before the press that shuts it is told here.)
  const freed = useRef(0)
  useLayoutEffect(() => (busy ? () => void (freed.current = performance.now()) : undefined), [busy])
  const runs = !paused && !held && !busy && !hidden

  const shown = useRef(onShown)
  shown.current = onShown
  const key = keyOf(person, story)
  useEffect(() => {
    if (open) shown.current(person, story)
    // (Once for each story, whatever else is drawn again.)
  }, [open, key])
  // The next picture is fetched while this one is looked at.
  const next = person.stories[at + 1] ?? (people[index + 1] && people[index + 1].stories[placeOf(people[index + 1])])
  const ahead = next?.src
  useEffect(() => {
    if (ahead) new Image().src = ahead
  }, [ahead])

  // ── The glass over it ──
  // What is under the buttons fades or slides for a moment: they look at it anew for as long.
  const looks = useRef(0)
  const look = useCallback(() => {
    const already = looks.current > 0
    looks.current = 0.4
    if (already) return
    getGlassEngine()?.drive((dt) => {
      const el = root.current
      el?.querySelectorAll('[data-glass-host]').forEach((host) => host.dispatchEvent(new Event('glass-measure')))
      looks.current = el ? looks.current - dt : 0
      return looks.current > 0
    })
  }, [])
  useEffect(look, [look, key, round, open])

  // How much room the buttons at the top and what is at the foot take.
  useLayoutEffect(() => {
    const el = frame.current!
    const measure = () => {
      el.style.setProperty('--story-controls', `${controls.current?.offsetWidth ?? 0}px`)
      const height = foot.current?.offsetHeight
      el.style.setProperty('--story-foot', height ? `${height + 12}px` : '0px')
    }
    const watch = new ResizeObserver(measure)
    if (controls.current) watch.observe(controls.current)
    if (foot.current) watch.observe(foot.current)
    measure()
    return () => watch.disconnect()
  }, [!!actions, person.id])
  // (The focus was in what is gone with the person: the keys go on from here.)
  useLayoutEffect(() => {
    if (document.activeElement === document.body) focusPane()
  }, [person.id, idOf(story)])

  // It comes out of the picture in the row, and goes back to the one it was browsed to.
  useLayoutEffect(() => {
    const box = frame.current!.getBoundingClientRect()
    const from = buttonOf(person.id)?.getBoundingClientRect()
    const seen = from && from.width > 0 && from.right > 0 && from.left < innerWidth && from.bottom > 0 && from.top < innerHeight
    page.current!.style.transformOrigin = seen ? `${from.left + from.width / 2 - box.left}px ${from.top + from.width / 2 - box.top}px` : ''
    // (As it opens and as it closes.)
  }, [open])

  // ── A finger on it ──
  const drag = useRef<{ id: number; x: number; y: number; t: number; what: 'press' | 'turn' | 'pull'; rtl: number; busy: boolean } | null>(null)
  const trail = useRef<{ x: number; y: number; t: number }[]>([])
  const calm = useRef(0)
  useEffect(() => () => clearTimeout(calm.current), [])
  const quiet = (on: boolean) => root.current?.toggleAttribute('data-quiet', on)
  const pull = (x: number, y: number) => {
    const { style } = frame.current!
    style.setProperty('--story-x', `${x}px`)
    style.setProperty('--story-y', `${y}px`)
    style.setProperty('--story-s', `${1 - 0.25 * clamp(y / (innerHeight * 0.6))}`)
  }
  const letGo = () => {
    clearTimeout(calm.current)
    drag.current = null
    root.current?.removeAttribute('data-held')
    quiet(false)
    pull(0, 0)
    setHeld(false)
  }
  const onPointerDown = (event: PointerEvent) => {
    // (A second finger: neither a press nor a pull.)
    if (drag.current) return letGo()
    if (!open || event.button !== 0 || (event.target as Element).closest('a, button, input, textarea, select')) return
    drag.current = { id: event.pointerId, x: event.clientX, y: event.clientY, t: event.timeStamp, what: 'press', rtl: getComputedStyle(event.currentTarget).direction === 'rtl' ? -1 : 1, busy: busy || performance.now() - freed.current < 50 }
    trail.current = []
    setHeld(true)
    clearTimeout(calm.current)
    calm.current = window.setTimeout(quiet, TAP, true)
    if (track.current) ownsTap(track.current)
  }
  const onPointerMove = (event: PointerEvent) => {
    const now = drag.current
    if (!now || now.id !== event.pointerId) return
    // (It was let go of outside the window.)
    if (event.pointerType === 'mouse' && !event.buttons) return letGo()
    const [dx, dy] = [event.clientX - now.x, event.clientY - now.y]
    if (now.what === 'press') {
      if (Math.hypot(dx, dy) < SLOP) return
      now.what = Math.abs(dx) > Math.abs(dy) ? 'turn' : 'pull'
      root.current?.setAttribute('data-held', '')
      track.current?.setPointerCapture(event.pointerId)
      clearTimeout(calm.current)
      quiet(true)
    }
    trail.current.push({ x: event.clientX, y: event.clientY, t: event.timeStamp })
    if (trail.current.length > 40) trail.current.shift()
    // (Where there is nobody more it only gives, and upwards too.)
    if (now.what === 'turn') pull(people[index - Math.sign(dx) * now.rtl] ? dx : dx * 0.25, 0)
    else pull(0, dy > 0 ? dy : dy * 0.15)
  }
  const onPointerUp = (event: PointerEvent) => {
    const now = drag.current
    if (!now || now.id !== event.pointerId) return
    const [dx, dy] = [event.clientX - now.x, event.clientY - now.y]
    const first = trail.current.find((point) => event.timeStamp - point.t < 100)
    const end = trail.current.at(-1)
    const time = first && end && event.timeStamp - end.t < 80 ? end.t - first.t : 0
    const [vx, vy] = time > 8 ? [((end!.x - first!.x) / time) * 1000, ((end!.y - first!.y) / time) * 1000] : [0, 0]
    const width = frame.current?.offsetWidth ?? 1
    letGo()
    if (event.type !== 'pointerup') return
    // (What lies there next, or the page behind, is not pressed with the same finger.)
    if (track.current) ownsTap(track.current)()
    if (now.what === 'press') {
      // (It was to end the writing, or to shut a menu. No click follows a tap, and so no focus either.)
      if (now.busy) {
        if (root.current?.querySelector(WRITES)) focusPane()
        return
      }
      if (event.timeStamp - now.t > TAP) return
      const { left } = frame.current!.getBoundingClientRect()
      const share = (event.clientX - left) / width
      step((now.rtl > 0 ? share : 1 - share) < BACK ? -1 : 1, event.nativeEvent)
    } else if (now.what === 'turn') {
      // (Thrown back against the way it was pulled, it only goes back.)
      const way = Math.abs(vx) > TURN.speed ? Math.sign(vx) : Math.abs(dx) > width * TURN.by ? Math.sign(dx) : 0
      if (way && way * dx > 0) turn((-way * now.rtl) as 1 | -1)
    } else if (dy > AWAY.by ? vy > -AWAY.speed : vy > AWAY.speed) away('swipe', event.nativeEvent)
  }

  keys.current = (event) => {
    const target = event.target as Element
    if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.altKey || target.closest('input, textarea, select, [contenteditable], [role=menu]')) return
    const forward = getComputedStyle(root.current!).direction === 'rtl' ? 'ArrowLeft' : 'ArrowRight'
    const { key } = event
    if (key === 'ArrowRight' || key === 'ArrowLeft') step(key === forward ? 1 : -1, event.nativeEvent)
    else if (key === 'PageDown' || key === 'PageUp') turn(key === 'PageDown' ? 1 : -1)
    else if (key === 'Home' || key === 'End') go(person, key === 'Home' ? 0 : person.stories.length - 1)
    else if (key === ' ' && !target.closest('button, a')) setPaused(!paused)
    else return
    event.preventDefault()
  }

  const fade = 'transition-opacity duration-200 ease-out group-data-[quiet]/stories:pointer-events-none group-data-[quiet]/stories:opacity-0 group-data-[starting-style]/story:opacity-0 group-data-[ending-style]/story:opacity-0 group-data-[ending-style]/story:duration-150'
  const side = (by: 1 | -1) => (
    <GlassButton
      size="lg"
      backdrop={ROOT}
      aria-label={by < 0 ? words.previous : words.next}
      onClick={(event) => step(by, event.nativeEvent)}
      // (On a phone the picture itself is pressed: they are there for who does not, and are seen once they have the focus.)
      className={`${BUTTON_SQUARE.lg} ${DISC} absolute! top-1/2 -mt-6 ${by < 0 ? 'start-3 [@media(min-width:40rem)_and_(min-height:30rem)]:-start-16' : 'end-3 [@media(min-width:40rem)_and_(min-height:30rem)]:-end-16'} pointer-events-none opacity-0 focus-visible:opacity-100 [@media(min-width:40rem)_and_(min-height:30rem)]:pointer-events-auto [@media(min-width:40rem)_and_(min-height:30rem)]:opacity-100`}
    >
      <Glyph name={by < 0 ? 'chevron-left' : 'chevron-right'} />
    </GlassButton>
  )
  return (
    <div ref={root} data-glass-story-viewer="" className="group/stories absolute inset-0 grid place-items-center overflow-clip bg-neutral-700/1 text-white dark:bg-neutral-950/1">
      {/* (One element for the dark and the blur: under a parent that fades there would be no page to blur.) */}
      <div
        data-glass-skip=""
        onClick={(event) => event.detail < 2 && away('outside-press', event.nativeEvent)}
        className="absolute inset-0 bg-black/75 backdrop-blur-xl transition-opacity duration-200 ease-out group-data-[ending-style]/story:opacity-0 group-data-[ending-style]/story:duration-150 group-data-[starting-style]/story:opacity-0"
      />
      <div ref={frame} className={`relative size-full ${CARD}`}>
        <div
          ref={page}
          className={`absolute inset-0 overflow-clip transition-[scale,opacity] ${EASE} motion-reduce:transition-opacity! motion-reduce:duration-200 group-data-[ending-style]/story:scale-[0.2] group-data-[ending-style]/story:opacity-0 group-data-[ending-style]/story:duration-200 group-data-[starting-style]/story:scale-[0.2] group-data-[starting-style]/story:opacity-0 motion-reduce:scale-100! [@media(min-width:40rem)_and_(min-height:30rem)]:rounded-3xl`}
        >
          <div
            className={`absolute inset-0 transition-[translate,scale] ${EASE} group-data-[held]/stories:transition-none`}
            style={{ translate: '0 var(--story-y,0px)', scale: 'var(--story-s,1)' }}
          >
            <div
              ref={track}
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={onPointerUp}
              onPointerCancel={onPointerUp}
              onContextMenu={(event) => drag.current && event.preventDefault()}
              className={`absolute inset-y-0 start-0 cursor-pointer touch-none select-none [-webkit-touch-callout:none] [--story-way:-1] rtl:[--story-way:1] ${last.slides ? `transition-[translate] ${EASE}` : ''} group-data-[held]/stories:transition-none`}
              style={{ width: `calc(${people.length} * (100% + ${GAP}px))`, translate: `calc(${index / people.length} * var(--story-way) * 100% + var(--story-x,0px))` }}
            >
              {people.map(
                (one, i) =>
                  Math.abs(i - index) < 2 && (
                    <div key={one.id} inert={i !== index} className="absolute inset-y-0 overflow-clip [@media(min-width:40rem)_and_(min-height:30rem)]:rounded-3xl" style={{ width: `calc(${100 / people.length}% - ${GAP - 0.01}px)`, insetInlineStart: `${(i / people.length) * 100}%` }}>
                      <Part
                        person={one}
                        at={placeOf(one)}
                        round={i === index ? round : 0}
                        duration={duration}
                        open={open}
                        front={i === index}
                        runs={runs}
                        loud={loud}
                        words={words}
                        onEnd={() => step(1)}
                        onSilenced={() => setLoud(false)}
                        onLook={look}
                      />
                    </div>
                  ),
              )}
            </div>
          </div>
        </div>
        <div ref={controls} className={`absolute end-3 top-[calc(max(0.75rem,env(safe-area-inset-top))+0.8125rem)] flex gap-2 ${fade}`}>
          <GlassButton backdrop={ROOT} aria-label={paused ? words.play : words.pause} onClick={() => setPaused(!paused)} className={`${BUTTON_SQUARE.md} ${DISC}`}>
            <Glyph key={String(paused)} name={paused ? 'play' : 'pause'} />
          </GlassButton>
          {story.video && (
            <GlassButton backdrop={ROOT} aria-label={loud ? words.soundOff : words.soundOn} onClick={() => setLoud(!loud)} className={`${BUTTON_SQUARE.md} ${DISC}`}>
              <svg key={String(loud)} aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="size-4.5">
                <path d={`M11 5.5 7 9H4a.8.8 0 0 0-.8.8v4.4A.8.8 0 0 0 4 15h3l4 3.5z${loud ? 'M15 9.3a4 4 0 0 1 0 5.4M17.7 6.7a7.6 7.6 0 0 1 0 10.6' : 'm5-9 5 5m0-5-5 5'}`} />
              </svg>
            </GlassButton>
          )}
          <GlassButton backdrop={ROOT} aria-label={words.close} onClick={(event) => away('close-press', event.nativeEvent)} className={`${BUTTON_SQUARE.md} ${DISC}`}>
            <Glyph name="close" />
          </GlassButton>
        </div>
        {actions && (
          // (Another one for each person: what is written to one is not sent to the next.)
          <div key={person.id} ref={foot} className={`absolute inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom),var(--keyboard-inset,0px))] flex items-center gap-2 ${fade}`}>
            {typeof actions === 'function' ? actions(person, story) : actions}
          </div>
        )}
        <div className={fade}>
          {side(-1)}
          {side(1)}
        </div>
      </div>
      <span role="status" className="sr-only fixed!">
        {`${person.name}, ${words.count(at + 1, person.stories.length)}: ${story.alt}`}
      </span>
    </div>
  )
}

/** Nobody has a story, or nobody is left while it is open: the page is given back. */
function Nobody({ away }: { away: () => void }) {
  const go = useRef(away)
  useEffect(() => go.current(), [])
  return null
}

// ── The row, and all of it ──────────────────────────────────────────────────

export function GlassStoryViewer({
  people: given,
  row = true,
  open,
  defaultOpen,
  onOpenChange,
  person: ownPerson,
  defaultPerson,
  onPersonChange,
  onSeen,
  duration = STAYS,
  actions,
  labels,
  className = '',
  ...rest
}: GlassStoryViewerProps) {
  useFullWindow()
  const words: Words = { ...WORDS, ...labels }
  const people = given.filter(({ stories }) => stories.length)
  const pane = useGoesAlong({ open, defaultOpen, onOpenChange }, createDialogController)
  const control = pane.controller
  const [asked, setPerson] = useValue(ownPerson, defaultPerson ?? '', onPersonChange)

  // Whoever is shown may be taken off the row meanwhile: the one who has come to their place is next.
  const place = useRef(0)
  const found = people.findIndex(({ id }) => id === asked)
  const index = found < 0 ? clamp(place.current, 0, Math.max(0, people.length - 1)) : found
  useEffect(() => void (place.current = index))

  const [seen, setSeen] = useState<ReadonlySet<string>>(new Set())
  const isSeen = (person: GlassStoryPerson, story: GlassStory) => !!story.seen || seen.has(keyOf(person, story))
  const told = useRef(new Set<string>())

  const buttons = useRef(new Map<string, HTMLElement>())
  const list = useRef<HTMLUListElement>(null)
  useRoving(list, 'button')
  const keys = useRef<(event: KeyboardEvent) => void>(() => {})

  return (
    <>
      {row && people.length > 0 && (
        <nav aria-label={words.stories} className={`not-prose [:where(&)]:relative min-w-0 max-w-full ${className}`} {...rest}>
          <ul ref={list} className={`relative flex gap-3 overflow-x-auto overscroll-x-contain p-2 ${NO_BARS}`}>
            {people.map((person) => {
              const each = person.stories.map((story) => isSeen(person, story))
              const fresh = each.filter((one) => !one).length
              return (
                <li key={person.id} className="shrink-0">
                  {/* kit-ok: it is the picture and the name itself, two rows high; a soft button is one */}
                  <button
                    ref={(el) => {
                      if (el) buttons.current.set(person.id, el)
                      else buttons.current.delete(person.id)
                    }}
                    type="button"
                    aria-haspopup="dialog"
                    onClick={(event) => {
                      setPerson(person.id)
                      void control.open({ reason: 'trigger-press', event: event.nativeEvent })
                    }}
                    className={`flex w-18 cursor-pointer flex-col items-center gap-2.5 rounded-2xl pt-1.5 pb-1 select-none ${PRESS} ${FOCUS}`}
                  >
                    <span className="relative">
                      <GlassAvatar aria-hidden size="xl" name={person.name} src={person.src} className="block!" />
                      <Ring seen={each} />
                    </span>
                    <span dir="auto" className={`w-full truncate text-center text-xs ${fresh ? 'font-semibold' : 'font-medium opacity-70'}`}>{person.name}</span>
                    <span className="sr-only">{fresh ? words.fresh(fresh) : words.seen}</span>
                  </button>
                </li>
              )
            })}
          </ul>
          <GlassScrollBar axis="x" />
        </nav>
      )}
      <Dialog {...pane} onOpenChange={heedless(pane.onOpenChange)}>
        <DialogContent
          // The glass of the page behind it does not picture it.
          data-glass-skip=""
          aria-label={words.stories}
          initialFocus="content"
          finalFocus={() => buttons.current.get(people[index]?.id)}
          onKeyDown={(event) => keys.current(event)}
          className="group/story fixed inset-0 m-0 size-auto max-h-none max-w-none border-0 bg-transparent p-0 outline-none"
          render={(props, state) => (
            <div {...props}>
              {people.length > 0 ? (
                <Viewer
                  people={people}
                  index={index}
                  setPerson={setPerson}
                  seen={isSeen}
                  onShown={(person, story) => {
                    const key = keyOf(person, story)
                    if (told.current.has(key)) return
                    told.current.add(key)
                    setSeen(new Set(told.current))
                    onSeen?.(story, person)
                  }}
                  open={state.open}
                  away={(reason, event) => void control.close({ reason, event })}
                  buttonOf={(id) => buttons.current.get(id)}
                  {...{ keys, duration, actions, words }}
                />
              ) : (
                <Nobody away={() => void control.close()} />
              )}
            </div>
          )}
        />
      </Dialog>
    </>
  )
}

export default GlassStoryViewer

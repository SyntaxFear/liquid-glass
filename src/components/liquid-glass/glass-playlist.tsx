'use client'

// GlassPlaylist — songs one after another: the player of the one that is on, and under it the list of them all.
//
//   | [▣] Night Tram                      |
//   |     Loma & Co                       |
//   | ıı|ı●ıı|ıı|ı|ıı                      |
//   |        ⏮   ( ▶ )   ⏭                |
//   | Songs                       ⤨   ↻   |
//   | [▶] Night Tram                 0:09 |      a press plays a song; a press on the one that is on stops it
//   | [▣] Rain on Rustaveli          0:09 |
//
//   <GlassPlaylist tracks={[{ id: 'tram', title: 'Night Tram', artist: 'Loma & Co', src: '/tram.mp3', cover: <img src="/tram.jpg" alt="" />, duration: 214 }]} />
//   <GlassPlaylist tracks={queue} value={song} onValueChange={setSong} trackActions={(track) => [remove(track)]} />
//
// At the end of a song the next one begins. After the last one it is quiet, or begins again with `repeat`; Shuffle
// plays each song once before any comes twice. A song that is on goes on playing when it is taken off the list,
// and the one that has come to its place is next.
// With `value` which song it is is yours: it plays once you have agreed.
//
// The player is a GlassAudioPlayer and the rows are GlassItems, on one GlassPanel: however long the list, there is
// one pane of glass. Needs @ui-sdk/core and @ui-sdk/react. Under reduced motion the list jumps to its song.
// Without WebGL2 the panel is a plain frosted one. COPY VERBATIM. MIT, see LICENSE.

import { useEffect, useId, useImperativeHandle, useLayoutEffect, useRef, useState, type HTMLAttributes, type ReactNode, type Ref, type RefObject } from 'react'

import { GlassAudioPlayer, type GlassAudioPlayerLabels } from './glass-audio-player'
import { GlassEmptyState } from './glass-empty-state'
import { GlassItem, GlassItemGroup, type GlassItemSwipeAction } from './glass-item'
import { play, useGlassClock, useGlassMedia } from './glass-media'
import { GlassPanel } from './glass-panel'
import { FOCUS_INSIDE, Glyph, TONE, noWider, mostly, onlyMost, ownHeight, across, ownWidth, still, useValue, type GlassTone } from './glass-parts'
import { GlassScrollBar, NO_BARS } from './glass-scroll-bar'
import { GlassSoftButton } from './glass-soft-button'

export type GlassPlaylistTrack = {
  /** What it is known by. */
  id: string
  title: string
  artist?: string
  /** The address of the file. */
  src: string
  /** A picture, cut to a square. Without one the row has its number. */
  cover?: ReactNode
  /** How long it is (seconds): shown in its row. */
  duration?: number
  /** How loud it is along the way, 0 to 1: GlassAudioPlayer reads it from the file otherwise. */
  peaks?: number[]
  /** It cannot be played, and is passed over. */
  disabled?: boolean
}

export type GlassPlaylistRepeat = 'off' | 'all' | 'one'

/** The words of the player, and those of the list. */
export type GlassPlaylistLabels = GlassAudioPlayerLabels & {
  shuffle: string
  /** The button that goes from off to all to one. */
  repeat: string
  /** Its name while it is one song that is repeated. */
  repeatOne: string
  /** Where there is no song. */
  empty: string
  /** A song without a title. */
  untitled: string
}

const LABELS = { shuffle: 'Shuffle', repeat: 'Repeat', repeatOne: 'Repeat one', empty: 'No songs', untitled: 'Untitled' }

export type GlassPlaylistProps = {
  /** The songs, in order. */
  tracks: GlassPlaylistTrack[]
  /** The song that is on, by its `id`, when that is yours to keep; `null` for none yet. */
  value?: string | null
  /** The song that is on at first. Default `null`: the first one stands ready. */
  defaultValue?: string | null
  /** Runs with the `id` of the song that comes on. */
  onValueChange?: (id: string) => void
  /** Whether the songs come in any order, when that is yours to keep. */
  shuffle?: boolean
  /** Whether they do at first. Default false. */
  defaultShuffle?: boolean
  onShuffleChange?: (shuffle: boolean) => void
  /** What comes after the end: `off`, `all` from the beginning, `one` song again and again. When it is yours to keep. */
  repeat?: GlassPlaylistRepeat
  /** What it is at first. Default `off`. */
  defaultRepeat?: GlassPlaylistRepeat
  onRepeatChange?: (repeat: GlassPlaylistRepeat) => void
  /** Over the list. Default `Songs`. */
  title?: ReactNode
  /** What one can do with a song: in a menu at its row's end, and under a finger that draws it aside. As GlassItem's `swipeActions`. */
  trackActions?: (track: GlassPlaylistTrack) => GlassItemSwipeAction[]
  /** What a screen reader says for that menu's button, before the song. Default `More`. */
  moreLabel?: string
  /** What the button of the speed goes round. Default none: there is no such button. */
  speeds?: number[]
  /** Colour of what has been played, and of the buttons. Default `blue`. */
  tone?: GlassTone
  /** Its words, in the page's language; the ones you leave out are English. */
  labels?: Partial<GlassPlaylistLabels>
  /** The language the times are written in. Default: the page's. */
  locale?: string
  /** The `<audio>` itself. */
  ref?: Ref<HTMLAudioElement>
  /** On the panel: its width, its corners, a height (the list scrolls in it). */
  className?: string
} & Omit<HTMLAttributes<HTMLDivElement>, 'title' | 'children' | 'className' | 'defaultValue'>

/** A parent may take this long (ms) to agree: until then the next press goes on from what was asked for. */
const ANSWER = 300
/** From so many songs on, only the rows in sight are drawn. */
const MANY = 50
/** A song that was pressed plays when it comes this soon (ms). Later, it is somebody else who has put it on. */
const WANTED = 3000

const SIGNS = {
  shuffle: 'M17 4l3 3-3 3M17 14l3 3-3 3M4 7h3c2.2 0 3.2 1.4 5 5s2.8 5 5 5h3M4 17h3c1.5 0 2.5-.7 3.4-2M13.6 9c.9-1.3 1.9-2 3.4-2h3',
  all: 'M17 2.8l3 3-3 3M4 11.5V9.8a4 4 0 0 1 4-4h12M7 21.2l-3-3 3-3M20 12.5v1.7a4 4 0 0 1-4 4H4',
  one: 'M17 2.8l3 3-3 3M4 11.5V9.8a4 4 0 0 1 4-4h12M7 21.2l-3-3 3-3M20 12.5v1.7a4 4 0 0 1-4 4H4M11 10.6l1.6-.9v4.7',
}
const Sign = ({ name }: { name: keyof typeof SIGNS }) => (
  <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round">
    <path d={SIGNS[name]} />
  </svg>
)

/** `useValue`, and what it will be once a parent that takes its time has agreed (`next`). */
function useAsked<T>(value: T | undefined, initial: T, onChange?: (value: T) => void) {
  const [now, set] = useValue(value, initial, onChange)
  const asked = useRef<{ to: T; until: number }>(undefined)
  const next = () => (asked.current && performance.now() < asked.current.until ? asked.current.to : now)
  const ask = (to: T) => {
    asked.current = { to, until: performance.now() + ANSWER }
    set(to)
  }
  return { now, next, ask }
}

/** `ids` in any order, `first` before all others. */
function mixed(ids: string[], first?: string) {
  const all = ids.filter((id) => id !== first)
  for (let i = all.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[all[i], all[j]] = [all[j], all[i]]
  }
  return first !== undefined && ids.includes(first) ? [first, ...all] : all
}

/** The order of a shuffle, which holds however the list changes. */
function useOrder(tracks: GlassPlaylistTrack[]) {
  const order = useRef<string[]>([])
  const ids = tracks.filter((track) => !track.disabled).map((track) => track.id)
  return {
    /** From here on, in another order. */
    begin: (now?: string) => void (order.current = mixed(ids, now)),
    /** The one that is picked is on now: what has been played stays played. */
    pick: (id: string, now?: string) => {
      if (!order.current.length) order.current = mixed(ids, now)
      const rest = order.current.filter((one) => one !== id)
      rest.splice(rest.indexOf(now ?? '') + 1, 0, id)
      order.current = rest
    },
    step: (now: string | undefined, by: 1 | -1, round: boolean) => {
      const known = order.current.filter((id) => id === now || ids.includes(id))
      const added = ids.filter((id) => !known.includes(id))
      order.current = known.length ? [...known, ...mixed(added)] : mixed(ids, now)
      const to = order.current[order.current.indexOf(now ?? '') + by]
      if (to !== undefined || !round) return to
      // (Once round: another order, that does not begin with the song that has just been heard.)
      const again = mixed(ids)
      if (again.length > 1 && again[0] === now) again.push(again.shift()!)
      order.current = again
      return again.at(by > 0 ? 0 : -1)
    },
  }
}

/** The next one that can be played, from `at` on. */
function beside(tracks: GlassPlaylistTrack[], at: number, by: 1 | -1, round: boolean) {
  const count = tracks.length
  for (let i = 1; i <= count; i++) {
    const to = at + by * i
    if (!round && (to < 0 || to >= count)) return
    const track = tracks[((to % count) + count) % count]
    if (!track.disabled) return track.id
  }
}

export function GlassPlaylist({ tracks, value, defaultValue = null, onValueChange, className = '', labels, title = 'Songs', ...rest }: GlassPlaylistProps) {
  const song = useAsked<string | null>(value, defaultValue, onValueChange as (id: string | null) => void)
  const at = tracks.findIndex((track) => track.id === song.now)
  // The one that is on is remembered: it plays on when the list has lost it.
  const [last, setLast] = useState<{ track: GlassPlaylistTrack; at: number } | null>(null)
  if (at >= 0 && (last?.track !== tracks[at] || last.at !== at)) setLast({ track: tracks[at], at })
  const kept = last && last.track.id === song.now ? last : null
  const track = tracks[at] ?? kept?.track ?? tracks.find((one) => !one.disabled) ?? tracks[0]
  const words = { ...LABELS, ...labels }
  const width = ownWidth(className) ? across(className) : onlyMost(className) ? mostly(className, 'w-[min(20rem,100%)]') : 'w-80'
  const look = `flex min-w-0 flex-col ${noWider(className)} ${width} ${/(^|\s)!?rounded-/.test(className) ? '' : 'rounded-[28px]'} [:where(&)]:text-start ${className}`
  if (!track) {
    const { shuffle, defaultShuffle, onShuffleChange, repeat, defaultRepeat, onRepeatChange, trackActions, moreLabel, speeds, tone, locale, ref, ...own } = rest
    return (
      <GlassPanel {...own} className={look}>
        <GlassEmptyState size="sm" title={words.empty} />
      </GlassPanel>
    )
  }
  return <Songs {...rest} tracks={tracks} track={track} place={at >= 0 ? at : kept ? kept.at - 0.5 : tracks.indexOf(track)} song={song} words={words} title={title} look={look} fills={ownHeight(className)} />
}

type SongsProps = Omit<GlassPlaylistProps, 'value' | 'defaultValue' | 'onValueChange' | 'className' | 'labels'> & {
  /** The one that is on, or stands ready. */
  track: GlassPlaylistTrack
  /** Where it is in the list: between two rows when it is no longer there. */
  place: number
  song: ReturnType<typeof useAsked<string | null>>
  words: Partial<GlassAudioPlayerLabels> & typeof LABELS
  look: string
  /** The panel has a height of yours. */
  fills: boolean
}

function Songs({
  tracks,
  track,
  place,
  song,
  words,
  title,
  look,
  fills,
  shuffle,
  defaultShuffle = false,
  onShuffleChange,
  repeat,
  defaultRepeat = 'off',
  onRepeatChange,
  trackActions,
  moreLabel,
  speeds = [],
  tone = 'blue',
  locale,
  ref,
  ...rest
}: SongsProps) {
  const id = useId()
  const audio = useRef<HTMLAudioElement>(null)
  useImperativeHandle(ref, () => audio.current!, [])
  const media = useGlassMedia(audio)
  const clock = useGlassClock(locale)
  const mixes = useAsked(shuffle, defaultShuffle, onShuffleChange)
  const repeats = useAsked(repeat, defaultRepeat, onRepeatChange)
  const order = useOrder(tracks)
  const list = useRef<HTMLDivElement>(null)
  /** The address it is read from. (Signed anew each time the list is fetched, it is still the same song: it goes on, and the new one is taken when it begins or the old one no longer comes.) */
  const file = useRef(track)
  if (file.current.id !== track.id || !audio.current?.currentTime || audio.current.error) file.current = track

  const again = () => {
    const el = audio.current
    if (!el) return
    el.currentTime = 0
    play(el)
  }
  /** The song that was pressed, or whose turn it is: it plays as soon as it is on. */
  const wanted = useRef<{ id: string; until: number }>(undefined)
  /** Somebody is listening, even if the file of this one does not come. */
  const listens = useRef(false)
  const put = (id: string, plays: boolean) => {
    listens.current = plays || media.playing
    wanted.current = plays ? { id, until: performance.now() + WANTED } : undefined
    song.ask(id)
  }
  const step = (by: 1 | -1, plays: boolean, round: boolean) => {
    const now = song.next() ?? track.id
    const at = tracks.findIndex((one) => one.id === now)
    // (Gone from the list, it stood before the one that has its place now.)
    const from = at >= 0 ? at : Number.isInteger(place) ? place : by > 0 ? place - 0.5 : place + 0.5
    const to = mixes.next() ? order.step(now, by, round) : beside(tracks, from, by, round)
    if (to === undefined) return false
    if (to === track.id && to === now) plays || media.playing ? again() : audio.current && (audio.current.currentTime = 0)
    else put(to, plays)
    return true
  }
  /** The song whose turn came by itself, and how many of those did not come one after another. */
  const turn = useRef<string>(undefined)
  const skipped = useRef(0)
  /** After its end, or after a file that did not come when its turn did: that is passed over. (One that was pressed says so, and stays.) */
  const goOn = (ended: boolean) => {
    if (!ended && (turn.current !== track.id || ++skipped.current >= tracks.length)) return
    if (step(1, true, repeats.next() === 'all')) turn.current = song.next() ?? undefined
  }
  const next = () => {
    const plays = media.playing || (media.failed && listens.current)
    skipped.current = 0
    step(1, plays, true)
    turn.current = plays ? (song.next() ?? undefined) : undefined
  }
  const press = ({ id }: GlassPlaylistTrack) => {
    const el = audio.current
    if (!el) return
    turn.current = undefined
    if (id !== track.id) {
      order.pick(id, track.id)
      return put(id, true)
    }
    // (One that did not come is asked for again.)
    if (media.failed) el.load()
    if (el.paused) play(el)
    else el.pause()
  }

  const before = useRef(track)
  useLayoutEffect(() => {
    const was = before.current
    before.current = track
    if (was.id === track.id) return
    // (The same file twice in the list: it would go on where it was.)
    const el = audio.current
    if (was.src === track.src && el) {
      if (el.error) el.load()
      else el.currentTime = 0
    }
    if (wanted.current?.id === track.id && performance.now() < wanted.current.until) play(audio.current)
    wanted.current = undefined
  }, [track])

  // Nothing is on any more: so it is quiet.
  const none = song.now === null
  const was = useRef(none)
  useEffect(() => {
    if (none && !was.current) audio.current?.pause()
    was.current = none
  }, [none])

  useKept(list, track.id)

  const on = `opacity-100! ${TONE[tone].solid}`
  return (
    <GlassPanel role="group" aria-label={typeof title === 'string' ? title : undefined} {...rest} className={look}>
      <GlassAudioPlayer
        ref={audio}
        variant="card"
        src={file.current.src}
        title={track.title || words.untitled}
        artist={track.artist}
        cover={track.cover}
        duration={track.duration}
        peaks={track.peaks}
        speeds={speeds}
        tone={tone}
        labels={words}
        locale={locale}
        loop={repeats.now === 'one'}
        onPrevious={() => step(-1, media.failed && listens.current, repeats.next() === 'all') || (audio.current && (audio.current.currentTime = 0))}
        onNext={next}
        onPlay={() => none && song.next() === null && song.ask(track.id)}
        onEnded={() => goOn(true)}
        onPlaying={() => (skipped.current = 0)}
        onError={() => goOn(false)}
        className="w-full shrink-0 rounded-none bg-transparent text-inherit"
      />
      <div className="flex shrink-0 items-center gap-1 ps-5 pe-3">
        <p id={`${id}-title`} className="min-w-0 flex-1 truncate text-[15px] leading-5 font-semibold">
          {title}
        </p>
        <GlassSoftButton
          variant="bare"
          iconOnly
          aria-label={words.shuffle}
          aria-pressed={mixes.now}
          onClick={() => {
            const to = !mixes.next()
            if (to) order.begin(track.id)
            mixes.ask(to)
          }}
          className={mixes.now ? on : ''}
        >
          <Sign key="shuffle" name="shuffle" />
        </GlassSoftButton>
        <GlassSoftButton
          variant="bare"
          iconOnly
          aria-label={repeats.now === 'one' ? words.repeatOne : words.repeat}
          aria-pressed={repeats.now !== 'off'}
          onClick={() => repeats.ask(({ off: 'all', all: 'one', one: 'off' } as const)[repeats.next()])}
          className={repeats.now === 'off' ? '' : on}
        >
          <Sign key={repeats.now === 'one' ? 'one' : 'all'} name={repeats.now === 'one' ? 'one' : 'all'} />
        </GlassSoftButton>
      </div>
      <div className={`relative flex min-h-0 flex-col ${fills ? 'flex-1' : ''}`}>
        <div ref={list} className={`min-h-0 overflow-y-auto rounded-b-[inherit] ${fills ? '' : 'max-h-72'} ${NO_BARS} ${FOCUS_INSIDE}`}>
          <GlassItemGroup variant="bare" aria-labelledby={`${id}-title`}>
            {tracks.map((one, i) => {
              const now = one.id === track.id
              return (
                <GlassItem
                  key={one.id}
                  title={<span className="block truncate">{one.title || words.untitled}</span>}
                  description={one.artist && <span className="block truncate">{one.artist}</span>}
                  media={<Mark cover={one.cover} number={i + 1} now={now} playing={now && media.playing} off={one.disabled} />}
                  meta={one.duration ? clock.show(one.duration) : undefined}
                  selected={now}
                  disabled={one.disabled}
                  swipeActions={trackActions?.(one)}
                  moreLabel={moreLabel}
                  onClick={(event) => (event.detail > 1 && now && (audio.current?.currentTime ?? 0) < 0.6 ? undefined : press(one))}
                  className={`group/song ${tracks.length > MANY ? '[content-visibility:auto] [contain-intrinsic-size:auto_56px]' : ''}`}
                />
              )
            })}
          </GlassItemGroup>
        </div>
        <GlassScrollBar of={list} />
      </div>
    </GlassPanel>
  )
}

/** The picture of a song, or its number; over it what a press does, on the one that is on and under the pointer. */
function Mark({ cover, number, now, playing, off }: { cover?: ReactNode; number: number; now: boolean; playing: boolean; off?: boolean }) {
  const sign = `absolute inset-0 grid place-items-center transition-opacity duration-150 ${now ? '' : off ? 'hidden' : 'opacity-0 [@media(hover:hover)]:group-hover/song:opacity-100'}`
  return (
    <span aria-hidden className={`relative grid shrink-0 place-items-center overflow-hidden rounded-[10px] [&_svg]:max-w-none ${cover ? 'size-10' : 'size-6'}`}>
      {cover ? (
        <span className="size-full *:size-full *:object-cover">{cover}</span>
      ) : (
        <span className={`text-[13px] tabular-nums transition-opacity duration-150 ${now ? 'opacity-0' : `text-current/70 ${off ? '' : '[@media(hover:hover)]:group-hover/song:opacity-0'}`}`}>{number}</span>
      )}
      <span className={`${sign} ${cover ? 'bg-black/45 text-white' : ''}`}>
        <Glyph name={playing ? 'pause' : 'play'} className={cover ? 'size-5' : 'size-4.5'} />
      </span>
    </span>
  )
}

/** The song that comes on is brought into sight, in the list alone: the page stands still. Not under a hand that is there. */
function useKept(list: RefObject<HTMLDivElement | null>, id: string) {
  const first = useRef(true)
  useEffect(() => {
    const el = list.current
    const row = el?.querySelector<HTMLElement>('[data-glass-item-row][data-selected]')
    const once = first.current
    first.current = false
    if (!el || !row) return
    const bring = (jump: boolean) => {
      const a = el.getBoundingClientRect()
      const b = row.getBoundingClientRect()
      const by = b.top < a.top ? b.top - a.top - 6 : b.bottom > a.bottom ? b.bottom - a.bottom + 6 : 0
      if (by) el.scrollBy({ top: by, behavior: jump || still() ? 'instant' : 'smooth' })
    }
    if (!el.matches(':hover, :focus-within')) bring(once)
    // In a tab that opens later the list has no size yet: the song comes into sight when it has one.
    let shut = !el.clientHeight
    const sized = new ResizeObserver(() => {
      if (shut && el.clientHeight) bring(true)
      shut = !el.clientHeight
    })
    sized.observe(el)
    return () => sized.disconnect()
  }, [list, id])
}

export default GlassPlaylist

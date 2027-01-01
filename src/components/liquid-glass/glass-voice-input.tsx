'use client'

// GlassVoiceInput — say it instead of typing it: a round button of glass that swells into a pill while it listens.
//
//   ( mic )      →      ( ×   ıı|ı||ı|ı|ıı   ● 0:07   ↑ )
//
//   <GlassVoiceInput onSend={({ blob, duration }) => upload(blob)} />
//   <GlassVoiceInput mode="hold" onSend={send} />                       // hold it and speak, let go to send
//   <GlassVoiceInput transcribe onTranscript={setText} onSend={send} />  // words too, while they are said
//
// Pressed, it asks for the microphone (never before), and the glass of the button is the pill: its end stays
// where it was, so the same place that began it sends it. The bars are how loud the voice is. Escape or the
// cross throws it away.
// With `mode="hold"` it listens for as long as it is held; slide away along the pill and let go there to throw it
// away. A tap leaves it open with its buttons, and so does the keyboard, so nothing needs to be held.
// `onSend` is given the recording as a Blob, in the format this browser records (audio/webm in Chrome, audio/ogg
// in Firefox, audio/mp4 in Safari): send its `type` along with it. With `transcribe` it is given the words as well, where the
// browser can hear them (Chrome and Safari have speech recognition, and may send the sound to a service of
// theirs for it; Firefox has none, and `text` is empty there).
// Where the microphone is refused, is not there or cannot be recorded, the pill says so in words.
//
// It takes the room it opens into from what stands beside it: `className` gives its open width (18rem by
// default), and `onOpenChange` tells you to make way. A player of this kit that is heard stops first.
// The browser's own MediaRecorder does the recording, and the rest of the behaviour is the kit's; the glass and
// its motion are the engine's. Needs UI SDK's packages, which GlassButton is built on. Under
// reduced motion it opens at once and the level is shown by light alone. Without WebGL2 it is a frosted pill.
// COPY VERBATIM. MIT, see LICENSE.

import { useEffect, useLayoutEffect, useRef, useState, type HTMLAttributes, type MouseEvent, type PointerEvent, type ReactNode, type RefObject } from 'react'

import { getGlassEngine, stepSpring, type Spring } from './engine'
import { BUTTON_FALLBACK, type GlassButtonSize } from './glass-button'
import { GlassLayer, GlassSwap, followGlass } from './glass-layer'
import { hush, useGlassClock } from './glass-media'
import { inlineFit, FOCUS, FOCUS_INSIDE, Glyph, noWider, ownsTap, PICKED, TONE } from './glass-parts'
import { GlassSoftButton } from './glass-soft-button'
import { GlassSpinner } from './glass-spinner'
import { GlassStatusDot } from './glass-status-dot'
import { DEFAULT_SURFACE, useGlassSurface } from './glass-surface'

export type GlassVoiceInputSize = Exclude<GlassButtonSize, 'xl'>

export type GlassRecording = {
  /** The sound, in the format this browser records: its `type` says which. */
  blob: Blob
  /** How long it is, in seconds. */
  duration: number
  /** With `transcribe`: what was said, as far as the browser heard it. */
  text: string
}

/** Why it cannot listen: the visitor or the page's rules said no, there is no microphone, or this browser does not record. */
export type GlassVoiceInputProblem = 'denied' | 'missing' | 'unsupported'

/** The words of it: what its buttons are called, and what it says when it cannot listen. */
export type GlassVoiceInputLabels = {
  record: string
  send: string
  cancel: string
  /** Said to a screen reader as it begins. */
  recording: string
  /** `hold`: beside the bars, while it is held. */
  slide: string
  /** `hold`: the same once it has gone far enough. */
  letGo: string
} & Record<GlassVoiceInputProblem, string>

const LABELS: GlassVoiceInputLabels = {
  record: 'Record a voice message',
  send: 'Send',
  cancel: 'Cancel',
  recording: 'Recording',
  slide: 'Slide to cancel',
  letGo: 'Let go to cancel',
  denied: 'No access to the microphone',
  missing: 'No microphone found',
  unsupported: 'Recording is not possible here',
}

export type GlassVoiceInputProps = {
  /** Runs with what was recorded, once it is sent. */
  onSend?: (recording: GlassRecording) => void
  /** `press`: a press begins and a second one sends. `hold`: it listens while it is held. Default `press`. */
  mode?: 'press' | 'hold'
  /** Hears the words too, where the browser can. Default false. */
  transcribe?: boolean
  /** With `transcribe`: runs with all that was heard so far, each time there is more; `final` once the browser is sure of it. */
  onTranscript?: (text: string, final: boolean) => void
  /** With `transcribe`: the language that is spoken, as `en-GB`. Default: the page's. */
  lang?: string
  /** It stops listening after so many seconds, and waits to be sent. Default: none. */
  maxDuration?: number
  /** Runs as it opens and as it closes: to make way for it. */
  onOpenChange?: (open: boolean) => void
  /** Runs when a recording is thrown away. */
  onCancel?: () => void
  /** Runs when it cannot listen. It says so itself, too. */
  onProblem?: (problem: GlassVoiceInputProblem) => void
  /** What to ask of the microphone, as `getUserMedia` takes it. Default: the browser's own choice. */
  constraints?: MediaTrackConstraints
  /** The format to record in, where the browser can; otherwise its own. */
  mimeType?: string
  /** `glass`, or `soft`: no glass of its own, for inside a surface that has it (GlassPromptInput). Default `glass`. */
  variant?: 'glass' | 'soft'
  /** The mark of the button that ends it, where that is not an arrow: a check, for words that go into a field. */
  sendIcon?: ReactNode
  /** 32, 40 or 48 px, as GlassButton. Default `md`. */
  size?: GlassVoiceInputSize
  /** It cannot be used, and is dimmed. Turned off while it listens, it throws that away. Default false. */
  disabled?: boolean
  /** Its words, in the page's language; the ones you leave out are English. */
  labels?: Partial<GlassVoiceInputLabels>
  /** On the glass: its width while it is open (`w-72` by default, `w-full`), and its place. */
  className?: string
} & Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'className' | 'lang'>

// ── The numbers ─────────────────────────────────────────────────────────────

/** Each size in px, and what stands in it: the round controls lie 4 px inside the pill. */
const SIZES: Record<GlassVoiceInputSize, { tall: number; row: string; round: string; text: string; mark: string }> = {
  sm: { tall: 32, row: 'h-[32px]', round: 'size-[24px]!', text: 'text-[13px]', mark: 'size-4' },
  md: { tall: 40, row: 'h-[40px]', round: 'size-[32px]!', text: 'text-[13px]', mark: 'size-[18px]' },
  lg: { tall: 48, row: 'h-[48px]', round: 'size-[40px]!', text: 'text-sm', mark: 'size-5' },
}
/** How its far edge goes out, about 1% past its place (a sheet's landing), and comes home: faster, and never past it. */
const PACE = { out: { omega: 18, zeta: 0.82 }, home: { omega: 28, zeta: 1 } }
/** Held for less than this (ms) it was a tap. Slid this far along (px) it will be thrown away. */
const TAP = 350
const AWAY = 96
/** The bars: how wide, how far apart (px), one every so many ms, and over how many px they fade at the far end. */
const BAR = { width: 3, gap: 2, every: 70, fade: 28 }
const UNLIT = { pointerLight: false }
/** What counts as silence and as loud (dB). */
const QUIET = -52
const LOUD = -14
/** The words may come a little after the sound has ended: they are waited for this long (ms). */
const LAST_WORDS = 1200

// ── What a browser hears with ───────────────────────────────────────────────

type Heard = { readonly length: number; [at: number]: { readonly isFinal: boolean; [at: number]: { transcript: string } } }
type Recognition = {
  lang: string
  continuous: boolean
  interimResults: boolean
  onresult: ((event: { results: Heard }) => void) | null
  onend: (() => void) | null
  start: () => void
  stop: () => void
  abort: () => void
}
type Hears = Window & { SpeechRecognition?: new () => Recognition; webkitSpeechRecognition?: new () => Recognition }

/** Writes down what is said until it is told to stop. A browser ends by itself at a silence: it is begun again. */
function listen(lang: string, tell: (text: string, final: boolean) => void) {
  const Kind = (window as Hears).SpeechRecognition ?? (window as Hears).webkitSpeechRecognition
  let before = ''
  let text = ''
  let over: (() => void) | null = null
  let began = 0
  const hears = Kind ? new Kind() : null
  const begin = () => {
    began = performance.now()
    try {
      hears?.start()
    } catch {}
  }
  if (hears) {
    hears.lang = lang
    hears.continuous = true
    hears.interimResults = true
    hears.onresult = ({ results }) => {
      const all = Array.from(results, (one) => one[0].transcript.trim()).filter(Boolean)
      text = [before, ...all].filter(Boolean).join(' ')
      tell(text, !!results.length && results[results.length - 1].isFinal)
    }
    hears.onend = () => {
      before = text
      if (over) over()
      // (One that ends as soon as it begins is not allowed to hear: it is left at that.)
      else if (performance.now() - began > 1000) begin()
    }
    begin()
  }
  return {
    /** The words, once the last of them have come. */
    end: () =>
      new Promise<string>((done) => {
        if (!hears) return done('')
        const timer = window.setTimeout(() => over?.(), LAST_WORDS)
        over = () => {
          clearTimeout(timer)
          hears.onresult = hears.onend = null
          done(text)
        }
        hears.stop()
      }),
    drop: () => {
      if (!hears) return
      hears.onresult = hears.onend = null
      hears.abort()
    },
  }
}

type Take = {
  /** How loud it is now, from 0 to 1. */
  level: () => number
  /** How long it has been listening, or did (seconds). */
  length: () => number
  /** It listens no more: its time was up, or the microphone has gone. */
  over: () => boolean
  /** It listens no more, and keeps what it has. */
  stop: () => void
  send: () => Promise<GlassRecording>
  drop: () => void
}

/** One recording. `ear` is made at the press itself: a browser lets a sound be looked at only from there on. `onOver` runs once it listens no more. */
function record(stream: MediaStream, ear: AudioContext, mimeType: string | undefined, words: ReturnType<typeof listen> | null, onOver: () => void): Take {
  const recorder = new MediaRecorder(stream, mimeType && MediaRecorder.isTypeSupported(mimeType) ? { mimeType } : undefined)
  const parts: Blob[] = []
  const began = performance.now()
  let ended = 0
  // (Only looked at, and connected to nothing that is heard.)
  const analyser = ear.createAnalyser()
  analyser.fftSize = 1024
  ear.createMediaStreamSource(stream).connect(analyser)
  const wave = new Float32Array(analyser.fftSize)
  const whole = new Promise<Blob>((done) => {
    recorder.ondataavailable = ({ data }) => data.size && parts.push(data)
    recorder.onstop = () => {
      ended ||= performance.now()
      close()
      onOver()
      done(new Blob(parts, { type: recorder.mimeType || parts[0]?.type }))
    }
  })
  // The light of the microphone goes out with it.
  const close = () => {
    for (const track of stream.getTracks()) track.stop()
    if (ear.state !== 'closed') void ear.close()
  }
  let text: Promise<string> | undefined
  const stop = () => {
    ended ||= performance.now()
    text ??= words?.end()
    if (recorder.state !== 'inactive') recorder.stop()
  }
  const length = () => ((ended || performance.now()) - began) / 1000
  recorder.start()
  return {
    level: () => {
      if (ended) return 0
      analyser.getFloatTimeDomainData(wave)
      const power = Math.sqrt(wave.reduce((sum, one) => sum + one * one, 0) / wave.length)
      return Math.min(1, Math.max(0, (20 * Math.log10(power || 1e-6) - QUIET) / (LOUD - QUIET)))
    },
    length,
    over: () => ended > 0,
    stop,
    send: async () => {
      stop()
      return { blob: await whole, duration: length(), text: (await text) ?? '' }
    },
    drop: () => {
      stop()
      words?.drop()
      close()
    },
  }
}

// ── What is seen of it ──────────────────────────────────────────────────────

/** How loud it has been: a bar for every moment, the newest at the end, going by. */
function Level({ take }: { take: Take | null }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const el = canvas.current
    const ctx = el?.getContext('2d')
    if (!el || !ctx || !take) return
    const pitch = BAR.width + BAR.gap
    const levels: number[] = []
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    let since = 0
    let peak = 0
    const step = (dt: number) => {
      // (What was heard stays there to be seen.)
      if (take.over()) return false
      peak = Math.max(peak, take.level())
      since += dt * 1000
      for (; since >= BAR.every; since -= BAR.every) {
        levels.unshift(peak)
        peak = 0
      }
      const { clientWidth: w, clientHeight: h } = el
      const dpr = Math.min(3, window.devicePixelRatio || 1)
      if (el.width !== Math.round(w * dpr) || el.height !== Math.round(h * dpr)) Object.assign(el, { width: Math.round(w * dpr), height: Math.round(h * dpr) })
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, w, h)
      ctx.fillStyle = getComputedStyle(el).color
      const count = Math.ceil(w / pitch) + 1
      levels.length = Math.min(levels.length, count)
      for (let i = 0; i < count; i++) {
        // (Under reduced motion nothing goes by: the row stands, and as much of it is lit as it is loud.)
        const loud = still ? 0.45 : (levels[i] ?? 0)
        const high = Math.max(BAR.width, loud * h)
        const x = w - (still ? i : i + since / BAR.every) * pitch + BAR.gap
        ctx.globalAlpha = still ? (1 - i / count <= (levels[0] ?? 0) ? 1 : 0.25) : Math.min(1, Math.max(0, x / BAR.fade)) * (i < levels.length ? 1 : 0.35)
        ctx.beginPath()
        ctx.roundRect(x, (h - high) / 2, BAR.width, high, BAR.width / 2)
        ctx.fill()
      }
      return true
    }
    const engine = getGlassEngine()
    if (engine) return engine.drive(step)
    const timer = setInterval(() => step(0.05), 50)
    return () => clearInterval(timer)
  }, [take])
  return <canvas ref={canvas} aria-hidden dir="ltr" className="h-5 w-full min-w-0 flex-1 rtl:-scale-x-100" />
}

/** The seconds, as they pass. */
function Elapsed({ take, most, onMost, locale }: { take: Take | null; most?: number; onMost: () => void; locale?: string }) {
  const clock = useGlassClock(locale)
  const [seconds, setSeconds] = useState(0)
  const latest = useRef(onMost)
  latest.current = onMost
  useEffect(() => {
    if (!take) return
    const look = () => {
      setSeconds(Math.floor(take.length()))
      if (most && take.length() >= most) latest.current()
    }
    look()
    const timer = setInterval(look, 100)
    return () => clearInterval(timer)
  }, [take, most])
  return (
    <span role="timer" className="shrink-0 leading-5 font-medium tabular-nums">
      {clock.show(seconds)}
    </span>
  )
}

/** The glass goes out to the width its classes give it, and home to a circle, and is measured on every frame on its way. */
function useSwell(host: RefObject<HTMLElement | null>, open: boolean, tall: number, onHome: () => void) {
  const state = useRef({ width: { x: tall, v: 0 } as Spring, open: false, release: null as (() => void) | null })
  const latest = useRef(onHome)
  latest.current = onHome
  useLayoutEffect(() => {
    const el = host.current
    const s = state.current
    if (!el || (s.open === open && open === false)) return
    s.open = open
    const from = s.release ? s.width.x : open ? tall : el.offsetWidth
    const rest = () => {
      s.release?.()
      s.release = null
      s.width.v = 0
      // (Open, its classes have it, and it follows its place.)
      el.style.width = open ? '' : `${tall}px`
      el.dispatchEvent(new Event('glass-measure'))
      if (!open) latest.current()
    }
    el.style.width = ''
    const goal = open ? el.offsetWidth : tall
    const engine = getGlassEngine()
    if (!engine || matchMedia('(prefers-reduced-motion: reduce)').matches) return rest()
    if (!s.release) s.width.v = 0
    s.width.x = from
    el.style.width = `${from}px`
    s.release?.()
    // (What stands beside it makes room, and has glass of its own.)
    if (el.parentElement) followGlass(el.parentElement)
    s.release = engine.drive((dt) => {
      if (!s.release) return false
      const moving = stepSpring(s.width, goal, open ? PACE.out : PACE.home, Math.min(dt, 1 / 30)) && (Math.abs(s.width.x - goal) > 0.2 || Math.abs(s.width.v) > 8)
      el.style.width = `${s.width.x.toFixed(2)}px`
      el.dispatchEvent(new Event('glass-measure'))
      if (!moving) rest()
      return moving
    })
  }, [host, open, tall])
  useEffect(() => {
    const s = state.current
    return () => {
      s.release?.()
      s.release = null
    }
  }, [])
}

const MIC = 'M12 3.5a3 3 0 0 0-3 3V12a3 3 0 0 0 6 0V6.5a3 3 0 0 0-3-3M5.5 11.5V12a6.5 6.5 0 0 0 13 0v-.5M12 18.5V21'

type Stage = 'idle' | 'asking' | 'on' | GlassVoiceInputProblem

export function GlassVoiceInput({
  onSend,
  mode = 'press',
  transcribe = false,
  onTranscript,
  lang,
  maxDuration,
  onOpenChange,
  onCancel,
  onProblem,
  constraints,
  mimeType,
  variant = 'glass',
  sendIcon,
  size = 'md',
  disabled = false,
  labels: ownLabels,
  className = '',
  style,
  onKeyDown,
  ...rest
}: GlassVoiceInputProps) {
  const { tall, row, round, text, mark } = SIZES[size]
  const words = { ...LABELS, ...ownLabels }
  const host = useRef<HTMLDivElement>(null)
  const main = useRef<HTMLButtonElement>(null)
  useEffect(() => void (main.current && ownsTap(main.current)), [])
  const surface = useGlassSurface(undefined, DEFAULT_SURFACE)
  const latest = useRef({ onSend, onTranscript, onOpenChange, onCancel, onProblem })
  latest.current = { onSend, onTranscript, onOpenChange, onCancel, onProblem }

  const [stage, setStage] = useState<Stage>('idle')
  const open = stage !== 'idle' && stage !== 'asking'
  // What it shows stays until the glass is home.
  const [seen, setSeen] = useState<{ stage: Stage; take: Take | null } | null>(null)
  const taken = useRef<Take | null>(null)
  /** Every press is a turn: what comes late, for one that is over, is let go of. */
  const turn = useRef(0)

  // While it is held: by whom, from where, and how far it has been slid.
  const hold = useRef<{ id: number; x: number; at: number } | null>(null)
  /** The click that ends a hold is no press of its own. */
  const spent = useRef(false)
  const [held, setHeld] = useState(false)
  const [slid, setSlid] = useState(0)
  /** The words it is slid towards, and from where on letting go throws it away: AWAY, or as far as they leave room. */
  const wayOut = useRef<HTMLSpanElement>(null)
  const far = useRef(AWAY)

  /** It waits to be sent, and listens no more. */
  const [over, setOver] = useState(false)
  const go = (next: Stage) => {
    setStage(next)
    if (next === 'idle' || next === 'asking') return
    setSeen({ stage: next, take: taken.current })
    // (Escape is for whoever pressed it: Safari gives a button no focus for a press. Somebody who writes elsewhere by now goes on.)
    if (document.activeElement?.contains(host.current)) main.current?.focus({ preventScroll: true })
  }
  const fail = (problem: GlassVoiceInputProblem) => {
    go(problem)
    latest.current.onProblem?.(problem)
  }
  const begin = async () => {
    const mine = ++turn.current
    setOver(false)
    if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === 'undefined' || typeof AudioContext === 'undefined') return fail('unsupported')
    hush()
    const ear = new AudioContext()
    let stream: MediaStream | null = null
    const drop = () => {
      stream?.getTracks().forEach((track) => track.stop())
      if (ear.state !== 'closed') void ear.close()
    }
    go('asking')
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: constraints ?? true })
    } catch (error) {
      drop()
      if (mine === turn.current) fail(error instanceof DOMException && /NotFound|NotReadable|Overconstrained/.test(error.name) ? 'missing' : 'denied')
      return
    }
    if (mine !== turn.current) return drop()
    void ear.resume()
    const hears = transcribe ? listen(lang ?? (document.documentElement.lang || navigator.language), (said, final) => mine === turn.current && latest.current.onTranscript?.(said, final)) : null
    try {
      taken.current = record(stream, ear, mimeType, hears, () => mine === turn.current && taken.current && setOver(true))
    } catch {
      hears?.drop()
      drop()
      return fail('unsupported')
    }
    go('on')
  }
  const send = () => {
    const take = taken.current
    if (!take) return
    taken.current = null
    setStage('idle')
    // (The last words may still come: this turn is over with the next press.)
    void take.send().then((recording) => latest.current.onSend?.(recording))
  }
  const cancel = () => {
    turn.current++
    hold.current = null
    setHeld(false)
    setSlid(0)
    const take = taken.current
    taken.current = null
    take?.drop()
    setStage('idle')
    // (The cross goes with the pill, and hands the focus on.)
    if (host.current?.contains(document.activeElement)) main.current?.focus({ preventScroll: true })
    if (take) latest.current.onCancel?.()
  }
  const live = useRef(cancel)
  live.current = cancel
  useEffect(() => {
    if (disabled) live.current()
  }, [disabled])
  // (A fieldset around it turns it off without a word to it: the microphone goes off with it all the same.)
  const listens = stage === 'on' || stage === 'asking'
  useEffect(() => {
    if (!listens) return
    const watch = new MutationObserver(() => main.current?.matches(':disabled') && live.current())
    for (let set = host.current?.closest('fieldset'); set; set = set.parentElement?.closest('fieldset')) watch.observe(set, { attributeFilter: ['disabled'] })
    return () => watch.disconnect()
  }, [listens])
  useEffect(
    () => () => {
      turn.current++
      taken.current?.drop()
      taken.current = null
    },
    [],
  )
  const told = useRef(false)
  useEffect(() => {
    if (told.current === open) return
    told.current = open
    latest.current.onOpenChange?.(open)
  }, [open])
  // What it has to say goes with a press anywhere else.
  const troubled = open && stage !== 'on'
  useEffect(() => {
    if (!troubled) return
    const away = (event: Event) => !host.current?.contains(event.target as Node) && live.current()
    document.addEventListener('pointerdown', away)
    return () => document.removeEventListener('pointerdown', away)
  }, [troubled])
  // (Asked before, it answers at once: only a real wait shows one.)
  const [slow, setSlow] = useState(false)
  useEffect(() => {
    if (stage !== 'asking') return setSlow(false)
    const timer = setTimeout(() => setSlow(true), 300)
    return () => clearTimeout(timer)
  }, [stage])
  useSwell(host, open, tall, () => setSeen(null))

  const armed = held && stage === 'on' && slid >= far.current
  const onDown = (event: PointerEvent<HTMLButtonElement>) => {
    spent.current = false
    // (What is held by hand gets the focus from the script as it opens: the ring is for the keys.)
    event.currentTarget.dataset.byHand = ''
    if (mode !== 'hold' || event.button || stage === 'on' || stage === 'asking' || event.currentTarget.matches(':disabled')) return
    event.currentTarget.setPointerCapture(event.pointerId)
    hold.current = { id: event.pointerId, x: event.clientX, at: performance.now() }
    spent.current = true
    setHeld(true)
    void begin()
  }
  const onMove = (event: PointerEvent<HTMLButtonElement>) => {
    const { current } = hold
    if (current?.id !== event.pointerId || !host.current) return
    const back = getComputedStyle(host.current).direction === 'rtl' ? event.clientX - current.x : current.x - event.clientX
    // (No further than it has to, and 8 px short of the words it goes towards (and 1 for the pill's edge): they are to be read.)
    const free = Math.max(tall, host.current.offsetWidth - tall - (wayOut.current?.offsetWidth ?? 0) - 9)
    far.current = Math.min(AWAY, free)
    setSlid(Math.min(free, AWAY + 8, Math.max(0, back)))
  }
  const onUp = (event: PointerEvent<HTMLButtonElement>) => {
    const { current } = hold
    if (current?.id !== event.pointerId) return
    hold.current = null
    // (Whoever gets the recording may take this off the page, under the finger.)
    ownsTap(event.currentTarget)()
    setHeld(false)
    setSlid(0)
    // (Taken away by the browser, or only tapped, or let go while it still asked: it stays open, with its buttons.)
    if (event.type !== 'pointerup' || !taken.current) return
    if (armed) cancel()
    else if (performance.now() - current.at > TAP) send()
  }
  const onClick = (event: MouseEvent<HTMLButtonElement>) => {
    if (spent.current && event.detail) return void (spent.current = false)
    if (stage === 'on') send()
    else if (stage === 'asking') cancel()
    else void begin()
  }

  const has = (what: string) => new RegExp(`(^|\\s)!?(${what})-`).test(className)
  const on = stage === 'on'
  const soft = variant === 'soft'
  const take = seen?.take ?? null
  return (
    <div
      ref={host}
      role={on ? 'group' : undefined}
      aria-label={on ? words.recording : undefined}
      data-glass-voice=""
      aria-disabled={disabled || undefined}
      data-glass-host={soft ? undefined : ''}
      // (The flash of a button stays for as long as it is held, and this one is held for minutes: marked so, the engine gives it none.)
      data-disabled={disabled || mode === 'hold' ? '' : undefined}
      onKeyDown={(event) => {
        onKeyDown?.(event)
        if (event.key !== 'Escape' || event.defaultPrevented || stage === 'idle') return
        event.preventDefault()
        event.stopPropagation()
        cancel()
      }}
      className={`[:where(&)]:relative ${inlineFit(className)} ${noWider(className)} shrink-0 justify-end rounded-full font-medium select-none has-[>button:disabled]:opacity-40 ${row} ${text} ${soft ? `border border-transparent transition-[background-color,opacity,scale] duration-150 ${open ? 'bg-current/10' : 'opacity-70 motion-safe:active:scale-[0.97] hover:opacity-100 has-[:focus-visible]:opacity-100'}` : BUTTON_FALLBACK} ${has('w') ? '' : 'w-72'} ${className}`}
      style={{ ...style, width: tall }}
      {...rest}
    >
      {/* (Held, it is slid along: its glass is not pulled after the finger as well, nor lit under it, which would take from the words.) */}
      {!soft && <GlassLayer surface={surface} pull={mode === 'press'} optics={held && stage === 'on' ? UNLIT : undefined} />}
      {seen && (
        <div inert={!open} className="absolute -inset-px overflow-clip rounded-[inherit]">
          <div className={`flex h-full items-center gap-3 ps-1.25 transition-opacity ease-out ${open ? 'duration-200 starting:opacity-0' : 'opacity-0 duration-150'}`} style={{ paddingInlineEnd: tall + 8 }}>
            {held && seen.stage === 'on' ? (
              <span ref={wayOut} className={`flex shrink-0 items-center gap-1 ps-1.5 ${armed ? TONE.red.text : 'opacity-70'}`}>
                <Glyph name="chevron-left" className="size-3.5" />
                {/* (Both keep their room, so that it does not change with the word.) */}
                <span className="grid *:col-start-1 *:row-start-1">
                  <span className={armed ? 'invisible' : ''}>{words.slide}</span>
                  <span className={armed ? '' : 'invisible'}>{words.letGo}</span>
                </span>
              </span>
            ) : (
              <GlassSoftButton variant="bare" iconOnly aria-label={words.cancel} onClick={cancel} className={`after:absolute after:-inset-1.5 focus-visible:-outline-offset-2! ${round}`}>
                <Glyph name="close" />
              </GlassSoftButton>
            )}
            {seen.stage === 'on' ? (
              <>
                <Level take={take} />
                <span className="flex shrink-0 items-center gap-1.5">
                  {/* (The bin stands beside it as it is slid to: two reds would touch.) */}
                  <span className={`inline-flex transition-opacity duration-150 ${armed ? 'opacity-0' : ''}`}>
                    <GlassStatusDot tone={over ? 'neutral' : 'red'} pulse={!over} />
                  </span>
                  <Elapsed take={take} most={maxDuration} onMost={() => take?.stop()} />
                </span>
              </>
            ) : (
              <span role="alert" className="min-w-0 flex-1 truncate">
                {seen.stage !== 'idle' && seen.stage !== 'asking' && words[seen.stage]}
              </span>
            )}
          </div>
        </div>
      )}
      {/* The button of the glass around it, which is its host; one element for all it does, so that it keeps the focus and the finger. (At rest it is the whole pill and has its ring outside, as every button; at the end of the open one inside.) */}
      <button
        ref={main}
        type="button"
        aria-label={on ? words.send : words.record}
        aria-busy={stage === 'asking' || undefined}
        disabled={disabled}
        data-drawer-no-drag=""
        data-carousel-no-drag=""
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        onLostPointerCapture={onUp}
        onKeyDown={(event) => delete event.currentTarget.dataset.byHand}
        onBlur={(event) => delete event.currentTarget.dataset.byHand}
        onContextMenu={(event) => mode === 'hold' && event.preventDefault()}
        onClick={onClick}
        className={`relative -m-px grid shrink-0 cursor-pointer rtl:[--way:-1] place-items-center rounded-full disabled:cursor-not-allowed ${held ? '' : 'transition-[translate] duration-[250ms] ease-[cubic-bezier(0.2,0.8,0.2,1)] motion-reduce:transition-none'} ${mode === 'hold' ? 'touch-none [-webkit-touch-callout:none]' : ''} ${open ? FOCUS_INSIDE : FOCUS} data-by-hand:outline-none!`}
        style={{ width: tall, height: tall, translate: slid ? `calc(${-slid}px * var(--way, 1))` : undefined }}
      >
        <span aria-hidden className={`absolute inset-1 rounded-full transition-[opacity,scale,background-color] ${armed ? 'bg-[#ff383c]' : soft ? PICKED : TONE.blue.solid} ${on ? 'duration-[250ms] ease-[cubic-bezier(0.2,0.8,0.2,1)]' : 'scale-60 opacity-0 duration-150 motion-reduce:scale-100'}`} />
        {/* (Changed under the pointer as it is pressed, the mark would keep the button from getting the focus.) */}
        <span className={`pointer-events-none relative grid place-items-center transition-colors duration-150 ${on ? 'text-white' : ''}`}>
          <GlassSwap>
            {slow ? (
              <GlassSpinner key="busy" size="sm" label="" />
            ) : on && sendIcon && !armed ? (
              <span key="own" className="contents">
                {sendIcon}
              </span>
            ) : on ? (
              <Glyph key="send" name={armed ? 'trash' : 'arrow-up'} className={mark} strokeWidth={2.2} />
            ) : (
              <svg key="mic" aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round" className={mark}>
                <path d={MIC} />
              </svg>
            )}
          </GlassSwap>
        </span>
      </button>
      <span role="status" className="sr-only">
        {on && !over ? words.recording : ''}
      </span>
    </div>
  )
}

export default GlassVoiceInput

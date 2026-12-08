'use client'

// What GlassVideoPlayer and GlassAudioPlayer know about the file they play: whether it plays, how long
// it is, where it is (on every frame, not four times a second), and that only one of them is heard at a
// time on a page. No look of its own. COPY VERBATIM. MIT — https://github.com/bilalgursen/liquid-glass

import { useEffect, useMemo, useState, type RefObject } from 'react'

import { getGlassEngine } from './engine'
import { usePageLocale } from './glass-dates'

export type GlassMediaState = {
  playing: boolean
  /** It has been played, or moved from its beginning: its poster has done its work. */
  started: boolean
  ended: boolean
  /** It should play, and has waited for its file for a while. */
  waiting: boolean
  /** The file did not come, or this browser cannot play it. */
  failed: boolean
  /** Seconds; 0 while it is not known, and for what is `live`. */
  duration: number
  /** It has no end: a broadcast, a camera. */
  live: boolean
  /** How far it is there already, from where it is (seconds). */
  buffered: number
  rate: number
  volume: number
  muted: boolean
}

const AT_FIRST: GlassMediaState = { playing: false, started: false, ended: false, waiting: false, failed: false, duration: 0, live: false, buffered: 0, rate: 1, volume: 1, muted: false }

const EVENTS = ['play', 'playing', 'pause', 'ended', 'waiting', 'canplay', 'loadedmetadata', 'loadeddata', 'durationchange', 'progress', 'seeking', 'seeked', 'ratechange', 'volumechange', 'emptied', 'error']

function bufferedTo(el: HTMLMediaElement) {
  const { buffered, currentTime } = el
  for (let i = 0; i < buffered.length; i++) if (buffered.start(i) <= currentTime + 0.1 && buffered.end(i) >= currentTime) return buffered.end(i)
  return 0
}

const read = (el: HTMLMediaElement): GlassMediaState => ({
  playing: !el.paused && !el.ended,
  started: !el.paused || el.currentTime > 0,
  ended: el.ended,
  waiting: !el.paused && !el.ended && !el.error && el.readyState < 3,
  failed: !!el.error || el.networkState === 3,
  duration: Number.isFinite(el.duration) ? el.duration : 0,
  live: el.duration === Infinity,
  buffered: bufferedTo(el),
  rate: el.playbackRate,
  volume: el.volume,
  muted: el.muted,
})

/** This long (ms) it may wait before it says so. */
const PATIENCE = 350

/** The one that is heard. */
let heard: HTMLMediaElement | null = null
/** One that begins (or is given its sound back) stops the one before it. A silent one, a loop behind words, is in nobody's way. */
function takeTheFloor(el: HTMLMediaElement) {
  if (el.paused || el.muted || heard === el) return
  heard?.pause()
  heard = el
}

/** Stops the one that is heard: something else wants to listen (GlassVoiceInput). */
export const hush = () => heard?.pause()

/** What the element is doing. It is read once on mount too: its file may have come before React did. */
export function useGlassMedia(ref: RefObject<HTMLMediaElement | null>): GlassMediaState {
  const [state, setState] = useState(AT_FIRST)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    let timer = 0
    let long = false
    const look = () => {
      takeTheFloor(el)
      const next = read(el)
      // (A wait of a blink is none: nothing should flicker for it.)
      if (!next.waiting) {
        clearTimeout(timer)
        timer = 0
        long = false
      } else if (!long) {
        next.waiting = false
        timer ||= window.setTimeout(() => {
          long = true
          look()
        }, PATIENCE)
      }
      setState((was) => ((Object.keys(next) as (keyof GlassMediaState)[]).every((key) => next[key] === was[key]) ? was : next))
    }
    look()
    // (Captured: a `<source>` that fails tells only itself.)
    for (const event of EVENTS) el.addEventListener(event, look, true)
    return () => {
      for (const event of EVENTS) el.removeEventListener(event, look, true)
      clearTimeout(timer)
      // (Taken out of the page it stops by itself: the browser sees to that.)
      if (heard === el) heard = null
    }
  }, [ref])
  return state
}

/** Tells where it is: on every frame of the engine while it plays, and whenever it is moved. */
function followTime(el: HTMLMediaElement, tell: (time: number) => void) {
  let release: (() => void) | null = null
  const run = () => {
    tell(el.currentTime)
    if (el.paused || el.ended || release) return
    release =
      getGlassEngine()?.drive(() => {
        tell(el.currentTime)
        if (!el.paused && !el.ended) return true
        release = null
        return false
      }) ?? null
  }
  const events = ['timeupdate', 'play', 'pause', 'seeking', 'seeked', 'loadedmetadata', 'emptied']
  run()
  for (const event of events) el.addEventListener(event, run)
  return () => {
    release?.()
    for (const event of events) el.removeEventListener(event, run)
  }
}

/** Where it is (seconds), as finely as `grain` says: a change smaller than that renders nothing, unless it is another second on the clock. `held` keeps it as it is, while a hand is moving it. */
export function useGlassMediaTime(ref: RefObject<HTMLMediaElement | null>, grain: { current: number }, held?: { current: boolean }) {
  const [time, setTime] = useState(0)
  useEffect(() => {
    const el = ref.current
    if (el) return followTime(el, (now) => !held?.current && setTime((was) => (Math.abs(now - was) < grain.current && Math.floor(now) === Math.floor(was) && now > 0 ? was : now)))
  }, [ref, grain, held])
  return [time, setTime] as const
}

/** Plays it. A browser that will not (nobody has pressed anything yet, its file is gone) says so in the element's own state. */
export const play = (el: HTMLMediaElement | null) => void el?.play().catch(() => {})

/** How fast it plays, and the file after this one too. */
export function setRate(el: HTMLMediaElement | null, rate: number) {
  if (el) el.playbackRate = el.defaultPlaybackRate = rate
}

/** Times in the digits of the page's language: `show` as on a clock (1:04), `say` in words for a screen reader (1 minute 4 seconds). */
export function useGlassClock(own?: string) {
  const locale = usePageLocale(own)
  return useMemo(() => {
    const plain = new Intl.NumberFormat(locale, { useGrouping: false })
    const two = new Intl.NumberFormat(locale, { minimumIntegerDigits: 2, useGrouping: false })
    const [hour, minute, second] = (['hour', 'minute', 'second'] as const).map((unit) => new Intl.NumberFormat(locale, { style: 'unit', unit, unitDisplay: 'long' }))
    const split = (time: number) => {
      const all = Math.max(0, Math.floor(time) || 0)
      return [Math.floor(all / 3600), Math.floor(all / 60) % 60, all % 60]
    }
    return {
      show: (time: number) => {
        const [h, m, s] = split(time)
        return `${h ? `${plain.format(h)}:${two.format(m)}` : plain.format(m)}:${two.format(s)}`
      },
      say: (time: number) => {
        const [h, m, s] = split(time)
        return [h && hour.format(h), m && minute.format(m), (s || !(h || m)) && second.format(s)].filter(Boolean).join(' ')
      },
      /** So many seconds on or back: +10s. */
      skip: (by: number) => new Intl.NumberFormat(locale, { style: 'unit', unit: 'second', unitDisplay: 'narrow', signDisplay: 'always' }).format(by),
      percent: (part: number) => new Intl.NumberFormat(locale, { style: 'percent' }).format(part),
      /** A speed: 1.5×. */
      rate: (rate: number) => `${plain.format(rate)}×`,
    }
  }, [locale])
}

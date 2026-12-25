import { HugeiconsIcon } from '@hugeicons/react'
import { ArrowRight02Icon, HandGrabIcon, Moon02Icon, MoonStarIcon, NavigationIcon, Sun01Icon, Sun03Icon, SunriseIcon, SunsetIcon } from '@hugeicons/core-free-icons'
import { Link } from '@tanstack/react-router'
import { useEffect, useLayoutEffect, useRef, useState, type PointerEvent, type ReactNode, type RefObject } from 'react'

import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { getGlassEngine } from '@/components/liquid-glass/engine'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassCounter } from '@/components/liquid-glass/glass-counter'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassTabBar, GlassTabBarPanel } from '@/components/liquid-glass/glass-tab-bar'
import { CATALOG } from '@/docs/nav'

import { localeParam, type Locale } from '../i18n'
import { useTheme } from '../theme'
import { LANDING } from './copy'
import { createLandscape, isNight, skyOf, type Landscape } from './landscape'

/** The hour each theme opens on, and the one it comes from on the way in. */
const HOUR = { light: { from: 5.6, to: 7.8 }, dark: { from: 19.6, to: 22.2 } }
const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches
const clock = (hour: number) => {
  const minutes = Math.round((hour % 24) * 12) * 5
  return `${String(Math.floor(minutes / 60) % 24).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`
}
/** The times of day the bar goes to, and the one an hour belongs to. */
const TIMES = { dawn: 6.4, day: 13, dusk: 19.4, night: 22.5 }
type Time = keyof typeof TIMES
const timeOf = (hour: number): Time => (hour < 5 || hour >= 21 ? 'night' : hour < 8.5 ? 'dawn' : hour < 18 ? 'day' : 'dusk')
/** A mild day by the water: coldest before dawn, warmest after lunch. */
const degrees = (hour: number) => Math.round(15 - 7 * Math.cos(((hour - 3) / 24) * 2 * Math.PI))

/**
 * The hour of the picture. It opens on the hour of the page's theme, the light coming up to it once;
 * a theme that is changed takes the picture along, and the slider takes it anywhere.
 */
function useHour(section: RefObject<HTMLElement | null>, canvas: RefObject<HTMLCanvasElement | null>) {
  const [theme] = useTheme()
  const [hour, setHour] = useState<number | null>(null)
  const land = useRef<Landscape | null>(null)
  const at = useRef(HOUR.light.to)
  const run = useRef(0)

  const show = (to: number) => {
    at.current = to
    land.current?.draw(to)
    // (What makes glass look again at the box it is in is a scroll.)
    section.current?.dispatchEvent(new Event('scroll'))
    setHour(to)
  }
  const go = (from: number, to: number, ms: number) => {
    cancelAnimationFrame(run.current)
    if (still()) return show(to)
    const start = performance.now()
    const step = (now: number) => {
      const t = Math.min(1, (now - start) / ms)
      show(from + (to - from) * (1 - (1 - t) ** 3))
      if (t < 1) run.current = requestAnimationFrame(step)
    }
    show(from)
    run.current = requestAnimationFrame(step)
  }

  const opened = useRef(false)
  useLayoutEffect(() => {
    land.current ??= createLandscape(canvas.current!)
    const { from, to } = HOUR[theme]
    if (!opened.current && !document.documentElement.hasAttribute('data-entered')) go(from, to, 2600)
    else if (opened.current) go(at.current, to, 900)
    else show(to)
    opened.current = true
    return () => cancelAnimationFrame(run.current)
  }, [theme])
  useEffect(() => {
    const size = new ResizeObserver(() => land.current?.draw(at.current))
    size.observe(canvas.current!)
    return () => size.disconnect()
  }, [])

  return { hour, set: (to: number) => (cancelAnimationFrame(run.current), show(to)), travel: (to: number) => go(at.current, to, 1100) }
}

/**
 * A drop of clear glass that lies on the headline. It can be taken and carried over the words; let
 * go, it stays. (For the pointer alone, and nothing is lost without it.)
 */
function Drop({ onTaken }: { onTaken: () => void }) {
  const drop = useRef<HTMLDivElement>(null)
  const at = useRef({ x: 0, y: 0, toX: 0, toY: 0, vx: 0, vy: 0 })
  const release = useRef<(() => void) | null>(null)
  const held = useRef<{ x: number; y: number } | null>(null)

  // A spring after where it is wanted, on the frame the glass is drawn in.
  // (The words under it are other words with every step: the glass is told to look again.)
  const put = (el: HTMLElement) => {
    el.style.translate = `${at.current.x}px ${at.current.y}px`
    el.closest('section')!.dispatchEvent(new Event('scroll'))
  }
  const follow = () => {
    const el = drop.current
    const engine = getGlassEngine()
    const s = at.current
    if (!el) return
    if (!engine || still()) {
      s.x = s.toX
      s.y = s.toY
      return put(el)
    }
    release.current ??= engine.drive((dt) => {
      for (let left = Math.min(dt, 0.05); left > 0; left -= 0.004) {
        const d = Math.min(left, 0.004)
        const [k, c] = held.current ? [520, 38] : [46, 12]
        s.vx += ((s.toX - s.x) * k - s.vx * c) * d
        s.vy += ((s.toY - s.y) * k - s.vy * c) * d
        s.x += s.vx * d
        s.y += s.vy * d
      }
      const rests = Math.abs(s.toX - s.x) + Math.abs(s.toY - s.y) < 0.1 && Math.abs(s.vx) + Math.abs(s.vy) < 1
      if (rests) [s.x, s.y, s.vx, s.vy] = [s.toX, s.toY, 0, 0]
      put(el)
      if (rests) release.current = null
      return !rests
    })
  }
  useEffect(() => () => release.current?.(), [])

  // Its place is the word that says what it does; on a phone, whose words are too small for it, the ridge under them.
  useLayoutEffect(() => {
    const el = drop.current!
    const words = el.parentElement!
    const home = () => {
      const word = words.querySelector<HTMLElement>('[data-word]')!
      let left = word.offsetLeft + (word.offsetWidth - el.offsetWidth) / 2
      let top = word.offsetTop + (word.offsetHeight - el.offsetHeight) / 2
      if (matchMedia('(width < 40rem)').matches) {
        const [above, below] = ['[data-above]', '[data-below]'].map((part) => words.closest('section')!.querySelector(part)!.getBoundingClientRect())
        left = (words.offsetWidth - el.offsetWidth) / 2
        top = (above.bottom + below.top - el.offsetHeight) / 2 - words.getBoundingClientRect().top
      }
      el.style.left = `${left}px`
      el.style.top = `${top}px`
    }
    home()
    const size = new ResizeObserver(home)
    size.observe(words)
    return () => size.disconnect()
  }, [])

  // On the way in it comes over the headline from its first word.
  useEffect(() => {
    const el = drop.current!
    if (still() || document.documentElement.hasAttribute('data-entered')) return
    const s = at.current
    s.x = -(el.offsetLeft - 20)
    put(el)
    const timer = setTimeout(follow, 1300)
    return () => clearTimeout(timer)
  }, [])

  const take = (event: PointerEvent<HTMLDivElement>) => {
    if (event.button) return
    event.currentTarget.setPointerCapture(event.pointerId)
    held.current = { x: event.clientX - at.current.x, y: event.clientY - at.current.y }
  }
  const carry = (event: PointerEvent<HTMLDivElement>) => {
    if (!held.current) return
    onTaken()
    const el = event.currentTarget
    const box = el.closest('section')!.getBoundingClientRect()
    const from = el.getBoundingClientRect()
    const [homeX, homeY] = [from.left - at.current.x, from.top - at.current.y]
    const within = (v: number, least: number, most: number) => Math.min(most, Math.max(least, v))
    at.current.toX = within(event.clientX - held.current.x, box.left + 8 - homeX, box.right - from.width - 8 - homeX)
    at.current.toY = within(event.clientY - held.current.y, box.top + 80 - homeY, box.bottom - from.height - 8 - homeY)
    follow()
  }
  const letGo = () => {
    held.current = null
  }
  return (
    <div
      ref={drop}
      aria-hidden
      data-drop=""
      onPointerDown={take}
      onPointerMove={carry}
      onPointerUp={letGo}
      onPointerCancel={letGo}
      className="absolute left-1/2 z-10 size-[1.9em] cursor-grab touch-none rounded-full transition-opacity duration-300 select-none not-has-data-glass-ready:invisible not-has-data-glass-ready:opacity-0 active:cursor-grabbing sm:size-[1.44em]"
    >
      <GlassCard surface="clear" adaptive={false} className="size-full rounded-full" />
    </div>
  )
}

export function Hero({ locale }: { locale: Locale }) {
  const t = LANDING[locale].hero
  const p = { locale: localeParam(locale) }
  const section = useRef<HTMLElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const { hour, set, travel } = useHour(section, canvas)
  // The time the picture is on its way to: the bar is there at once, and does not stop at those between.
  const [aim, setAim] = useState<Time | null>(null)
  const [fahrenheit, setFahrenheit] = useState(false)
  const [taken, setTaken] = useState(false)
  // Until the page has woken up, its theme says by CSS what the hour will say afterwards.
  const night = hour === null ? null : isNight(hour)
  const ink = night === null ? 'text-[#0b0b0c] dark:text-white' : night ? 'text-white' : 'text-[#0b0b0c]'
  const now = hour ?? HOUR.light.to
  const sky = timeOf(now)
  const unit = fahrenheit ? '°F' : '°C'
  const warmth = fahrenheit ? Math.round(degrees(now) * 1.8 + 32) : degrees(now)

  const dock: { value: Time; label: string; icon: ReactNode }[] = [
    { value: 'dawn', label: t.dock.dawn, icon: <HugeiconsIcon icon={SunriseIcon} /> },
    { value: 'day', label: t.dock.day, icon: <HugeiconsIcon icon={Sun03Icon} /> },
    { value: 'dusk', label: t.dock.dusk, icon: <HugeiconsIcon icon={SunsetIcon} /> },
    { value: 'night', label: t.dock.night, icon: <HugeiconsIcon icon={Moon02Icon} /> },
  ]

  return (
    <section ref={section} className="relative isolate flex min-h-[max(720px,100svh)] flex-col overflow-hidden">
      <div aria-hidden className="absolute inset-0 -z-10 dark:hidden" style={{ background: skyOf(HOUR.light.to) }} />
      <div aria-hidden className="absolute inset-0 -z-10 hidden dark:block" style={{ background: skyOf(HOUR.dark.to) }} />
      <canvas ref={canvas} aria-hidden className={`absolute inset-0 -z-10 size-full ${hour === null ? 'invisible' : ''}`} />

      <div className={`relative mx-auto flex w-full max-w-[1240px] flex-col items-center px-5 pt-[clamp(112px,17svh,190px)] text-center transition-colors duration-500 ${ink}`}>
        <div className="relative text-[clamp(48px,8.1vw,116px)]">
          <h1 className="leading-[0.98] font-semibold tracking-[-0.055em] text-balance sm:whitespace-nowrap">
            {t.title[0]} <span data-word="">{t.title[1]}</span> {t.title[2]}
          </h1>
          <Drop onTaken={() => setTaken(true)} />
        </div>
        <p className="mt-7 max-w-[34rem] text-[17px] leading-[1.45] font-medium tracking-[-0.01em] text-balance sm:text-[21px]">{t.lead(CATALOG.length)}</p>
        <div data-above="" className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <GlassButton asChild size="lg" material="tinted" className="bg-[#0071e3] text-white" icon={<HugeiconsIcon icon={ArrowRight02Icon} />}>
            <Link to="/{-$locale}/docs/$slug" params={{ ...p, slug: 'installation' }}>
              {t.start}
            </Link>
          </GlassButton>
          <GlassButton asChild size="lg">
            <a href="#make">{t.play}</a>
          </GlassButton>
        </div>
        {/* (Without WebGL2 there is no drop to take.) */}
        <p className={`[section:not(:has([data-drop]_[data-glass-ready]))_&]:opacity-0 mt-6 hidden items-center gap-1.5 text-[15px] font-medium transition-opacity duration-300 sm:flex ${taken ? 'opacity-0' : ''}`}>
          <HugeiconsIcon icon={HandGrabIcon} aria-hidden className="size-4" />
          {t.hint}
        </p>
      </div>

      {/* The picture's own app: a weather card, the hour in your hand, and its sections. */}
      <div className="mt-auto flex w-full flex-col items-center gap-4 px-4 pt-14 pb-8 sm:pb-10 lg:flex-row lg:items-end lg:justify-center lg:gap-5">
        <GlassCard className="hidden h-[136px] w-56 flex-col justify-between rounded-[30px] p-5 lg:flex">
          <div className="flex items-center justify-between">
            <p className="flex items-center gap-1.5 text-[15px] font-semibold">
              {t.place}
              <HugeiconsIcon icon={NavigationIcon} aria-hidden className="size-3 fill-current" />
            </p>
            <GlassSoftButton size="sm" aria-label={t.units[unit]} onClick={() => setFahrenheit(!fahrenheit)} className="-my-1 -mr-1.5 w-10 px-0">
              {unit}
            </GlassSoftButton>
          </div>
          <div className="flex items-end justify-between">
            <p className="text-[52px] leading-[0.85] font-light tracking-[-0.05em]">
              <GlassCounter value={warmth} />°
            </p>
            <p className="text-[13px] font-medium opacity-70">{t.sky[sky]}</p>
          </div>
        </GlassCard>
        <GlassCard data-below="" className="flex w-full max-w-[26rem] flex-col gap-3 rounded-[30px] px-5 py-4 lg:h-[136px] lg:justify-between lg:p-5">
          <p className="flex items-baseline justify-between text-[15px] font-semibold">
            <span>{t.time}</span>
            <span className="tabular-nums">{hour === null ? '\u00a0' : clock(now)}</span>
          </p>
          <div className="flex items-center gap-3.5">
            <HugeiconsIcon icon={Sun01Icon} aria-hidden className="size-5 shrink-0 opacity-60" />
            <RangeSlider label="" ariaLabel={t.time} size="lg" min={5} max={24} step={0.05} value={now} onChange={(to) => (setAim(null), set(to))} showValue={false} format={clock} theme={night ? 'dark' : 'light'} color="#0a84ff" />
            <HugeiconsIcon icon={MoonStarIcon} aria-hidden className="size-5 shrink-0 opacity-60" />
          </div>
        </GlassCard>
        <div className="hidden lg:block">
          <GlassTabBar items={dock} value={aim ?? sky} onValueChange={(to) => (setAim(to), travel(TIMES[to]))} aria-label={t.time}>
            {dock.map((item) => (
              <GlassTabBarPanel key={item.value} value={item.value} tabIndex={-1} className="sr-only">
                {item.label}
              </GlassTabBarPanel>
            ))}
          </GlassTabBar>
        </div>
      </div>
    </section>
  )
}

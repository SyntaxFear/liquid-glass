import { HugeiconsIcon } from '@hugeicons/react'
import { ArrowLeft02Icon, ArrowRight02Icon, CommandIcon, Folder01Icon, Moon02Icon, PauseIcon, Search01Icon, SlowWindsIcon, SquareDashedIcon } from '@hugeicons/core-free-icons'
import { Link } from '@tanstack/react-router'
import { useEffect, useRef, useState } from 'react'

import { Switch } from '@/components/liquid-glass/controls/Switch'
import { GlassAccordion, GlassAccordionContent, GlassAccordionItem, GlassAccordionTrigger } from '@/components/liquid-glass/glass-accordion'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCodeBlock } from '@/components/liquid-glass/glass-code-block'
import { GlassEmptyState, GlassEmptyStateAction } from '@/components/liquid-glass/glass-empty-state'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassNativeSelect } from '@/components/liquid-glass/glass-native-select'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { CATALOG, KINDS } from '@/docs/nav'
import { cn } from '@/lib/utils'

import { PACKAGE_MANAGERS, installCommand, localeParam, type Locale } from '../i18n'
import { DocLink } from '../links'
import { turnTheme, useTheme, warmTheme } from '../theme'
import { LANDING } from './copy'
import type { finderOf } from './find'
import { Heading, LiveDemo, Stage, page, useNear } from './parts'

export const section = '-scroll-mt-16 py-24 sm:py-36'
export const more = 'inline-flex items-center gap-1 text-[17px] font-medium text-[#0066cc] underline-offset-4 hover:underline dark:text-[#4da3ff]'
const Arrow = () => <HugeiconsIcon icon={ArrowRight02Icon} aria-hidden className="size-4" />

// ── Components one can take hold of ──

const FEEL: [slug: string, className: string][] = [
  ['action-button', 'lg:col-span-7'],
  ['knob', 'lg:col-span-5'],
  ['tabs', 'lg:col-span-5'],
  ['date-reel', 'lg:col-span-7'],
  ['chart', 'lg:col-span-12'],
]

function FeelTile({ slug, words: [title, text], className }: { slug: string; words: [string, string]; className: string }) {
  const [ref, near] = useNear<HTMLDivElement>()
  return (
    <article ref={ref} className={cn('rise min-w-0', className)}>
      <Stage className="flex h-full min-h-[480px] flex-col">
        <div className="px-7 pt-8 sm:px-10 sm:pt-10">
          <h3 className="text-[24px] leading-tight font-semibold tracking-[-0.03em] text-foreground sm:text-[28px]">{title}</h3>
          <p className="mt-1.5 max-w-[34ch] text-[17px] leading-snug text-pretty text-muted-foreground">{text}</p>
        </div>
        <div className="flex min-h-0 flex-1 items-center justify-center px-5 py-6 sm:px-10">
          <LiveDemo slug={slug} on={near} />
        </div>
      </Stage>
    </article>
  )
}

export function Feel({ locale }: { locale: Locale }) {
  const t = LANDING[locale].feel
  return (
    <section className={section}>
      <Heading title={t.title} text={t.lead} />
      <div className={cn(page, 'mt-16 grid gap-4 sm:mt-20 sm:gap-5 lg:grid-cols-12')}>
        {FEEL.map(([slug, className]) => (
          <FeelTile key={slug} slug={slug} words={t.tiles[slug]} className={className} />
        ))}
      </div>
    </section>
  )
}

// ── Whole screens ──

const SCREENS = ['event-calendar', 'kanban', 'data-table', 'message-scroller', 'sidebar']

/** Tabs where there is room for them, and the phone's own list where there is not. */
export function Pick({ label, value, onChange, options, className = 'sm:hidden', wide = 'max-sm:hidden' }: { label: string; value: string; onChange: (value: string) => void; options: { value: string; label: string }[]; className?: string; wide?: string }) {
  return (
    <>
      <div className={wide}>
        <GlassTabs aria-label={label} size="lg" value={value} onValueChange={onChange} options={options} />
      </div>
      <div className={cn('w-full max-w-xs', className)}>
        <GlassNativeSelect aria-label={label} value={value} onChange={(event) => onChange(event.currentTarget.value)} className="w-full">
          {options.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </GlassNativeSelect>
      </div>
    </>
  )
}

export function Screens({ locale }: { locale: Locale }) {
  const t = LANDING[locale].screens
  const [at, setAt] = useState(SCREENS[0])
  const [ref, near] = useNear<HTMLDivElement>()
  return (
    <section className={section}>
      <Heading title={t.title} text={t.lead} />
      <div ref={ref} className={cn(page, 'mt-12 flex flex-col items-center gap-6 sm:mt-16')}>
        <Pick label={t.label} value={at} onChange={setAt} options={SCREENS.map((value) => ({ value, label: t.names[value] }))} />
        <Stage className="flex min-h-[600px] w-full flex-col items-center justify-center px-4 py-10 has-data-bleed:px-0 sm:min-h-[720px] sm:px-10 sm:py-14 sm:has-data-bleed:px-0">
          <LiveDemo key={at} slug={at} on={near} />
        </Stage>
        <p aria-live="polite" className="text-center text-[17px] text-muted-foreground">
          {t.notes[at]}
        </p>
      </div>
    </section>
  )
}

// ── The whole set, by kind ──

/** These show what they do only with room around them. */
const WIDE = new Set(['carousel', 'navbar', 'navigation-menu', 'sidebar', 'table-of-contents', 'table', 'data-table', 'kanban', 'event-calendar', 'resizable-panels', 'stepper', 'chart', 'timeline', 'rich-text-editor'])

type Find = ReturnType<typeof finderOf>
const finders: Partial<Record<Locale, Promise<Find>>> = {}
/** The finder and what it looks in: fetched once somebody reaches for the field, and again if that failed. */
const getFinder = (locale: Locale) =>
  (finders[locale] ??= Promise.all([import('./find'), locale === 'tr' ? import('virtual:docs/needs/tr') : import('virtual:docs/needs/en')]).then(
    ([{ finderOf }, { needs }]) => finderOf(needs),
    (error) => {
      delete finders[locale]
      throw error
    },
  ))
const PAGES = new Map(KINDS.flatMap((k) => k.pages).map((p) => [p.slug, p]))

export function Shelf({ locale }: { locale: Locale }) {
  const t = LANDING[locale].set
  const [id, setId] = useState(KINDS[0].id)
  const kind = KINDS.find((k) => k.id === id)!
  const [ref, near] = useNear<HTMLDivElement>()
  const row = useRef<HTMLUListElement>(null)
  const [seen, setSeen] = useState<ReadonlySet<string>>(new Set())
  const [ends, setEnds] = useState({ start: true, end: false })
  // What somebody needs, in their words, and what was found for it. (`null`: nobody asked, the row is a kind.)
  const [need, setNeed] = useState('')
  const [found, setFound] = useState<string[] | null>(null)
  const [failed, setFailed] = useState(false)
  useEffect(() => {
    if (!need.trim()) {
      setFound(null)
      setFailed(false)
      return
    }
    let live = true
    const timer = setTimeout(() => {
      getFinder(locale).then(
        (find) => live && (setFound(find(need)), setFailed(false)),
        () => live && (setFound(null), setFailed(true)),
      )
    }, 160)
    return () => {
      live = false
      clearTimeout(timer)
    }
  }, [need, locale])
  const pages = found ? found.map((slug) => PAGES.get(slug)!) : kind.pages
  /** What the row holds, in a word: another row begins at its start again. */
  const holds = found ? `found ${found.join(' ')}` : id
  const choose = (to: string) => {
    setNeed('')
    setFound(null)
    setId(to)
  }

  // A component comes to life when it is in the row's view, or the next one to be.
  useEffect(() => {
    const el = row.current!
    el.scrollLeft = 0
    if (!near) return
    const io = new IntersectionObserver(
      (entries) => {
        const come = entries.filter((e) => e.isIntersecting).map((e) => (e.target as HTMLElement).dataset.slug!)
        if (come.length) setSeen((before) => new Set([...before, ...come]))
      },
      { root: el, rootMargin: '0px 60%' },
    )
    for (const item of el.children) io.observe(item)
    return () => io.disconnect()
  }, [holds, near])
  useEffect(() => {
    const el = row.current!
    const look = () => setEnds({ start: el.scrollLeft < 8, end: el.scrollLeft > el.scrollWidth - el.clientWidth - 8 })
    look()
    el.addEventListener('scroll', look, { passive: true })
    const size = new ResizeObserver(look)
    size.observe(el)
    return () => {
      el.removeEventListener('scroll', look)
      size.disconnect()
    }
  }, [holds])
  const go = (by: number) => {
    const el = row.current!
    el.scrollBy({ left: by * Math.max(320, el.clientWidth * 0.8), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
  }
  const options = KINDS.map((k) => ({ value: k.id, label: k.title[locale] }))

  return (
    <section id="components" className={section}>
      <Heading title={t.title(CATALOG.length)} text={t.lead} />
      <div ref={ref} className="mt-12 sm:mt-16">
        <div className={cn(page, 'flex flex-col items-center')}>
          <GlassInput
            type="search"
            size="lg"
            aria-label={t.find}
            placeholder={t.findHint}
            value={need}
            onValueChange={setNeed}
            onFocus={() => void getFinder(locale).catch(() => {})}
            maxLength={120}
            autoComplete="off"
            enterKeyHint="search"
            start={<HugeiconsIcon icon={Search01Icon} />}
            clearLabel={t.clear}
            className="w-full max-w-[28rem]"
            inputClassName="[&::-webkit-search-cancel-button]:hidden"
          />
          <div className="mt-4 mb-8 flex max-w-[34rem] flex-wrap justify-center gap-2">
            {t.ideas.map((idea) => (
              <GlassSoftButton key={idea} onClick={() => setNeed(idea)}>
                {idea}
              </GlassSoftButton>
            ))}
          </div>
          <div role="group" aria-label={t.label} className="hidden max-w-[62rem] flex-wrap justify-center gap-2 md:flex">
            {options.map((o) => (
              <GlassButton key={o.value} aria-pressed={!found && o.value === id} onClick={() => choose(o.value)} {...(!found && o.value === id ? { material: 'tinted' as const, className: 'bg-foreground text-background' } : {})}>
                  {o.label}
                </GlassButton>
            ))}
          </div>
          <div className="w-full max-w-xs md:hidden">
            <GlassNativeSelect aria-label={t.label} value={id} onChange={(event) => choose(event.currentTarget.value)} className="w-full">
              {options.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </GlassNativeSelect>
          </div>
        </div>
        <p role="status" className={cn(page, 'mt-8 min-h-6 text-center text-[17px] text-muted-foreground')}>
          {failed ? t.failed : found?.length ? t.found(found.length) : null}
        </p>
        {found?.length === 0 && (
          <div data-none="" className="flex min-h-[600px] items-center justify-center px-5">
            <GlassEmptyState kind="search" title={<h3>{t.none}</h3>} actions={<GlassEmptyStateAction onClick={() => setNeed('')}>{t.clear}</GlassEmptyStateAction>}>
              {t.noneText}
            </GlassEmptyState>
          </div>
        )}
        <ul
          ref={row}
          key={holds}
          tabIndex={0}
          aria-label={found ? need : kind.title[locale]}
          className="no-bar mt-4 flex min-h-[600px] [[data-none]+&]:hidden snap-x snap-proximity scroll-px-[max(20px,calc((100vw-1176px)/2))] gap-4 overflow-x-auto overscroll-x-contain px-[max(20px,calc((100vw-1176px)/2))] outline-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring sm:gap-5"
        >
          {pages.map((p) => (
            <li key={p.slug} data-slug={p.slug} className={cn('flex shrink-0 snap-start', WIDE.has(p.slug) ? 'w-[min(86vw,820px)]' : 'w-[min(86vw,440px)]')}>
              <Stage className="@container flex w-full flex-col">
                <div className="flex min-h-[480px] w-full flex-1 items-center justify-center px-5 pt-10 pb-4 has-[>div>[data-bleed]]:px-0 sm:px-7">
                  <LiveDemo slug={p.slug} on={seen.has(p.slug)} />
                </div>
                <DocLink page={p} locale={locale} aria-label={`${t.open}: ${p.title[locale]}`} className="group flex items-center justify-between px-7 pt-3 pb-6 text-[19px] font-semibold tracking-[-0.02em] text-foreground">
                  {p.title[locale]}
                  <span className="grid size-9 place-items-center rounded-full bg-foreground/[0.06] transition-colors duration-150 group-hover:bg-foreground/[0.11]">
                    <Arrow />
                  </span>
                </DocLink>
              </Stage>
            </li>
          ))}
        </ul>
        <div className={cn(page, 'mt-7 flex items-center justify-between gap-4')}>
          <Link to="/{-$locale}/docs/$slug" params={{ locale: localeParam(locale), slug: 'components' }} className={more}>
            {t.all}
            <Arrow />
          </Link>
          <div className="flex gap-3">
            <GlassButton size="lg" aria-label={t.previous} disabled={ends.start} focusableWhenDisabled onClick={() => go(-1)} className="w-12 px-0" icon={<HugeiconsIcon icon={ArrowLeft02Icon} />} />
            <GlassButton size="lg" aria-label={t.next} disabled={ends.end} focusableWhenDisabled onClick={() => go(1)} className="w-12 px-0" icon={<HugeiconsIcon icon={ArrowRight02Icon} />} />
          </div>
        </div>
      </div>
    </section>
  )
}

// ── What one does not see ──

const DETAILS = { keyboard: CommandIcon, theme: Moon02Icon, motion: SlowWindsIcon, fallback: SquareDashedIcon, rest: PauseIcon, yours: Folder01Icon }

export function Details({ locale }: { locale: Locale }) {
  const t = LANDING[locale].details
  const [theme] = useTheme()
  const control = useRef<HTMLDivElement>(null)
  return (
    <section className={section}>
      <Heading title={t.title} />
      <ul className={cn(page, 'mt-16 grid gap-x-12 gap-y-14 sm:mt-24 sm:grid-cols-2 lg:grid-cols-3')}>
        {(Object.keys(DETAILS) as (keyof typeof DETAILS)[]).map((id) => (
          <li key={id} className="rise">
            <HugeiconsIcon icon={DETAILS[id]} aria-hidden strokeWidth={1.6} className="size-8 text-foreground" />
            <h3 className="mt-5 text-[21px] font-semibold tracking-[-0.025em] text-foreground">{t.items[id][0]}</h3>
            <p className="mt-2 max-w-[36ch] text-[17px] leading-[1.5] text-pretty text-muted-foreground">{t.items[id][1]}</p>
            {id === 'theme' && (
              <div ref={control} className="mt-5 w-fit" onPointerEnter={warmTheme}>
                <Switch label={t.dark} checked={theme === 'dark'} onChange={(on) => turnTheme(on ? 'dark' : 'light', control.current!)} />
              </div>
            )}
          </li>
        ))}
      </ul>
    </section>
  )
}

// ── How a person starts ──

const USE = `import { GlassButton } from '@/components/liquid-glass/glass-button'

export function Save() {
  return <GlassButton>Save</GlassButton>
}`
const OWN = `<GlassButton
  size="lg"
  material="tinted"
  className="rounded-2xl bg-emerald-600 text-white"
>
  Save
</GlassButton>`

export function Start({ locale }: { locale: Locale }) {
  const t = LANDING[locale].start
  const copy = LANDING[locale].agents.copy
  const blocks = [
    <GlassCodeBlock key="install" lang="bash" wrap copyLabel={copy} filesLabel={t.steps[0][0]} defaultValue="npm" files={PACKAGE_MANAGERS.map((name) => ({ name, code: `$ ${installCommand('button', name)}` }))} />,
    <GlassCodeBlock key="use" lang="tsx" title="save.tsx" copyLabel={copy} code={USE} />,
    <GlassCodeBlock key="own" lang="tsx" title="save.tsx" copyLabel={copy} code={OWN} />,
  ]
  return (
    <section id="start" className={section}>
      <Heading title={t.title} text={t.lead} />
      <ol className={cn(page, 'mt-16 flex max-w-[1040px] flex-col gap-14 sm:mt-24 sm:gap-20')}>
        {t.steps.map(([title, text], i) => (
          <li key={title} className="rise grid items-start gap-6 md:grid-cols-[5fr_7fr] md:gap-12">
            <div className="flex gap-5">
              <span aria-hidden className="grid size-9 shrink-0 place-items-center rounded-full bg-foreground text-[15px] font-semibold text-background">
                {i + 1}
              </span>
              <div>
                <h3 className="text-[24px] leading-9 font-semibold tracking-[-0.03em] text-foreground">{title}</h3>
                <p className="mt-1 max-w-[32ch] text-[17px] leading-[1.5] text-muted-foreground">{text}</p>
              </div>
            </div>
            <div className="min-w-0">{blocks[i]}</div>
          </li>
        ))}
      </ol>
      <p className="mt-16 text-center">
        <Link to="/{-$locale}/docs/$slug" params={{ locale: localeParam(locale), slug: 'installation' }} className={more}>
          {t.guide}
          <Arrow />
        </Link>
      </p>
    </section>
  )
}

// ── Questions ──

export function Questions({ locale }: { locale: Locale }) {
  const t = LANDING[locale].questions
  return (
    <section className={section}>
      <Heading title={t.title} />
      <div className="mx-auto mt-14 flex max-w-[760px] justify-center px-5">
        <GlassAccordion variant="tiles" className="w-full max-w-none">
          {t.items.map(([question, answer], i) => (
            <GlassAccordionItem key={question} value={String(i)}>
              <GlassAccordionTrigger>{question}</GlassAccordionTrigger>
              <GlassAccordionContent>{answer}</GlassAccordionContent>
            </GlassAccordionItem>
          ))}
        </GlassAccordion>
      </div>
    </section>
  )
}

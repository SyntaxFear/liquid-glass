import { HugeiconsIcon } from '@hugeicons/react'
import { ArrowRight02Icon, Search01Icon } from '@hugeicons/core-free-icons'
import { Link } from '@tanstack/react-router'
import { useEffect, useMemo, useRef, useState } from 'react'

import { GlassEmptyState, GlassEmptyStateAction } from '@/components/liquid-glass/glass-empty-state'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassListbox } from '@/components/liquid-glass/glass-listbox'
import { GlassNativeSelect } from '@/components/liquid-glass/glass-native-select'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import type { Need } from '@/docs/site-data'
import { CATALOG, KINDS, pageBySlug } from '@/docs/nav'
import { cn } from '@/lib/utils'

import { localeParam, type Locale } from '../i18n'
import { DocLink } from '../links'
import { LANDING } from './copy'
import type { finderOf } from './find'
import { Heading, LiveDemo, more, page, section, useNear } from './parts'

type Known = { find: ReturnType<typeof finderOf>; says: Map<string, Need> }
let knowing: Promise<Known> | undefined
/** What the docs say of each piece, and the finder that looks in it: fetched when the part is near, and again if that failed. */
const getKnown = () =>
  (knowing ??= Promise.all([import('./find'), import('virtual:docs/needs/en')]).then(
    ([{ finderOf }, { needs }]) => ({ find: finderOf(needs), says: new Map(needs.map((n) => [n.slug, n])) }),
    (error) => {
      knowing = undefined
      throw error
    },
  ))

/** Every piece there is: found by what it is needed for, or in the list, and at work beside it. */
export function Pieces({ locale }: { locale: Locale }) {
  const t = LANDING[locale].pieces
  const [ref, near] = useNear<HTMLDivElement>()
  const list = useRef<HTMLDivElement>(null)
  const [at, setAt] = useState('date-reel')
  const [need, setNeed] = useState('')
  const [found, setFound] = useState<string[] | null>(null)
  const [failed, setFailed] = useState(false)
  const [known, setKnown] = useState<Known | null>(null)
  const piece = pageBySlug(at)!

  useEffect(() => {
    if (near) getKnown().then(setKnown, () => {})
  }, [near])
  useEffect(() => {
    if (!need.trim()) {
      setFound(null)
      setFailed(false)
      return
    }
    let live = true
    const timer = setTimeout(() => {
      getKnown().then(
        (all) => {
          if (!live) return
          const best = all.find(need)
          setKnown(all)
          setFailed(false)
          setFound(best)
          if (best.length) setAt(best[0])
        },
        () => live && (setFound(null), setFailed(true)),
      )
    }, 160)
    return () => {
      live = false
      clearTimeout(timer)
    }
  }, [need])

  // The piece that is shown is in sight in the list, however it was chosen. (The list alone scrolls, never the page.)
  useEffect(() => {
    const row = list.current?.querySelector('[data-selected]')
    let box = row?.parentElement
    while (box && box !== list.current && box.scrollHeight <= box.clientHeight + 1) box = box.parentElement
    if (!row || !box || box === list.current) return
    const [r, b] = [row.getBoundingClientRect(), box.getBoundingClientRect()]
    if (r.top < b.top + 40 || r.bottom > b.bottom - 8) box.scrollTop += r.top - b.top - (b.height - r.height) / 2
  }, [at, found])

  const options = useMemo(
    () => (found ? found.map((slug) => ({ value: slug, label: pageBySlug(slug)!.title[locale] })) : KINDS.flatMap((k) => k.pages.map((p) => ({ value: p.slug, label: p.title[locale], group: k.title[locale] })))),
    [found, locale],
  )
  const choose = (slug: string | null) => slug && setAt(slug)
  const nothing = (
    <GlassEmptyState size="sm" kind="search" title={t.none} actions={<GlassEmptyStateAction onClick={() => setNeed('')}>{t.clear}</GlassEmptyStateAction>}>
      {t.noneText}
    </GlassEmptyState>
  )
  return (
    <section id="components" className={section}>
      <Heading title={t.title(CATALOG.length)} text={t.lead} />
      <div ref={ref} className={cn(page, 'mt-14 sm:mt-20')}>
        <div className="mx-auto flex max-w-[40rem] flex-col items-center gap-4">
          <GlassInput
            type="search"
            size="lg"
            aria-label={t.find}
            placeholder={t.findHint}
            value={need}
            onValueChange={setNeed}
            onFocus={() => void getKnown().catch(() => {})}
            maxLength={120}
            autoComplete="off"
            enterKeyHint="search"
            start={<HugeiconsIcon icon={Search01Icon} />}
            clearLabel={t.clear}
            className="w-full"
            inputClassName="[&::-webkit-search-cancel-button]:hidden"
          />
          <div className="flex flex-wrap justify-center gap-2">
            {t.ideas.map(([name, slug]) => (
              <GlassSoftButton
                key={slug}
                onClick={() => {
                  setNeed('')
                  setAt(slug)
                }}
              >
                {name}
              </GlassSoftButton>
            ))}
          </div>
          <p role="status" className="min-h-6 text-center text-[15px] text-muted-foreground">
            {failed ? t.failed : found?.length ? t.found(found.length) : null}
          </p>
        </div>

        <div className="mt-6 grid gap-8 lg:grid-cols-[17rem_1fr] lg:gap-12">
          <div ref={list} className="hidden lg:block">
            <GlassListbox aria-label={t.list} options={options} value={at} onValueChange={choose} empty={nothing} className="h-[640px]" />
          </div>
          <div className="lg:hidden">
            {found?.length === 0 ? (
              nothing
            ) : (
              <GlassNativeSelect aria-label={t.list} value={options.some((o) => o.value === at) ? at : options[0]?.value} onChange={(event) => choose(event.currentTarget.value)} className="w-full">
                {found
                  ? options.map((o) => (
                      <option key={o.value} value={o.value}>
                        {o.label}
                      </option>
                    ))
                  : KINDS.map((k) => (
                      <optgroup key={k.id} label={k.title[locale]}>
                        {k.pages.map((p) => (
                          <option key={p.slug} value={p.slug}>
                            {p.title[locale]}
                          </option>
                        ))}
                      </optgroup>
                    ))}
              </GlassNativeSelect>
            )}
          </div>
          <article data-piece={at} className="flex min-w-0 flex-col">
            <div className="flex flex-wrap items-start justify-between gap-x-8 gap-y-3">
              <div className="min-w-0">
                <h3 aria-live="polite" className="text-[30px] leading-tight font-semibold tracking-[-0.035em] text-foreground sm:text-[36px]">
                  {piece.title[locale]}
                </h3>
                <p className="mt-1.5 min-h-[3em] max-w-[46ch] text-[17px] leading-[1.5] text-pretty text-muted-foreground sm:min-h-[1.5em]">{known?.says.get(at)?.signature}</p>
              </div>
              <DocLink page={piece} locale={locale} className={cn(more, 'mt-2')}>
                {t.open}
                <HugeiconsIcon icon={ArrowRight02Icon} aria-hidden className="size-4" />
              </DocLink>
            </div>
            <div className="@container flex min-h-[520px] flex-1 items-center justify-center py-8">
              <LiveDemo key={at} slug={at} on={near} />
            </div>
          </article>
        </div>
        <p className="mt-10 text-center">
          <Link to="/{-$locale}/docs/$slug" params={{ locale: localeParam(locale), slug: 'components' }} className={more}>
            {t.all}
            <HugeiconsIcon icon={ArrowRight02Icon} aria-hidden className="size-4" />
          </Link>
        </p>
      </div>
    </section>
  )
}

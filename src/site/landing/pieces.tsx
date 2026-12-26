import { HugeiconsIcon } from '@hugeicons/react'
import { ArrowRight02Icon, Search01Icon } from '@hugeicons/core-free-icons'
import { Link } from '@tanstack/react-router'
import { memo, useCallback, useEffect, useMemo, useRef, useState, type ComponentProps } from 'react'

import { GlassEmptyState, GlassEmptyStateAction } from '@/components/liquid-glass/glass-empty-state'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassListbox } from '@/components/liquid-glass/glass-listbox'
import { GlassNativeSelect } from '@/components/liquid-glass/glass-native-select'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import type { Need } from '@/docs/site-data'
import { CATALOG, KINDS, pageBySlug } from '@/docs/nav'
import { cn } from '@/lib/utils'

import { renewed } from '../fresh'
import { DocLink } from '../links'
import { LANDING } from './copy'
import type { finderOf } from './find'
import { still } from './liquid.tsx'
import { Heading, LiveDemo, loadDemo, more, page, section, useNear } from './parts'
import { Swap } from './swap'

type Known = { find: ReturnType<typeof finderOf>; says: Map<string, Need> }
let knowing: Promise<Known> | undefined
/** What the docs say of each piece, and the finder that looks in it: fetched when the part is near, and again if that failed. */
const getKnown = () =>
  (knowing ??= Promise.all([import('./find'), import('virtual:docs/needs')]).then(
    ([{ finderOf }, { needs }]) => ({ find: finderOf(needs), says: new Map(needs.map((n) => [n.slug, n])) }),
    (error) => {
      knowing = undefined
      throw error
    },
  ))

/** The piece that is there at first. */
const FIRST = 'date-reel'
/** The one that was asked for as the page was loaded anew (`renewed`). */
const KEPT = 'liquid-glass-piece'

/** The whole list, rendered again only for another choice or another find, never for a letter typed. */
const List = memo(function List({ onChoose, ...rest }: Pick<ComponentProps<typeof GlassListbox>, 'options' | 'empty'> & { value: string; onChoose: (slug: string | null) => void }) {
  return <GlassListbox aria-label={LANDING.pieces.list} {...rest} onValueChange={onChoose} className="h-[640px]" />
})

/** The piece at work. What is chosen is told at once in the list; what is shown changes when the new piece is there. */
const Shown = memo(function Shown({ at, near, known }: { at: string; near: boolean; known: Known | null }) {
  const t = LANDING.pieces
  const [shown, setShown] = useState(at)
  const piece = pageBySlug(shown)!
  useEffect(() => {
    if (!near) return
    let live = true
    const show = () => live && setShown(at)
    loadDemo(at).then(show, () => live && renewed(() => sessionStorage.setItem(KEPT, at)).then(show))
    return () => {
      live = false
    }
  }, [at, near])
  return (
    <article data-piece={shown} className="min-w-0">
      <p role="status" className="sr-only">
        {shown !== FIRST && piece.title}
      </p>
      <Swap at={shown}>
        <div className="flex flex-wrap items-start justify-between gap-x-8 gap-y-3">
          <div className="min-w-0">
            <h3 className="text-[30px] leading-tight font-semibold tracking-[-0.035em] text-foreground sm:text-[36px]">{piece.title}</h3>
            <p className="mt-1.5 min-h-[3em] max-w-[46ch] text-[17px] leading-[1.5] text-pretty text-muted-foreground sm:min-h-[1.5em]">{known?.says.get(shown)?.signature}</p>
          </div>
          <DocLink page={piece} className={cn(more, 'mt-2')}>
            {t.open}
            <HugeiconsIcon icon={ArrowRight02Icon} aria-hidden className="size-4" />
          </DocLink>
        </div>
        <div className="@container flex min-h-[400px] items-center sm:min-h-[560px] justify-center py-8">
          <LiveDemo slug={shown} on={near} />
        </div>
      </Swap>
    </article>
  )
})

/** Every piece there is: found by what it is needed for, or in the list, and at work beside it. */
export function Pieces() {
  const t = LANDING.pieces
  const [ref, near] = useNear<HTMLDivElement>()
  const list = useRef<HTMLDivElement>(null)
  const [at, setAt] = useState(FIRST)
  const [need, setNeed] = useState('')
  const [found, setFound] = useState<string[] | null>(null)
  const [failed, setFailed] = useState(false)
  const [known, setKnown] = useState<Known | null>(null)
  useEffect(() => {
    try {
      const kept = sessionStorage.getItem(KEPT)
      sessionStorage.removeItem(KEPT)
      if (kept && pageBySlug(kept)) setAt(kept)
    } catch {}
  }, [])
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
        () => renewed().then(() => live && (setFound(null), setFailed(true))),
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
    if (r.top < b.top + 40 || r.bottom > b.bottom - 8) box.scrollBy({ top: r.top - b.top - (b.height - r.height) / 2, behavior: still() ? 'auto' : 'smooth' })
  }, [at, found])

  const options = useMemo(
    () => (found ? found.map((slug) => ({ value: slug, label: pageBySlug(slug)!.title })) : KINDS.flatMap((k) => k.pages.map((p) => ({ value: p.slug, label: p.title, group: k.title })))),
    [found],
  )
  const choose = useCallback((slug: string | null) => void (slug && setAt(slug)), [])
  const nothing = useMemo(() => (
    <GlassEmptyState size="sm" kind="search" title={t.none} actions={<GlassEmptyStateAction onClick={() => setNeed('')}>{t.clear}</GlassEmptyStateAction>}>
      {t.noneText}
    </GlassEmptyState>
  ), [t])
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
                onPointerEnter={() => void loadDemo(slug).catch(() => {})}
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
            <List options={options} value={at} onChoose={choose} empty={nothing} />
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
                      <optgroup key={k.id} label={k.title}>
                        {k.pages.map((p) => (
                          <option key={p.slug} value={p.slug}>
                            {p.title}
                          </option>
                        ))}
                      </optgroup>
                    ))}
              </GlassNativeSelect>
            )}
          </div>
          <Shown at={at} near={near} known={known} />
        </div>
        <p className="mt-10 text-center">
          <Link to="/docs/$slug" params={{ slug: 'components' }} className={more}>
            {t.all}
            <HugeiconsIcon icon={ArrowRight02Icon} aria-hidden className="size-4" />
          </Link>
        </p>
      </div>
    </section>
  )
}

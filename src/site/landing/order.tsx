import { HugeiconsIcon } from '@hugeicons/react'
import { Tick02Icon } from '@hugeicons/core-free-icons'
import { useEffect, useRef, useState } from 'react'

import { Switch } from '@/components/liquid-glass/controls/Switch'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassChoiceCard, GlassChoiceCardGroup } from '@/components/liquid-glass/glass-choice-card'
import { GlassCounter } from '@/components/liquid-glass/glass-counter'
import { GlassNumberInput } from '@/components/liquid-glass/glass-number-input'
import { GlassProgressCircle } from '@/components/liquid-glass/glass-progress-circle'
import { GlassSlideToConfirm } from '@/components/liquid-glass/glass-slide-to-confirm'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { createToaster, GlassToaster } from '@/components/liquid-glass/glass-toast'
import { KINDS } from '@/docs/nav'

import type { Locale } from '../i18n'
import { DocLink } from '../links'
import { LANDING } from './copy'
import { Stage, look } from './parts'

type Drink = 'latte' | 'espresso' | 'matcha'
type Size = 's' | 'm' | 'l'

const PRICE: Record<Drink, number> = { latte: 4, espresso: 3, matcha: 5 }
const MORE: Record<Size, number> = { s: 0, m: 0.5, l: 1 }
const OAT = 0.5
/** What is in the glass, from the bottom up: a colour and how much of it. */
const IN: Record<Drink, (oat: boolean) => [string, number][]> = {
  latte: (oat) => [['#6b3f23', 34], [oat ? '#d8b58c' : '#c99a6b', 40], [oat ? '#f6ead6' : '#fffaf2', 14]],
  espresso: (oat) => [['#2b160c', 30], [oat ? '#8a5b38' : '#4a2917', 14], ['#c58a4e', 8]],
  matcha: (oat) => [['#5f8f3a', 40], [oat ? '#b9cf8c' : '#a3c573', 34], [oat ? '#f1ecd2' : '#f7fbe9', 12]],
}
/** How tall a glass is, in px. */
const TALL: Record<Size, number> = { s: 150, m: 190, l: 230 }

const PARTS = ['choice-card', 'tabs', 'switch', 'number-input', 'slide-to-confirm', 'toast'] as const
type Part = (typeof PARTS)[number]
const PAGES = new Map(KINDS.flatMap((k) => k.pages).map((p) => [p.slug, p]))
const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

/** The drink itself: clear glass over flat colours, which it bends. */
function Glass({ drink, size, oat }: { drink: Drink; size: Size; oat: boolean }) {
  const box = useRef<HTMLDivElement>(null)
  // (What is in it moves for a moment: the glass goes with it, and then rests.)
  useEffect(() => look(box.current, 520), [drink, size, oat])
  const eases = 'transition-[height,background-color] duration-400 ease-(--ease-drawer) motion-reduce:transition-none'
  return (
    <div ref={box} aria-hidden data-drink={drink} className="flex h-[250px] items-end justify-center">
      <div className={`relative isolate w-[132px] ${eases}`} style={{ height: TALL[size] }}>
        <div className="absolute inset-[7px] -z-10 flex flex-col-reverse overflow-hidden rounded-[12px_12px_30px_30px]">
          {IN[drink](oat).map(([colour, share], i) => (
            <span key={i} className={`w-full shrink-0 ${eases}`} style={{ height: `${share}%`, backgroundColor: colour }} />
          ))}
        </div>
        <GlassCard surface="clear" adaptive={false} className="size-full rounded-[34px] not-data-glass-ready:bg-white/10! not-data-glass-ready:backdrop-blur-none!" />
      </div>
    </div>
  )
}

/** A small shop that works, and the list of what it is made of. */
export function Order({ locale }: { locale: Locale }) {
  const t = LANDING[locale].order
  const [drink, setDrink] = useState<Drink>('latte')
  const [size, setSize] = useState<Size>('m')
  const [oat, setOat] = useState(false)
  const [count, setCount] = useState<number | null>(1)
  const [used, setUsed] = useState<ReadonlySet<Part>>(new Set())
  const use = (part: Part) => setUsed((before) => (before.has(part) ? before : new Set(before).add(part)))
  const [toast] = useState(() => createToaster())
  useEffect(() => () => void toast.dismiss(), [toast])

  const money = { style: 'currency', currency: 'EUR' } as const
  const write = (sum: number) => new Intl.NumberFormat(locale, money).format(sum)
  const cups = count ?? 1
  const total = cups * (PRICE[drink] + MORE[size] + (oat ? OAT : 0))

  const order = async () => {
    use('slide-to-confirm')
    await wait(900)
    use('toast')
    toast(t.toast, {
      description: t.line(cups, t.drinks[drink], t.sizes[size], oat),
      action: { label: t.undo, onAction: () => void toast(t.undone) },
    })
  }

  return (
    <div className="grid items-start gap-10 lg:grid-cols-[8fr_4fr] lg:gap-14">
      <Stage className="@container p-5 sm:p-10">
        <div className="grid items-center gap-8 @2xl:grid-cols-[180px_1fr] @2xl:gap-10">
          <Glass drink={drink} size={size} oat={oat} />
          <div className="flex min-w-0 flex-col gap-5">
            <GlassChoiceCardGroup aria-label={t.drink} value={drink} onValueChange={(to) => (setDrink(to as Drink), use('choice-card'))} className="grid-cols-1! gap-2.5! @lg:grid-cols-3!">
              {(Object.keys(PRICE) as Drink[]).map((value) => (
                <GlassChoiceCard key={value} value={value} title={t.drinks[value]} description={write(PRICE[value])} />
              ))}
            </GlassChoiceCardGroup>
            <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-4">
              <GlassTabs aria-label={t.size} size="lg" value={size} onValueChange={(to) => (setSize(to), use('tabs'))} options={(['s', 'm', 'l'] as const).map((value) => ({ value, label: t.sizes[value] }))} />
              <Switch label={t.oat} checked={oat} onChange={(on) => (setOat(on), use('switch'))} />
            </div>
            <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-4">
              <GlassNumberInput size="lg" aria-label={t.count} value={count} onValueChange={(to) => (setCount(to), use('number-input'))} min={1} max={9} decrementLabel={t.fewer} incrementLabel={t.more} className="w-40" />
              <p className="flex items-baseline gap-3 text-foreground">
                <span className="text-[17px] text-muted-foreground">{t.total}</span>
                <span className="text-[34px] leading-none font-semibold tracking-[-0.03em] tabular-nums">
                  <GlassCounter value={total} locales={locale} format={money} follow />
                </span>
              </p>
            </div>
            <GlassSlideToConfirm size="lg" pendingLabel={t.sending} successLabel={t.sent} resetAfter={2600} onConfirm={order} className="max-w-none">
              {t.slide}
            </GlassSlideToConfirm>
            <p className="text-center text-[15px] text-muted-foreground">{t.pretend}</p>
          </div>
        </div>
        <GlassToaster toaster={toast} gather={false} />
      </Stage>
      <div className="lg:pt-6">
        <div className="flex items-center gap-5">
          <GlassProgressCircle aria-label={t.used} size="lg" value={used.size} max={PARTS.length} segments={PARTS.length} format={(n) => `${n}/${PARTS.length}`} celebrate />
          <div>
            <h3 className="text-[21px] leading-tight font-semibold tracking-[-0.025em] text-foreground">{t.used}</h3>
            <p className="mt-1 text-[17px] text-muted-foreground">{t.of(used.size, PARTS.length)}</p>
          </div>
        </div>
        <ul className="mt-6 flex flex-col">
          {PARTS.map((part) => (
            <li key={part} data-used={used.has(part) || undefined} className="group flex min-h-11 items-center gap-3 text-[17px]">
              <span aria-hidden className="grid size-6 shrink-0 place-items-center rounded-full bg-foreground/[0.07] text-white transition-colors duration-300 group-data-used:bg-[#0071e3]">
                <HugeiconsIcon icon={Tick02Icon} strokeWidth={2.6} className="size-3.5 opacity-0 transition-opacity duration-300 group-data-used:opacity-100" />
              </span>
              <DocLink page={PAGES.get(part)!} locale={locale} className="text-muted-foreground underline-offset-4 transition-colors duration-300 group-data-used:text-foreground hover:underline">
                {t.parts[part]}
              </DocLink>
            </li>
          ))}
        </ul>
        <p role="status" className="mt-3 min-h-12 max-w-[26ch] text-[17px] leading-snug text-foreground">
          {used.size === PARTS.length && t.all}
        </p>
      </div>
    </div>
  )
}

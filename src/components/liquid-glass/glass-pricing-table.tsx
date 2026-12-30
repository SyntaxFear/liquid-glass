'use client'

// GlassPricingTable — what a thing costs in its two or three sizes, side by side: a price by the month or by
// the year, what is in each, and a button to take one.
//
//            ( Monthly |‖ Yearly −20% ‖)
//   |  Solo        |‖ Team   Most taken ‖|  Studio      |
//   |  $8          |‖ $16   $20        ‖|  Let's talk  |      the price rolls as the period changes
//   |  a month     |‖ a month          ‖|              |
//   | ( Choose )   |‖ ( Choose )       ‖| ( Write us ) |      prices and buttons stand in one line
//   |  ✓ 1 seat    |‖ ✓ 10 seats       ‖|  ✓ No limit  |
//
//   <GlassPricingTable
//     periods={[{ value: 'month', label: 'Monthly', unit: 'a month' }, { value: 'year', label: 'Yearly', unit: 'a month, paid yearly' }]}
//     plans={[
//       { value: 'solo', title: 'Solo', price: { month: 10, year: 8 }, features: ['1 seat', '5 projects'] },
//       { value: 'team', title: 'Team', price: { month: 20, year: 16 }, highlighted: true, badge: 'Most taken', features: ['10 seats'] },
//       { value: 'studio', title: 'Studio', price: null, priceLabel: "Let's talk", href: '/contact', actionLabel: 'Write us' },
//     ]}
//     onChoose={(plan, period) => checkout(plan, period)}
//   />
//   <GlassPricingTable … currentPlan="solo" />                 // that one says "Your plan"
//   <GlassPricingTable … compare={[{ label: 'Seats', values: { solo: 1, team: 10, studio: 'No limit' } }]} />   // and a table under them
//
// Return a Promise from `onChoose` and the button waits for it, and until it has its answer no other plan can be
// taken. It is told the period, so what is asked for is what is seen. A price is what you want to be read: it
// does no sums, and "a year, paid monthly" is yours to say in `unit`.
//
// The plans are plain, the kit's plates; `variant="glass"` makes each a GlassCard, over a picture. The switch is
// GlassTabs and the table under them GlassTable, which need UI SDK's packages. Under reduced motion the new
// prices are simply there. COPY VERBATIM. MIT, see LICENSE.

import { Fragment, useEffect, useId, useRef, useState, type HTMLAttributes, type ReactNode } from 'react'

import { GlassAskButton } from './glass-ask-button'
import { GlassCard } from './glass-card'
import { GlassPrice, isAmount, SHORT, useMoney, type GlassMoneyFormat } from './glass-money'
import { Glyph, INK, ownWidth, PICKED, PLATE, QUIET, TONE, useValue } from './glass-parts'
import { GlassSoftButton } from './glass-soft-button'
import { SURFACE_CARD } from './glass-surface'
import { GlassTable, GlassTableBody, GlassTableCaption, GlassTableCell, GlassTableHead, GlassTableHeader, GlassTableRow } from './glass-table'
import { GlassTabs } from './glass-tabs'

/** One thing for every period, or one for each, by the period's `value`. */
export type GlassPerPeriod<T> = T | Record<string, T>

export type GlassPricingFeature = {
  label: ReactNode
  /** `false`: it is not in this plan, and stands there a little paler with a dash. Default true. */
  included?: boolean
}

export type GlassPricingPlan = {
  /** What `onChoose` is told. */
  value: string
  /** What it is called. */
  title: ReactNode
  /** A quieter line under it: who it is for. */
  description?: ReactNode
  /** What it costs, in whole units of the currency; `{ month: 10, year: 8 }` where it goes by the period. `null`: there is no number, and `priceLabel` stands there. */
  price?: GlassPerPeriod<number | null>
  /** What it cost before, struck through beside it. Shown only where it is more. */
  originalPrice?: GlassPerPeriod<number | null>
  /** What stands there without a number: "Let's talk". */
  priceLabel?: ReactNode
  /** Under its price, in place of the period's own `unit`: "for good". */
  unit?: ReactNode
  /** What is in it: words, or `{ label, included: false }` for what is not. */
  features?: readonly (string | GlassPricingFeature)[]
  /** A line over those: "Everything in Solo, and". */
  featuresTitle?: ReactNode
  /** A short word beside its name: "Most taken". */
  badge?: ReactNode
  /** The one that is meant: a blue edge, and the one blue button. Default false. */
  highlighted?: boolean
  /** What its button says. Default `labels.choose`. */
  actionLabel?: string
  /** Its button is a link there, and `onChoose` is not asked. */
  href?: GlassPerPeriod<string>
  /** It cannot be taken now. Default false. */
  disabled?: boolean
}

export type GlassPricingPeriod = {
  /** What the prices are found by, and what `onChoose` is told. */
  value: string
  /** On the switch: "Yearly −20%". */
  label: ReactNode
  /** Under each price: "a month, paid yearly". */
  unit?: ReactNode
}

export type GlassPricingRow = {
  /** What is compared. */
  label: ReactNode
  /** For each plan, by its `value`: words or a number, `true` for a check, `false` for a dash. Without `values` the line is a heading for those after it. */
  values?: Record<string, ReactNode>
}

export type GlassPricingLabels = {
  /** On a plan's button. Default `Choose`. */
  choose: string
  /** On it while a Promise runs. Default `One moment`. */
  pending: string
  /** On it once that is done. Default `Chosen`. */
  success: string
  /** On it when it failed. Default `Did not work`. */
  error: string
  /** On the button of `currentPlan`. Default `Your plan`. */
  current: string
  /** The name of the switch. Default `Billing period`. */
  period: string
  /** Over the table of `compare`. Default `Compare the plans`. */
  compare: string
  /** Read out: over that table's first column. Default `Feature`. */
  feature: string
  /** Read out: a check in it. Default `Included`. */
  included: string
  /** Read out: a dash in it, and before what a plan does not have. Default `Not included`. */
  notIncluded: string
  /** Read out: before the old price. Default `Was`. */
  originalPrice: string
  /** Read out: where there is neither a number nor a `priceLabel`. Default `No price yet`. */
  empty: string
}

const LABELS: GlassPricingLabels = {
  choose: 'Choose',
  pending: 'One moment',
  success: 'Chosen',
  error: 'Did not work',
  current: 'Your plan',
  period: 'Billing period',
  compare: 'Compare the plans',
  feature: 'Feature',
  included: 'Included',
  notIncluded: 'Not included',
  originalPrice: 'Was',
  empty: 'No price yet',
}

export type GlassPricingTableProps = {
  /** The plans, in their order. */
  plans: readonly GlassPricingPlan[]
  /** How it can be paid: with two or more there is a switch over the plans. */
  periods?: readonly GlassPricingPeriod[]
  /** The period that is shown (controlled). */
  period?: string
  /** The one at first. Default: the first. */
  defaultPeriod?: string
  /** Runs when another is chosen. */
  onPeriodChange?: (period: string) => void
  /** Runs when a plan is taken, with its `value` and the period's. Return a Promise and the button waits for it. Without it only a plan with an `href` has a button. */
  onChoose?: (plan: string, period: string | undefined) => unknown
  /** The `value` of the plan somebody has: its button says so and cannot be pressed. */
  currentPlan?: string
  /** The period they pay it by: the same plan can then be taken for another. */
  currentPeriod?: string
  /** What the plans have, line by line, in a table under them. */
  compare?: readonly GlassPricingRow[]
  /** The currency, by its code of three letters. Default `USD`. */
  currency?: string
  /** How a price is written, as options of Intl.NumberFormat. By default a whole number has nothing behind it. */
  format?: GlassMoneyFormat
  /** The language of the numbers. Default: the page's (`<html lang>`). */
  locale?: string
  /** `plain`: plates. `glass`: cards of glass, over a picture. Default `plain`. */
  variant?: 'plain' | 'glass'
  /** Its words, for another language. */
  labels?: Partial<GlassPricingLabels>
  /** On all of it: its width (that of its place by default). */
  className?: string
} & Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'className'>

const isWord = (node: ReactNode) => node != null && typeof node !== 'boolean' && node !== ''
/** What holds for this period. */
function at<T extends string | number | null>(what: GlassPerPeriod<T> | undefined, period: string | undefined): T | undefined {
  if (what === null || typeof what !== 'object') return what as T | undefined
  return period !== undefined && Object.hasOwn(what, period) ? what[period] : undefined
}

export function GlassPricingTable({
  plans,
  periods = [],
  period: givenPeriod,
  defaultPeriod,
  onPeriodChange,
  onChoose,
  currentPlan,
  currentPeriod,
  compare,
  currency = 'USD',
  format = SHORT,
  locale,
  variant = 'plain',
  labels,
  className = '',
  ...rest
}: GlassPricingTableProps) {
  const id = useId()
  const say = { ...LABELS, ...labels }
  const write = useMoney(currency, locale, format)
  const [wanted, setPeriod] = useValue(givenPeriod, defaultPeriod, onPeriodChange as (period: string | undefined) => void)
  const shown = periods.find((one) => one.value === wanted) ?? periods[0]
  const period = shown?.value

  // One is asked for at a time: a second checkout beside the first would be paid too.
  const [asking, setAsking] = useState<string | null>(null)
  const turn = useRef(0)
  useEffect(() => {
    // (A page the browser had kept, left for the checkout's own with the answer still on its way: nothing is asked for any more.)
    const back = (event: PageTransitionEvent) => {
      if (!event.persisted) return
      turn.current++
      setAsking(null)
    }
    window.addEventListener('pageshow', back)
    return () => window.removeEventListener('pageshow', back)
  }, [])
  const choose = (plan: string, key: string) => {
    const work = onChoose?.(plan, period)
    if (typeof (work as PromiseLike<unknown> | null | undefined)?.then === 'function') {
      const mine = ++turn.current
      const over = () => mine === turn.current && setAsking(null)
      setAsking(key)
      void Promise.resolve(work).then(over, over)
    }
    return work
  }

  const meant = plans.some((plan) => plan.highlighted)
  const buttons = plans.some((plan) => onChoose || at(plan.href, period) !== undefined)
  const lists = plans.some((plan) => plan.features?.length || isWord(plan.featuresTitle))
  // (One size for all of them, by the longest: 1.249.000 IDR has no room at 32 px.)
  const longest = Math.max(0, ...plans.map((plan) => at(plan.price, period)).map((price) => (isAmount(price) ? write(price).length : 0)))
  const figure = longest > 9 ? 'text-[22px]' : 'text-[32px]'
  const glass = variant === 'glass'
  // (The plans stand in the rows of one grid, so that prices, buttons and lists begin in one line however long the words over them are.)
  const span = ['row-span-2', 'row-span-3', 'row-span-4'][Number(buttons) + Number(lists)]
  const sub = `grid grid-rows-subgrid ${span}`

  return (
    <div {...rest} className={`not-prose min-w-0 ${ownWidth(className) ? '' : 'w-full'} ${className}`}>
      <div className="mx-auto flex flex-col gap-5" style={{ maxWidth: `${Math.max(plans.length, 1) * 24}rem` }}>
        {periods.length > 1 && (
          <div className={`flex justify-center transition-opacity duration-150 ${asking !== null ? 'opacity-40' : ''}`} inert={asking !== null}>
            <GlassTabs aria-label={say.period} size="lg" options={periods} value={period ?? null} onValueChange={setPeriod} className="max-w-full" />
          </div>
        )}
        {plans.length > 0 && (
          <ul className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(min(100%,220px),1fr))] gap-3 p-0 text-start">
            {plans.map((plan) => {
              const price = at(plan.price, period)
              const href = at(plan.href, period)
              const key = `${plan.value} ${period ?? ''}`
              const name = `${id}-${key.replace(/\W/g, (sign) => `_${sign.charCodeAt(0)}`)}`
              const mine = plan.value === currentPlan && (currentPeriod === undefined || currentPeriod === period)
              const blue = plan.highlighted || !meant
              const unit = plan.unit ?? shown?.unit
              const label = plan.actionLabel ?? say.choose
              const listed = !!plan.features?.length || isWord(plan.featuresTitle)
              const off = plan.disabled || (asking !== null && asking !== key)
              // (kit-ok: white words of 14 px need the darker blue, 4.5:1.)
              const button = { size: 'lg', variant: blue && !mine ? 'solid' : 'quiet', className: `w-full px-3 ${blue && !mine ? 'bg-[#1e6ef4]!' : ''}` } as const
              const inside = (
                <>
                  {plan.highlighted && <span aria-hidden className={`pointer-events-none absolute z-1 rounded-[inherit] border-2 border-[#0088ff] dark:border-[#0091ff] ${glass ? '-inset-px' : 'inset-0'}`} />}
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                      <div id={name} dir="auto" className="min-w-0 [text-align:-webkit-match-parent] [text-align:match-parent] text-[17px] leading-6 font-semibold text-pretty wrap-anywhere">
                        {plan.title}
                      </div>
                      {isWord(plan.badge) && <span className={`max-w-full truncate rounded-full px-2.5 text-[12px] leading-6 font-medium ${plan.highlighted ? PICKED : 'bg-current/8'}`}>{plan.badge}</span>}
                    </div>
                    {isWord(plan.description) && <div dir="auto" className={`mt-1 w-fit max-w-full [text-align:-webkit-match-parent] [text-align:match-parent] text-[13px] leading-[18px] text-pretty wrap-anywhere ${QUIET}`}>{plan.description}</div>}
                  </div>
                  <div className="min-w-0">
                    <div className={`font-semibold tracking-tight wrap-anywhere ${isAmount(price) ? `leading-10 ${figure}` : 'py-1.5 text-[22px] leading-7'}`}>
                      {!isAmount(price) && isWord(plan.priceLabel) ? <span dir="auto" className="block w-fit max-w-full [text-align:-webkit-match-parent] [text-align:match-parent]">{plan.priceLabel}</span> : <GlassPrice value={price} original={at(plan.originalPrice, period)} write={write} originalLabel={say.originalPrice} emptyLabel={say.empty} originalClassName="text-[15px] tracking-normal" />}
                    </div>
                    {isAmount(price) && isWord(unit) && <div dir="auto" className={`w-fit max-w-full [text-align:-webkit-match-parent] [text-align:match-parent] text-[13px] leading-[18px] text-pretty wrap-anywhere ${QUIET}`}>{unit}</div>}
                  </div>
                  {buttons && (
                    <div className="flex min-w-0 pt-1">
                      {mine ? (
                        <GlassAskButton {...button} label={say.current} pendingLabel={say.pending} successLabel={say.current} errorLabel={say.error} about={name} done className={`${button.className} opacity-100!`} />
                      ) : href !== undefined ? (
                        <GlassSoftButton {...button} asChild disabled={off}>
                          <a id={`${name}-go`} href={href} aria-labelledby={`${name}-go ${name}`}>
                            <span dir="auto" className="truncate">{label}</span>
                          </a>
                        </GlassSoftButton>
                      ) : (
                        onChoose && <GlassAskButton {...button} label={label} pendingLabel={say.pending} successLabel={say.success} errorLabel={say.error} onAsk={() => choose(plan.value, key)} about={name} of={key} off={off} />
                      )}
                    </div>
                  )}
                  {lists && (
                    <div className={`min-w-0 text-[14px] leading-5 ${listed ? 'pt-2' : ''}`}>
                      {isWord(plan.featuresTitle) && <div dir="auto" className="mb-2 w-fit max-w-full [text-align:-webkit-match-parent] [text-align:match-parent] font-medium text-pretty wrap-anywhere">{plan.featuresTitle}</div>}
                      {!!plan.features?.length && (
                        <ul className="m-0 flex list-none flex-col gap-2 p-0">
                          {plan.features.map((one, i) => {
                            const { label: what, included = true } = typeof one === 'string' ? { label: one } : one
                            return (
                              <li key={i} className={`flex gap-2 ${included ? '' : QUIET}`}>
                                <span aria-hidden className={`flex h-5 shrink-0 items-center [&_svg]:size-4 ${included ? TONE.blue.text : ''}`}>
                                  <Glyph name={included ? 'check' : 'minus'} />
                                </span>
                                <span dir="auto" className="min-w-0 [text-align:-webkit-match-parent] [text-align:match-parent] text-pretty wrap-anywhere">
                                  {!included && <span className="sr-only fixed!">{say.notIncluded}: </span>}
                                  {what}
                                </span>
                              </li>
                            )
                          })}
                        </ul>
                      )}
                    </div>
                  )}
                </>
              )
              const card = { role: 'article', 'aria-labelledby': name, 'data-highlighted': plan.highlighted ? '' : undefined, 'data-current': mine ? '' : undefined }
              // (A plan with no list keeps the row for it, and with that the gap before it: it takes that off its foot.)
              const look = `relative isolate min-w-0 px-5 pt-5 ${lists && !listed ? 'pb-2' : 'pb-5'} ${sub}`
              return (
                <li key={plan.value} className={`min-w-0 ${sub}`}>
                  {glass ? (
                    <GlassCard {...SURFACE_CARD} {...card} className={look}>
                      {inside}
                    </GlassCard>
                  ) : (
                    <div {...card} className={`${look} rounded-[28px] ${PLATE} ${INK}`}>
                      {inside}
                    </div>
                  )}
                </li>
              )
            })}
          </ul>
        )}
        {!!compare?.length && plans.length > 0 && (
          <GlassTable stickyColumn>
            <GlassTableCaption>{say.compare}</GlassTableCaption>
            <GlassTableHeader>
              <GlassTableRow>
                <GlassTableHead aria-label={say.feature} className="text-inherit!" />
                {plans.map((plan) => (
                  <GlassTableHead key={plan.value} className="max-w-48 min-w-24 text-center! text-pretty wrap-break-word whitespace-normal text-inherit!">
                    {plan.title}
                  </GlassTableHead>
                ))}
              </GlassTableRow>
            </GlassTableHeader>
            <GlassTableBody>
              {compare.map((row, i) => (
                <GlassTableRow key={i}>
                  {row.values === undefined ? (
                    <Fragment>
                      {/* (Two cells and not one over them all: this one stays at the side too.) */}
                      <GlassTableHead scope="row" className="min-w-28 font-semibold! whitespace-normal">
                        {row.label}
                      </GlassTableHead>
                      <GlassTableCell colSpan={plans.length} />
                    </Fragment>
                  ) : (
                    <Fragment>
                      <GlassTableHead scope="row" className="max-w-52 min-w-28 font-normal! wrap-break-word whitespace-normal sm:max-w-64">
                        {row.label}
                      </GlassTableHead>
                      {plans.map((plan) => {
                        const value = row.values && Object.hasOwn(row.values, plan.value) ? row.values[plan.value] : false
                        const has = value === true
                        return (
                          <GlassTableCell key={plan.value} className="max-w-48 text-center wrap-break-word whitespace-normal tabular-nums">
                            {has || !isWord(value) ? (
                              // (A picture with a name, and no words out of sight: in a table that scrolls those would make the page as wide as it.)
                              <span role="img" aria-label={has ? say.included : say.notIncluded} className={`inline-flex align-middle [&_svg]:size-4 ${has ? TONE.blue.text : QUIET}`}>
                                <Glyph name={has ? 'check' : 'minus'} />
                              </span>
                            ) : (
                              value
                            )}
                          </GlassTableCell>
                        )
                      })}
                    </Fragment>
                  )}
                </GlassTableRow>
              ))}
            </GlassTableBody>
          </GlassTable>
        )}
      </div>
    </div>
  )
}

export default GlassPricingTable

'use client'

// What a thing costs, as Product Card, Shopping Cart, Receipt and Pricing Table write it: the page's own way of
// writing money, and a figure that rolls to its new value. No page of its own. React alone, but for
// the page's language (glass-dates.ts), which needs UI SDK's packages. COPY VERBATIM. MIT, see LICENSE.

import { useLayoutEffect, useMemo, useState } from 'react'

import { GlassCounter } from './glass-counter'
import { usePageLocale } from './glass-dates'
import { QUIET } from './glass-parts'

export type GlassMoneyFormat = Intl.NumberFormatOptions

/** A price of whole numbers has no `.00` behind it; one of 4.50 keeps its nought. (A sum always has both: see `useMoney`.) */
export const SHORT = { trailingZeroDisplay: 'stripIfInteger' } as GlassMoneyFormat

/** Whether it is an amount that can be written: `null`, nothing and what is no number are none. */
export const isAmount = (amount: number | null | undefined): amount is number => typeof amount === 'number' && Number.isFinite(amount)

/** How money is written here: a function from an amount to its text. `currency` is a code of three letters. */
export function useMoney(currency = 'USD', ownLocale?: string, format?: GlassMoneyFormat) {
  const locale = usePageLocale(ownLocale)
  // (An object written in the JSX is another one on each render.)
  const how = JSON.stringify(format ?? null)
  return useMemo(() => {
    const own = JSON.parse(how) as GlassMoneyFormat | null
    try {
      return new Intl.NumberFormat(locale, { style: 'currency', currency, ...own }).format
    } catch {
      // (A currency that is not known yet, an empty text, is no reason for a page to fall over: the bare number.)
      return new Intl.NumberFormat(locale, { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format
    }
  }, [locale, currency, how])
}

/**
 * Rounds an amount to what can be paid in a currency: whole cents, whole yen. A till rounds each line and adds those,
 * or the lines that are seen would not come to the total. (By the currency and not by your `format`: one that
 * shows no cents does not take them off the bill.)
 */
export function roundTo(currency = 'USD') {
  let digits = 2
  try {
    digits = new Intl.NumberFormat('en', { style: 'currency', currency }).resolvedOptions().maximumFractionDigits ?? 2
  } catch {
    // (No currency that is known: two digits, as `useMoney` writes it.)
  }
  // (Through its text and not by a power of ten: 1.005 × 100 is 100.49999999999999.)
  const shift = (amount: number, by: number) => {
    const [figures, power = '0'] = String(amount).split('e')
    return Number(`${figures}e${Number(power) + by}`)
  }
  return (amount: number) => Math.sign(amount) * shift(Math.round(shift(Math.abs(amount), digits)), -digits)
}

type Said = { value: number; text: string }
/**
 * An amount whose digits roll to a new value (GlassCounter), the way it went. Until it changes it is plain
 * text: a shop shows prices by the hundred, and the drums of one are a dozen elements for each digit.
 */
export function GlassAmount({ value, text }: Said) {
  const [shown, setShown] = useState<Said & { rolls: boolean }>({ value, text, rolls: false })
  const changed = shown.text !== text
  // (The drums come at rest on the old number, and turn from there to the new one. The same amount written another way, in the language of the page once it is known, is no change.)
  if (changed && !shown.rolls) setShown(Object.is(shown.value, value) ? { value, text, rolls: false } : { ...shown, rolls: true })
  useLayoutEffect(() => {
    if (changed) setShown({ value, text, rolls: true })
  }, [changed, value, text])
  if (!shown.rolls) return <span className="inline-block leading-[1.2] whitespace-nowrap tabular-nums">{text}</span>
  return <GlassCounter value={shown.value} text={shown.text} follow className="inline-block leading-[1.2] whitespace-nowrap" />
}

export type GlassPriceProps = {
  /** What it costs. `null`: it is not known, and a dash stands in its place. */
  value: number | null | undefined
  /** What it cost before, struck through. Shown only where it is more than `value`. */
  original?: number | null
  /** Writes an amount: `useMoney`. */
  write: (amount: number) => string
  /** What a screen reader says before the old price. */
  originalLabel: string
  /** What it says where there is none. */
  emptyLabel: string
  /** On the old price: its size. */
  originalClassName?: string
}

/** A price and, struck through beside it, the one from before. */
export function GlassPrice({ value, original, write, originalLabel, emptyLabel, originalClassName = 'text-[13px]' }: GlassPriceProps) {
  if (!isAmount(value))
    return (
      <span>
        <span aria-hidden>–</span>
        <span className="sr-only fixed!">{emptyLabel}</span>
      </span>
    )
  return (
    <span className="inline-flex max-w-full flex-wrap items-baseline gap-x-1.5">
      <GlassAmount value={value} text={write(value)} />
      {/* (No taller than the price itself, or it would push the price up: beside others it stands in their line.) */}
      {isAmount(original) && original > value && write(original) !== write(value) && (
        <span className={`leading-[1.2] font-normal ${originalClassName} ${QUIET}`}>
          <span className="sr-only fixed!">{originalLabel} </span>
          <s className="whitespace-nowrap tabular-nums">{write(original)}</s>
        </span>
      )}
    </span>
  )
}

export default GlassPrice

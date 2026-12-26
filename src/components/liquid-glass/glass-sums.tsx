'use client'

// The foot of a bill: what comes on top or goes off, and what it comes to. No page of its own: Shopping Cart
// and Receipt share it. React alone, but for the figures (glass-money.tsx). COPY VERBATIM. MIT, see LICENSE.

import { useLayoutEffect, useRef, type ReactNode } from 'react'

import { useGlide } from './glass-grow'
import { GlassAmount, isAmount } from './glass-money'
import { LINE, QUIET } from './glass-parts'

export type GlassSum = {
  /** What it is: "Delivery", "Welcome, 10% off". */
  label: ReactNode
  /** How much of it: below nought for what goes off. A text is shown as it is ("Free"), and counts as nothing. `null`: not known yet. */
  amount: number | string | null
  /** Tells it from the others, where two have the same words. */
  id?: string
}

/** What a list of amounts comes to. (In whole ten-thousandths: 0.1 and 0.2 are 0.3, and no amount is −0.) */
export const sumOf = (amounts: readonly unknown[]) => amounts.reduce<number>((sum, one) => sum + (isAmount(one as number) ? Math.round((one as number) * 1e4) : 0), 0) / 1e4 || 0

/** One amount: a figure that rolls, a word, or a dash where it is not known. */
export function GlassSumAmount({ amount, write, emptyLabel }: { amount: number | string | null | undefined; write: (amount: number) => string; emptyLabel: string }) {
  if (typeof amount === 'string') return amount
  // (Right to left a minus would stand behind its figures.)
  if (isAmount(amount))
    return (
      <bdi>
        <GlassAmount value={amount} text={write(amount)} />
      </bdi>
    )
  return (
    <>
      <span aria-hidden>–</span>
      <span className="sr-only fixed!">{emptyLabel}</span>
    </>
  )
}

export type GlassSumsProps = {
  rows: readonly GlassSum[]
  total: number
  totalLabel: ReactNode
  /** Writes an amount: `useMoney`. */
  write: (amount: number) => string
  /** What a screen reader says where an amount is not known. */
  emptyLabel: string
  className?: string
}

export function GlassSums({ rows, total, totalLabel, write, emptyLabel, className = '' }: GlassSumsProps) {
  const box = useRef<HTMLDListElement>(null)
  const { glide } = useGlide(() => box.current)
  // (A code that is taken adds a line: what lies under it goes down with it, and does not jump.)
  const first = useRef(true)
  useLayoutEffect(() => {
    if (first.current) first.current = false
    else glide()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [rows.length])
  return (
    <dl ref={box} className={`flex flex-col gap-2 overflow-clip text-sm leading-5 ${className}`}>
      {rows.map(({ id, label, amount }, i) => (
        <div key={id ?? (typeof label === 'string' ? label : i)} className="flex items-baseline justify-between gap-4">
          <dt className={`min-w-0 text-pretty wrap-anywhere ${QUIET}`}>{label}</dt>
          <dd className="shrink-0 font-medium">
            <GlassSumAmount amount={amount} write={write} emptyLabel={emptyLabel} />
          </dd>
        </div>
      ))}
      <div className="relative flex flex-wrap items-baseline justify-between gap-x-4 pt-3 text-[17px] leading-6 font-semibold not-first:mt-1 first:pt-0 first:*:data-line:hidden">
        <span aria-hidden data-line="" className={`absolute inset-x-0 top-0 h-px ${LINE}`} />
        <dt className="min-w-0 wrap-anywhere">{totalLabel}</dt>
        <dd className="ms-auto">
          <bdi>
            <GlassAmount value={total} text={write(total)} />
          </bdi>
        </dd>
      </div>
    </dl>
  )
}

export default GlassSums

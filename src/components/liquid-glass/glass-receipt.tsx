'use client'

// GlassReceipt — what was paid: the shop, each thing, the sums, and how.
//
//   .--------------------------.
//   |        North & Pine      |
//   |     12 Harbour Street    |
//   |  Order      NP-20417  (⧉)|      `details`: whatever tells this one from another
//   |  ----------------------  |
//   |  Enamel mug       $48.00 |
//   |  2 × $24.00              |
//   |  ----------------------  |
//   |  Total            $52.50 |
//   |  Visa 4242        $52.50 |      `payments`
//   |          [ QR ]          |
//   '\/\/\/\/\/\/\/\/\/\/\/\/\/'      it is torn off below, and slides out of its slot once as it is first shown
//
//   <GlassReceipt
//     title="North & Pine"
//     details={[{ label: 'Order', value: 'NP-20417', copy: true }]}
//     items={[{ id: 'mug', title: 'Enamel mug', price: 24, quantity: 2 }]}
//     adjustments={[{ label: 'Delivery', amount: 4.5 }]}
//     payments={[{ label: 'Visa ending 4242', amount: 52.5 }]}
//     code="https://northandpine.example/r/20417"
//   />
//
// It does the sums, unless you give a `total`: what your till says is what was paid. Everything is there in the
// server's page; the way out is CSS, and under reduced motion it only fades in. It is read, so nothing
// of it is glass: the kit's plate, with a torn edge. In a dialog or on a card, `variant="bare"` has no paper
// of its own. The copy button and the names of money need UI SDK's packages. COPY VERBATIM. MIT, see LICENSE.

import { useId, useMemo, type CSSProperties, type HTMLAttributes, type ReactNode } from 'react'

import { usePageLocale } from './glass-dates'
import { GlassDescriptionItem, GlassDescriptionList } from './glass-description-list'
import { isAmount, roundTo, useMoney, type GlassMoneyFormat } from './glass-money'
import { INK, placed, QUIET, upTo } from './glass-parts'
import { GlassQrCode } from './glass-qr-code'
import { GlassSumAmount, GlassSums, sumOf, type GlassSum } from './glass-sums'

export type GlassReceiptItem = {
  /** Tells it from the others. */
  id: string
  title: ReactNode
  /** A quieter line under it: its colour, its size. */
  description?: ReactNode
  /** What one of it costs. `null`: not known, and it counts as nothing. */
  price: number | null
  /** How many. Default 1. */
  quantity?: number
}
export type GlassReceiptDetail = {
  label: ReactNode
  value: ReactNode
  /** A button beside it copies it: `true` for a value that is text, or the text to copy. */
  copy?: boolean | string
}
export type GlassReceiptAmount = GlassSum

export type GlassReceiptLabels = {
  subtotal: string
  total: string
  /** The two columns, for a screen reader. */
  item: string
  amount: string
  /** What a screen reader says where an amount is not known. */
  noAmount: string
  /** The button beside a detail that can be copied. */
  copy: string
  /** What a screen reader says for the code at the foot. */
  code: string
}
const LABELS: GlassReceiptLabels = { subtotal: 'Subtotal', total: 'Total', item: 'Item', amount: 'Amount', noAmount: 'No amount', copy: 'Copy', code: 'Receipt code' }

export type GlassReceiptProps = {
  /** Whose it is: the name of the shop, or its logo. */
  title: ReactNode
  /** Quieter lines under it: where the shop is. */
  description?: ReactNode
  /** What tells this one from another: its number, its day, who served. */
  details?: readonly GlassReceiptDetail[]
  /** What was bought, in order. */
  items: readonly GlassReceiptItem[]
  /** Lines between the things and the total: delivery, a discount (below nought), the tax. */
  adjustments?: readonly GlassReceiptAmount[]
  /** What it came to, where your till has said so. Default: the sum of it all. */
  total?: number
  /** Lines under the total: how it was paid, and what was given back. */
  payments?: readonly GlassReceiptAmount[]
  /** A text for a QR code at the foot: a link to this receipt. */
  code?: string
  /** Under all of it: a word of thanks, how to bring something back. */
  children?: ReactNode
  /** The currency, by its code of three letters. Default `USD`. */
  currency?: string
  /** How the amounts are written. */
  format?: GlassMoneyFormat
  /** `paper`: a sheet of its own, torn off below. `bare`: nothing under it, for a dialog, a card or a panel. Default `paper`. */
  variant?: 'paper' | 'bare'
  /** Whether a sheet slides out of its slot as it is first shown. Default true. */
  prints?: boolean
  /** Its words, for another language. */
  labels?: Partial<GlassReceiptLabels>
  /** The language of the numbers. Default: the page's (`<html lang>`). */
  locale?: string
  /** On the whole: its width (20rem by default, never wider than its place). */
  className?: string
} & Omit<HTMLAttributes<HTMLElement>, 'title' | 'children' | 'className'>

/** The torn edge (px): how deep and how wide a tooth is. As many whole ones as fit, a little wider or narrower. */
const TOOTH = { deep: 6, wide: 12 }
const teeth = (path: string) => `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${TOOTH.wide} ${TOOTH.deep}" preserveAspectRatio="none">${path}</svg>`)}")`
const torn = (path: string): CSSProperties => ({ maskImage: teeth(path), maskSize: `${TOOTH.wide}px ${TOOTH.deep}px`, maskRepeat: 'round no-repeat' })
const TEETH = torn('<path d="M0 0L6 6L12 0Z"/>')
const EDGE = torn('<path d="M0 0L6 6L12 0" fill="none" stroke="#000" vector-effect="non-scaling-stroke"/>')
// (PLATE's colours, in two parts: its ground and its line. A ring would go round the box and not along the teeth.)
const GROUND = 'bg-white/60 dark:bg-white/10 [[data-glass-tone=light]_&]:bg-white/60 [[data-glass-tone=dark]_&]:bg-white/10'
const RIM = 'border-black/8 dark:border-white/8 [[data-glass-tone=light]_&]:border-black/8 [[data-glass-tone=dark]_&]:border-white/8'
const RIM_FILL = 'bg-black/8 dark:bg-white/8 [[data-glass-tone=light]_&]:bg-black/8 [[data-glass-tone=dark]_&]:bg-white/8'

/** The sheet: rounded above, torn below. */
const Paper = () => (
  <span aria-hidden className="pointer-events-none absolute inset-0 -z-1 flex flex-col">
    <span className={`flex-1 rounded-t-[20px] border border-b-0 bg-clip-padding ${GROUND} ${RIM}`} />
    <span className="relative h-1.5 shrink-0">
      <span className={`absolute inset-0 ${GROUND}`} style={TEETH} />
      <span className={`absolute inset-0 ${RIM_FILL}`} style={EDGE} />
    </span>
  </span>
)

const Stitches = () => <div aria-hidden className="h-0 border-t border-dashed border-current/25" />

export function GlassReceipt({
  title,
  description,
  details = [],
  items,
  adjustments = [],
  total: given,
  payments = [],
  code,
  children,
  currency = 'USD',
  format,
  variant = 'paper',
  prints = true,
  labels,
  locale,
  className = '',
  ...rest
}: GlassReceiptProps) {
  const id = useId()
  const words = { ...LABELS, ...labels }
  const write = useMoney(currency, locale, format)
  const lang = usePageLocale(locale)
  const count = useMemo(() => new Intl.NumberFormat(lang).format, [lang])
  const many = ({ quantity = 1 }: GlassReceiptItem) => (isAmount(quantity) ? quantity : 0)
  const round = useMemo(() => roundTo(currency), [currency])
  const costs = (item: GlassReceiptItem) => (isAmount(item.price) ? round(sumOf([item.price * many(item)])) : null)
  const things = sumOf(items.map(costs))
  const total = isAmount(given) ? given : sumOf([things, ...adjustments.map(({ amount }) => (typeof amount === 'number' ? round(amount) : amount))])
  const paper = variant === 'paper'

  const inside = (
    <>
      <header className="flex flex-col items-center gap-0.5 text-center">
        <div id={`${id}-title`} dir="auto" className="max-w-full text-[17px] leading-6 font-semibold text-balance wrap-anywhere">
          {title}
        </div>
        {description != null && <div dir="auto" className={`max-w-full text-[13px] leading-[18px] text-balance whitespace-pre-line wrap-anywhere ${QUIET}`}>{description}</div>}
      </header>
      {details.length > 0 && (
        <GlassDescriptionList variant="bare" size="sm" className="-my-2">
          {details.map(({ label, value, copy }, i) => (
            <GlassDescriptionItem key={i} label={label} copy={copy} copyLabel={words.copy}>
              {value}
            </GlassDescriptionItem>
          ))}
        </GlassDescriptionList>
      )}
      {items.length > 0 && (
        <>
          <Stitches />
          <table aria-labelledby={`${id}-title`} className="w-full border-collapse text-sm leading-5">
            <thead className="sr-only fixed!">
              <tr>
                <th scope="col">{words.item}</th>
                <th scope="col">{words.amount}</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr key={item.id} className="not-first:*:pt-3">
                  <th scope="row" className="p-0 text-start align-baseline font-medium text-pretty wrap-anywhere">
                    {item.title}
                    {item.description != null && <div className={`text-[13px] leading-[18px] font-normal ${QUIET}`}>{item.description}</div>}
                    {isAmount(item.price) && many(item) !== 1 && (
                      <div className={`text-[13px] leading-[18px] font-normal tabular-nums ${QUIET}`}>
                        <bdi>
                          {count(many(item))} × <span className="whitespace-nowrap">{write(item.price)}</span>
                        </bdi>
                      </div>
                    )}
                  </th>
                  <td className="p-0 ps-4 text-end align-baseline font-medium whitespace-nowrap">
                    <GlassSumAmount amount={costs(item)} write={write} emptyLabel={words.noAmount} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      )}
      <Stitches />
      <div className="flex flex-col gap-2">
        <GlassSums rows={adjustments.length ? [{ id: `${id}-things`, label: words.subtotal, amount: things }, ...adjustments] : []} total={total} totalLabel={words.total} write={write} emptyLabel={words.noAmount} />
        {payments.length > 0 && (
          <dl className="flex flex-col gap-1 text-[13px] leading-[18px]">
            {payments.map(({ id, label, amount }, i) => (
              <div key={id ?? i} className={`flex items-baseline justify-between gap-4 ${QUIET}`}>
                <dt className="min-w-0 text-pretty wrap-anywhere">{label}</dt>
                <dd className="shrink-0">
                  <GlassSumAmount amount={amount} write={write} emptyLabel={words.noAmount} />
                </dd>
              </div>
            ))}
          </dl>
        )}
      </div>
      {(code || children != null) && (
        <>
          <Stitches />
          <footer className="flex flex-col items-center gap-3 text-center">
            {code && <GlassQrCode value={code} size="sm" label={words.code} />}
            {children != null && <div dir="auto" className={`max-w-full text-[13px] leading-[18px] text-pretty wrap-anywhere ${QUIET}`}>{children}</div>}
          </footer>
        </>
      )}
    </>
  )
  return (
    <article
      aria-labelledby={`${id}-title`}
      {...rest}
      // (The slot it comes out of is its own upper edge, where it is cut on the way.)
      className={`not-prose min-w-0 [:where(&)]:text-start ${paper ? `${upTo(className, 'w-80')} ${INK} [clip-path:inset(0_-1rem_-1rem)]` : placed(className)} ${className}`}
    >
      <div
        className={`flex flex-col gap-4 ${paper ? 'relative isolate px-5 pt-5 pb-7' : ''} ${
          paper && prints ? 'transition-[translate,opacity] duration-[600ms] ease-[cubic-bezier(0.2,0.8,0.2,1)] motion-safe:starting:-translate-y-full motion-reduce:duration-150 motion-reduce:starting:opacity-0' : ''
        }`}
      >
        {paper && <Paper />}
        {inside}
      </div>
    </article>
  )
}

export default GlassReceipt

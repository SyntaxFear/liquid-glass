'use client'

// GlassShoppingCart — what somebody is about to buy: the things, how many of each, and what it comes to.
//
//   |  Cart  3 items                          |
//   | [img] Enamel mug                        |
//   |       Sea blue                          |
//   |       ( − 2 + ) (bin)            $48.00 |      the figures roll as the number changes
//   |  Delivery                         $4.50 |
//   |  ─────────────────────────────────────  |
//   |  Total                           $52.50 |
//   | (              Check out              ) |      it waits for your answer, and says what came of it
//
//   <GlassShoppingCart
//     items={items}                                       // yours to keep
//     onQuantityChange={(id, quantity) => …}
//     onRemove={(id) => …}
//     adjustments={[{ label: 'Delivery', amount: 4.5 }]}
//     onCheckout={() => pay()}
//   />
//
// The cart does the sums and keeps nothing: `items` are yours, and what is pressed is told to you. Without
// `onQuantityChange` and `onRemove` it is read, as the summary beside a payment form. A row that is taken out folds, and the
// next one has the focus; a finger can draw it aside too. When the last one goes the empty state comes in its place.
//
// It lies on one pane (GlassPanel), or `variant="bare"` in a GlassSheet or a GlassCard of yours. With a height
// of yours (`max-h-120`) the things scroll and the total stays. The rows are GlassItems, the
// number is a GlassNumberInput without a glass of its own; both need UI SDK's packages. Under reduced motion nothing
// rolls or folds. Without WebGL2 the pane is a plain frosted one. COPY VERBATIM. MIT, see LICENSE.

import { useEffect, useId, useMemo, useRef, useState, type HTMLAttributes, type MouseEvent, type ReactNode } from 'react'

import { FOLD, useFold } from './glass-alert'
import { GlassAskButton } from './glass-ask-button'
import { GlassAspectRatio } from './glass-aspect-ratio'
import { usePageLocale } from './glass-dates'
import { GlassEmptyState } from './glass-empty-state'
import { GlassItem, GlassItemGroup, useGlassItemAction } from './glass-item'
import { GlassAmount, GlassPrice, isAmount, roundTo, useMoney, type GlassMoneyFormat } from './glass-money'
import { GlassNumberInput } from './glass-number-input'
import { GlassPanel } from './glass-panel'
import { Glyph, INK, lowerThanContent, placed, QUIET, useHeld } from './glass-parts'
import { GlassScrollArea } from './glass-scroll-area'
import { GlassSoftButton } from './glass-soft-button'
import { GlassSpinner } from './glass-spinner'
import { GlassSums, sumOf, type GlassSum } from './glass-sums'

export type GlassShoppingCartItem = {
  /** Tells it from the others: the key of your list. */
  id: string
  /** What it is called. */
  title: ReactNode
  /** A quieter line: the size, the colour. */
  description?: ReactNode
  /** Its picture: a GlassImage, or any one element, which fills a small square. */
  media?: ReactNode
  /** What one of it costs. `null`: not known, and it counts as nothing. */
  price: number | null
  /** What one cost before, struck through. Shown only where it is more than `price`. */
  originalPrice?: number | null
  /** How many. Default 1. */
  quantity?: number
  /** The least one can take. Default 1. */
  min?: number
  /** The most there are: the plus button ends there. A `quantity` already past it is yours to lower. */
  max?: number
  /** Where its name leads. */
  href?: string
  /** There is none left: it stays in the list, says so and counts as nothing. */
  soldOut?: boolean
}

export type GlassShoppingCartAdjustment = GlassSum

const LABELS = {
  /** Before the amount of the things alone, where there are `adjustments`. */
  subtotal: 'Subtotal',
  total: 'Total',
  checkout: 'Check out',
  /** On the button while a Promise of `onCheckout` runs, once it is done, and when it failed. */
  pending: 'One moment',
  success: 'Ordered',
  error: 'Try again',
  remove: 'Remove',
  quantity: 'Quantity',
  soldOut: 'Sold out',
  /** Before a price from before, for a screen reader. */
  originalPrice: 'Was',
  /** Where an amount is not known, for a screen reader. */
  noAmount: 'Not known yet',
  empty: 'Your cart is empty',
}
export type GlassShoppingCartLabels = typeof LABELS

export type GlassShoppingCartProps = {
  /** What is in it, in order. It is yours to keep. */
  items: readonly GlassShoppingCartItem[]
  /** Runs with the new number of one of them. Without it the numbers are only read. */
  onQuantityChange?: (id: string, quantity: number) => void
  /** Runs when one is taken out. Return a Promise where a server has to answer; the row folds once your list is without it. Without it nothing can be. */
  onRemove?: (id: string) => unknown
  /** What comes on top or goes off between the things and the total: delivery, a discount (below nought). */
  adjustments?: readonly GlassSum[]
  /** Over it. `null` for none, in a sheet that has a title. Default `Cart`. */
  title?: ReactNode
  /** How many things there are, beside the title. By default "3 items". */
  countLabel?: (count: number) => string
  /** Between the sums and the button: a GlassCoupon, a line about delivery. */
  children?: ReactNode
  /** Runs when it is to be paid. Return a Promise and the button waits for it. Without it there is no button. */
  onCheckout?: (event: MouseEvent<HTMLButtonElement>) => unknown
  /** A button of yours in place of that one: a link to the next page. */
  actions?: ReactNode
  /** What stands there when it is empty: a GlassEmptyState of yours. By default a small one that says so. */
  empty?: ReactNode
  /** The currency, by its code of three letters. Default `USD`. */
  currency?: string
  /** How amounts are written, as options of Intl.NumberFormat. */
  format?: GlassMoneyFormat
  /** `panel`: on a pane of its own. `bare`: with nothing under it, for a GlassSheet or a GlassCard. Default `panel`. */
  variant?: 'panel' | 'bare'
  /** Its words, for another language. Give those you change. */
  labels?: Partial<GlassShoppingCartLabels>
  /** The language of the numbers. Default: the page's (`<html lang>`). */
  locale?: string
  /** On the whole: its width (that of its place by default), a height the things scroll in (`max-h-120`). */
  className?: string
} & Omit<HTMLAttributes<HTMLDivElement>, 'title' | 'children' | 'className'>

const howMany = ({ quantity = 1 }: GlassShoppingCartItem) => (isAmount(quantity) ? Math.max(0, Math.round(quantity)) : 0)
const costs = (item: GlassShoppingCartItem, round: (amount: number) => number) => (isAmount(item.price) && !item.soldOut ? round(item.price * howMany(item)) : null)

type RowProps = { item: GlassShoppingCartItem; write: (amount: number) => string; round: (amount: number) => number; words: GlassShoppingCartLabels; locale?: string; bare: boolean } & Pick<GlassShoppingCartProps, 'onQuantityChange' | 'onRemove'>

/** (In the row, so that it can ask it to fold.) */
function Remove({ label, about, busy }: { label: string; about: string; busy: boolean }) {
  const run = useGlassItemAction()
  const id = useId()
  return (
    <GlassSoftButton variant="bare" iconOnly id={id} aria-label={label} aria-labelledby={`${id} ${about}`} aria-busy={busy || undefined} data-glass-item-more="" onClick={() => run(0)} className="-ms-2 pointer-coarse:size-10">
      {busy ? <GlassSpinner size="sm" label="" /> : <Glyph name="trash" />}
    </GlassSoftButton>
  )
}

function Row({ item, write, round, words, locale, bare, onQuantityChange, onRemove }: RowProps) {
  const id = useId()
  const { title, description, media, price, originalPrice, min = 1, max, href, soldOut } = item
  const quantity = howMany(item)
  // (Yours, but for the moment until you have answered: four quick presses are four, however late your server is.)
  const [seen, change, now] = useHeld(quantity, quantity, (next) => onQuantityChange?.(item.id, next))
  const lang = usePageLocale(locale)
  const many = useMemo(() => new Intl.NumberFormat(lang).format, [lang])
  // While your server is asked about it, it is not asked again.
  const [busy, setBusy] = useState(false)
  const running = useRef<unknown>(null)
  const takeOut = () => {
    if (running.current) return running.current
    const work = onRemove?.(item.id)
    if (typeof (work as PromiseLike<unknown> | undefined)?.then !== 'function') return
    const done = () => {
      running.current = null
      setBusy(false)
    }
    setBusy(true)
    running.current = work
    void (work as PromiseLike<unknown>).then(done, done)
    return work
  }
  /** What is written in the field and is no number of things: empty, or past its ends. It is as it was once the field is left. */
  const [draft, setDraft] = useState<{ value: number | null } | null>(null)
  const cost = costs(item, round)
  return (
    <GlassItem
      title={<span id={`${id}-name`}>{title}</span>}
      description={description}
      href={href}
      media={
        media && (
          <span className={`block w-14 ${soldOut ? 'opacity-40' : ''}`}>
            <GlassAspectRatio ratio={1} className="rounded-[14px]">{media}</GlassAspectRatio>
          </span>
        )
      }
      swipeActions={onRemove && [{ label: words.remove, icon: <Glyph name="trash" />, tone: 'red', onSelect: takeOut }]}
      menu={false}
      // (The pane around it has the room at the sides; a round corner there would cut the hairline.)
      className={bare ? 'px-0!' : ''}
    >
      <div className={`flex flex-wrap items-center gap-x-3 gap-y-1 ${onQuantityChange || onRemove ? 'min-h-10' : ''}`}>
        {soldOut ? (
          <span className={`text-[13px] font-medium ${QUIET}`}>{words.soldOut}</span>
        ) : onQuantityChange ? (
          <GlassNumberInput
            variant="soft"
            // (Three figures and more need a wider field.)
            className={((draft ? draft.value : seen) ?? 0) > 99 ? 'w-36' : 'w-28'}
            aria-labelledby={`${id}-many ${id}-name`}
            value={draft ? draft.value : seen}
            min={min}
            max={max}
            locale={locale}
            format={{ maximumFractionDigits: 0 }}
            onValueChange={(next) => {
              const counts = isAmount(next) && Number.isInteger(next) && next >= min && next <= (max ?? Infinity)
              setDraft(counts ? null : { value: next })
              if (counts && next !== now.current) change(next)
            }}
            onBlur={() => setDraft(null)}
          />
        ) : (
          <span className={`text-[13px] tabular-nums ${QUIET}`}>
            <span className="sr-only fixed!">{words.quantity} </span>
            <span aria-hidden>× </span>
            {many(quantity)}
          </span>
        )}
        <span id={`${id}-many`} hidden>
          {words.quantity}
        </span>
        {onRemove && <Remove busy={busy} label={words.remove} about={`${id}-name`} />}
        {!soldOut && (
          // (The price from before stands under it: beside it there is no room on a phone.)
          <span className="ms-auto w-min text-end text-sm font-semibold [&>span]:justify-end">
            <GlassPrice value={cost} original={isAmount(originalPrice) && isAmount(price) ? originalPrice * quantity : null} write={write} originalLabel={words.originalPrice} emptyLabel={words.noAmount} originalClassName="text-xs" />
          </span>
        )}
      </div>
    </GlassItem>
  )
}

/** What a screen reader is told when the total has become another: once, when it has come to rest. */
function Said({ text }: { text: string }) {
  const [said, setSaid] = useState('')
  const first = useRef(text)
  useEffect(() => {
    if (first.current === text) return
    first.current = ''
    const timer = setTimeout(() => setSaid(text), 700)
    return () => clearTimeout(timer)
  }, [text])
  return (
    <span role="status" className="sr-only fixed!">
      {said}
    </span>
  )
}

/** A part that folds away and back as the cart is empty or not. */
function Folds({ open, children }: { open: boolean; children: ReactNode }) {
  const inner = useRef<HTMLDivElement>(null)
  const { there, folded } = useFold(inner, open)
  if (!there) return null
  return (
    <div data-folded={folded ? '' : undefined} inert={folded} className={`shrink-0 ${FOLD}`}>
      <div ref={inner} className="min-h-0 overflow-y-clip">
        {children}
      </div>
    </div>
  )
}

const defaultCount = (count: number) => `${count} ${count === 1 ? 'item' : 'items'}`

export function GlassShoppingCart({
  items,
  onQuantityChange,
  onRemove,
  adjustments = [],
  title = 'Cart',
  countLabel = defaultCount,
  children,
  onCheckout,
  actions,
  empty,
  currency = 'USD',
  format,
  variant = 'panel',
  labels,
  locale,
  className = '',
  ...rest
}: GlassShoppingCartProps) {
  const id = useId()
  const words = { ...LABELS, ...labels }
  const write = useMoney(currency, locale, format)
  const round = useMemo(() => roundTo(currency), [currency])
  const things = sumOf(items.map((item) => costs(item, round)))
  // (A code for more than there is takes all of it off, and gives nothing back.)
  const total = Math.max(0, sumOf([things, ...adjustments.map(({ amount }) => (typeof amount === 'number' ? round(amount) : amount))]))
  // While it is being paid nothing in it changes: what was asked for is what was seen.
  const [paying, setPaying] = useState(false)
  const pay = (event: MouseEvent<HTMLButtonElement>) => {
    const work = onCheckout?.(event)
    // (It went on to the next step, a dialog or a page: nothing is ordered yet.)
    if (work === undefined) return Promise.reject(new DOMException('', 'AbortError'))
    if (typeof (work as PromiseLike<unknown> | null)?.then !== 'function') return work
    setPaying(true)
    return Promise.resolve(work).finally(() => setPaying(false))
  }
  useEffect(() => {
    const back = (event: PageTransitionEvent) => event.persisted && setPaying(false)
    window.addEventListener('pageshow', back)
    return () => window.removeEventListener('pageshow', back)
  }, [])
  const count = items.reduce((sum, item) => sum + (item.soldOut ? 0 : howMany(item)), 0)
  const some = items.length > 0
  const scrolls = lowerThanContent(className)

  // The last one was taken out with the focus on its button, or the order was placed with it on Check out, which folds
  // away: the word that it is empty has it, and not the page.
  const root = useRef<HTMLSpanElement>(null)
  const inside = useRef(false)
  const foot = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const on = ({ target }: FocusEvent) => void (inside.current = !!root.current?.parentElement?.contains(target as Node))
    document.addEventListener('focusin', on)
    return () => document.removeEventListener('focusin', on)
  }, [])
  useEffect(() => {
    const at = document.activeElement
    if (!some && inside.current && (at === document.body || foot.current?.contains(at))) root.current?.focus({ preventScroll: true })
  }, [some])

  const bare = variant === 'bare'
  const list = (
    <GlassItemGroup variant="bare" inert={paying} className={bare ? 'px-0 py-1.5 [&_[data-glass-item-cut]]:rounded-none!' : ''} aria-labelledby={title != null ? `${id}-title` : undefined} aria-label={title != null ? undefined : rest['aria-label']}>
      {items.map((item) => (
        <Row key={item.id} {...{ item, write, round, words, locale, bare, onQuantityChange, onRemove }} />
      ))}
    </GlassItemGroup>
  )
  const inner = (
    <>
      <span ref={root} tabIndex={-1} className="sr-only fixed!">
        {some ? '' : words.empty}
      </span>
      {title != null && (
        <div className={`flex shrink-0 flex-wrap items-baseline justify-between gap-x-3 pb-1 ${bare ? '' : 'px-5 pt-4'}`}>
          <div id={`${id}-title`} className="min-w-0 text-[17px] leading-6 font-semibold wrap-anywhere">
            {title}
          </div>
          {count > 0 && (
            <div className={`text-[13px] leading-5 ${QUIET}`}>
              <bdi>
                <GlassAmount value={count} text={countLabel(count)} />
              </bdi>
            </div>
          )}
        </div>
      )}
      {scrolls ? <GlassScrollArea className="min-h-0 flex-1">{list}</GlassScrollArea> : list}
      <Folds open={!some}>{empty ?? <GlassEmptyState size="sm" title={words.empty} />}</Folds>
      <Folds open={some}>
        <div ref={foot} className={`flex flex-col gap-4 pt-3 ${bare ? '' : 'px-5 pb-3.5'}`}>
          <GlassSums
            rows={adjustments.length ? [{ id: 'things', label: words.subtotal, amount: things }, ...adjustments] : adjustments}
            total={total}
            totalLabel={words.total}
            write={write}
            emptyLabel={words.noAmount}
          />
          {children}
          {actions ??
            (onCheckout && (
              // (14 px in from the edge of the pane, its own or that of the sheet it is in, as every button at the foot of one.)
              <div className={`flex ${bare ? 'in-[[role=dialog]]:-mx-2' : '-mx-1.5'}`}>
                <GlassAskButton
                  size="xl"
                  variant="solid"
                  label={words.checkout}
                  pendingLabel={words.pending}
                  successLabel={words.success}
                  errorLabel={words.error}
                  onAsk={pay}
                  off={!count}
                  className="w-full"
                />
              </div>
            ))}
        </div>
      </Folds>
      <Said text={`${words.total} ${write(total)}`} />
    </>
  )
  const whole = { role: 'region', 'aria-labelledby': title != null && !rest['aria-label'] ? `${id}-title` : undefined, ...rest }
  const look = `not-prose flex min-w-0 flex-col ${placed(className)}`
  if (bare)
    return (
      <div {...whole} className={`${look} ${INK} ${className}`}>
        {inner}
      </div>
    )
  return (
    <GlassPanel {...whole} slack={{ y: 48, fixedWidth: true }} className={`${look} ${/(^|\s)!?rounded-/.test(className) ? '' : 'rounded-[28px]'} ${className}`}>
      {inner}
    </GlassPanel>
  )
}

export default GlassShoppingCart

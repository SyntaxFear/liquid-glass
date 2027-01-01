'use client'

// GlassProductCard — a thing that is for sale: how it looks, what it costs, and a button that puts it in
// the cart and says so.
//
//   |  (New)      ♡  |
//   |     picture    |
//   |  Enamel mug    |      the name is the link, and all of the card is pressed for it
//   |  €24  €32      |      the price from before is struck through
//   | ( Add to cart )|      then Added, with a check
//
//   <GlassProductCard
//     title="Enamel mug"
//     href="/shop/enamel-mug"
//     media={<GlassImage src="/mug.jpg" alt="" />}
//     price={24}
//     originalPrice={32}
//     currency="EUR"
//     onAdd={() => cart.add('mug')}
//   />
//   <GlassProductCard … soldOut />                             // the picture says it, and the button is off
//   <GlassProductCard … actions={<GlassSoftButton size="lg">Choose a size</GlassSoftButton>} />   // a button of yours in its place
//
// Return a Promise from `onAdd` and the button waits for it: it says Added when it is, and when it failed that
// too. The price rolls to a new one, so a choice of colours in `children` can change it. In a row of
// them all cards are as tall as the tallest, and their buttons stand in one line, their prices too where the old one fits beside the new one.
//
// It is plain, the kit's plate, since a shop has them by the hundred; `variant="glass"` is a GlassCard, for one
// over a picture. Its button is a soft one, which lies on either. The stars are GlassRating's and
// need UI SDK's packages. Under reduced motion the new price is simply there. COPY VERBATIM. MIT, see LICENSE.

import { useId, type AnchorHTMLAttributes, type HTMLAttributes, type MouseEvent, type ReactNode } from 'react'

import { GlassAskButton } from './glass-ask-button'
import { GlassAspectRatio } from './glass-aspect-ratio'
import { GlassCard } from './glass-card'
import { FROST_PILL } from './glass-marker'
import { GlassPrice, isAmount, SHORT, useMoney, type GlassMoneyFormat } from './glass-money'
import { INK, across, PLATE, QUIET } from './glass-parts'
import { GlassRating } from './glass-rating'
import { SURFACE_CARD } from './glass-surface'

export type GlassProductCardProps = {
  /** What it is called: the name of the card. Give it a heading (`<h3>`) where it is one. A link of yours in it (a router's) is pressed by all of the card, as the one of `href` is. */
  title: ReactNode
  /** A quieter line under the name: a size, a colour, who made it. */
  description?: ReactNode
  /** Its picture: a GlassImage, or any one element, which fills the frame. */
  media?: ReactNode
  /** The shape of the frame: the width for each 1 of height, or as CSS writes it (`"4 / 5"`). Default 1. */
  ratio?: number | string
  /** What it costs, in whole units of the currency (24.5). `null`: not known yet. */
  price?: number | null
  /** What it cost before, struck through beside it. Shown only where it is more than `price`. */
  originalPrice?: number | null
  /** The currency, by its code of three letters. Default `USD`. */
  currency?: string
  /** How the price is written, as options of Intl.NumberFormat. By default a whole number has nothing behind it. */
  format?: GlassMoneyFormat
  /** How good people find it, out of 5. */
  rating?: number | null
  /** How many of them there are, beside the figure. Left out, only the stars are there. */
  ratingCount?: number
  /** What a screen reader says for the stars. Default `4.3 of 5 stars`. */
  ratingLabel?: (value: number, max: number) => string
  /** What it calls `ratingCount`. Default `128 ratings`. */
  countLabel?: (count: number) => string
  /** A word on the picture: "New", "−25%". */
  badge?: ReactNode
  /** On the other corner of the picture: a GlassToggle that keeps it for later. */
  mediaAction?: ReactNode
  /** Under the words: the colours it comes in, a line about delivery. */
  children?: ReactNode
  /** Runs when it is put in the cart. Return a Promise and the button waits for it. Without it there is no button. */
  onAdd?: (event: MouseEvent<HTMLButtonElement>) => unknown
  /** There is none left: that stands on the picture in place of the badge, and the button cannot be pressed. Default false. */
  soldOut?: boolean
  /** A button of yours in place of that one. */
  actions?: ReactNode
  /** Where the card leads: its name is a link, and the card is pressed for it. */
  href?: string
  /** For a link: where it opens. */
  target?: AnchorHTMLAttributes<HTMLAnchorElement>['target']
  /** For a link: what the page there is to this one. */
  rel?: string
  /** `plain`: a plate, for many. `glass`: a card of glass, for one over a picture. Default `plain`. */
  variant?: 'plain' | 'glass'
  /** What the button says. Default `Add to cart`. */
  addLabel?: string
  /** What it says while a Promise runs. Default `Adding`. */
  pendingLabel?: string
  /** What it says once it is in the cart. Default `Added`. */
  successLabel?: string
  /** What it says when that failed. Default `Not added`. */
  errorLabel?: string
  /** What stands on the picture when there is none left. Default `Sold out`. */
  soldOutLabel?: string
  /** What a screen reader says before the price from before. Default `Was`. */
  originalPriceLabel?: string
  /** What it says where the price is not known. Default `No price yet`. */
  emptyLabel?: string
  /** The language of the numbers. Default: the page's (`<html lang>`). */
  locale?: string
  /** On the card: its width (that of its place by default), its corners. */
  className?: string
} & Omit<HTMLAttributes<HTMLElement>, 'title' | 'children' | 'className'>

const isWord = (node: ReactNode) => node != null && typeof node !== 'boolean' && node !== ''

export function GlassProductCard({
  title,
  description,
  media,
  ratio = 1,
  price,
  originalPrice,
  currency = 'USD',
  format = SHORT,
  rating,
  ratingCount,
  ratingLabel,
  countLabel,
  badge,
  mediaAction,
  children,
  onAdd,
  soldOut = false,
  actions,
  href,
  target,
  rel,
  variant = 'plain',
  addLabel = 'Add to cart',
  pendingLabel = 'Adding',
  successLabel = 'Added',
  errorLabel = 'Not added',
  soldOutLabel = 'Sold out',
  originalPriceLabel = 'Was',
  emptyLabel = 'No price yet',
  locale,
  className = '',
  ...rest
}: GlassProductCardProps) {
  const id = useId()
  // (Another product: by its link or its name. Where the title is a router's link, by where that goes and what it says.)
  const link = title && typeof title === 'object' && 'props' in title ? (title.props as Record<'href' | 'to' | 'children', unknown>) : undefined
  const goes = typeof title === 'string' ? title : [link?.href ?? link?.to, typeof link?.children === 'string' && link.children].join()
  const write = useMoney(currency, locale, format)
  const says = soldOut ? soldOutLabel : badge
  const pill = `pointer-events-none max-w-full truncate px-3 text-[13px] leading-[26px] font-medium ${FROST_PILL} ${INK}`
  const inside = (
    <>
      <span aria-hidden className="pointer-events-none absolute inset-0 -z-1 rounded-[inherit] bg-current/5 opacity-0 transition-opacity duration-150 [@media(hover:hover)]:[:has([data-product-title]_a:hover)>&]:opacity-100" />
      {media ? (
        <div className="relative">
          {/* (8 px in from a corner of 28, so its own are 20: those of the button at the foot, too.) */}
          <GlassAspectRatio ratio={ratio} className={`rounded-[20px] transition-opacity duration-150 ${soldOut ? 'opacity-40' : ''}`}>
            {media}
          </GlassAspectRatio>
          <div className="absolute inset-x-1.5 top-1.5 flex items-center justify-between gap-2">
            <span className="flex min-w-0">{isWord(says) && <span className={pill}>{says}</span>}</span>
            {mediaAction && <span className="relative z-2 flex shrink-0">{mediaAction}</span>}
          </div>
        </div>
      ) : (
        (isWord(says) || mediaAction) && (
          <div className="flex items-center justify-between gap-2">
            <span className="flex min-w-0">{isWord(says) && <span className={pill}>{says}</span>}</span>
            {mediaAction && <span className="relative z-2 flex shrink-0">{mediaAction}</span>}
          </div>
        )
      )}
      <div className="flex flex-1 flex-col px-2 pt-3">
        {/* (All of the card is the link, by the room this one covers. What is pressed besides lies over it.) */}
        <div id={`${id}-title`} data-product-title="" className="text-[15px] leading-5 font-semibold text-pretty wrap-break-word [&_a]:block [&_a]:outline-none [&_a]:after:absolute [&_a]:after:inset-0 [&_a]:after:z-1 [&_a]:after:rounded-[inherit]">
          {href === undefined ? title : <a href={href} target={target} rel={rel}>{title}</a>}
        </div>
        {isWord(description) && <div className={`mt-0.5 text-[13px] leading-[18px] text-pretty wrap-break-word ${QUIET}`}>{description}</div>}
        {isAmount(rating) && <GlassRating readOnly size="sm" value={rating} count={ratingCount} valueLabel={ratingLabel} countLabel={countLabel} locale={locale} className="mt-1.5 flex-wrap" />}
        {children && <div className="relative z-2 mt-2.5 w-fit max-w-full empty:hidden">{children}</div>}
        {price !== undefined && (
          <div className="mt-auto pt-2.5 text-[17px] leading-6 font-semibold">
            <GlassPrice value={price} original={originalPrice} write={write} originalLabel={originalPriceLabel} emptyLabel={emptyLabel} />
          </div>
        )}
      </div>
      {(isWord(actions) || onAdd) && (
        <div className="relative z-2 mt-3 flex gap-2 *:min-w-0 *:flex-1">
          {isWord(actions) ? (
            actions
          ) : (
            <GlassAskButton
              size="lg"
              variant="solid"
              label={addLabel}
              pendingLabel={pendingLabel}
              successLabel={successLabel}
              errorLabel={errorLabel}
              onAsk={onAdd}
              about={`${id}-title`}
              of={[href, goes, price].join()}
              off={soldOut}
              // (kit-ok: white words of 14 px need the darker blue, 4.5:1.)
              className="w-full bg-[#1e6ef4]! px-3"
            />
          )}
        </div>
      )}
      {!(isWord(actions) || onAdd) && <span aria-hidden className="h-2" />}
    </>
  )
  const has = (what: string) => new RegExp(`(^|\\s)!?${what}-`).test(className)
  const look = `not-prose [:where(&)]:relative isolate flex min-w-0 flex-col p-2 ${across(className)} has-[[data-product-title]_a:focus-visible]:outline-2 has-[[data-product-title]_a:focus-visible]:outline-solid has-[[data-product-title]_a:focus-visible]:outline-offset-2 in-data-glass-carousel-item:has-[[data-product-title]_a:focus-visible]:-outline-offset-2 has-[[data-product-title]_a:focus-visible]:outline-[#3291FF]`
  const root = { role: 'article', 'aria-labelledby': `${id}-title`, 'data-sold-out': soldOut ? '' : undefined, ...rest }
  if (variant === 'glass')
    return (
      <GlassCard {...SURFACE_CARD} {...root} className={`${look} [:where(&)]:text-start ${className}`}>
        {inside}
      </GlassCard>
    )
  return (
    <div {...root} className={`${look} ${PLATE} ${INK} ${has('rounded') ? '' : 'rounded-[28px]'} [:where(&)]:text-start ${className}`}>
      {inside}
    </div>
  )
}

export default GlassProductCard

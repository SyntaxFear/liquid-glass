'use client'

// GlassCoupon — something off: how much, for what and until when, with a code that is copied or taken at once.
//
//   .---------.------------------------------.
//   |  20%    ¦  Your first order             |
//   |  off    ¦  On everything but gift cards |
//   |         ¦  Until January 31             |
//   |         ¦  ( HELLO20 (copy) ) ( Apply )  |      Apply waits for your answer and then says Applied
//   '---------'------------------------------'
//
//   <GlassCoupon offer="20% off" title="Your first order" code="HELLO20" expires="2027-01-31" onApply={(code) => cart.apply(code)} />
//   <GlassCoupon offer="Free delivery" title="Over $50" />                 // only read
//   <GlassCoupon … applied={cart.code === 'HELLO20'} />                    // whether it is taken is yours to say
//
// Return a Promise from `onApply` and the button waits for it; answer `false`, or let it fail, and it says that the
// code was not taken. After its last day the coupon says that it has expired, and nothing can be pressed but
// the copy of its code. The day is the visitor's own, so a page from a server first shows the date alone.
//
// It is plain, the kit's plate with a notch at each end of its stitches, since there may be many;
// `variant="glass"` is a card of glass, for one over a picture. The buttons on it are soft ones. Dates and
// the copy button need UI SDK's packages. COPY VERBATIM. MIT, see LICENSE.

import { useId, useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type HTMLAttributes, type ReactNode } from 'react'

import { GlassAskButton } from './glass-ask-button'
import { GlassCopyButton } from './glass-copy-button'
import { usePageLocale, useToday } from './glass-dates'
import { QUIET } from './glass-parts'
import { GlassTear } from './glass-tear'

export type GlassCouponProps = {
  /** What one gets, in a few large words: "20% off", "Free delivery". */
  offer: ReactNode
  /** What it is for: the name of the coupon. */
  title: ReactNode
  /** A quieter line: what it does not go for. */
  description?: ReactNode
  /** The code, to be copied. */
  code?: string
  /** Its last day, as `2027-01-31`. After it the coupon has expired. */
  expires?: string | null
  /** Runs with the code (or an empty text) when it is to be taken. Return a Promise and the button waits; `false` or a failure means that it was not taken. Without it there is no button. */
  onApply?: (code: string) => unknown
  /** Whether it is taken, when that is yours to keep. */
  applied?: boolean
  /** Whether it is at first. Default false. */
  defaultApplied?: boolean
  /** Runs when it has been taken. */
  onAppliedChange?: (applied: boolean) => void
  /** `plain`: a plate, for many. `glass`: a card of glass, for one over a picture. Default `plain`. */
  variant?: 'plain' | 'glass'
  /** What the button says. Default `Apply`. */
  applyLabel?: string
  /** What it says while a Promise runs. Default `Checking`. */
  pendingLabel?: string
  /** What it says once the coupon is taken. Default `Applied`. */
  successLabel?: string
  /** What it says when it was not. Default `Not valid`. */
  errorLabel?: string
  /** What stands in place of the date, and on the button, after the last day. Default `Expired`. */
  expiredLabel?: string
  /** The words of the last day, given its date. Default `Until January 31`. */
  expiresLabel?: (date: string) => string
  /** The name of the button that copies the code. Default `Copy`. */
  copyLabel?: string
  /** What is said once it is copied. Default `Copied`. */
  copiedLabel?: string
  /** The language of the date. Default: the page's (`<html lang>`). */
  locale?: string
  /** On the coupon: its width (that of its place by default), its corners. */
  className?: string
} & Omit<HTMLAttributes<HTMLDivElement>, 'title' | 'children' | 'className'>

/** About how long the longest word is, in small Latin letters. (Capitals and other scripts are wider; Chinese, Japanese and Thai break between any two.) */
const longest = (offer: ReactNode) =>
  typeof offer === 'string' ? Math.max(0, ...offer.split(/[\s-]|(?=[\u0e00-\u0e7f\u3040-\u9fff\uac00-\ud7af])/).map((word) => [...word].reduce((sum, letter) => sum + (/[a-zß-ÿ\d.,%]/.test(letter) ? 1 : 1.25), 0))) : 0

const isWord = (node: ReactNode) => node != null && typeof node !== 'boolean' && node !== ''

/** The last day in words, with the year where it is another than this one. (Read as Greenwich has it: a day has no zone.) */
function useDay(day: string | null | undefined, today: string | null, locale: string) {
  return useMemo(() => {
    const at = day ? Date.parse(`${day.slice(0, 10)}T00:00Z`) : NaN
    if (Number.isNaN(at)) return null
    const other = today !== null && today.slice(0, 4) !== day!.slice(0, 4)
    return new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'long', year: other ? 'numeric' : undefined, timeZone: 'UTC' }).format(at)
  }, [day, today, locale])
}

export function GlassCoupon({
  offer,
  title,
  description,
  code,
  expires,
  onApply,
  applied: given,
  defaultApplied = false,
  onAppliedChange,
  variant = 'plain',
  applyLabel = 'Apply',
  pendingLabel = 'Checking',
  successLabel = 'Applied',
  errorLabel = 'Not valid',
  expiredLabel = 'Expired',
  expiresLabel = (date) => `Until ${date}`,
  copyLabel = 'Copy',
  copiedLabel = 'Copied',
  locale,
  className = '',
  ...rest
}: GlassCouponProps) {
  const id = useId()
  const today = useToday()
  const day = useDay(expires, today, usePageLocale(locale))
  const expired = day !== null && today !== null && expires!.slice(0, 10) < today
  // (Taken is that one code: with another in its place nothing is.)
  const [own, setOwn] = useState({ code, on: defaultApplied })
  const applied = given ?? (own.on && own.code === code)

  // (A word that is longer than "delivery" gets a wider stub and smaller letters, and is not torn.)
  const long = longest(offer)

  const taken = applied && !expired
  const now = useRef(code)
  useLayoutEffect(() => void (now.current = code), [code])

  const take = () => {
    const heard = (answer: unknown) => {
      if (answer === false) return false
      // (Another code has come while this one was asked about: that one has not been taken.)
      if (now.current !== code) return true
      setOwn({ code, on: true })
      if (given !== true) onAppliedChange?.(true)
    }
    const work = onApply?.(code ?? '')
    return typeof (work as PromiseLike<unknown> | undefined)?.then === 'function' ? (work as PromiseLike<unknown>).then(heard) : heard(work)
  }

  return (
    <GlassTear
      role="group"
      aria-labelledby={`${id}-offer ${id}-title`}
      data-expired={expired ? '' : undefined}
      {...rest}
      variant={variant}
      side="start"
      stubWidth={long > 8 ? '11rem' : '9rem'}
      className={className}
      stub={
        <div className={`flex flex-1 items-center justify-center px-3 pt-4 pb-3.5 text-center @min-[25rem]/tear:py-4 ${expired ? QUIET : ''}`}>
          <div id={`${id}-offer`} dir="auto" style={long > 8 ? { '--offer': `${Math.max(14, Math.min(28, Math.floor(232 / long)))}px`, '--offer-down': `clamp(14px, (100cqw - 24px) * ${(1.72 / long).toFixed(3)}, 28px)` } as CSSProperties : undefined} className="min-w-0 text-[length:var(--offer-down,28px)] leading-[1.15] @min-[25rem]/tear:text-[length:var(--offer,28px)] font-semibold tracking-tight text-balance wrap-break-word">
            {offer}
          </div>
        </div>
      }
    >
      <div className="flex flex-1 flex-col justify-center gap-3 p-4 text-start">
        <div className="flex flex-col">
          <div id={`${id}-title`} className={`text-[15px] leading-5 font-semibold text-pretty wrap-break-word ${expired ? QUIET : ''}`}>
            {title}
          </div>
          {isWord(description) && <div className={`mt-0.5 text-[13px] leading-[18px] text-pretty wrap-break-word ${QUIET}`}>{description}</div>}
          {day && (
            <div className={`mt-0.5 text-[13px] leading-[18px] ${expired ? 'font-medium' : QUIET}`}>
              {expired ? expiredLabel : <time dateTime={expires!.slice(0, 10)}>{expiresLabel(day)}</time>}
            </div>
          )}
        </div>
        {(code || onApply) && (
          <div className="flex flex-wrap items-center gap-2">
            {code && (
              <span className="flex min-h-10 max-w-full min-w-0 flex-[999_1_auto] items-center justify-between gap-2 rounded-[20px] bg-current/5 py-1 ps-4 pe-1">
                <span dir="ltr" className="min-w-0 wrap-anywhere font-mono text-sm font-medium tracking-wide">
                  {code}
                </span>
                <GlassCopyButton variant="soft" size="md" iconOnly value={code} label={copyLabel} copiedLabel={copiedLabel} />
              </span>
            )}
            {onApply && (
              <GlassAskButton
                size="lg"
                variant={taken ? 'quiet' : 'solid'}
                label={expired ? expiredLabel : applyLabel}
                pendingLabel={pendingLabel}
                successLabel={successLabel}
                errorLabel={errorLabel}
                onAsk={take}
                about={`${id}-title`}
                of={code}
                done={taken}
                off={expired}
                // (Once taken it says so, legibly, and is no blue thing to press any more. kit-ok: white words of 14 px need the darker blue, 4.5:1.)
                className={`max-w-full ${code ? 'grow' : ''} ${taken ? 'opacity-100!' : 'bg-[#1e6ef4]!'}`}
              />
            )}
          </div>
        )}
      </div>
    </GlassTear>
  )
}

export default GlassCoupon

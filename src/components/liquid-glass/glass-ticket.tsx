'use client'

// GlassTicket — what lets somebody in: a show, a train, a match, with the code that is read at the door.
//
//   .-------------------------------.------------.
//   |  Night of the Tides           ¦            |
//   |  Harbour Hall                 ¦    [QR]    |
//   |                               ¦            |
//   |  Date      Doors     Seat     ¦            |
//   |  14 Feb    19:30     C 12     ¦  NT-48213  |
//   '-------------------------------'------------'
//
//   <GlassTicket
//     title="Night of the Tides"
//     description="Harbour Hall"
//     details={[{ label: 'Date', value: '14 Feb' }, { label: 'Doors', value: '19:30' }, { label: 'Seat', value: 'C 12' }]}
//     code="https://harbourhall.example/t/48213"
//     number="NT-48213"
//   />
//   <GlassTicket … status="used" />      // the code is gone from the page, and a word says why
//
// The code is GlassQrCode, dark on light on every page, and larger where the stub is under the rest: on a phone
// at a door. Once the ticket is `used`, `expired` or `cancelled` there is nothing left to scan, not only a paler code;
// a change while it is on the screen is said to a screen reader.
//
// It is read, so it is plain: Coupon's plate with a notch at each end of its stitches. `variant="glass"`
// is a card of glass, for one over a picture. Put buttons of yours in it (GlassSoftButton).
// COPY VERBATIM. MIT, see LICENSE.

import { useEffect, useId, useState, type HTMLAttributes, type ReactNode } from 'react'

import { FROST_PILL } from './glass-marker'
import { INK, QUIET } from './glass-parts'
import { GlassQrCode } from './glass-qr-code'
import { GlassTear } from './glass-tear'

export type GlassTicketStatus = 'valid' | 'used' | 'expired' | 'cancelled'
export type GlassTicketDetail = {
  label: ReactNode
  value: ReactNode
  /** On a line of its own, as a name needs it. Default: a text of more than 14 letters, or with a word of more than 9. */
  wide?: boolean
}

/** What does not fit in a column of its own (64 to 86 px): a name, and not "Sat, 14 Feb". */
const LONG = /\S{10}|.{15}/

export type GlassTicketLabels = Record<Exclude<GlassTicketStatus, 'valid'>, string> & {
  /** What a screen reader says for the code. */
  code: string
  /** And before the number under it. */
  number: string
}
const LABELS: GlassTicketLabels = { used: 'Used', expired: 'Expired', cancelled: 'Cancelled', code: 'Ticket code', number: 'Ticket number' }

export type GlassTicketProps = {
  /** What it is for: the name of the show, "Harbour to Hill". */
  title: ReactNode
  /** A quieter line under it: where. */
  description?: ReactNode
  /** Short names and values: the day, the gate, the seat. */
  details?: readonly GlassTicketDetail[]
  /** The text of its QR code. With neither it nor a `number` there is no stub. */
  code?: string
  /** Its number, to be read out where a camera fails. */
  number?: string
  /** Whether it still lets somebody in. Default `valid`; else there is no code to scan, and a word says why. */
  status?: GlassTicketStatus
  /** Under the details: buttons of yours, a line about the way in. */
  children?: ReactNode
  /** `plain`: a plate, for many. `glass`: a card of glass, for one over a picture. Default `plain`. */
  variant?: 'plain' | 'glass'
  /** Its words, for another language. */
  labels?: Partial<GlassTicketLabels>
  /** On the ticket: its width (that of its place by default), its corners. */
  className?: string
} & Omit<HTMLAttributes<HTMLElement>, 'title' | 'children' | 'className'>

/** A word for a screen reader where the status has become another: not of the one it came with. */
function Said({ word }: { word: string }) {
  const [first] = useState(word)
  const [said, setSaid] = useState('')
  useEffect(() => {
    setSaid(word === first ? '' : word)
    // (Said once, and gone: who reads through the ticket finds the word on it, and not a second time here.)
    const timer = setTimeout(() => setSaid(''), 2000)
    return () => clearTimeout(timer)
  }, [word, first])
  return (
    <span role="status" className="sr-only fixed! select-none">
      {said}
    </span>
  )
}

export function GlassTicket({ title, description, details = [], code, number, status = 'valid', children, variant = 'plain', labels, className = '', ...rest }: GlassTicketProps) {
  const id = useId()
  const words = { ...LABELS, ...labels }
  const over = status === 'valid' ? '' : words[status]
  const stub = !!code || !!number || !!over
  return (
    <GlassTear
      role="article"
      aria-labelledby={`${id}-title`}
      data-status={status}
      {...rest}
      variant={variant}
      stubWidth="10rem"
      className={className}
      stub={
        stub && (
          <div className="flex flex-1 flex-col items-center justify-center gap-2 p-4">
            {code && (
              <span className="relative w-44 max-w-full @min-[25rem]/tear:w-32">
                <GlassQrCode value={over ? '' : code} label={words.code} className="w-full" />
                {over && (
                  <span className={`absolute inset-0 m-auto h-fit w-fit max-w-full rounded-[14px]! px-3 py-1 text-center text-[13px] leading-[18px] font-medium wrap-anywhere transition-opacity duration-200 starting:opacity-0 ${FROST_PILL} ${INK}`}>{over}</span>
                )}
              </span>
            )}
            {!code && over && <span className="text-[13px] leading-[18px] font-medium">{over}</span>}
            {number && (
              <span className={`max-w-full text-center font-mono text-[12px] leading-4 wrap-anywhere ${QUIET}`}>
                <span className="sr-only fixed!">{words.number} </span>
                <bdi>{number}</bdi>
              </span>
            )}
          </div>
        )
      }
    >
      <div className="flex flex-1 flex-col gap-4 p-4">
        <div className="flex flex-col gap-0.5">
          <div id={`${id}-title`} dir="auto" className={`w-fit max-w-full [text-align:-webkit-match-parent] [text-align:match-parent] text-[20px] leading-6 font-semibold tracking-tight text-pretty wrap-anywhere ${over ? QUIET : ''}`}>
            {title}
          </div>
          {description != null && <div dir="auto" className={`w-fit max-w-full [text-align:-webkit-match-parent] [text-align:match-parent] text-[13px] leading-[18px] text-pretty wrap-anywhere ${QUIET}`}>{description}</div>}
        </div>
        {details.length > 0 && (
          <dl className="mt-auto grid text-start grid-cols-[repeat(auto-fit,minmax(5.25rem,1fr))] gap-x-4 gap-y-3">
            {details.map(({ label, value, wide = typeof value === 'string' && LONG.test(value) }, i) => (
              <div key={i} className={`min-w-0 ${wide ? 'col-span-full' : ''}`}>
                <dt className={`text-[12px] leading-4 wrap-anywhere ${QUIET}`}>{label}</dt>
                <dd className={`text-[15px] leading-5 font-medium tabular-nums wrap-anywhere ${over ? QUIET : ''}`}>
                  <bdi>{value}</bdi>
                </dd>
              </div>
            ))}
          </dl>
        )}
        {children != null && <div className="flex flex-wrap items-center gap-2">{children}</div>}
      </div>
      <Said word={over} />
    </GlassTear>
  )
}

export default GlassTicket

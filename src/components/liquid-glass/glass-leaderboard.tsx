'use client'

// GlassLeaderboard — who is ahead: names in the order of their scores, which it puts them in itself.
//
//            (YO)
//     (AB)    Yuki       (KM)         with `podium` the first three stand on steps
//      Ana    1,204     Kwame
//      980  ┌──────┐     912
//    ┌──────┤  1   ├──────┐
//    │  2   │      │  3   │
//   ( 4  (PR) Priya Raman   ▲ 2   870 )
//   ( 5  (JW) Jonas Weber         811 )
//   (              ⋯                  )
//   ( 12 (MS) Mina Sato  You      402 )       you are there also when you are not among the first
//
//   <GlassLeaderboard
//     aria-label="This week"
//     podium
//     max={5}
//     items={[{ id: 'ana', name: 'Ana Beridze', score: 980 }, { id: 'mina', name: 'Mina Sato', score: 402, me: true }, …]}
//   />
//
// Give it another score and the number rolls, and whoever passes another moves past them. The same score is the
// same place, and the one after it is left out: 1, 2, 2, 4. For times and strokes the lowest is first:
// `goodWhen="down"`. Who has no score yet (`null`) stands last, without a place.
//
// The rows are GlassItem's on one GlassPanel (`variant="bare"`: on a card of yours), the faces GlassAvatar, the
// scores GlassCounter. Needs @ui-sdk/core and @ui-sdk/react. Under reduced motion nobody travels: who has another
// place fades in there. Without WebGL2 the panel is a plain frosted one. COPY VERBATIM. MIT, see LICENSE.

import { useLayoutEffect, useMemo, useRef, type HTMLAttributes, type ReactNode, type RefObject } from 'react'

import { GlassAvatar } from './glass-avatar'
import { GlassChip } from './glass-chip'
import { GlassCounter } from './glass-counter'
import { usePageLocale } from './glass-dates'
import { GlassItem, GlassItemGroup } from './glass-item'
import { FOCUS_INSIDE, Glyph, PLATE, SLIDE, TONE, fills, still } from './glass-parts'

export type GlassLeaderboardEntry = {
  /** Its own among all of them: by this one is known when the places change. */
  id: string
  name: string
  /** `null`: none yet. */
  score: number | null
  /** Their picture. Default: their initials. */
  src?: string
  /** A quieter line under the name: a team, a town. */
  description?: ReactNode
  /** How many places they have won (3) or lost (-2) since the last time. 0: none. */
  change?: number
  /** This is you: marked, and there also when you are not among the first. */
  me?: boolean
  /** Their page: the row is a link. */
  href?: string
  /** Runs when it is pressed: without `href` it is a button. */
  onSelect?: () => void
}

export type GlassLeaderboardLabels = {
  /** Beside your own name. */
  me: string
  /** What a screen reader says for a place. */
  place: (place: number) => string
  up: (places: number) => string
  down: (places: number) => string
  same: string
  /** What a screen reader says for a score that is not there yet. */
  noScore: string
  /** While there is nobody. */
  empty: string
}

export type GlassLeaderboardSize = 'sm' | 'md' | 'lg'

export type GlassLeaderboardProps = {
  /** Everybody, in any order. */
  items: readonly GlassLeaderboardEntry[]
  /** The first three stand on steps over the list. Default false. */
  podium?: boolean
  /** Only so many of the first ones, those on the steps among them. Who is `me` is there as well. Default: everybody. */
  max?: number
  /** Which way is ahead: `down` for times and strokes. Default `up`. */
  goodWhen?: 'up' | 'down'
  /** How a score is written: the options of Intl.NumberFormat, or a function. */
  format?: Intl.NumberFormatOptions | ((score: number) => string)
  /** `panel`: on a GlassPanel of its own. `bare`: with nothing under it, for a card of yours. Default `panel`. */
  variant?: 'panel' | 'bare'
  /** Rows of 40, 48 or 56 px. Default `md`. */
  size?: GlassLeaderboardSize
  /** The words it brings itself, in the page's language. Default: English. */
  labels?: Partial<GlassLeaderboardLabels>
  /** The language of the numbers. Default: the page's. */
  locale?: string
  /** On the whole of it: its width, its margins. */
  className?: string
} & Omit<HTMLAttributes<HTMLElement>, 'children' | 'className'>

const LABELS: GlassLeaderboardLabels = {
  me: 'You',
  place: (place) => `Place ${place}`,
  up: (places) => `Up ${places}`,
  down: (places) => `Down ${places}`,
  same: 'Same place',
  noScore: 'No score yet',
  empty: 'Nobody has a score yet.',
}

/** The steps, by place: how high they are, the face on them, and where they stand from left to right. */
const STEPS = [
  { height: 'h-24', face: 'xl', order: 'order-2 col-start-2' },
  { height: 'h-16', face: 'lg', order: 'order-1' },
  { height: 'h-12', face: 'lg', order: 'order-3' },
] as const

const hasScore = (score: number | null): score is number => typeof score === 'number' && !Number.isNaN(score)
type Placed = GlassLeaderboardEntry & { place: number | null }

/** In their order, each with a place. (Who is as good as another stays in the order they were given in.) */
function placeAll(items: readonly GlassLeaderboardEntry[], goodWhen: 'up' | 'down'): Placed[] {
  const way = goodWhen === 'up' ? -1 : 1
  const sorted = items.map((one) => (typeof one.score === 'string' ? { ...one, score: parseFloat(one.score) } : one)).sort((a, b) => (hasScore(a.score) && hasScore(b.score) ? (a.score === b.score ? 0 : (a.score < b.score ? -1 : 1) * way) : Number(!hasScore(a.score)) - Number(!hasScore(b.score))))
  let place = 0
  return sorted.map((item, i) => {
    if (!i || item.score !== sorted[i - 1].score) place = i + 1
    return { ...item, place: hasScore(item.score) ? place : null }
  })
}

const WHO = '[data-glass-leader]'
type Spot = { x: number; y: number; /** On a step. */ up: boolean }
/**
 * Who has another place goes there from where they were, and from halfway if they were still on their way. Onto a
 * step and off it they fade: a row is wider than its step, and would lie across the others. Only the order moves
 * them: a list that is wider, or lower, has them in their places at once.
 */
function useOvertaking(root: RefObject<HTMLElement | null>, order: string) {
  const was = useRef<{ order: string; wide: number; at: Map<string, Spot> } | null>(null)
  const moves = useRef(new Map<string, { run: Animation; x: number; y: number }>())
  /** Who has the focus. (A row that goes onto a step is another element there.) */
  const held = useRef<string | null>(null)
  useLayoutEffect(() => {
    const el = root.current
    if (!el) return
    const zero = el.getBoundingClientRect()
    const at = new Map<string, Spot>()
    const before = was.current
    const changed = before && before.order !== order && before.wide === zero.width
    for (const one of el.querySelectorAll<HTMLElement>(WHO)) {
      const id = one.dataset.glassLeader!
      const moving = moves.current.get(id)
      // (What is left of the way. The browser is not asked: the element may be another by now.)
      const left = 1 - (moving?.run.effect?.getComputedTiming().progress ?? 1)
      const [mx, my] = moving ? [moving.x * left, moving.y * left] : [0, 0]
      const box = one.getBoundingClientRect()
      const same = moving?.run.effect instanceof KeyframeEffect && moving.run.effect.target === one
      const now = { x: box.x - zero.x - (same ? mx : 0), y: box.y - zero.y - (same ? my : 0), up: !!one.closest('ol') }
      at.set(id, now)
      const last = before?.at.get(id)
      const from = last?.up === now.up ? last : undefined
      if (!changed) continue
      const [dx, dy] = from ? [from.x + mx - now.x, from.y + my - now.y] : [0, 0]
      if (from && Math.hypot(dx, dy) < 1) continue
      moving?.run.cancel()
      const run = one.animate(from && !still() ? { translate: [`${dx}px ${dy}px`, '0px 0px'] } : { opacity: [0, 1] }, from ? SLIDE : { duration: 150 })
      moves.current.set(id, { run, x: still() ? 0 : dx, y: still() ? 0 : dy })
    }
    was.current = { order, wide: zero.width, at }
    if (held.current !== null && document.activeElement === document.body) [...el.querySelectorAll<HTMLElement>(WHO)].find((one) => one.dataset.glassLeader === held.current)?.querySelector<HTMLElement>('a,button')?.focus()
  })
  return held
}

export function GlassLeaderboard({ items, podium = false, max, goodWhen = 'up', format, variant = 'panel', size = 'md', labels, locale: ownLocale, className = '', onFocus, onBlur, ...rest }: GlassLeaderboardProps) {
  const words = { ...LABELS, ...labels }
  const locale = usePageLocale(ownLocale)
  const root = useRef<HTMLElement>(null)
  const all = useMemo(() => placeAll(items, goodWhen), [items, goodWhen])
  const count = max === undefined ? all.length : Math.max(0, Math.floor(max) || 0)
  const first = all.slice(0, count)
  const others = all.slice(count).filter((one) => one.me)
  // (A step is for who has a score.)
  const steps = podium ? first.slice(0, 3).filter((one) => one.place) : []
  const rows = first.slice(steps.length)
  const held = useOvertaking(root, [...first, ...others].map((one) => one.id).join('\n'))

  const write = typeof format === 'function' ? format : (score: number) => new Intl.NumberFormat(locale, format).format(score)
  const score = ({ score }: Placed) =>
    hasScore(score) ? (
      <GlassCounter value={score} text={write(score)} follow />
    ) : (
      <span>
        <span aria-hidden>–</span>
        <span className="sr-only fixed!">{words.noScore}</span>
      </span>
    )
  const change = ({ change }: Placed) => {
    if (change === undefined || Number.isNaN(change)) return null
    const by = Math.abs(change)
    return (
      <span className={`inline-flex items-center gap-0.5 font-medium ${change ? TONE[change > 0 ? 'green' : 'red'].text : ''}`}>
        <Glyph name={change ? (change > 0 ? 'arrow-up' : 'arrow-down') : 'minus'} strokeWidth={2.5} className="size-3.5" />
        {change !== 0 && <span aria-hidden>{by}</span>}
        <span className="sr-only fixed!">{change ? (change > 0 ? words.up(by) : words.down(by)) : words.same}</span>
      </span>
    )
  }
  const place = ({ place }: Placed) => (
    <>
      <span aria-hidden>{place ?? '–'}</span>
      {place && <span className="sr-only fixed!">{words.place(place)}</span>}
    </>
  )
  const you = (one: Placed) => one.me && <GlassChip size="sm">{words.me}</GlassChip>
  const widest = String(all.length).length

  const row = (one: Placed) => (
    <GlassItem
      key={one.id}
      data-glass-leader={one.id}
      // (On a ground of its own the hairlines beside it go, as beside a chosen one. It is no choice, so it is not called one.)
      data-selected={one.me ? '' : undefined}
      href={one.href}
      onClick={one.onSelect}
      className={one.me ? 'bg-current/10' : ''}
      media={
        <span className="flex items-center gap-3">
          <span className="text-end font-semibold tabular-nums opacity-70" style={{ minWidth: `${Math.max(2, widest)}ch` }}>
            {place(one)}
          </span>
          <GlassAvatar aria-hidden size={size} name={one.name} src={one.src} />
        </span>
      }
      title={
        one.me ? (
          <span className="flex flex-wrap items-center gap-x-2">
            <span className="min-w-0">{one.name}</span>
            {you(one)}
          </span>
        ) : (
          one.name
        )
      }
      description={one.description}
      meta={
        <span className="flex items-center gap-3">
          {change(one)}
          {score(one)}
        </span>
      }
    />
  )

  const step = (one: Placed, i: number) => {
    const { height, face, order } = STEPS[i]
    // (Pressed anywhere, as a row is.)
    const press = `outline-none before:absolute before:inset-0 before:rounded-2xl hover:before:bg-current/5 ${FOCUS_INSIDE.replaceAll('focus-visible:', 'focus-visible:before:')}`
    return (
      <li key={one.id} className={`@container flex min-w-0 flex-col justify-end ${order}`}>
        <div data-glass-leader={one.id} className="relative isolate flex min-w-0 flex-col items-center gap-1 pt-2 pb-3 text-center">
          <GlassAvatar aria-hidden size={face} name={one.name} src={one.src} />
          <span className="mt-1 max-w-full text-[length:clamp(12px,12cqw,15px)] leading-5 font-semibold wrap-anywhere">
            {one.href !== undefined ? (
              <a href={one.href} onClick={one.onSelect} className={press}>
                {one.name}
              </a>
            ) : one.onSelect ? (
              // kit-ok: the name itself, whose press is spread over the step, as GlassItem's is over the row
              <button type="button" onClick={one.onSelect} className={`cursor-pointer wrap-anywhere ${press}`}>
                {one.name}
              </button>
            ) : (
              one.name
            )}
          </span>
          {you(one)}
          {one.description && <span className="pointer-events-none max-w-full text-[13px] leading-[18px] wrap-anywhere opacity-70 [&_:is(a,button)]:pointer-events-auto">{one.description}</span>}
          <span className="flex flex-wrap items-center justify-center gap-x-2 text-[13px] leading-[18px] tabular-nums">
            <span className="pointer-events-none opacity-70">{score(one)}</span>
            {change(one)}
          </span>
        </div>
        <div className={`grid place-items-center rounded-t-2xl text-2xl font-semibold tabular-nums ${height} ${PLATE}`}>
          <span>{place(one)}</span>
        </div>
      </li>
    )
  }

  return (
    <section
      ref={root}
      data-slot="leaderboard"
      className={`not-prose flex min-w-0 flex-col ${fills(className)} ${className}`}
      onFocus={(event) => {
        held.current = event.target.closest<HTMLElement>(WHO)?.dataset.glassLeader ?? null
        onFocus?.(event)
      }}
      onBlur={(event) => {
        held.current = null
        onBlur?.(event)
      }}
      {...rest}
    >
      {steps.length > 0 && (
        // (Closer to the sides where it is narrow, so that a name keeps its words whole.)
        <ol role="list" className="grid grid-cols-3 items-end gap-1.5 px-[clamp(0.75rem,10%-1rem,1.5rem)]">
          {steps.map(step)}
        </ol>
      )}
      {rows.length + others.length > 0 && (
        <GlassItemGroup variant={variant} size={size}>
          {rows.map(row)}
          {others.map((one) => {
            // (Dots only where somebody stands between.)
            const before = all[all.indexOf(one) - 1]
            return [
              before && !first.includes(before) && !before.me && (
                <li key={`${one.id} gap`} aria-hidden className="grid h-6 place-items-center opacity-60">
                  <Glyph name="more" className="size-4" />
                </li>
              ),
              row(one),
            ]
          })}
        </GlassItemGroup>
      )}
      {!all.length && <p className="py-6 text-center text-sm opacity-60">{words.empty}</p>}
    </section>
  )
}

export default GlassLeaderboard

'use client'

// GlassActivityFeed — who did what, the newest first, under the days it was on.
//
//   Today                       ( 2 new )              what arrives while one reads waits behind a button
//   (AB)♥  Ana Beridze, Kwame Mensah and 3 others       the same thing done by many is told once;
//          liked Harbour plan   9:41 AM            •    the others unfold
//   (YO)   Yuki Ono moved Boat list to Done   8:02 AM
//
//   <GlassActivityFeed
//     aria-label="Activity"
//     items={[
//       { id: '1', people: [{ name: 'Yuki Ono' }], action: <>moved <a href="/boats">Boat list</a> to Done</>, time: '2026-12-24T08:02' },
//       { id: '2', people: [{ name: 'Ana Beridze' }], action: 'liked Harbour plan', group: 'like harbour', time: … },
//     ]}
//     hold
//   />
//
// Entries next to each other that have the same `group` are told as one, with everybody who did it. Days
// and hours are said in the language of the page, and so is the list of names. Where the names do not
// come first, `action` is a function that gets them.
//
// It is read, so it stands in the colours of the text around it: on the page, on a GlassPanel, in a
// GlassCard. The only glass is the button with what is new, which floats over the entries.
// The faces are GlassAvatar, the unfolding is GlassCollapsible, the times GlassAgo. Needs @ui-sdk/core and
// @ui-sdk/react. Under reduced motion nothing travels. Without WebGL2 that one button is a plain frosted
// one. COPY VERBATIM. MIT, see LICENSE.

import { Fragment, useEffect, useId, useMemo, useRef, useState, type HTMLAttributes, type ReactNode } from 'react'
import { flushSync } from 'react-dom'

import { DAY, GlassAgo, dayOf, readTime, useMinute, useWords, type GlassMoment } from './glass-ago'
import { GlassAvatar } from './glass-avatar'
import { GlassButton } from './glass-button'
import { GlassCollapsible, GlassCollapsibleContent, GlassCollapsibleTrigger } from './glass-collapsible'
import { usePageLocale } from './glass-dates'
import { GlassLoadMore } from './glass-load-more'
import { FILLED, FOCUS, TONE, fills, useStays, type GlassTone } from './glass-parts'
import { GlassTooltipShared, createTooltipController } from './glass-tooltip'

export type GlassActivityPerson = {
  name: string
  /** Their picture. Default: their initials. */
  src?: string
  /** Their page: the name is a link. */
  href?: string
}

export type GlassActivityEntry = {
  /** Its own among all of them. */
  id: string
  /** Who did it. */
  people: readonly GlassActivityPerson[]
  /** What they did, after their names: `liked Harbour plan`, with links and marks of yours. Or a function that gets the names and in how many entries it was done, for a sentence that goes another way. */
  action: ReactNode | ((told: { who: ReactNode; count: number }) => ReactNode)
  /** When: an ISO string, milliseconds or a Date. */
  time?: GlassMoment
  /** A small icon on the edge of the picture: what kind of thing it was. */
  icon?: ReactNode
  /** The colour behind that icon. */
  tone?: GlassTone
  /** What it was about, under the sentence: words, a picture, a card, buttons. */
  body?: ReactNode
  /** Not seen yet: a blue dot. */
  unread?: boolean
  /** Entries next to each other with the same `group` are told as one: by the newest of them, with everybody. */
  group?: string
}

export type GlassActivityLabels = {
  /** On the button that brings what is new. */
  fresh: (count: number) => string
  /** After the first two names, where there are more than three. */
  others: (count: number) => string
  /** What a screen reader says for the blue dot. */
  unread: string
  /** While there is nothing. */
  empty: string
  loadMore: string
}

export type GlassActivityFeedSize = 'sm' | 'md' | 'lg'

export type GlassActivityFeedProps = {
  /** The entries, the newest first. */
  items: readonly GlassActivityEntry[]
  /** What arrives on top waits behind a button that says how many there are, and moves nothing one is reading. Default false: it is there at once. */
  hold?: boolean
  /** The entries of a day stand under its name, and say the hour. Default true. */
  groupByDay?: boolean
  /** Text of 13, 15 or 17 px beside pictures of 24, 32 or 40. Default `md`. */
  size?: GlassActivityFeedSize
  /** There is more: a button under the entries asks for it. Return a Promise and it waits. Leave it out when there is no more. */
  onLoadMore?: () => unknown
  /** The words it brings itself, in the page's language. Default: English. */
  labels?: Partial<GlassActivityLabels>
  /** The language of the times and of the list of names. Default: the page's. */
  locale?: string
  /** On the whole of it: its width, its margins. */
  className?: string
} & Omit<HTMLAttributes<HTMLElement>, 'children' | 'className'>

const LABELS: GlassActivityLabels = {
  fresh: (count) => `${count} new`,
  others: (count) => `${count} others`,
  unread: 'New',
  empty: 'Nothing has happened yet.',
  loadMore: 'Load more',
}

/** Each size: the picture (px), the text, and what is smaller. (As GlassTimeline's.) */
const SIZE: Record<GlassActivityFeedSize, { face: number; words: string; second: string }> = {
  sm: { face: 24, words: 'text-[13px] leading-[18px]', second: 'text-xs leading-[18px]' },
  md: { face: 32, words: 'text-[15px] leading-5', second: 'text-[13px] leading-5' },
  lg: { face: 40, words: 'text-[17px] leading-6', second: 'text-sm leading-6' },
}

/** So many names are said; where there are more than one over that, the others are a number. */
const NAMED = 2
const ENTRY = '[data-glass-activity]'

type Told = { first: GlassActivityEntry; all: GlassActivityEntry[]; people: { person: GlassActivityPerson; time?: GlassMoment }[] }
/** Entries that are told as one, each person in it once. */
function tell(items: readonly GlassActivityEntry[]): Told[] {
  const told: Told[] = []
  for (const item of items) {
    const last = told[told.length - 1]
    const at = last && item.group !== undefined && last.first.group === item.group ? last : { first: item, all: [], people: [] }
    if (at !== last) told.push(at)
    at.all.push(item)
    for (const person of item.people) if (!at.people.some((one) => one.person.name === person.name && one.person.href === person.href)) at.people.push({ person, time: item.time })
  }
  return told
}

const Name = ({ person: { name, href } }: { person: GlassActivityPerson }) =>
  href ? (
    // (kit-ok: the corner of the ring round a word)
    <a href={href} className={`rounded-sm py-0.5 font-semibold hover:underline ${FOCUS}`}>
      {name}
    </a>
  ) : (
    <span className="font-semibold">{name}</span>
  )

export function GlassActivityFeed({ items, hold = false, groupByDay = true, size = 'md', onLoadMore, labels, locale: ownLocale, className = '', ...rest }: GlassActivityFeedProps) {
  const words = { ...LABELS, ...labels }
  const id = useId()
  const locale = usePageLocale(ownLocale)
  const now = useMinute()
  const dates = useWords(locale)
  const names = useMemo(() => new Intl.ListFormat(locale, { type: 'conjunction' }), [locale])
  const s = SIZE[size]
  const root = useRef<HTMLElement>(null)
  const [tips] = useState(createTooltipController)
  // (Under a bar that stays: as much lower as the page keeps free for one, `scroll-pt-20`.)
  const waits = useRef<HTMLDivElement>(null)
  useStays(waits, hold)
  // What comes after the first ones fades in.
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])

  // Those that have been shown. What stands before the first of them has just arrived.
  const [known, setKnown] = useState<ReadonlySet<string>>(() => new Set(items.map((item) => item.id)))
  const from = hold ? Math.max(0, items.findIndex((item) => known.has(item.id))) : 0
  const shown = from ? items.slice(from) : items
  if (shown.some((item) => !known.has(item.id))) setKnown(new Set([...known, ...shown.map((item) => item.id)]))
  const bring = () => {
    flushSync(() => setKnown(new Set(items.map((item) => item.id))))
    root.current?.querySelector<HTMLElement>(ENTRY)?.focus()
  }

  // The days, each with its entries. (One with no time belongs to the day before it.)
  const days: { day: number | null; key: string; items: GlassActivityEntry[] }[] = []
  for (const item of shown) {
    const when = groupByDay ? readTime(item.time, now !== null) : null
    const day = when && dayOf(when.wall)
    const last = days[days.length - 1]
    if (last && (day === null || day === last.day)) last.items.push(item)
    // (Out of order a day may come twice.)
    else days.push({ day, key: `${day} ${days.filter((one) => one.day === day).length}`, items: [item] })
  }

  const ago = (time: GlassMoment, own: string) => <GlassAgo time={time} tips={tips} hour={groupByDay} locale={locale} className={`${own} tabular-nums opacity-70 ${s.second}`} />

  // One more told with others, on top or at the end, leaves them as they are, unfolded or not.
  const [keys] = useState(() => new Map<string, string>())
  const taken = new Set<string>()
  const keyOf = (all: GlassActivityEntry[]) => {
    const key = all.map((item) => keys.get(item.id)).find((one) => one !== undefined && !taken.has(one)) ?? all.map((item) => item.id).find((one) => !taken.has(one))
    // (The same one twice, from two pages that overlap: it has a key of its own, which nobody else gets.)
    if (key === undefined) return `${all[0].id} again ${taken.add(`${all[0].id} again ${taken.size}`).size - 1}`
    taken.add(key)
    for (const item of all) keys.set(item.id, key)
    return key
  }

  const entry = ({ first, all, people }: Told, name: string, last: boolean) => {
    const more = people.length > NAMED + 1 ? people.length - NAMED : 0
    const said: ReactNode[] = (more ? people.slice(0, NAMED) : people).map(({ person }, i) => <Name key={i} person={person} />)
    if (more)
      said.push(
        <GlassCollapsibleTrigger asChild>
          {/* (kit-ok: the corner of the ring round a word) */}
          <button type="button" className={`-my-0.5 cursor-pointer rounded-sm py-0.5 font-semibold hover:underline ${FOCUS}`}>
            {words.others(more)}
          </button>
        </GlassCollapsibleTrigger>,
      )
    // (Joined as the language joins them: A, B and C.)
    let at = 0
    const who = names.formatToParts(said.map(String)).map((part, i) => <Fragment key={i}>{part.type === 'element' ? said[at++] : part.value}</Fragment>)
    const { action, icon, tone, body, time } = first
    const { person } = people[0] ?? {}
    return (
      <li key={keyOf(all)} className={`${last ? '' : 'pb-5'} ${ready ? 'transition-opacity duration-150 starting:opacity-0' : ''}`}>
        <GlassCollapsible>
          <article data-glass-activity={first.id} tabIndex={-1} aria-labelledby={name} className="flex gap-3 outline-none">
            <GlassAvatar
              aria-hidden
              size={size}
              name={person?.name}
              src={person?.src}
              badge={icon ? <span className={`grid size-full place-items-center rounded-full [&>svg]:size-[70%] ${TONE[tone ?? 'neutral'].solid}`}>{icon}</span> : undefined}
            />
            <div className={`min-w-0 grow wrap-anywhere ${s.words}`} style={{ paddingTop: `calc((${s.face}px - 1lh) / 2)` }}>
              <p id={name}>
                {typeof action === 'function' ? (
                  action({ who, count: all.length })
                ) : (
                  <>
                    {who} {action}
                  </>
                )}
                {time !== undefined && (
                  <>
                    {/* (A wide space and no margin: at the start of a line it is gone.) */}
                    <span className="[word-spacing:0.25em]"> </span>
                    {ago(time, 'whitespace-nowrap')}
                  </>
                )}
              </p>
              {more > 0 && (
                <GlassCollapsibleContent className="p-0">
                  <ul role="list" className={`flex flex-col gap-2 pt-3 ${s.second}`}>
                    {people.map(({ person, time }, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <GlassAvatar aria-hidden size="sm" name={person.name} src={person.src} />
                        <span className="min-w-0">
                          <Name person={person} />
                        </span>
                        {time !== undefined && ago(time, 'shrink-0')}
                      </li>
                    ))}
                  </ul>
                </GlassCollapsibleContent>
              )}
              {body != null && <div className={`mt-1.5 ${s.second}`}>{typeof body === 'string' ? <span className="opacity-70">{body}</span> : body}</div>}
            </div>
            {all.some((item) => item.unread) && (
              <span className="grid shrink-0 place-items-center" style={{ height: s.face }}>
                <span aria-hidden className={`size-2 rounded-full bg-[#0088ff] dark:bg-[#0091ff] ${FILLED}`} />
                <span className="sr-only fixed!">{words.unread}</span>
              </span>
            )}
          </article>
        </GlassCollapsible>
      </li>
    )
  }

  return (
    <section ref={root} data-slot="activity-feed" className={`not-prose flex min-w-0 flex-col gap-6 ${fills(className)} [:where(&)]:text-start ${className}`} {...rest}>
      {/* (It has no height: what arrives moves nothing. It stands over the first entry, and at the top of what scrolls.) */}
      {hold && (
        <div ref={waits} role="status" className="sticky top-[calc(2.5rem+var(--glass-stays-top,0px))] z-10 -mb-6 flex h-0 justify-center">
          {from > 0 && (
            <GlassButton size="sm" className="-mt-7 transition-opacity duration-150 starting:opacity-0" onClick={bring}>
              {words.fresh(from)}
            </GlassButton>
          )}
        </div>
      )}
      {shown.length ? (
        <ul role="list" className="flex flex-col gap-6">
          {days.map(({ day, key, items }, i) => {
            const told = tell(items)
            return (
              <li key={key}>
                {day !== null && (
                  <p id={`${id}-day-${i}`} suppressHydrationWarning className={`pb-3 font-medium opacity-70 ${s.second}`}>
                    {dates.day(day * DAY, now)}
                  </p>
                )}
                <ul role="list" aria-labelledby={day === null ? undefined : `${id}-day-${i}`}>
                  {told.map((one, k) => entry(one, `${id}-${i}-${k}`, k === told.length - 1))}
                </ul>
              </li>
            )
          })}
        </ul>
      ) : (
        <p className="py-6 text-center text-sm opacity-60">{words.empty}</p>
      )}
      {onLoadMore && (
        <GlassLoadMore list={root} row={ENTRY} onLoadMore={onLoadMore}>
          {words.loadMore}
        </GlassLoadMore>
      )}
      <GlassTooltipShared controller={tips} />
    </section>
  )
}

export default GlassActivityFeed

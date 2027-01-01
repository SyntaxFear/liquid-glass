'use client'

// GlassSelect — a select whose list is one body of liquid glass with its trigger: it swells out
// of the whole button, holds on by a neck that thins and snaps, and closes by the same motion
// played backwards (GlassPopup, `glass-popup.tsx`).
//
//   <GlassSelect label="Role" placeholder="Pick a role" options={[{ value: 'admin', label: 'Admin' }]} />
//
// A long list: give its options a `group` and they stand under its name; `search` puts a field over
// them that narrows them as you type, by their label or their group's name.
//
//   <GlassSelect label="City" search="Search cities" options={[{ value: 'lisbon', label: 'Lisbon', group: 'Portugal' }]} />
//
// UI SDK owns the behaviour (keyboard, typeahead, focus, the top layer, positioning, ARIA); the
// kit's engine owns the material. Needs @ui-sdk/core and @ui-sdk/react.
// Without WebGL2 it is a plain frosted list.

import {
  Select,
  SelectContent,
  SelectEmpty,
  SelectGroup,
  SelectGroupLabel,
  SelectInput,
  SelectItem,
  SelectItemIndicator,
  SelectLabel,
  SelectList,
  SelectTrigger,
  SelectValue,
  createSelectController,
  type SelectProps,
} from '@ui-sdk/react/select'
import { matchRanges } from '@ui-sdk/react/text-match'
import { useMemo, useRef, useState, type CSSProperties, type ReactNode } from 'react'

import type { GlassTempo } from './engine'
import { matched } from './glass-matched'
import { cutWords, OPENED_ROOM, upTo } from './glass-parts'
import { GlassPopupAnchor, GlassPopupSurface, useGlassPopup } from './glass-popup'
import { LABEL, OFF_AROUND, useGoesAlong, useInputShake } from './glass-parts'
import type { GlassSurface } from './glass-surface'
import { GlassScrollBar, NO_BARS } from './glass-scroll-bar'

export type GlassSelectOption = {
  value: string
  label: ReactNode
  disabled?: boolean
  /** The heading it stands under. Options of one group stand next to each other. */
  group?: string
}

export type GlassSelectProps = {
  label: ReactNode
  options: GlassSelectOption[]
  value?: string | null
  defaultValue?: string | null
  onValueChange?: (value: string | null) => void
  placeholder?: string
  /** A field over the options that narrows them as you type; the text is its placeholder and its name (`Search cities`). For a long list. An option whose label is not plain text is found by its text on the page. */
  search?: string
  /** Shown when nothing matches the search. Default `No results`. */
  empty?: ReactNode
  /** With `search`: what a screen reader hears as the list changes, in your language; UI SDK's own option. Default its English words (`3 results`). */
  announcement?: SelectProps['announcement']
  disabled?: boolean
  name?: string
  /** The form around it is not sent until something is chosen; it says so and shakes. Default false. */
  required?: boolean
  /** `quick`: it opens in 250 ms and shuts in 200 (Emil Kowalski's timings for a list that opens), the same motion played faster. Default: the page's tempo (`setGlassTempo`), else `default`, the time it was made with. */
  tempo?: GlassTempo
  /** Which glass the control is made of: `hybrid`, the kit's own `liquid` or the milky `frosted` (see glass-surface.tsx). Default: the nearest GlassSurfaceProvider's, else `hybrid`. */
  surface?: GlassSurface
  className?: string
}

/** For a list of UI SDK's with groups in it: an arrow key that brings the first row of one into sight from below brings its name too. */
export const NAMED = ' has-[[role=group]]:scroll-pt-7'

/** Where `query` is in `text`, as UI SDK's own filter finds it: case and accents by the rules of the browser's language. */
const found = (text: string, query: string) => (query.trim() ? matchRanges(text, query, 'contains') : [])

/**
 * For the `ref` of a list in a GlassPopup. UI SDK brings the row that is chosen, and the one the keys go to,
 * into sight in a list that scrolls. While ours swells out of its control it does not scroll yet
 * (`data-glass-arriving`), and under a finger UI SDK looks for no row at all: so it is done here as the list
 * opens, until it is all in, and as what is typed finds other rows. More rows that come while one scrolls take nobody
 * back. (Its rows rise into place: with `overflow-anchor: none`, or Firefox scrolls after them.)
 */
export function rowInSight(list: HTMLElement | null) {
  if (!list) return
  const arriving = () => !!list.closest('[data-glass-arriving]')
  const find = () => list.querySelector<HTMLElement>('[data-highlighted]') ?? (list.getAttribute('aria-multiselectable') === 'true' ? null : list.querySelector<HTMLElement>('[aria-selected=true]'))
  const topOf = (row: HTMLElement) => row.offsetTop - (row.offsetParent === list ? 0 : list.offsetTop)
  const show = () => {
    const row = find()
    // (One the pointer rests on is in sight, and stays under it.)
    if (!row || row.matches('[data-highlighted]:hover')) return
    const top = topOf(row)
    list.scrollTop = Math.min(top, Math.max(list.scrollTop, top + row.offsetHeight - list.clientHeight))
  }
  // The row it is about, where that stands and what is typed: while all three are as they were, only more rows have come.
  const now = () => {
    const row = find()
    return { row, top: row ? topOf(row) : 0, typed: (document.activeElement as HTMLInputElement | null)?.value ?? '' }
  }
  let was = now()
  // (It has no height until it opens.)
  let tall = 0
  const opens = new ResizeObserver(() => {
    if (list.clientHeight && (!tall || arriving())) show()
    if (!tall) was = now()
    tall = list.clientHeight
  })
  opens.observe(list)
  const isRows = (node: Node) => node instanceof Element && (node.matches('[role=option]') || !!node.querySelector('[role=option]'))
  // (Letters that are marked in a row, or the check of a chosen one, are no other rows.)
  const others = ({ type, addedNodes, removedNodes }: MutationRecord) => type === 'childList' && [...addedNodes, ...removedNodes].some(isRows)
  const keys = new MutationObserver((changes) => {
    const [is, came] = [now(), changes.some(others)]
    if (arriving() || (came && (is.typed !== was.typed || is.row !== was.row || is.top !== was.top))) show()
    // (What is typed counts until rows have come for it: they may be fetched.)
    was = came ? is : { ...is, typed: was.typed }
  })
  keys.observe(list, { subtree: true, childList: true, attributes: true, attributeFilter: ['data-highlighted'] })
  return () => {
    opens.disconnect()
    keys.disconnect()
  }
}

export function GlassSelect({ label, options, value, defaultValue, onValueChange, placeholder, search, empty = 'No results', announcement, disabled, name, required, tempo, surface, className = '' }: GlassSelectProps) {
  const popup = useGlassPopup({ matchWidth: true, tempo, surface })
  const host = useRef<HTMLDivElement>(null)
  useInputShake(host, true)
  const controlled = value !== undefined ? { value } : {}
  const initial = defaultValue !== undefined ? { defaultValue } : {}

  // The search finds an option by its label and by its group's name. UI SDK keeps the text: `query` only
  // follows it, for the letters that stand out. Handed back to it, the highlight comes a letter late, and
  // Enter takes an option that is no longer in the list.
  const [query, setQuery] = useState('')
  const filter = useMemo(() => {
    const groups = new Map(options.map((o) => [o.value, o.group ?? '']))
    return (item: { value: string; label?: string }, typed: string) => !typed.trim() || found(item.label ?? item.value, typed).length > 0 || found(groups.get(item.value) ?? '', typed).length > 0
  }, [options])
  const searching = search ? { onQueryChange: (next: string) => setQuery(next), filter } : {}

  const item = (o: GlassSelectOption, i: number) => (
    <SelectItem
      key={o.value}
      value={o.value}
      label={typeof o.label === 'string' ? o.label : undefined}
      disabled={o.disabled}
      style={{ '--glass-i': i } as CSSProperties}
      className={`relative flex h-10 cursor-pointer items-center rounded-2xl px-3.5 font-medium outline-none select-none data-[disabled]:cursor-not-allowed data-[disabled]:opacity-40 data-[highlighted]:bg-black/8 data-[selected]:font-semibold dark:data-[highlighted]:bg-white/12${search ? ' justify-between gap-3' : ''}`}
    >
      {search && typeof o.label === 'string' ? <span className="min-w-0 truncate">{matched(o.label, query)}</span> : cutWords(o.label)}
      {search && (
        <SelectItemIndicator className="shrink-0">
          <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" className="size-4">
            <path d="m5 12.5 4.5 4.5L19 7.5" />
          </svg>
        </SelectItemIndicator>
      )}
    </SelectItem>
  )
  // Options of one group, next to each other, under its name. `from` is the turn its first option arrives in, and the name with it; the search field comes before them all.
  const runs: { group?: string; from: number; options: GlassSelectOption[] }[] = []
  options.forEach((o, i) => {
    const last = runs.at(-1)
    if (last && last.group === o.group) last.options.push(o)
    else runs.push({ group: o.group, from: search ? i + 1 : i, options: [o] })
  })
  const list = (
    <>
      <SelectList ref={rowInSight} tabIndex={-1} className={`max-h-72 min-h-0 overflow-y-auto [overflow-anchor:none] rounded-[18px] outline-none ${NO_BARS}${search ? ' overscroll-contain' : ''}${NAMED}`}>
        {runs.map(({ group, from, options }) =>
          group ? (
            <SelectGroup key={`${group} ${options[0].value}`}>
              <SelectGroupLabel data-glass-item="" style={{ '--glass-i': from, '--glass-base': 0.55 } as CSSProperties} className="px-3.5 pt-2 pb-1 text-start text-xs font-medium opacity-55 select-none">
                {group}
              </SelectGroupLabel>
              {options.map((o, i) => item(o, from + i))}
            </SelectGroup>
          ) : (
            options.map((o, i) => item(o, from + i))
          ),
        )}
      </SelectList>
      <GlassScrollBar />
    </>
  )

  return (
    <Select
      {...useGoesAlong({}, createSelectController)}
      {...controlled}
      {...initial}
      {...searching}
      announcement={announcement}
      onValueChange={(next: unknown) => onValueChange?.((next as string | null) ?? null)}
      placeholder={placeholder}
      disabled={disabled}
      name={name}
      required={required}
    >
      <div ref={host} className={`flex ${upTo(className, 'w-64', 'w-64')} flex-col gap-2 [:where(&)]:text-start ${className}`}>
        <SelectLabel className={`${LABEL} ${disabled ? 'opacity-40' : OFF_AROUND}`}>{label}</SelectLabel>
        <SelectTrigger
          data-glass-host=""
          className="flex h-12 w-full cursor-pointer items-center justify-between gap-2 rounded-full border border-black/10 bg-white/60 pr-4 pl-5 text-[15px] font-medium text-neutral-900 outline-none select-none focus-visible:ring-2 focus-visible:ring-[#3291FF] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40 dark:border-white/15 dark:bg-white/10 dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900"
        >
          <GlassPopupAnchor popup={popup} />
          <SelectValue className="min-w-0 truncate text-start data-placeholder:font-normal data-placeholder:text-current/50" />
          <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-4 shrink-0 opacity-60">
            <path d="m6 9 6 6 6-6" />
          </svg>
        </SelectTrigger>
      </div>
      <SelectContent
        data-glass-popup=""
        data-glass-skip=""
        sideOffset={12}
        className={`flex max-w-[calc(100vw-1rem)] data-glass-off:min-w-[min(var(--anchor-width),100vw-1rem)] flex-col rounded-3xl p-1.5 text-[15px] text-neutral-900 outline-none dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900 ${OPENED_ROOM}`}
      >
        <GlassPopupSurface popup={popup} />
        {search ? (
          // One content for the glass to carry: the field and the list arrive and leave together.
          <div data-glass-list="" className="flex min-h-0 flex-col">
            <div data-glass-item="" style={{ '--glass-i': 0 } as CSSProperties} className="shrink-0">
              <div className="flex h-10 items-center gap-2.5 px-3.5">
                <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="size-4 shrink-0 opacity-60">
                  <circle cx="11" cy="11" r="7" />
                  <path d="m20 20-4-4" />
                </svg>
                <SelectInput
                  aria-label={search}
                  placeholder={search}
                  autoComplete="off"
                  autoCorrect="off"
                  spellCheck={false}
                  className="h-full min-w-0 flex-1 bg-transparent font-medium text-[16px] outline-none placeholder:font-normal placeholder:text-current/60 sm:text-[15px]"
                />
              </div>
              <div aria-hidden className="mx-3.5 mb-1.5 h-px bg-current/10" />
            </div>
            {list}
            {/* On the page at all times, empty while something matches, so that its message is announced: it takes room only with one. */}
            <SelectEmpty className="shrink-0 text-center text-sm opacity-60 not-empty:px-4 not-empty:py-6">{empty}</SelectEmpty>
          </div>
        ) : options.length ? (
          list
        ) : (
          <div data-glass-list="">
            <SelectEmpty data-glass-item="" className="px-4 py-6 text-center text-sm opacity-60">{empty}</SelectEmpty>
          </div>
        )}
      </SelectContent>
    </Select>
  )
}

export default GlassSelect

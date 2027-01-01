'use client'

// GlassCommand — the whole app from the keyboard: a field, and under it every command that matches
// what is typed. Under ⌘K it is a pane of the dialog's glass that falls in at a third of the screen.
//
//   ( ⌕  new|                        )      typed: the letters that match stand out, the best is first
//   |  Create                        |
//   |  ▣  New project         ⌘ ⇧ P  |      ↑ ↓ move, Enter runs it, the caret stays in the field
//   |  ◐  Change theme             › |      a command with `items` opens a page of its own:
//   ( ↑ ↓ Move   ↵ Run     esc Close )      the page slides in, Backspace in the empty field goes back
//
//   <GlassCommandDialog
//     items={[
//       { value: 'project', label: 'New project', icon: <Folder />, group: 'Create', shortcut: 'mod+shift+p', onSelect: create },
//       { value: 'theme', label: 'Change theme', icon: <Moon />, items: [{ value: 'light', label: 'Light' }, { value: 'dark', label: 'Dark' }] },
//       { value: 'assign', label: 'Assign to', loadItems: (query, signal) => findPeople(query, { signal }) },
//     ]}
//     onAction={(item) => log(item.value)}
//   >
//     <GlassDialogTrigger>Search <GlassKbd keys="mod+k" size="sm" /></GlassDialogTrigger>
//   </GlassCommandDialog>
//
//   <GlassCommand items={items} />      // the same palette, standing in the page
//
// A command has a name, and may have an icon, a second line, a `group`, a shortcut and more words it
// is found by. `items` gives it a page, `loadItems` a page that is fetched as you type (on the palette
// itself: more commands for what is typed). `recent` puts the ones run last on top while nothing is
// typed. A command that returns a Promise stays, busy, until it settles; then the pane goes.
// The shortcuts of the commands work while the palette is on the page, open or not.
// GlassSearch is one field on the page that looks in several layers; this is for what the app can do.
//
// The pane's height follows what is in it (useGrow). UI SDK owns the behaviour (Command: the keys, the
// ranking, the pages, ARIA; Dialog: the top layer, the inert page, focus); the kit's engine owns the
// material. Needs @ui-sdk/core and @ui-sdk/react. Under reduced motion it only fades. Without WebGL2
// it is a plain frosted panel. COPY VERBATIM. MIT, see LICENSE.

import { isComposing } from '@ui-sdk/core'
import { useAsyncOptions } from '@ui-sdk/react/async-options'
import { Command, CommandEmpty, CommandGroup, CommandGroupLabel, CommandInput, CommandItem, CommandList, createCommandController, type CommandController, type CommandData, type CommandProps } from '@ui-sdk/react/command'
import { Dialog, DialogBackdrop, DialogContent } from '@ui-sdk/react/dialog'
import { shortcuts, useShortcut } from '@ui-sdk/react/shortcuts'
import { fuzzyScore, matchRanges } from '@ui-sdk/react/text-match'
import { useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type HTMLAttributes, type ReactNode } from 'react'

import { GlassCard } from './glass-card'
import { PANE_GLASS, PANE_SHADOW, useOpener, usePaneGlass } from './glass-dialog'
import { useGrow } from './glass-grow'
import { GlassKbd } from './glass-kbd'
import { followGlass } from './glass-layer'
import { matched } from './glass-matched'
import { Glyph, GROUP_LABEL, LINE, QUIET_ON_GLASS, ROW, heedless, heedlessClick, noWider, useValue, across, ownWidth, useOpenAlong, KEEPS_FOCUS } from './glass-parts'
import { GlassSoftButton } from './glass-soft-button'
import { GlassSpinner } from './glass-spinner'
import { GlassScrollBar, NO_BARS } from './glass-scroll-bar'

export { createCommandController } from '@ui-sdk/react/command'

/** Commands that are fetched: called with what is typed, and aborted when that changes. */
export type GlassLoadCommands = (query: string, signal: AbortSignal) => Promise<GlassCommandItem[]>

export type GlassCommandItem = {
  /** Names the command. No two share one, on any page. */
  value: string
  /** Its name: what is shown, and what typing is matched against. */
  label: string
  /** A second, quieter line under the name. Typing is matched against it too. */
  description?: string
  /** An icon or a GlassAvatar (`sm`) before the name. */
  icon?: ReactNode
  /** The heading it stands under. Commands of one group stand next to each other. */
  group?: string
  /** More words it is found by. */
  keywords?: string[]
  /** Keys that run it (`mod+shift+p`), shown at its end. */
  shortcut?: string
  disabled?: boolean
  /** Runs it. Return a Promise and it stays, busy, until that settles. */
  onSelect?: () => unknown
  /** Commands on a page of its own, which choosing it opens. */
  items?: GlassCommandItem[]
  /** A page that is fetched: for nothing at all when it opens (unless it has `items`), then for what is typed. */
  loadItems?: GlassLoadCommands
  /** The words in the empty field on its page. Default: the palette's `placeholder`. */
  placeholder?: string
}

type Palette = {
  /** The commands, in order. */
  items?: GlassCommandItem[]
  /** More commands for what is typed on the first page, fetched: they stand after your own. Without `items` it is asked with an empty text too. */
  loadItems?: GlassLoadCommands
  /** The values of the commands run last, newest first: they stand on top while nothing is typed. */
  recent?: string[]
  /** The heading over them. Default `Recent`. */
  recentLabel?: string
  /** Runs after a command's own `onSelect`, with the command. Return a Promise and it stays, busy, until that settles. */
  onAction?: (item: GlassCommandItem) => unknown
  /** The accessible name of the palette and its field. Default `Commands`. */
  label?: string
  /** What a screen reader hears as the list is searched, in your language; UI SDK's own option. Default its English words (`3 results`). */
  announcement?: CommandProps['announcement']
  /** The words in the empty field. Default `Search commands`. */
  placeholder?: string
  /** What is typed, when it is yours to keep. */
  query?: string
  /** What is typed at first. Default empty. */
  defaultQuery?: string
  /** Runs as it changes: typing, opening a page (which empties it), going back. */
  onQueryChange?: (query: string) => void
  /** The pages that are open, each by its command's value, when they are yours to keep. */
  pages?: string[]
  /** The pages open at first. Default none. */
  defaultPages?: string[]
  /** Runs when a page opens or goes back. */
  onPagesChange?: (pages: string[]) => void
  /** Shown when nothing matches. Default `No results`. */
  empty?: ReactNode
  /** The words beside the spinner while commands are fetched. Default `Loading`. */
  loadingLabel?: string
  /** What it says when fetching them failed. Default `Could not load`. */
  errorLabel?: string
  /** The button that fetches them again. Default `Retry`. */
  retryLabel?: string
  /** What stands under the list in place of the keys; `null` for nothing. */
  footer?: ReactNode
  /** The words beside the keys. Default `Move`, `Run`, `Back`, `Close`. */
  keyLabels?: { move?: string; run?: string; back?: string; close?: string }
  /** Highlights, runs, opens a page or empties the field from outside: createCommandController(). */
  controller?: CommandController
}

/** Every other native prop goes to the element around the field and the list. */
type Native = Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'className' | 'defaultValue' | 'onChange' | 'onSelect' | keyof Palette>

export type GlassCommandProps = Palette & {
  /** On the glass: its width (`w-96`; as wide as what it stands in, 36rem at most, by default) and its corners (`rounded-*`). */
  className?: string
} & Native

export type GlassCommandDialogProps = Palette & {
  /** What opens it beside the keys: a GlassDialogTrigger, which a phone cannot do without. */
  children?: ReactNode
  /** The keys that open it and close it from anywhere; `null` for none. Default `mod+k`. */
  shortcut?: string | null
  /** Whether it is open, when that is yours to keep. */
  open?: boolean
  /** Whether it is open at first. Default false. */
  defaultOpen?: boolean
  /** Runs when it opens or closes. */
  onOpenChange?: (open: boolean) => void
  /** How dark the page goes behind it, 0–1. Default 0.3. */
  dim?: number
  /** On the pane: its width (36rem by default) and its corners (`rounded-*`). */
  className?: string
} & Native

const NONE: never[] = []

// ── Commands as UI SDK takes them ───────────────────────────────────────────

/** A command in the list, and a heading with its own. `fetched`: it has matched already. */
type Row = Omit<GlassCommandItem, 'items'> & { items?: Entry[]; fetched?: boolean }
type Entry = Row | { type: 'group'; label: string; items: Row[] }

/** Commands as UI SDK's list takes them, pages and all: those of one group, next to each other, under its name. `found` are the last of the page at the end of `path`. */
function toData(level: GlassCommandItem[], path: string[] | null, found: Row[]): Entry[] {
  const entries: Entry[] = []
  const add = (row: Row) => {
    const last = entries.at(-1)
    if (!row.group) entries.push(row)
    else if (last && 'type' in last && last.label === row.group) last.items.push(row)
    else entries.push({ type: 'group', label: row.group, items: [row] })
  }
  for (const item of level) {
    const inside = path?.[0] === item.value ? path.slice(1) : null
    add({ ...item, items: item.items || item.loadItems ? toData(item.items ?? NONE, inside, found) : undefined })
  }
  // (One that is yours already is not there twice.)
  if (path?.length === 0) for (const row of found) if (!level.some((item) => item.value === row.value)) add(row)
  return entries
}

/** The command of a value, on whatever page it is, and the pages on the way to it. */
function find(level: GlassCommandItem[], value: string, path: string[] = NONE): { item: GlassCommandItem; path: string[] } | null {
  for (const item of level) {
    const found = item.value === value ? { item, path } : item.items && find(item.items, value, [...path, item.value])
    if (found) return found
  }
  return null
}

/** Every command that has a shortcut, on every page. */
const withShortcut = (level: GlassCommandItem[]): GlassCommandItem[] => level.flatMap((item) => [...(item.shortcut && !item.disabled ? [item] : NONE), ...withShortcut(item.items ?? NONE)])

/** How well a command answers what is typed. Its name may match by letters with others between them; its other words only as they are written, or a long line would match anything. */
function score({ label, description, group, keywords = NONE, fetched }: Row, query: string) {
  if (fetched) return 0.01
  const others = [description, group, ...keywords].some((text) => text && matchRanges(text, query, 'contains').length)
  return Math.max(fuzzyScore(label, query), others ? 0.5 : 0)
}

/** Runs a command: its own `onSelect`, then yours. */
function perform(item: GlassCommandItem, onAction?: Palette['onAction']) {
  const waits = [item.onSelect?.(), onAction?.(item)].filter((result) => typeof (result as PromiseLike<unknown> | undefined)?.then === 'function')
  if (!waits.length) return undefined
  const work = Promise.all(waits)
  // (Whoever waits for it only stays open when it fails: your log hears of it here.)
  void work.then()
  return work
}

// ── The palette ─────────────────────────────────────────────────────────────

/** How far a page comes from and goes to (px), and for how long: the kit's 250 ms in, 150 out. */
const SLIDE = { px: 32, in: 250, out: 150, ease: 'cubic-bezier(0.2,0.8,0.2,1)', leave: 'cubic-bezier(0.23,1,0.32,1)' }

/**
 * A page that opens slides in from the end as the last one leaves towards the start, and the other way
 * round for one that goes back. The list belongs to the page that opens at once: what leaves is a
 * picture of it, taken before (`leave`).
 */
function useSlide(pages: string[]) {
  const view = useRef<HTMLDivElement>(null)
  const left = useRef<{ picture: HTMLElement; scroll: number; depth: number } | null>(null)
  const leave = () => {
    const el = view.current
    if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const picture = el.cloneNode(true) as HTMLElement
    for (const part of [picture, ...picture.querySelectorAll('*')]) for (const name of ['id', 'role', 'aria-live']) part.removeAttribute(name)
    picture.inert = true
    left.current = { picture, scroll: el.firstElementChild?.scrollTop ?? 0, depth: pages.length }
  }
  useLayoutEffect(() => {
    const from = left.current
    const el = view.current
    left.current = null
    if (!from || !el || from.depth === pages.length) return
    const way = (pages.length > from.depth ? 1 : -1) * (getComputedStyle(el).direction === 'rtl' ? -1 : 1) * SLIDE.px
    const { picture } = from
    Object.assign(picture.style, { position: 'absolute', insetInline: '0', top: '0' })
    el.after(picture)
    if (picture.firstElementChild) picture.firstElementChild.scrollTop = from.scroll
    const out = picture.animate({ opacity: [1, 0], translate: ['0px', `${-way}px`] }, { duration: SLIDE.out, easing: SLIDE.leave, fill: 'forwards' })
    out.onfinish = out.oncancel = () => picture.remove()
    el.animate({ opacity: [0, 1], translate: [`${way}px`, '0px'] }, { duration: SLIDE.in, easing: SLIDE.ease })
    return () => out.cancel()
  }, [pages])
  return { view, leave }
}

/** A key and what it does, in the line under the list. */
const Hint = ({ keys, children }: { keys: string[]; children: ReactNode }) => (
  <span className="flex h-10 items-center gap-1.5">
    <span aria-hidden className="flex gap-[3px]">
      {keys.map((key) => (
        <GlassKbd key={key} keys={key} size="sm" />
      ))}
    </span>
    {children}
  </span>
)

/** What stands on the pane, in the page or over it. `onDone`: a command has run, and the pane it stands on may go. */
function Inside({
  items = NONE,
  loadItems,
  recent = NONE,
  recentLabel = 'Recent',
  onAction,
  label = 'Commands',
  placeholder = 'Search commands',
  query: ownQuery,
  defaultQuery = '',
  onQueryChange,
  pages: ownPages,
  defaultPages = NONE,
  onPagesChange,
  empty = 'No results',
  loadingLabel = 'Loading',
  errorLabel = 'Could not load',
  retryLabel = 'Retry',
  footer,
  keyLabels,
  controller,
  onDone,
  ...rest
}: Palette & Native & { onDone?: () => void }) {
  const [own] = useState(createCommandController)
  const control = controller ?? own
  const [query, setQuery] = useValue(ownQuery, defaultQuery, onQueryChange)
  const [pages, setPages] = useValue(ownPages, defaultPages, onPagesChange)
  const { view, leave } = useSlide(pages)

  // The page that is open, and where its commands come from.
  let page: GlassCommandItem | undefined
  let level: GlassCommandItem[] | undefined = items
  for (const value of pages) {
    page = level?.find((item) => item.value === value)
    level = page?.items
  }
  const load = pages.length ? page?.loadItems : loadItems
  const here = pages.join('\n')
  const asks = !!load && (query.trim() !== '' || !level?.length)
  const asked = `${here}\n\n${query}`
  const loaded = useAsyncOptions<Row & { from: string }>(async (_, { signal }) => (load ? (await load(query, signal)).map((item) => ({ ...item, items: undefined, fetched: true, from: here })) : []))
  const status = !asks ? 'idle' : loaded.query === asked ? loaded.status : 'loading'
  const { setQuery: ask, reload } = loaded
  useEffect(() => {
    if (!asks) return
    ask(asked)
    // A page that opens is fetched at once; what is typed, when typing pauses.
    if (!query) reload()
  }, [asks, asked, query, ask, reload])

  // What was fetched is right as it is. Until the next answer is here, the last one goes on showing what
  // still matches, so that Enter never runs a command that does not.
  const found = useMemo(() => {
    const answer = asks ? loaded.items.filter((item) => item.from === here) : NONE
    return status === 'idle' ? answer : answer.filter((item) => !query.trim() || score({ ...item, fetched: false }, query) > 0)
  }, [asks, loaded.items, here, status, query])
  const data = useMemo(() => toData(items, pages, found), [items, pages, found])
  const first = useMemo(() => {
    const last = [...new Set(recent)].flatMap((value) => find(items, value)?.item ?? NONE)
    if (!last.length) return undefined
    return toData([...last.map((item) => ({ ...item, group: recentLabel })), ...items.filter((item) => !last.includes(item))], null, NONE)
  }, [items, recent, recentLabel])

  // (A command that ends after the palette has gone closes nothing.)
  const there = useRef(false)
  useEffect(() => {
    there.current = true
    return () => void (there.current = false)
  }, [])
  const act = (value: string) => {
    const item = find(items, value)?.item ?? found.find((row) => row.value === value)
    if (!item) return
    const wait = perform(item as GlassCommandItem, onAction)
    if (!wait) return onDone?.()
    return wait.then(() => {
      if (there.current) onDone?.()
    })
  }

  // The pane follows what stands on it. (It is the glass around, whichever it is: found here, since this comes and goes with it.)
  const host = useRef<HTMLElement | null>(null)
  const inside = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    host.current = inside.current?.closest<HTMLElement>('[data-glass-host]') ?? null
  }, [])
  useGrow(host, inside)
  // Nothing to show until the answer is here: the pane keeps the height it had.
  const tall = useRef(0)
  useLayoutEffect(() => {
    const el = view.current
    if (!el) return
    const waits = status === 'loading' && !el.querySelector('[role=option]')
    el.style.minHeight = waits ? `${tall.current}px` : ''
    if (!waits) tall.current = el.offsetHeight
  })

  const row = (item: Row) => {
    const name = matched(item.label, query, 'fuzzy')
    // (Its second line says why it is here only when its name does not.)
    const second = item.description && matched(item.description, typeof name === 'string' ? query : '')
    return (
      <CommandItem key={item.value} value={item.value} label={item.label} disabled={item.disabled} shortcut={item.shortcut} data-glass-item="" className={`${ROW} data-[pending]:cursor-progress ${second ? 'h-13!' : ''}`}>
        {({ pending }) => (
          <>
            {item.icon}
            <span className="min-w-0">
              <span className="block truncate leading-5">{name}</span>
              {second && <span className={`block truncate text-[13px] leading-[18px] font-normal ${typeof second === 'string' ? 'opacity-60' : ''}`}>{second}</span>}
            </span>
            <span className="ms-auto flex shrink-0 items-center gap-2 ps-2">
              {pending ? (
                <GlassSpinner size="sm" label="" />
              ) : (
                <>
                  {/* (Said by `aria-keyshortcuts`. A finger has no use for it.) */}
                  {item.shortcut && (
                    <span aria-hidden className="pointer-coarse:hidden">
                      <GlassKbd keys={item.shortcut} size="sm" />
                    </span>
                  )}
                  {item.items && <Glyph name="chevron-right" className="opacity-60" />}
                </>
              )}
            </span>
          </>
        )}
      </CommandItem>
    )
  }
  const { move = 'Move', run = 'Run', back = 'Back', close = 'Close' } = keyLabels ?? {}

  return (
    // The text is cut to the glass while its edge is on the way. (Not the pane itself: its glass reaches past its edge.)
    <div className="h-full w-full overflow-clip rounded-[inherit]">
      <Command
        ref={inside}
        controller={control}
        items={data as CommandData}
        emptyItems={first as CommandData | undefined}
        filter={score}
        status={status}
        query={query}
        onQueryChange={setQuery}
        pages={pages}
        onPagesChange={(next) => {
          leave()
          setPages(next)
        }}
        onAction={act}
        className="relative flex flex-col"
        {...rest}
      >
        <div className="relative flex h-14 shrink-0 items-center">
          {pages.length ? (
            <GlassSoftButton
              key={here}
              aria-label={`${back}: ${page?.label ?? pages.at(-1)}`}
              onClick={() => {
                control.pop()
                control.focus()
              }}
              className="ms-3 max-w-1/2 gap-1! ps-2! starting:opacity-0 motion-safe:transition-[background-color,scale,opacity,translate]! motion-safe:starting:-translate-x-2 rtl:motion-safe:starting:translate-x-2"
            >
              <Glyph name="chevron-left" />
              <span className="truncate">{(page?.label ?? pages.at(-1) ?? '').replace(/…$/, '')}</span>
            </GlassSoftButton>
          ) : (
            <Glyph name="search" className="pointer-events-none absolute start-[21px] size-[18px] opacity-60" />
          )}
          <CommandInput
            aria-label={label}
            placeholder={page?.placeholder ?? placeholder}
            autoCorrect="off"
            enterKeyHint="go"
            onKeyDown={(event) => {
              // With nothing to run, Enter does not send a form around the palette; and it is the press on Retry, since the caret never leaves the field.
              if (event.key !== 'Enter' || control.getValue() !== null || isComposing(event)) return
              event.preventDefault()
              if (status === 'error') reload()
            }}
            className={`h-full min-w-0 flex-1 bg-transparent pe-5 text-base font-medium outline-none placeholder:font-normal placeholder:text-current/60 ${pages.length ? 'ps-3' : 'ps-12'}`}
          />
        </div>
        <span aria-hidden className="mx-4 h-px shrink-0 bg-current/10" />
        {/* (Cut to the page that opens: the one that leaves may be longer, and must not run over the line under it.) */}
        <div className="relative overflow-clip">
          <div ref={view} className="flex flex-col">
            {/* (No tab stop: a browser makes one of a box that scrolls, and the keys are the field's. In a dialog the wheel stays in the list; in the page it goes on with the page at the list's end.) */}
            <CommandList tabIndex={-1} className={`max-h-[min(22rem,40dvh)] scroll-py-2 overflow-y-auto has-[[role=group]]:scroll-pt-9 outline-none not-empty:p-2 sm:max-h-[min(22rem,calc(67dvh-8rem))] ${onDone ? 'overscroll-contain' : ''} ${NO_BARS}`}>
              {(state) =>
                (state.items as Entry[]).map((entry) =>
                  'type' in entry ? (
                    <CommandGroup key={`${entry.label} ${entry.items[0].value}`}>
                      <CommandGroupLabel className={GROUP_LABEL}>{entry.label}</CommandGroupLabel>
                      {entry.items.map(row)}
                    </CommandGroup>
                  ) : (
                    row(entry)
                  ),
                )
              }
            </CommandList>
            <GlassScrollBar />
            {status === 'error' && (
              <div className="flex min-h-14 items-center justify-between gap-3 ps-[22px] pe-3">
                <span role="alert" className="min-w-0 py-2.5 leading-5">
                  {errorLabel}
                </span>
                <GlassSoftButton
                  onClick={() => {
                    reload()
                    control.focus()
                  }}
                >
                  {retryLabel}
                </GlassSoftButton>
              </div>
            )}
            {/* On the page at all times, empty while something matches, so that its message is announced. */}
            <CommandEmpty className="flex flex-1 items-center justify-center gap-2.5 text-center text-sm opacity-60 not-empty:min-h-24 not-empty:p-4">
              {({ empty: none }) =>
                !none || status === 'error' ? null : status === 'loading' ? (
                  <span className="flex items-center gap-2.5 transition-opacity delay-150 starting:opacity-0">
                    <GlassSpinner size="sm" label="" />
                    {loadingLabel}
                  </span>
                ) : (
                  empty
                )
              }
            </CommandEmpty>
          </div>
        </div>
        {footer !== null && (
          // The keys are for who has them: a finger's screen has none.
          <div className={footer === undefined ? 'pointer-coarse:hidden' : ''}>
            <span aria-hidden className={`mx-4 block h-px ${LINE}`} />
            {footer ?? (
              // (A hint there is no room for is on a line of its own, out of sight: whole or not at all.)
              <div className={`flex h-10 flex-wrap content-start gap-x-4 overflow-clip px-[22px] text-xs whitespace-nowrap ${QUIET_ON_GLASS}`}>
                <Hint keys={['up', 'down']}>{move}</Hint>
                <Hint keys={['enter']}>{run}</Hint>
                {pages.length > 0 && <Hint keys={['backspace']}>{back}</Hint>}
                {onDone && (
                  <span className="ms-auto">
                    <Hint keys={['esc']}>{close}</Hint>
                  </span>
                )}
              </div>
            )}
          </div>
        )}
      </Command>
    </div>
  )
}

/** Its corners: the rows' and the room around them. Yours take their place. */
const corners = (className: string) => (/(^|\s)!?rounded-/.test(className) ? '' : 'rounded-3xl')
const PANE = { surface: 'liquid', tint: PANE_GLASS.tint, blur: PANE_GLASS.blur } as const

/** The palette standing in the page: in a panel of its own, on a start page. */
export function GlassCommand({ className = '', ...palette }: GlassCommandProps) {
  const optics = usePaneGlass()
  const width = `${across(className)} ${/(^|\s)!?(max-)?w-/.test(className) ? noWider(className) : 'max-w-xl'}`
  return (
    <GlassCard {...PANE} optics={optics} className={`group/glass [:where(&)]:relative min-w-0 text-[15px] ${corners(className)} ${width} ${className}`}>
      <Inside {...palette} />
    </GlassCard>
  )
}

/**
 * How the pane comes: it falls 32 px into its place on Dialog's spring (omega 16, zeta 0.6), a little
 * past it, then settled, while it fades up; and it goes as a dialog does, in 150 ms.
 */
const FALL =
  '[transition:opacity_.2s_ease-out,translate_.6s_linear(0,0.094,0.303,0.54,0.752,0.914,1.02,1.076,1.094,1.089,1.07,1.048,1.027,1.011,1,0.993,0.991,0.991,0.993,0.995,1)] data-[starting-style]:-translate-y-8 data-[starting-style]:opacity-0 data-[ending-style]:scale-[0.97] data-[ending-style]:opacity-0 data-[ending-style]:[transition:opacity_.15s_cubic-bezier(0.23,1,0.32,1),scale_.15s_cubic-bezier(0.23,1,0.32,1)] motion-reduce:translate-none! motion-reduce:scale-100!'

/** In the pane while it is open: its glass goes with it as it falls, and the keys that opened it close it. (And its shadow, Dialog's: the pane stands off the page.) */
function Falling({ shortcut, onClose }: { shortcut: string | null; onClose: () => void }) {
  const ref = useRef<HTMLSpanElement>(null)
  useLayoutEffect(() => {
    if (ref.current?.parentElement) followGlass(ref.current.parentElement)
  }, [])
  useShortcut(shortcut, onClose, { layer: ref })
  return <span ref={ref} aria-hidden className={PANE_SHADOW} />
}

/** The palette over the page, under `shortcut`. It closes once the command that was run is done. */
export function GlassCommandDialog({ children, shortcut = 'mod+k', open: given, defaultOpen = false, onOpenChange, dim = PANE_GLASS.dim, className = '', onAction, ...palette }: GlassCommandDialogProps) {
  const { items = NONE, label = 'Commands', defaultPages = NONE } = palette
  const [shown, setShown] = useValue(given, defaultOpen, onOpenChange)
  // Each time it opens it begins afresh, on the page it is opened on. (Shut, it is on the first one again: `open` may come from you next time.)
  const [visit, setVisit] = useState({ at: 0, pages: defaultPages })
  const change = (next: boolean, pages = defaultPages) => {
    setVisit({ at: visit.at + Number(next), pages })
    setShown(next)
  }
  useShortcut(shortcut, () => change(true))

  // While it is closed the commands' own keys are bound here: one that has a page opens the palette on it. (Open, they are UI SDK's.)
  const byKey = (item: GlassCommandItem) => {
    if (item.items || item.loadItems) change(true, [...(find(items, item.value)?.path ?? NONE), item.value])
    else perform(item, onAction)?.catch(() => {})
  }
  const latest = useRef(byKey)
  useLayoutEffect(() => {
    latest.current = byKey
  })
  useEffect(() => {
    const offs = withShortcut(items).map((item) => shortcuts.register(item.shortcut ?? '', () => latest.current(item)))
    return () => offs.forEach((off) => off())
  }, [items])

  const open = useOpenAlong(shown, () => change(false))
  const optics = usePaneGlass()
  const opener = useOpener()
  const width = ownWidth(className) ? across(className) : 'w-[min(36rem,calc(100%-2rem))]'
  return (
    <Dialog open={open} onOpenChange={heedless((next: boolean) => change(next))}>
      {children}
      {dim > 0 && (
        <DialogBackdrop
          {...KEEPS_FOCUS}
          // The glass pictures the page as it is, not its dim.
          data-glass-skip=""
          className="fixed inset-0 m-0 size-auto border-0 bg-black/(--glass-dialog-dim) p-0 transition-opacity duration-200 ease-out data-[ending-style]:opacity-0 data-[ending-style]:duration-150 data-[starting-style]:opacity-0"
          style={{ '--glass-dialog-dim': `${Math.min(1, dim) * 100}%` } as CSSProperties}
        />
      )}
      <DialogContent
        data-glass-skip=""
        aria-label={label}
        initialFocus="[role=combobox]"
        finalFocus={opener.finalFocus}
        onFocus={opener.seen}
        onClickCapture={heedlessClick}
        render={
          <GlassCard
            {...PANE}
            optics={optics}
            slack={{ y: 48 }}
            // A third of the way down lies the line under the field; on a phone, whose keyboard takes the lower half, it stands at the top.
            className={`group/glass fixed inset-0 mx-auto mt-4 mb-auto h-fit max-h-none sm:mt-[max(1rem,calc(33dvh-3.5rem))] ${corners(className)} ${width} ${noWider(className, 'max-w-[calc(100%-2rem)]')} overflow-visible! p-0 text-[15px] outline-none ${FALL} ${className}`}
          />
        }
      >
        <Falling shortcut={shortcut} onClose={() => change(false)} />
        <Inside key={visit.at} {...palette} defaultPages={visit.pages} onAction={onAction} onDone={() => change(false)} />
      </DialogContent>
    </Dialog>
  )
}

export default GlassCommand

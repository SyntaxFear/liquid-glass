'use client'

// GlassJsonViewer — data to look through: the answer of a server, a log entry, a settings file.
//
//   | response.json                      (⧉) |      its name, and a button for all of it
//   | ⌕ Search                       2 found |      `search`: only what matches, and the way to it
//   | ⌄ user  4 keys                         |      a press opens and shuts
//   | │   id: 4120                           |
//   | │   name: "Ana Beridze"            (⧉) |      each row copies its own
//   | │ › roles  3 items                     |
//   |   active: true                         |
//
//   <GlassJsonViewer title="response.json" data={response} />
//   <GlassJsonViewer aria-label="Event" data={event} search="Search" defaultExpanded={2} className="h-80" />
//
// `data` is a value, not a text: parse yours first. It may hold what JSON does not know: a Date, a Map, a Set, a
// bigint, `undefined`, or itself again, which is said and not followed. An array of a hundred thousand is no
// slower than one of ten: only the rows that are seen are in the page (GlassVirtualList).
//
// A row is known by the way to it as a JSON Pointer, `/user/roles/0`: that is what `expanded` lists.
// A text that is very long is cut, and a press shows all of it. The arrow keys go through it as through any tree;
// Ctrl or ⌘ and C copies the row one is on.
//
// It lies on one GlassPanel; `variant="bare"` is for a card or a panel of yours. The colours are GlassCodeBlock's.
// Like code it runs from left to right on every page. Needs @ui-sdk/core and @ui-sdk/react. Under reduced
// motion it opens at once. Without WebGL2 the pane is a frosted one.
// COPY VERBATIM. MIT, see LICENSE.

import { matchRanges } from '@ui-sdk/react/text-match'
import { useDeferredValue, useId, useImperativeHandle, useLayoutEffect, useMemo, useRef, useState, type HTMLAttributes, type KeyboardEvent, type MouseEvent, type ReactNode, type Ref, type RefObject } from 'react'

import { KIND } from './glass-code-block'
import { GlassCopyButton } from './glass-copy-button'
import { GlassEmptyState } from './glass-empty-state'
import { followGlass } from './glass-layer'
import { matched } from './glass-matched'
import { GlassPanel } from './glass-panel'
import { boardHeight, FOCUS_INSIDE, Glyph, heightOf, INK, noContent, ownHeight, placed, QUIET, ROW_CORNERS, SLIDE, slideHeight, still, TURNS } from './glass-parts'
import { createVirtualListController, GlassVirtualList } from './glass-virtual-list'

export type GlassJsonViewerProps = {
  /** What is shown: any value. */
  data: unknown
  /** Over it: a file's name, an address. */
  title?: ReactNode
  /** The rows that are open, as JSON Pointers (`/user/roles`), when they are yours to keep. */
  expanded?: string[]
  /** What is open at first: so many levels, or the rows by name. `Infinity`: everything. Default 1. */
  defaultExpanded?: number | string[]
  /** Runs with the rows that are open. */
  onExpandedChange?: (expanded: string[]) => void
  /** A field over the rows that finds a name or a value: this is its placeholder and its name. */
  search?: string
  /** A button that copies all of it, beside the title or the search, and one at the end of the row the pointer is on. Default true. */
  copy?: boolean
  /** Rows of 28, 32 or 40 px, letters of 12, 13 or 14. Default `md`. */
  size?: 'sm' | 'md' | 'lg'
  /** `panel` (default): on a pane of its own. `bare`: with nothing under it. */
  variant?: 'panel' | 'bare'
  /** What stands beside a row that holds others. Default `3 items` for a list, `4 keys` for an object. */
  countLabel?: (count: number, kind: 'array' | 'object') => string
  /** Beside the search, how many rows match. Default `2 found`. */
  foundLabel?: (count: number) => string
  /** Shown when nothing matches. Default `No results`. */
  noMatchLabel?: ReactNode
  /** What stands for a value that holds itself. Default `Circular`. */
  circularLabel?: string
  /** What the button for all of it is called. Default `Copy all`. */
  copyLabel?: string
  /** What the button of a row is called. Default `Copy`. */
  copyRowLabel?: string
  /** On the pane: its size (`h-80` in place of up to 24rem), its corners. */
  className?: string
  ref?: Ref<HTMLDivElement>
} & Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'className' | 'title'>

// ── What a value is ─────────────────────────────────────────────────────────

/** What a value holds, or null where it is one thing by itself. Names are its keys, or its places. */
function entriesOf(value: unknown): { kind: 'array' | 'object'; entries: [name: string, value: unknown][] } | null {
  if (typeof value !== 'object' || value === null || value instanceof Date || value instanceof RegExp || value instanceof Error) return null
  if (Array.isArray(value) || value instanceof Set || (ArrayBuffer.isView(value) && !(value instanceof DataView))) return { kind: 'array', entries: Array.from(value as Iterable<unknown>, (one, i) => [String(i), one]) }
  if (value instanceof Map) return { kind: 'object', entries: Array.from(value, ([name, one]) => [typeof name === 'object' ? textOf(name, 0) : String(name), one]) }
  return {
    kind: 'object',
    entries: Object.keys(value).map((name) => {
      try {
        return [name, (value as Record<string, unknown>)[name]]
      } catch (error) {
        return [name, error]
      }
    }),
  }
}

/** A value as it is written by itself: a text in its quotes. */
function wordOf(value: unknown): { text: string; kind?: keyof typeof KIND } {
  if (typeof value === 'string') return { text: JSON.stringify(value), kind: 'string' }
  if (typeof value === 'number') return { text: Object.is(value, -0) ? '-0' : String(value), kind: 'number' }
  if (typeof value === 'bigint') return { text: `${value}n`, kind: 'number' }
  if (value instanceof Date) return { text: Number.isNaN(value.getTime()) ? 'Invalid Date' : value.toISOString(), kind: 'title' }
  if (value === null || value === undefined || typeof value === 'boolean') return { text: String(value), kind: 'number' }
  if (typeof value === 'function') return { text: `${value.name || ''}()`, kind: 'title' }
  try {
    return { text: String(value), kind: 'title' }
  } catch {
    return { text: '{}' }
  }
}

/** A value as the text that is copied: a string as it is, all else as JSON. What JSON does not know is written as it is shown. */
function textOf(value: unknown, space = 2) {
  if (typeof value === 'string') return value
  const plain = (one: unknown, over: unknown[]): unknown => {
    if (one === null || typeof one === 'string' || typeof one === 'boolean' || (typeof one === 'number' && Number.isFinite(one))) return one
    // (As JSON itself does it: left out of an object, `null` in a list.)
    if (one === undefined || typeof one === 'function' || typeof one === 'symbol') return undefined
    if (one instanceof Date) return Number.isNaN(one.getTime()) ? null : one.toISOString()
    const its = entriesOf(one)
    if (!its) return typeof one === 'number' ? null : typeof one === 'bigint' ? String(one) : wordOf(one).text
    if (over.includes(one)) return '[Circular]'
    const way = [...over, one]
    return its.kind === 'array' ? its.entries.map(([, inner]) => plain(inner, way) ?? null) : Object.fromEntries(its.entries.map(([name, inner]) => [name, plain(inner, way)]))
  }
  try {
    return JSON.stringify(plain(value, []), null, space) ?? wordOf(value).text
  } catch {
    return wordOf(value).text
  }
}

// ── The rows ────────────────────────────────────────────────────────────────

type Row = {
  /** The way to it, as a JSON Pointer. */
  path: string
  name: string | null
  /** Its name is a place in a list. */
  place: boolean
  value: unknown
  level: number
  /** Its place among those beside it, from 1, and how many there are. */
  at: number
  among: number
  /** What it holds: null where there is nothing to open. */
  holds: { kind: 'array' | 'object'; count: number } | null
  /** It holds itself. */
  circular: boolean
  open: boolean
}

/** A text past this many letters is cut there until it is pressed. */
const LONG = 240
const isLong = (value: unknown): value is string => typeof value === 'string' && value.length > LONG
const pointer = (path: string, name: string) => `${path}/${name.replaceAll('~', '~0').replaceAll('/', '~1')}`

type Found = { rows: Set<string>; ways: Set<string> }

/** The rows that match, and those on the way to them. */
function find(data: unknown, query: string): Found {
  const at = (text: string) => matchRanges(text, query, 'contains')[0]
  const found: Found = { rows: new Set(), ways: new Set() }
  const look = (value: unknown, path: string, name: string | null, over: unknown[]): boolean => {
    const its = over.includes(value) ? null : entriesOf(value)
    const hit = (name !== null && !!at(name)) || (!its && !!at(typeof value === 'string' ? value : wordOf(value).text))
    if (hit) found.rows.add(path)
    // (A long text is opened where what matches stands past its cut.)
    if (isLong(value) && (at(value)?.end ?? 0) >= LONG) found.ways.add(path)
    let inside = false
    const way = its?.entries.length ? [...over, value] : over
    const map = value instanceof Map
    its?.entries.forEach(([key, one], i) => {
      if (look(one, pointer(path, map ? String(i) : key), its.kind === 'array' ? null : key, way)) inside = true
    })
    if (inside) found.ways.add(path)
    return hit || inside
  }
  look(data, '', null, [])
  return found
}

/** The rows as they stand, one under the other. `found`: only those, and the way to them. */
function rowsOf(data: unknown, isOpen: (path: string, level: number, long?: boolean) => boolean, found: Found | null) {
  const rows: Row[] = []
  const put = (value: unknown, path: string, level: number, over: unknown[]) => {
    const its = entriesOf(value)!
    const way = [...over, value]
    const map = value instanceof Map
    let entries = its.entries.map(([name, one], i) => ({ name, one, path: pointer(path, map ? String(i) : name) }))
    if (found?.ways.has(path)) entries = entries.filter((entry) => found.rows.has(entry.path) || found.ways.has(entry.path))
    entries.forEach(({ name, one, path: to }, i) => {
      const circular = way.includes(one)
      const holds = circular ? null : entriesOf(one)
      const count = holds?.entries.length ?? 0
      const open = (count > 0 || isLong(one)) && isOpen(to, level, isLong(one))
      rows.push({ path: to, name, place: its.kind === 'array', value: one, level, at: i + 1, among: entries.length, holds: holds && { kind: holds.kind, count }, circular, open })
      if (open && count) put(one, to, level + 1, way)
    })
  }
  const its = entriesOf(data)
  if (its?.entries.length) put(data, '', 1, [])
  // (One value by itself, or an empty one: a row without a name.)
  else rows.push({ path: '', name: null, place: false, value: data, level: 1, at: 1, among: 1, holds: its && { kind: its.kind, count: 0 }, circular: false, open: isLong(data) && isOpen('', 1, true) })
  return rows
}
/** Whether a press on it opens something. */
const opens = (row: Row) => !!row.holds?.count || isLong(row.value)

/** How far in each level stands (px): Tree Table's. Past the middle of the pane they stand in one line. */
const STEP = 20
const inward = (level: number) => `min(${(level - 1) * STEP}px, 50%)`

/** (`word`: what brings one line of text to the middle of its row.) */
const SIZE = {
  sm: { row: 28, text: 'text-xs leading-5', word: 'py-1', mark: 'h-5', head: 'text-xs' },
  md: { row: 32, text: 'text-[13px] leading-5', word: 'py-1.5', mark: 'h-5', head: 'text-[13px]' },
  lg: { row: 40, text: 'text-sm leading-6', word: 'py-2', mark: 'h-6', head: 'text-sm' },
}

/** What stands in a row. One that was gone to from far away takes the focus as it comes into the page. */
function Line({ goal, path, children }: { goal: RefObject<string | null>; path: string; children: ReactNode }) {
  const mark = useRef<HTMLSpanElement>(null)
  useLayoutEffect(() => {
    if (goal.current !== path) return
    goal.current = null
    mark.current?.closest<HTMLElement>('[data-json-path]')?.focus({ preventScroll: true })
  }, [goal, path])
  return (
    <>
      <span ref={mark} hidden />
      {children}
    </>
  )
}

/** At most this many rows slide as one opens. */
const MOST = 60

export function GlassJsonViewer({
  data,
  title,
  expanded,
  defaultExpanded = 1,
  onExpandedChange,
  search,
  copy = true,
  size = 'md',
  variant = 'panel',
  countLabel = (count, kind) => `${count} ${kind === 'array' ? (count === 1 ? 'item' : 'items') : count === 1 ? 'key' : 'keys'}`,
  foundLabel = (count) => `${count} found`,
  noMatchLabel = 'No results',
  circularLabel = 'Circular',
  copyLabel = 'Copy all',
  copyRowLabel = 'Copy',
  className = '',
  'aria-label': label,
  'aria-labelledby': labelledBy,
  ref,
  ...rest
}: GlassJsonViewerProps) {
  const id = useId()
  const s = SIZE[size]
  const root = useRef<HTMLDivElement>(null)
  const list = useRef<HTMLUListElement>(null)
  const [controller] = useState(createVirtualListController)
  useImperativeHandle(ref, () => root.current as HTMLDivElement, [])

  // ── What is open ──
  // (So many levels, with long texts cut, and those that were turned the other way since: data that comes later opens as deep.)
  const [turned, setTurned] = useState<ReadonlySet<string>>(() => new Set(typeof defaultExpanded === 'number' ? [] : defaultExpanded))
  const [depth] = useState(() => (typeof defaultExpanded === 'number' ? defaultExpanded : 0))
  const yours = useMemo(() => expanded && new Set(expanded), [expanded])
  const [query, setQuery] = useState('')
  const wanted = useDeferredValue(query.trim())
  const found = useMemo(() => (wanted ? find(data, wanted) : null), [data, wanted])
  // (While something is searched the way to it is open. What is shut then is so until other words are typed.)
  const [shut, setShut] = useState<{ query: string; paths: ReadonlySet<string> }>({ query: '', paths: new Set() })
  const rows = useMemo(() => {
    const own = (path: string, level: number, long = false) => (yours ? yours.has(path) : (level <= depth && !long) !== turned.has(path))
    const folded = shut.query === wanted ? shut.paths : null
    if (found) return found.rows.size ? rowsOf(data, (path, level) => (found.ways.has(path) || own(path, level, true)) !== !!folded?.has(path), found) : []
    return rowsOf(data, own, null)
  }, [data, yours, depth, turned, found, shut, wanted])

  /** The last answer asked of you, which may be on its way. */
  const asked = useRef<{ at: number; all?: ReadonlySet<string> }>({ at: -Infinity })
  const before = useRef<{ tops: Map<string, number>; tall?: number; path: string } | null>(null)
  const turn = (turns: Row[], to: boolean) => {
    const them = turns.filter((row) => opens(row) && row.open !== to).map((row) => row.path)
    if (!them.length) return
    const drawn = [...(list.current?.children ?? [])] as HTMLElement[]
    before.current = { tops: new Map(drawn.map((el) => [el.dataset.jsonPath!, el.getBoundingClientRect().top])), tall: heightOf(root.current), path: them[0] }
    if (found) {
      const paths = new Set(shut.query === wanted ? shut.paths : [])
      for (const path of them) paths.delete(path) || paths.add(path)
      return setShut({ query: wanted, paths })
    }
    if (!yours) {
      const next = new Set(turned)
      for (const path of them) next.delete(path) || next.add(path)
      setTurned(next)
    }
    const now = new Set((yours && performance.now() - asked.current.at < 300 && asked.current.all) || yours || rows.filter((row) => row.open).map((row) => row.path))
    for (const path of them) now[to ? 'add' : 'delete'](path)
    asked.current = { at: performance.now(), all: now }
    onExpandedChange?.([...now])
  }

  // ── The rows slide to their new places, as in the kit's other trees ──
  useLayoutEffect(() => {
    const was = before.current
    before.current = null
    if (!was || !list.current || !root.current || still()) return
    if (slideHeight(root.current, was.tall)) followGlass(document.body)
    const box = root.current.getBoundingClientRect()
    let left = MOST
    for (const el of [...list.current.children] as HTMLElement[]) {
      const { top, bottom } = el.getBoundingClientRect()
      if (bottom < box.top || top > Math.max(box.bottom, box.top + (was.tall ?? 0)) || !left--) continue
      const from = was.tops.get(el.dataset.jsonPath!)
      if (from === undefined) el.animate({ opacity: [0, 1] }, { duration: 150, easing: 'ease-out' })
      else if (Math.abs(from - top) > 0.5) el.animate({ transform: [`translateY(${from - top}px)`, 'none'] }, SLIDE)
    }
  }, [rows])

  // ── The keys ──
  const [current, setCurrent] = useState<string | null>(null)
  const place = Math.max(0, rows.findIndex((row) => row.path === current))
  const goal = useRef<string | null>(null)
  const elementOf = (path: string) => ([...(list.current?.children ?? [])] as HTMLElement[]).find((el) => el.dataset.jsonPath === path)
  const goTo = (index: number) => {
    const row = rows[index]
    if (!row) return
    controller.scrollTo(index)
    const el = elementOf(row.path)
    // (Far away it is not in the page yet: it takes the focus as it comes.)
    if (el) el.focus({ preventScroll: true })
    else goal.current = row.path
  }
  const typed = useRef({ text: '', at: 0 })
  const keys = (event: KeyboardEvent<HTMLUListElement>) => {
    const on = event.target as HTMLElement
    // (A press on a row's own button leaves the focus there: the keys go on from its row, but for those that press it.)
    const el = on.matches('[data-json-path]') ? on : event.key === ' ' || event.key === 'Enter' ? null : on.closest<HTMLElement>('[data-json-path]')
    if (!el || event.defaultPrevented) return
    const i = rows.findIndex((row) => row.path === el.dataset.jsonPath)
    const row = rows[i]
    if (!row || event.altKey) return
    const { key } = event
    if (event.ctrlKey || event.metaKey) {
      // (Words that are marked are copied as ever.)
      if (key.toLowerCase() !== 'c' || event.shiftKey || !copy || !getSelection()?.isCollapsed) return
      event.preventDefault()
      return el.querySelector<HTMLElement>('[data-json-copy]')?.click()
    }
    let to = -1
    if (key === 'ArrowDown') to = Math.min(i + 1, rows.length - 1)
    else if (key === 'ArrowUp') to = Math.max(i - 1, 0)
    else if (key === 'Home') to = 0
    else if (key === 'End') to = rows.length - 1
    else if (key === 'PageDown') to = Math.min(i + 10, rows.length - 1)
    else if (key === 'PageUp') to = Math.max(i - 10, 0)
    else if (key === 'ArrowRight') {
      if (row.open && row.holds?.count) to = i + 1
      else turn([row], true)
    } else if (key === 'ArrowLeft') {
      if (row.open) turn([row], false)
      else for (to = i; to >= 0 && rows[to].level >= row.level; ) to--
    } else if ((key === 'Enter' || key === ' ') && !(key === ' ' && typed.current.text && performance.now() - typed.current.at < 500)) {
      if (!event.repeat) turn([row], !row.open)
    } else if (key === '*') {
      // (All that stand beside it: the way of every tree.)
      const parent = row.path.slice(0, row.path.lastIndexOf('/') + 1)
      turn(
        rows.filter((one) => one.level === row.level && one.path.startsWith(parent)),
        true,
      )
    } else if (key.length === 1 && !event.nativeEvent.isComposing) {
      const now = performance.now()
      const text = (now - typed.current.at < 500 ? typed.current.text : '') + key.toLocaleLowerCase()
      typed.current = { text, at: now }
      const same = [...text].every((letter) => letter === text[0])
      const begins = same ? text[0] : text
      const from = same ? i + 1 : i
      const next = [...rows.slice(from), ...rows.slice(0, from)].find((one) => one.name?.toLocaleLowerCase().startsWith(begins))
      if (next) to = rows.indexOf(next)
    } else return
    event.preventDefault()
    if (to >= 0) goTo(to)
  }

  const press = (row: Row, event: MouseEvent) => {
    // (Words that were just marked with the pointer are to be copied, not to open anything; and a button has its own work.)
    if ((event.target as Element).closest('button') || (event.detail === 1 && !getSelection()?.isCollapsed)) return
    turn([row], !row.open)
  }

  const content = (row: Row, i: number) => {
    const { name, value, holds, open } = row
    const word = holds || row.circular ? null : wordOf(value)
    const long = isLong(value)
    const text = word && (long && !open ? `${word.text.slice(0, LONG)}…` : word.text)
    // (Of a name and its value, the one that does not match steps back.)
    const has = (one?: string | null) => !!wanted && !!one && matchRanges(one, wanted, 'contains').length > 0
    const [named, valued] = [!row.place && has(name), has(text)]
    return (
      <div className={`relative flex min-w-0 items-start gap-1 ps-2 ${copy ? 'pe-9' : 'pe-3'} ${s.word}`} style={{ marginInlineStart: inward(row.level) }}>
        <span aria-hidden className={`grid w-4 shrink-0 place-items-center ${s.mark}`}>
          {opens(row) && <Glyph name="chevron-right" className={`opacity-60 rtl:scale-x-100! ${TURNS} ${open ? 'rotate-90' : ''}`} />}
        </span>
        <span id={`${id}-${i}`} className="min-w-0 flex-1 wrap-anywhere whitespace-pre-wrap normal-case">
          {name !== null && (
            <>
              <span className={row.place ? QUIET : `${KIND.name} ${valued && !named ? 'opacity-60' : ''}`}>{matched(name === '' ? '""' : name, row.place ? '' : wanted)}</span>
              <span className={QUIET}>{holds?.count ? '  ' : ': '}</span>
            </>
          )}
          {word ? (
            <span className={`${word.kind ? KIND[word.kind] : ''} ${named && !valued ? 'opacity-60' : ''}`}>{matched(text!, wanted)}</span>
          ) : row.circular ? (
            <span className={QUIET}>{circularLabel}</span>
          ) : (
            <span className={QUIET}>{holds!.count ? countLabel(holds!.count, holds!.kind) : holds!.kind === 'array' ? '[]' : '{}'}</span>
          )}
        </span>
        {copy && (
          <span className={`pointer-events-none absolute end-0.5 flex rounded-full opacity-0 transition-opacity duration-150 group-hover/json:pointer-events-auto group-hover/json:opacity-100 group-focus-within/json:pointer-events-auto group-focus-within/json:opacity-100 ${size === 'lg' ? 'top-1.5' : size === 'md' ? 'top-0.5' : 'top-0'}`}>
            <GlassCopyButton variant="soft" size="sm" iconOnly tabIndex={-1} data-json-copy="" value={() => textOf(value)} label={copyRowLabel} />
          </span>
        )}
      </div>
    )
  }

  const Ground = variant === 'panel' ? GlassPanel : 'div'
  const height = ownHeight(className) || /(^|\s)!?max-h-/.test(className) ? '' : boardHeight(className, 'max-h-96', '[contain-intrinsic-height:24rem]')
  const all = copy && <GlassCopyButton variant="soft" size="sm" iconOnly value={() => textOf(data)} label={copyLabel} className="shrink-0" />
  const named = title !== undefined && title !== null
  return (
    <Ground {...rest} ref={root} className={`not-prose flex min-w-0 flex-col overflow-clip [:where(&)]:text-start ${INK} ${placed(className)} ${noContent(className, '[--glass-own:24rem]')} ${height} ${className}`}>
      {named && (
        <div className="flex min-h-11 shrink-0 items-center gap-3 border-b border-current/15 ps-4 pe-2">
          <span id={`${id}-title`} className={`min-w-0 flex-1 truncate font-medium ${s.head} ${QUIET}`}>
            {title}
          </span>
          {all}
        </div>
      )}
      {search !== undefined && (
        <div className="flex h-11 shrink-0 items-center gap-2.5 border-b border-current/15 ps-4 pe-2">
          <Glyph name="search" className="opacity-60" />
          <input
            aria-label={search}
            placeholder={search}
            value={query}
            onChange={(event) => {
              setQuery(event.target.value)
              // (It is no field of a form around it.)
              event.stopPropagation()
            }}
            onKeyDown={(event) => {
              if (event.nativeEvent.isComposing) return
              if (event.key === 'Escape' && query) {
                event.stopPropagation()
                setQuery('')
              } else if (event.key === 'ArrowDown') goTo(place)
              else if (event.key !== 'Enter') return
              event.preventDefault()
            }}
            autoComplete="off"
            autoCorrect="off"
            spellCheck={false}
            className="h-full min-w-0 flex-1 bg-transparent text-[16px] font-medium outline-none placeholder:font-normal placeholder:text-current/60 sm:text-sm"
          />
          <span role="status" className={`shrink-0 pe-2 text-[13px] tabular-nums ${QUIET}`}>
            {found && foundLabel(found.rows.size)}
          </span>
          {!named && all}
        </div>
      )}
      <GlassVirtualList
        ref={list}
        items={rows}
        itemKey={(row) => row.path}
        estimatedSize={s.row}
        controller={controller}
        variant="bare"
        role="tree"
        aria-label={label ?? (named || labelledBy ? undefined : 'JSON')}
        aria-labelledby={labelledBy ?? (!label && named ? `${id}-title` : undefined)}
        dir="ltr"
        onKeyDown={keys}
        empty={typeof noMatchLabel === 'string' ? <GlassEmptyState size="sm" title={noMatchLabel} className="m-auto" /> : noMatchLabel}
        rowProps={(row, i) => ({
          role: 'treeitem',
          'data-json-path': row.path,
          // (Its name is what it says, without the button in it.)
          'aria-labelledby': `${id}-${i}`,
          'aria-level': row.level,
          'aria-posinset': row.at,
          'aria-setsize': row.among,
          'aria-expanded': opens(row) ? row.open : undefined,
          tabIndex: i === place ? 0 : -1,
          onFocus: () => setCurrent(row.path),
          onMouseDown: (event) => event.detail > 1 && opens(row) && event.preventDefault(),
          onClick: (event) => press(row, event),
          className: `group/json font-mono transition-[background-color] duration-150 hover:bg-current/10 ${ROW_CORNERS} ${FOCUS_INSIDE} ${s.text} ${opens(row) ? 'cursor-pointer' : ''}`,
        })}
        className="max-h-none! min-h-0 flex-1"
      >
        {(row, at) => (
          <Line goal={goal} path={row.path}>
            {/* (Those past the middle would lie on one another: they are not wide there.) */}
            {Array.from({ length: row.level - 1 }, (_, i) => (
              <span key={i} aria-hidden className="absolute inset-y-0 bg-current/10" style={{ left: `calc(${inward(i + 1)} + 16px)`, width: `clamp(0px, 50% - ${i * STEP}px, 1px)` }} />
            ))}
            {content(row, at)}
          </Line>
        )}
      </GlassVirtualList>
    </Ground>
  )
}

export default GlassJsonViewer

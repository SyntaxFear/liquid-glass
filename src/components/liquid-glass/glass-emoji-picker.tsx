'use client'

// GlassEmojiPicker — every emoji, in a pane that swells out of a button: write what you look for, or turn
// the pages.
//
//   ( ☺ )
//   (  ( ⌕ Search emoji            ) ✋ )      the skin tone of every hand and face
//   (  Frequently used                  )
//   (  👍 ❤️ 😂 🎉 🙏 🔥 👀 😍           )      the ones you take most often stand first
//   (  Smileys & people                 )
//   (  😀 😃 😄 😁 😆 😅 🤣 😂           )      only the rows in sight are on the page
//   (  😄 grinning face with …          )      the one pointed at, larger, with its name
//   (  ◷ ☺ 🐾 …                         )      the kinds, which follow the scroll
//
//   <GlassEmojiPicker aria-label="Add an emoji" onEmojiSelect={(emoji) => insert(emoji)} />
//   <GlassEmojiPicker asChild onEmojiSelect={setIcon}><button>{icon}</button></GlassEmojiPicker>
//   <GlassEmojiPanel onEmojiSelect={insert} />
//   <GlassReactionBar value={mine} onValueChange={setMine} />
//
// GlassEmojiPanel is the same pane, always open, in the page. GlassReactionBar is six emoji in one pill of
// glass that swell under the pointer as the icons of a dock do, and a + that opens the picker.
//
// The emoji are the system's own: nothing is drawn or loaded, and one that this system cannot draw is not
// shown. They come with their English names and search words in glass-emoji-data.ts, made from Unicode's own
// tables. What was taken before, and the skin tone, are kept in the browser under `storageKey`.
//
// The focus stays in the search field, and the arrow keys move through the emoji from there. UI SDK owns the
// pane (Popover: its place, its focus, Escape) and the storage; the search, the grid and its keys are here,
// where it has no part of its own. The kit's engine draws the glass. Needs @ui-sdk/core and @ui-sdk/react.
// Without WebGL2 it is a plain frosted panel. COPY VERBATIM. MIT — https://github.com/bilalgursen/liquid-glass

import { createLocalStorage, isComposing } from '@ui-sdk/core'
import { Popover, PopoverContent, PopoverTrigger } from '@ui-sdk/react/popover'
import {
  memo,
  useCallback,
  useId,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type ComponentProps,
  type CSSProperties,
  type HTMLAttributes,
  type KeyboardEvent,
  type PointerEvent,
  type ReactNode,
} from 'react'

import { BUTTON_FALLBACK } from './glass-button'
import { GlassButtonGroup, GlassButtonGroupItem, GlassButtonGroupSeparator, type GlassButtonGroupSize } from './glass-button-group'
import { GlassCard } from './glass-card'
import { GlassEmptyState } from './glass-empty-state'
import { EMOJI_DATA } from './glass-emoji-data'
import type { GlassTempo } from './engine'
import { glide } from './glass-listbox'
import { FIELD_BOX, FIELD_TEXT, FOCUS, Glyph, GROUP_LABEL, noWider, onlyMost, ownHeight, ownWidth, POP, QUIET_ON_GLASS, SPRING, SURFACE_INK, useValue, useOpenAlong, ownsTap, onlyChild } from './glass-parts'
import { GlassPopupAnchor, GlassPopupSurface, SURFACE_CARD, useGlassPopup } from './glass-popup'
import { useRoving } from './glass-roving'
import { GlassSoftButton } from './glass-soft-button'
import type { GlassSurface } from './glass-surface'
import { GlassScrollBar, NO_BARS } from './glass-scroll-bar'

/** 0: as it comes, yellow. 1 to 5: from the lightest skin to the darkest, Unicode's own five. */
export type GlassSkinTone = 0 | 1 | 2 | 3 | 4 | 5

type Group = keyof typeof EMOJI_DATA
type Section = 'frequent' | Group

export type GlassEmojiLabels = Record<Section, string> & {
  /** The button that opens the picker, and the pane. */
  open: string
  /** The search field, and what stands in it while it is empty. */
  search: string
  /** The button that shows the tones, and the tones, from none to the darkest. */
  tone: string
  tones: [string, string, string, string, string, string]
  /** The row of kinds. */
  kinds: string
  /** What stands under the emoji while none is pointed at. */
  hint: string
  /** What stands there while nothing is found. */
  empty: string
  /** How many are found, for a screen reader. */
  found: (count: number) => string
  /** GlassReactionBar, and its last button. */
  react: string
  more: string
}

const LABELS: GlassEmojiLabels = {
  open: 'Choose an emoji',
  search: 'Search emoji',
  tone: 'Skin tone',
  tones: ['Default', 'Light', 'Medium-light', 'Medium', 'Medium-dark', 'Dark'],
  kinds: 'Kinds of emoji',
  frequent: 'Frequently used',
  people: 'Smileys & people',
  nature: 'Animals & nature',
  food: 'Food & drink',
  travel: 'Travel & places',
  activities: 'Activities',
  objects: 'Objects',
  symbols: 'Symbols',
  flags: 'Flags',
  hint: 'Pick an emoji',
  empty: 'No emoji found',
  found: (count) => `${count} emoji found`,
  react: 'React',
  more: 'Another emoji',
}

type Shared = {
  /** Runs with the emoji that was taken, in the chosen skin tone, and its English name. */
  onEmojiSelect?: (emoji: string, details: { name: string }) => void
  /** The skin tone, when it is yours to keep. */
  skinTone?: GlassSkinTone
  /** The skin tone at first. Default 0, or the one kept under `storageKey`. */
  defaultSkinTone?: GlassSkinTone
  /** Runs with the new skin tone. */
  onSkinToneChange?: (skinTone: GlassSkinTone) => void
  /** Where the browser keeps what was taken and the skin tone; pickers with the same one share them. `null`: nowhere. Default `'glass-emoji'`. */
  storageKey?: string | null
  /** What stands first until enough has been taken. Default: sixteen that are used everywhere. */
  frequent?: string[]
  /** Every word it brings itself, for a page in another language. (The names and search words of the emoji are English.) */
  labels?: Partial<GlassEmojiLabels>
}

export type GlassEmojiPanelProps = Shared & {
  /** On the pane: its corners (`rounded-*`), its height (27rem by default) and its place. */
  className?: string
} & Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'className'>

export type GlassEmojiPickerProps = Shared & {
  /** What the button shows. Default a smiling face. With `asChild`: your own button. */
  children?: ReactNode
  /** Put the picker on the single child element (a GlassButtonGroupItem, a button of yours) in place of its own round button. Default false. */
  asChild?: boolean
  /** The button: 32, 40 or 48 px, as GlassButton. Default `md`. */
  size?: 'sm' | 'md' | 'lg'
  /** Close once an emoji is taken. Default true; `false` for writing several. */
  closeOnSelect?: boolean
  /** Whether the pane is open. Pass it to control it. */
  open?: boolean
  /** Whether it starts open. Default false. */
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  /** Which side of the button the pane opens on. Default `bottom`; it takes the other one where there is no room. */
  side?: 'top' | 'bottom'
  /** Where the focus goes as it closes: an element, a selector or a function. Default the button. */
  finalFocus?: ComponentProps<typeof PopoverContent>['finalFocus']
  disabled?: boolean
  /** Which glass the button is made of: `hybrid`, the kit's own `liquid` or the milky `frosted` (see glass-surface.tsx). Default: the nearest GlassSurfaceProvider's, else `hybrid`. */
  surface?: GlassSurface
  /** `quick`: it opens in 250 ms and shuts in 200. Default: the page's tempo (`setGlassTempo`), else `default`. */
  tempo?: GlassTempo
  /** The button's name. Default `labels.open`. */
  'aria-label'?: string
  /** On the button: its corners (`rounded-*`), its size and its place. */
  className?: string
}

export type GlassReactionBarProps = {
  /** The emoji that is chosen, when it is yours to keep. `null`: none. */
  value?: string | null
  /** The emoji that is chosen at first. Default none. */
  defaultValue?: string | null
  /** Runs with the emoji that is chosen now, or `null` when the same one was pressed again. */
  onValueChange?: (value: string | null) => void
  /** The ones it offers. Default 👍 ❤️ 😂 😮 😢 🙏. One from the picker takes the last place. */
  emojis?: string[]
  /** The + at the end, which opens the picker. Default true. */
  more?: boolean
  /** 32, 40 or 48 px tall, as GlassButtonGroup. Default `lg`. */
  size?: GlassButtonGroupSize
  className?: string
} & Pick<Shared, 'storageKey' | 'labels'> &
  Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'className' | 'defaultValue' | 'onChange'>

// ── The emoji ───────────────────────────────────────────────────────────────

type Emoji = { emoji: string; name: string; words: string[]; tones: boolean; since: string; group: Group }

const plain = (text: string) => text.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '')
const wordsOf = (text: string) => plain(text).split(/[^\p{L}\p{N}+#*]+/u).filter(Boolean)

/** The man and the woman of a person (a line marked `+`): the adult in front, or the sign after. */
const family = (emoji: string, name: string) =>
  ([['👨', '\u2642', 'man', 'men'], ['👩', '\u2640', 'woman', 'women']] as const).map(([adult, sign, one, many]) => [
    emoji.startsWith('🧑\u200d') ? emoji.replace('🧑', adult) : `${emoji}\u200d${sign}\ufe0f`,
    name.startsWith('people ') ? name.replace('people', many) : `${one} ${name.replace(/^person /, '')}`,
  ])

let known: { all: Emoji[]; by: Map<string, Emoji> } | undefined
/** The data, read once, the first time any of it is shown. */
function emojis() {
  if (known) return known
  const all: Emoji[] = []
  for (const group of Object.keys(EMOJI_DATA) as Group[]) {
    for (const line of EMOJI_DATA[group].split('\n')) {
      const [, emoji, tones, pair, since = '', name, more = ''] = /^(\S+?)(\*?)(\+?)(?:~([\d.]+))? ([^;]+);?(.*)$/.exec(line) as RegExpExecArray
      // (A flag is found by its country's two letters, too.)
      const letters = group === 'flags' ? ['flag', [...emoji].map((c) => String.fromCharCode((c.codePointAt(0) as number) - 0x1f1e6 + 97)).join('')] : []
      for (const [own, called] of [[emoji, name], ...(pair ? family(emoji, name) : [])]) all.push({ emoji: own, name: called, words: [...wordsOf(called), ...letters, ...more.split(' ')], tones: !!tones, since, group })
    }
  }
  known = { all, by: new Map(all.map((one) => [one.emoji, one])) }
  return known
}
const nameOf = (emoji: string) => emojis().by.get(emoji)?.name ?? emojis().by.get(emoji.replace(/[\u{1f3fb}-\u{1f3ff}]/gu, ''))?.name ?? emoji

/** An emoji in a skin tone: after every hand and every person in it (not the handshake between two of them). */
const toned = (emoji: string, tone: number) => (tone ? emoji.replace(/(\p{Emoji_Modifier_Base})\ufe0f?/gu, (all, one) => (one === '🤝' && emoji.includes('\u200d') ? all : one + String.fromCodePoint(0x1f3fa + tone))) : emoji)
const shown = (one: Emoji, tone: number) => (one.tones ? toned(one.emoji, tone) : one.emoji)

const FONT = '"Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif'

let drawn: Set<string> | undefined
/** Which of the newer ones this system draws: it either has all of one Unicode version or none. (Windows draws no flags, only their letters.) */
function news() {
  if (drawn) return drawn
  drawn = new Set()
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 32
  const context = canvas.getContext('2d', { willReadFrequently: true })
  if (!context) return drawn
  context.font = `24px ${FONT}`
  context.textBaseline = 'top'
  const width = context.measureText('😀').width
  // (One it does not know is two side by side, or a box with no colour.)
  const draws = (emoji: string) => {
    if (context.measureText(emoji).width > width * 1.3) return false
    context.clearRect(0, 0, 32, 32)
    context.fillText(emoji, 0, 0)
    const { data } = context.getImageData(0, 0, 32, 32)
    for (let i = 0; i < data.length; i += 4) if (data[i + 3] && Math.abs(data[i] - data[i + 1]) + Math.abs(data[i + 1] - data[i + 2]) > 24) return true
    return false
  }
  const { all } = emojis()
  for (const since of new Set(all.map((one) => one.since))) if (!since || draws((all.find((one) => one.since === since) as Emoji).emoji)) drawn.add(since)
  if (draws('🇬🇪')) drawn.add('flags')
  return drawn
}
const never = () => () => {}
let mine: Emoji[] | undefined
const drawable = () => (mine ??= emojis().all.filter((one) => news().has(one.since) && (one.group !== 'flags' || news().has('flags'))))

/** The ones a few words are said by, the best first: every word has to begin a word of the name, or one of its search words. */
function find(all: Emoji[], query: string) {
  const exact = all.filter((one) => query.includes(one.emoji))
  if (exact.length) return exact
  const asked = wordsOf(query)
  if (!asked.length) return []
  const found: { one: Emoji; rank: number }[] = []
  for (const one of all) {
    const names = wordsOf(one.name).length
    let rank = 0
    for (const word of asked) {
      let best = Infinity
      one.words.forEach((own, i) => {
        if (own.startsWith(word)) best = Math.min(best, (own === word ? 0 : 2) + (i >= names ? 1 : i ? 0.5 : 0))
      })
      rank += best
    }
    // (Of two that fit as well, the one everybody uses, then the one that is called little else: `heart` is the red one.)
    if (rank < Infinity) found.push({ one, rank: rank + names / 50 - (USUAL.includes(one.emoji) ? 1 : 0) })
  }
  return found.sort((a, b) => a.rank - b.rank).map(({ one }) => one)
}

// ── What is remembered ──────────────────────────────────────────────────────

const KEY = 'glass-emoji'
const USUAL = ['👍', '❤️', '😂', '🎉', '🙏', '🔥', '👀', '😍', '✅', '😭', '👏', '🤔', '💯', '🚀', '😅', '👋']
/** How many are remembered, and how many of them stand first (two rows). */
const REMEMBERED = 48
const FIRST = 16

type Kept = { tone?: number; used?: Record<string, [times: number, last: number]> }
function recall(key: string | null): Kept {
  try {
    const kept: unknown = key ? JSON.parse(createLocalStorage(key).get() ?? '{}') : {}
    return kept && typeof kept === 'object' ? (kept as Kept) : {}
  } catch {
    return {}
  }
}
const ranked = ({ used }: Kept) => Object.entries(used && typeof used === 'object' ? used : {}).filter(([, use]) => Array.isArray(use)).sort(([, a], [, b]) => b[0] - a[0] || b[1] - a[1])
const remember = (key: string | null, change: (kept: Kept) => Kept) => {
  if (key) createLocalStorage(key).set(JSON.stringify(change(recall(key))))
}
function taken(key: string | null, emoji: string) {
  remember(key, (kept) => ({ ...kept, used: Object.fromEntries(ranked({ used: { ...kept.used, [emoji]: [(kept.used?.[emoji]?.[0] ?? 0) + 1, Date.now()] } }).slice(0, REMEMBERED)) }))
}

// ── The board ───────────────────────────────────────────────────────────────

const ACROSS = 8
const CELL = 36
const HEAD = 32
/** Seven rows, before it is known how tall it is. */
const TALL = 7 * CELL
/** Rows over and under the ones in sight, so that a quick turn of the wheel meets no gap. */
const SPARE = 4

type Row = { top: number; tall: number; head?: Section; list: Emoji[] }

/** Where every row stands. (Not one of them needs to be on the page for that: they have two heights.) */
function rowsOf(sections: { id: Section | null; list: Emoji[] }[]) {
  const rows: Row[] = []
  const starts: { id: Section; top: number }[] = []
  let top = 0
  for (const { id, list } of sections) {
    if (id) {
      starts.push({ id, top })
      rows.push({ top, tall: HEAD, head: id, list: [] })
      top += HEAD
    }
    for (let i = 0; i < list.length; i += ACROSS) {
      rows.push({ top, tall: CELL, list: list.slice(i, i + ACROSS) })
      top += CELL
    }
  }
  return { rows, starts, tall: top }
}

/** The one that is pointed at, by the pointer, the keys, or as the best thing found. */
type Active = { row: number; at: number; by: 'pointer' | 'key' | 'search' }

const Line = memo(function Line({ id, index, row, tone, at, title }: { id: string; index: number; row: Row; tone: number; at: number; title?: string }) {
  return (
    <div role="row" aria-rowindex={index + 1} className="absolute start-0 flex w-72" style={{ top: row.top, height: row.tall, fontFamily: row.head ? undefined : FONT }}>
      {title !== undefined ? (
        <div role="rowheader" aria-colspan={ACROSS} className={`${GROUP_LABEL} px-1.5!`}>
          {title}
        </div>
      ) : (
        row.list.map((one, i) => (
          <div
            key={one.emoji}
            role="gridcell"
            id={`${id}-${index}-${i}`}
            aria-label={one.name}
            aria-selected={i === at}
            data-glass-highlight={i === at ? '' : undefined}
            data-glass-pick=""
            data-cell={`${index} ${i}`}
            className="grid size-9 cursor-pointer place-items-center rounded-[14px] select-none aria-selected:bg-current/10 [&>span]:transition-[scale] [&>span]:duration-150 motion-safe:active:[&>span]:scale-[0.97] motion-safe:aria-selected:not-active:[&>span]:scale-115"
          >
            <span aria-hidden>{shown(one, tone)}</span>
          </div>
        ))
      )}
    </div>
  )
})

// The marks of the kinds, drawn as the kit's Glyphs are.
const KINDS: Record<Group | 'smile', string> = {
  smile: 'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0M8.5 14.5c.8 1.2 2 1.8 3.5 1.8s2.7-.6 3.5-1.8M9 9.7h.01M15 9.7h.01',
  people: 'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0M8.5 14.5c.8 1.2 2 1.8 3.5 1.8s2.7-.6 3.5-1.8M9 9.7h.01M15 9.7h.01',
  nature: 'M5 19C4 10 9 4.5 19.5 4.5 20 15 14.5 20 7.5 17.5M5 20.5c1-4.5 4-8 8.5-10',
  food: 'M12 8c-1.5-1.5-7-2-7 4.5 0 4 2.5 7.5 4.5 7.5 1 0 1.5-.5 2.5-.5s1.5.5 2.5.5c2 0 4.5-3.5 4.5-7.5C19 6 13.5 6.5 12 8M12 8c0-2 .8-3.7 2.5-4.5',
  travel: 'M4 16.5V12l1.8-5a2 2 0 0 1 1.9-1.4h8.6A2 2 0 0 1 18.2 7L20 12v4.5M4 12h16M4 16.5h16M5.5 16.5V19M18.5 16.5V19M7.5 14.3h.01M16.5 14.3h.01',
  activities: 'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0M12 3v18M3 12h18M5.7 5.7c3.5 3.5 3.5 9.1 0 12.6M18.3 5.7c-3.5 3.5-3.5 9.1 0 12.6',
  objects: 'M9 17.5c0-2-3-3.5-3-7.2a6 6 0 0 1 12 0c0 3.7-3 5.2-3 7.2zM9.8 20.8h4.4',
  symbols: 'M12 19.5S4 14.8 4 9.3A4.3 4.3 0 0 1 12 7a4.3 4.3 0 0 1 8 2.3c0 5.5-8 10.2-8 10.2',
  flags: 'M5.5 21V4.5c4-2.5 8 2 13 0v9.5c-5 2-9-2.5-13 0',
}
const Kind = ({ name, className = 'size-4' }: { name: Section | 'smile'; className?: string }) =>
  name === 'frequent' ? (
    <Glyph name="clock" className={className} />
  ) : (
    <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className={`${className} shrink-0`}>
      <path d={KINDS[name]} />
    </svg>
  )

/** The turn each part of the pane arrives in: the ones next to the button first, whichever side of it the pane is on. */
const TURN = ['[--glass-i:0] in-data-[side=top]:[--glass-i:2]', '[--glass-i:1]', '[--glass-i:2] in-data-[side=top]:[--glass-i:0]']

function Board({ onEmojiSelect, skinTone: given, defaultSkinTone, onSkinToneChange, storageKey = KEY, frequent = USUAL, labels: own }: Shared) {
  const labels = { ...LABELS, ...own }
  const id = useId()
  const grid = useRef<HTMLDivElement>(null)
  const tabs = useRef<HTMLDivElement>(null)
  const hand = useRef<HTMLButtonElement>(null)
  const [ownTone, setOwnTone] = useState<GlassSkinTone>(defaultSkinTone ?? 0)
  const tone = given ?? ownTone
  const [toning, setToning] = useState(false)
  const [query, setQuery] = useState('')
  const [active, setActive] = useState<Active | null>(null)
  // The first row in sight, and the kind it belongs to.
  const [at, setAt] = useState({ row: 0, kind: 'frequent' as Section })
  const [view, setView] = useState(TALL)
  const [first, setFirst] = useState(frequent)
  useRoving(tabs, 'button')

  // What was taken before stands first. It is read once: a row that changed its order under the pointer would be a trap.
  useLayoutEffect(() => {
    const kept = recall(storageKey)
    const used = ranked(kept).map(([emoji]) => emoji)
    setFirst([...new Set([...used, ...frequent])])
    if (defaultSkinTone === undefined) setOwnTone(([1, 2, 3, 4, 5] as const).find((one) => one === kept.tone) ?? 0)
  }, [storageKey, frequent.join()])

  // (The server cannot know what the visitor's system draws.)
  const all = useSyncExternalStore(never, drawable, () => emojis().all)
  const searching = query.trim() !== ''
  const { rows, starts, tall } = useMemo(() => {
    if (searching) return rowsOf([{ id: null, list: find(all, query) }])
    const by = new Map(all.map((one) => [one.emoji, one]))
    const groups = (Object.keys(EMOJI_DATA) as Group[]).map((group) => ({ id: group as Section, list: all.filter((one) => one.group === group) }))
    return rowsOf([{ id: 'frequent' as Section, list: first.flatMap((emoji) => by.get(emoji) ?? []).slice(0, FIRST) }, ...groups].filter(({ list }) => list.length))
  }, [all, first, query, searching])
  const count = searching ? rows.reduce((sum, row) => sum + row.list.length, 0) : 0

  const look = useCallback(() => {
    const el = grid.current
    if (!el) return
    let row = 0
    while (row < rows.length - 1 && rows[row + 1].top <= el.scrollTop) row++
    let kind = starts[0]?.id ?? 'frequent'
    // (The kind of what is just under the top: a press on a tab stands exactly on the line between two. At the very end it is the last.)
    for (const start of starts) if (start.top <= el.scrollTop + 1) kind = start.id
    if (starts.length && el.scrollTop > 0 && el.scrollTop + el.clientHeight >= el.scrollHeight - 1) kind = starts[starts.length - 1].id
    setAt((was) => (was.row === row && was.kind === kind ? was : { row, kind }))
  }, [rows, starts])
  useLayoutEffect(() => {
    const el = grid.current
    if (!el) return
    const size = new ResizeObserver(() => {
      if (el.clientHeight) setView(el.clientHeight)
      look()
    })
    size.observe(el)
    return () => size.disconnect()
  }, [look])

  const from = Math.max(0, at.row - SPARE)
  let to = at.row
  while (to < rows.length && rows[to].top < (rows[at.row]?.top ?? 0) + view + CELL * SPARE) to++

  // A press on a kind goes there at once: past a thousand emoji there is nothing to see on the way.
  const goal = useRef<Section | null>(null)
  const go = useCallback(() => {
    const start = starts.find(({ id }) => id === goal.current)
    if (!grid.current || !start) return
    grid.current.scrollTop = start.top
    goal.current = null
    look()
  }, [starts, look])
  // (Out of a search, once the kinds are back.)
  useLayoutEffect(go, [go])

  const search = (next: string) => {
    setQuery(next)
    setToning(false)
    if (grid.current) grid.current.scrollTop = 0
    setAt({ row: 0, kind: 'frequent' })
    setActive(next.trim() ? { row: 0, at: 0, by: 'search' } : null)
  }
  const pointed = active && rows[active.row]?.list[active.at]
  const pick = (one: Emoji) => {
    taken(storageKey, one.emoji)
    onEmojiSelect?.(shown(one, tone), { name: one.name })
  }
  const chooseTone = (next: GlassSkinTone) => {
    setOwnTone(next)
    if (next !== tone) onSkinToneChange?.(next)
    remember(storageKey, (kept) => ({ ...kept, tone: next }))
    setToning(false)
    // (The button comes back in the place of the hands, and has the focus again.)
    queueMicrotask(() => hand.current?.focus())
  }

  /** Another cell by the keys: the next in the row, the one under it, the ends. The grid scrolls just enough to show it. */
  const move = (row: number, at: number) => {
    setActive({ row, at, by: 'key' })
    const el = grid.current
    if (!el) return
    // (With the first row its heading comes into sight, too.)
    const top = rows[row - 1]?.head ? rows[row - 1].top : rows[row].top
    if (top < el.scrollTop) el.scrollTop = top
    else if (rows[row].top + CELL > el.scrollTop + el.clientHeight) el.scrollTop = rows[row].top + CELL - el.clientHeight
    look()
  }
  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (isComposing(event)) return
    if (event.key === 'Escape' && query) {
      // The first Escape empties the field; the pane waits for a second.
      event.preventDefault()
      event.stopPropagation()
      return search('')
    }
    if (event.key === 'Enter') {
      // (Never the Enter of a form around it.)
      event.preventDefault()
      if (pointed) pick(pointed)
      return
    }
    /** The next row with emoji in it, that many further on. */
    const step = (from: number, by: number) => {
      let row = from
      for (let left = Math.abs(by); left > 0; ) {
        const next = row + Math.sign(by)
        if (!rows[next]) break
        row = next
        if (!rows[row].head) left--
      }
      return rows[row]?.head ? from : row
    }
    const now = active && rows[active.row]?.list.length ? active : null
    const start = step(-1, 1)
    if (start < 0) return
    const beside = (by: number) => {
      if (!now) return
      const next = now.at + by
      if (next >= 0 && next < rows[now.row].list.length) return move(now.row, next)
      const row = step(now.row, by)
      if (row !== now.row) move(row, by > 0 ? 0 : rows[row].list.length - 1)
    }
    const below = (by: number) => {
      if (!now) return by > 0 && move(start, 0)
      const row = step(now.row, by)
      if (row === now.row && by === -1) return setActive(null)
      move(row, Math.min(now.at, rows[row].list.length - 1))
    }
    const forward = getComputedStyle(event.currentTarget).direction === 'rtl' ? 'ArrowLeft' : 'ArrowRight'
    const page = Math.max(1, Math.floor(view / CELL) - 1)
    const whole = event.ctrlKey || event.metaKey
    // Along a row the keys are the text's until somebody has gone down into the emoji.
    const inside = now && now.by !== 'search'
    if (event.key === 'ArrowDown') below(1)
    else if (event.key === 'ArrowUp') below(-1)
    else if (event.key === 'PageDown') below(page)
    else if (event.key === 'PageUp') below(-page)
    else if (!inside || event.shiftKey || event.altKey) return
    else if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') beside(event.key === forward ? 1 : -1)
    else if (event.key === 'Home') move(whole ? start : now.row, 0)
    else if (event.key === 'End') {
      const row = whole ? rows.length - 1 : now.row
      move(row, rows[row].list.length - 1)
    } else return
    event.preventDefault()
  }

  const cellOf = (target: EventTarget) => (target as Element).closest<HTMLElement>('[data-cell]')?.dataset.cell?.split(' ').map(Number)
  const still = useRef('')
  const onPointerMove = (event: PointerEvent) => {
    // (A grid that scrolls under a pointer at rest has not been pointed at.)
    const place = `${event.clientX} ${event.clientY}`
    if (event.pointerType === 'touch' || place === still.current) return
    still.current = place
    const cell = cellOf(event.target)
    if (cell && !(active?.row === cell[0] && active.at === cell[1])) setActive({ row: cell[0], at: cell[1], by: 'pointer' })
  }

  const kinds = starts.length ? starts.map((start) => start.id) : (['frequent', ...Object.keys(EMOJI_DATA)] as Section[]).filter((kind) => kind === 'frequent' || all.some((one) => one.group === kind))
  const current = searching ? -1 : kinds.indexOf(at.kind)
  // The disc under the kind goes to the next as Listbox's highlight does. (The curve is written before the style is worked out, so it is the one for this way.)
  const disc = useRef<HTMLSpanElement>(null)
  const under = useRef({ at: Math.max(0, current), until: 0 })
  useLayoutEffect(() => {
    const was = under.current
    const to = Math.max(0, current)
    if (!disc.current || to === was.at) return
    const now = performance.now()
    // (Chosen again while it is on its way, it hurries after the choice.)
    disc.current.style.transition = `opacity .15s ease-out, ${matchMedia('(prefers-reduced-motion: reduce)').matches ? 'translate 0s' : now < was.until ? 'translate .15s cubic-bezier(0.23,1,0.32,1)' : `translate .6s ${glide((to - was.at) * 32)}`}`
    under.current = { at: to, until: now + 600 }
  }, [current])
  return (
    <div data-glass-list="" className="flex min-h-0 flex-1 flex-col gap-2">
      <div data-glass-part="" className={`flex h-10 shrink-0 items-center gap-2 ${TURN[0]}`}>
        {toning ? (
          <Tones label={labels.tone} names={labels.tones} tone={tone} onChoose={chooseTone} onLeave={() => chooseTone(tone)} />
        ) : (
          <>
            <label className={`${FIELD_BOX} cursor-text ps-3.5`}>
              <Glyph name="search" className="opacity-60" />
              <input
                type="text"
                role="combobox"
                aria-label={labels.search}
                aria-expanded
                aria-haspopup="grid"
                aria-autocomplete="list"
                aria-controls={`${id}-grid`}
                aria-activedescendant={pointed && active.row >= from && active.row < to ? `${id}-${active.row}-${active.at}` : undefined}
                placeholder={labels.search}
                value={query}
                onChange={(event) => search(event.target.value)}
                onKeyDown={onKeyDown}
                autoComplete="off"
                autoCorrect="off"
                autoCapitalize="off"
                spellCheck={false}
                enterKeyHint="done"
                className={FIELD_TEXT}
              />
            </label>
            <GlassSoftButton ref={hand} size="lg" iconOnly aria-label={`${labels.tone}, ${labels.tones[tone]}`} aria-haspopup="true" onClick={() => setToning(true)} className="text-[20px]! leading-none!" style={{ fontFamily: FONT }}>
              <span aria-hidden>{toned('✋', tone)}</span>
            </GlassSoftButton>
          </>
        )}
      </div>
      {/* (Out over the pane's room at its end, where a scroll bar that takes up room stands.) */}
      <div
        ref={grid}
        role="grid"
        // (The search holds the focus and its keys: a browser makes a box that scrolls a tab stop, and there nothing would answer.)
        tabIndex={-1}
        id={`${id}-grid`}
        aria-label={searching ? labels.found(count) : labels.open}
        aria-rowcount={rows.length}
        aria-colcount={ACROSS}
        onScroll={look}
        onPointerMove={onPointerMove}
        onPointerLeave={() => active?.by === 'pointer' && setActive(null)}
        // (The focus stays where it is: in the search, or, under a finger, nowhere, and no keyboard comes up.)
        onMouseDown={(event) => event.preventDefault()}
        onClick={(event) => {
          const cell = cellOf(event.target)
          const one = cell && rows[cell[0]]?.list[cell[1]]
          if (one) pick(one)
        }}
        data-glass-part=""
        className={`relative -me-[11px] h-63 min-h-9 shrink grow overflow-x-hidden overflow-y-auto overscroll-contain text-[24px] leading-none outline-none ${NO_BARS} ${TURN[1]}`}
      >
        <div style={{ height: tall }}>
          {rows.slice(from, to).map((row, i) => (
            <Line key={from + i} id={id} index={from + i} row={row} tone={tone} at={active?.row === from + i ? active.at : -1} title={row.head && labels[row.head]} />
          ))}
        </div>
        {searching && !count && <GlassEmptyState size="sm" kind="search" role={undefined} title={labels.empty} className="absolute inset-0" />}
      </div>
      <GlassScrollBar />
      <span role="status" className="sr-only">
        {searching ? (count ? labels.found(count) : labels.empty) : ''}
      </span>
      <div data-glass-part="" className={`flex shrink-0 flex-col gap-1 [@media(max-height:26rem)]:hidden ${TURN[2]}`}>
        {/* (Under a finger nothing is pointed at before it is taken, and a low window has no room for it.) */}
        <div aria-hidden className="flex h-9 items-center gap-2.5 px-1.5 text-[13px] leading-4 font-medium pointer-coarse:hidden [@media(max-height:520px)]:hidden">
          {pointed ? (
            <>
              <span className="text-[28px] leading-none" style={{ fontFamily: FONT }}>
                {shown(pointed, tone)}
              </span>
              <span className="line-clamp-2 min-w-0">
                {/* (Safari finds no first letter in the box that cuts the lines, only in one inside it.) */}
                <span className="block first-letter:uppercase">{pointed.name}</span>
              </span>
            </>
          ) : (
            <span className={QUIET_ON_GLASS}>{labels.hint}</span>
          )}
        </div>
        <div ref={tabs} role="group" aria-label={labels.kinds} className="relative isolate flex gap-1">
          <span ref={disc} aria-hidden className={`absolute start-0 top-0 -z-1 size-7 rounded-full bg-current/10 transition-opacity duration-150 ${current < 0 ? 'opacity-0' : ''} translate-x-[calc(var(--glass-kind)*2rem)] rtl:translate-x-[calc(var(--glass-kind)*-2rem)]`} style={{ '--glass-kind': Math.max(0, current) } as CSSProperties} />
          {kinds.map((kind, i) => (
            <GlassSoftButton
              key={kind}
              size="sm"
              variant="bare"
              iconOnly
              aria-label={labels[kind]}
              aria-current={i === current || undefined}
              onClick={() => {
                goal.current = kind
                if (searching) search('')
                else go()
              }}
              className="aria-[current]:opacity-100 [&_svg]:size-4!"
            >
              <Kind name={kind} />
            </GlassSoftButton>
          ))}
        </div>
      </div>
    </div>
  )
}

/** The hands of every tone, in the place of the search until one is chosen. */
function Tones({ label, names, tone, onChoose, onLeave }: { label: string; names: string[]; tone: number; onChoose: (tone: GlassSkinTone) => void; onLeave: () => void }) {
  const row = useRef<HTMLDivElement>(null)
  useRoving(row, '[role=radio]')
  useLayoutEffect(() => row.current?.querySelector<HTMLElement>('[aria-checked=true]')?.focus(), [])
  return (
    <div
      ref={row}
      role="radiogroup"
      aria-label={label}
      onKeyDown={(event) => {
        if (event.key !== 'Escape') return
        event.preventDefault()
        event.stopPropagation()
        onLeave()
      }}
      className="flex h-10 flex-1 items-center justify-between rounded-full bg-current/5 px-1 text-[20px] leading-none"
      style={{ fontFamily: FONT }}
    >
      {names.map((name, i) => (
        // (A hand is a picture: it is not dimmed as an icon is.)
        <GlassSoftButton key={i} variant="bare" iconOnly role="radio" aria-checked={i === tone} aria-label={name} onClick={() => onChoose(i as GlassSkinTone)} className="text-[20px]! opacity-100! hover:bg-current/10 aria-checked:bg-current/15!">
          <span aria-hidden>{toned('✋', i)}</span>
        </GlassSoftButton>
      ))}
    </div>
  )
}

/** Eight cells and 12 px of room on both sides; its corners are 12 px off the search's round ends. */
const PANE = 'w-78 max-w-[calc(100vw-1rem)] rounded-[32px]'

/** The pane alone, always open, in the page. */
export function GlassEmojiPanel({ onEmojiSelect, skinTone, defaultSkinTone, onSkinToneChange, storageKey, frequent, labels, className = '', ...rest }: GlassEmojiPanelProps) {
  const corners = /(^|\s)!?rounded-/.test(className) ? '' : 'rounded-[32px]'
  const width = ownWidth(className) ? '' : onlyMost(className) ? 'w-[min(19.5rem,100%)]' : 'w-78'
  const tall = ownHeight(className) ? '' : 'h-108'
  return (
    // (12 px of room around it, one of which is the card's border.)
    <GlassCard role="group" aria-label={labels?.open ?? LABELS.open} {...rest} {...SURFACE_CARD} className={`flex ${noWider(className)} min-w-0 flex-col p-[11px] ${corners} ${width} ${tall} ${className}`}>
      <Board {...{ onEmojiSelect, skinTone, defaultSkinTone, onSkinToneChange, storageKey, frequent, labels }} />
    </GlassCard>
  )
}

const BUTTON = { sm: 'size-8 text-[16px] [&_svg]:size-4', md: 'size-10 text-[20px] [&_svg]:size-5', lg: 'size-12 text-[24px] [&_svg]:size-6' }

/** The button, and the pane that swells out of it; out of a button of yours (`asChild`) it comes as a tooltip does. */
export function GlassEmojiPicker({ children, asChild = false, size = 'md', closeOnSelect = true, open: given, defaultOpen = false, onOpenChange, side = 'bottom', finalFocus, disabled, surface, tempo, 'aria-label': label, className = '', onEmojiSelect, ...board }: GlassEmojiPickerProps) {
  const [shown, setOpen] = useValue(given, defaultOpen, onOpenChange)
  const open = useOpenAlong(shown, () => setOpen(false))
  const popup = useGlassPopup({ surface, tempo })
  const name = label ?? board.labels?.open ?? LABELS.open
  const content = {
    'data-glass-skip': '',
    'aria-label': name,
    side,
    sideOffset: asChild ? 8 : 12,
    finalFocus,
    className: `group/glass flex max-h-[max(var(--available-height),min(9rem,50dvh-4rem))] flex-col ${PANE} ${SURFACE_INK}`,
  }
  const inside = (
    <Board
      {...board}
      onEmojiSelect={(emoji, details) => {
        onEmojiSelect?.(emoji, details)
        if (closeOnSelect) setOpen(false)
      }}
    />
  )
  return (
    <Popover open={open} onOpenChange={setOpen}>
      {asChild ? (
        <>
          <PopoverTrigger disabled={disabled} render={onlyChild(children)} />
          <PopoverContent {...content} className={`${content.className} p-[11px] overflow-visible! ${POP}`} render={<GlassCard {...SURFACE_CARD} />}>
            {inside}
          </PopoverContent>
        </>
      ) : (
        <>
          <PopoverTrigger
            data-glass-host=""
            aria-label={name}
            disabled={disabled}
            style={{ fontFamily: FONT }}
            className={`inline-grid shrink-0 cursor-pointer place-items-center leading-none select-none ${FOCUS} disabled:cursor-not-allowed disabled:opacity-40 ${BUTTON_FALLBACK} ${/(^|\s)!?rounded-/.test(className) ? '' : 'rounded-full'} ${BUTTON[size]} ${SURFACE_INK} ${className}`}
          >
            <GlassPopupAnchor popup={popup} />
            <span className="grid place-items-center">{children ?? <Kind name="smile" className="" />}</span>
          </PopoverTrigger>
          <PopoverContent {...content} data-glass-popup="" className={`${content.className} p-3`}>
            <GlassPopupSurface popup={popup} />
            {inside}
          </PopoverContent>
        </>
      )}
    </Popover>
  )
}

// ── The reactions ───────────────────────────────────────────────────────────

const REACTIONS = ['👍', '❤️', '😂', '😮', '😢', '🙏']
/** An emoji's room in the pill and its size, for each height of the group. */
const BAR: Record<GlassButtonGroupSize, { cell: string; px: number; text: string }> = {
  sm: { cell: 'size-7', px: 28, text: 'text-[18px]' },
  md: { cell: 'size-8', px: 32, text: 'text-[21px]' },
  lg: { cell: 'size-10', px: 40, text: 'text-[26px]' },
}
/** The one under the pointer grows by this much, the ones within `reach` of it (in cells) less and less, and the rest make room: together they are as long as at rest. */
const DOCK = { grow: 0.75, reach: 2.2 }

const isRtl = (el: Element) => getComputedStyle(el).direction === 'rtl'
const barOf = (item: Element) => item.closest('[role=toolbar]') ?? item

/** Six emoji to answer with, and a + for any other. */
export function GlassReactionBar({ value: given, defaultValue = null, onValueChange, emojis: offered = REACTIONS, more = true, size = 'lg', storageKey, labels, className = '', onPointerMove, onPointerLeave, onPointerUp, ...rest }: GlassReactionBarProps) {
  const [value, setValue] = useValue(given, defaultValue, onValueChange)
  const words = { ...LABELS, ...labels }
  const list = value && !offered.includes(value) ? [...offered.slice(0, -1), value] : offered
  const s = BAR[size]
  const first = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    const bar = first.current && barOf(first.current)
    if (bar instanceof HTMLElement) ownsTap(bar)
  }, [])

  const facesIn = (bar: Element) => [...bar.querySelectorAll<HTMLElement>('[data-face]')]
  /** Makes them as large as a pointer at `x` has them (px from the first one's start, or null: at rest). Only transforms: the pill stays as it is. */
  const swell = (bar: Element, x: number | null) => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const all = facesIn(bar)
    const near = all.map((_, i) => {
      const far = x === null ? 1 : Math.min(1, Math.abs(x / s.px - i - 0.5) / DOCK.reach)
      return (1 + Math.cos(Math.PI * far)) / 2
    })
    const rest = 1 - (DOCK.grow * near.reduce((sum, one) => sum + one, 0)) / all.length
    const way = isRtl(bar) ? -1 : 1
    let end = 0
    all.forEach((el, i) => {
      const scale = rest + DOCK.grow * near[i]
      el.style.transform = x === null ? '' : `translateX(${(way * (end + scale / 2 - i - 0.5) * s.px).toFixed(2)}px) scale(${scale.toFixed(3)})`
      end += scale
    })
  }
  const place = (event: PointerEvent) => {
    const box = event.currentTarget.getBoundingClientRect()
    const first = event.currentTarget.querySelector('button')?.getBoundingClientRect()
    if (!first) return null
    const x = isRtl(event.currentTarget) ? first.right - event.clientX : event.clientX - first.left
    return x >= 0 && x <= s.px * list.length && event.clientY > box.top - 32 && event.clientY < box.bottom + 32 ? x : null
  }
  const choose = (bar: Element | null, emoji: string) => {
    const next = value === emoji ? null : emoji
    setValue(next)
    const face = bar && facesIn(bar)[list.indexOf(emoji)]?.firstElementChild
    if (next && !matchMedia('(prefers-reduced-motion: reduce)').matches) face?.animate([{ scale: 0.7 }, { scale: 1 }], { duration: 600, easing: SPRING })
  }
  return (
    <GlassButtonGroup
      size={size}
      aria-label={words.react}
      data-drawer-no-drag=""
      data-carousel-no-drag=""
      {...rest}
      onPointerMove={(event) => {
        onPointerMove?.(event)
        swell(event.currentTarget, place(event))
      }}
      onPointerLeave={(event) => {
        onPointerLeave?.(event)
        swell(event.currentTarget, null)
      }}
      onPointerUp={(event) => {
        onPointerUp?.(event)
        if (event.pointerType !== 'touch') return
        // A finger that slid along the row takes the one it is lifted from.
        const x = place(event)
        const over = x === null ? -1 : Math.min(list.length - 1, Math.floor(x / s.px))
        if (over >= 0 && !event.currentTarget.querySelectorAll('button')[over]?.contains(event.target as Node)) {
          // (The click would choose the one it came down on as well, or press what is there once the bar has gone.)
          ownsTap(event.currentTarget)()
          choose(event.currentTarget, list[over])
        }
        swell(event.currentTarget, null)
      }}
      className={`touch-pan-y ${className}`}
    >
      {list.map((emoji, i) => (
        <GlassButtonGroupItem
          // (By its place: one that comes from the picker takes over the last.)
          key={i}
          aria-label={nameOf(emoji)}
          aria-pressed={emoji === value}
          onClick={(event) => choose(barOf(event.currentTarget), emoji)}
          onFocus={(event) => event.currentTarget.matches(':focus-visible') && swell(barOf(event.currentTarget), (i + 0.5) * s.px)}
          onBlur={(event) => swell(barOf(event.currentTarget), null)}
          className={`group/item min-w-0! px-0! ${s.cell} ${s.text} leading-none`}
        >
          {/* (What says it is chosen moves with it.) */}
          <span ref={i ? undefined : first} data-face="" className={`grid origin-bottom place-items-center rounded-full transition-[transform] duration-150 ease-out group-aria-pressed/item:bg-current/15 motion-reduce:transform-none! ${s.cell}`} style={{ fontFamily: FONT }}>
            <span aria-hidden className="block">
              {emoji}
            </span>
          </span>
        </GlassButtonGroupItem>
      ))}
      {more && <GlassButtonGroupSeparator />}
      {more && (
        <GlassEmojiPicker asChild storageKey={storageKey} labels={labels} aria-label={words.more} onEmojiSelect={(emoji) => setValue(emoji)}>
          <GlassButtonGroupItem aria-label={words.more} className={`px-0! ${s.cell}`}>
            <Glyph name="plus" />
          </GlassButtonGroupItem>
        </GlassEmojiPicker>
      )}
    </GlassButtonGroup>
  )
}

export default GlassEmojiPicker

'use client'

// GlassFieldList — the list that opens out of a field, as a building block: it swells out of the
// whole field and holds on by a neck that thins and snaps, as Select's does, and is as wide as it.
// GlassCombobox and GlassMultiSelect are built on it.
//
//   const list = useFieldOptions(options, loadOptions)
//   <Combobox {...list.root}>                                  // UI SDK's: the value, the keys, the ARIA
//     <GlassFieldList query={list.query} empty="No results" onRetry={list.reload}>
//       <GlassInputGroup {...list.field}>                      // the field: its glass lets the list out
//         <ComboboxInput {...list.input} className={`h-full flex-1 ${INPUT_TEXT}`} />
//       </GlassInputGroup>
//     </GlassFieldList>
//   </Combobox>
//
// The rows are Menu's, with an icon, a second line, a check on what is chosen and the letters that
// match standing out. `first` and `last` are rows of yours among the options ("Select all"), `header`
// and `footer` what stands still over and under them. `parts` puts it on another list of UI SDK's:
// Select, for a button in the field that opens the list (its search field is the `header`), or
// TriggerMenu, for @ and / in a text.
// useFieldOptions turns options into what UI SDK's list takes, fetches them as you type, and knows
// the name of every option it has met.
//
// UI SDK owns the behaviour; the kit's engine owns the material. Needs @ui-sdk/core and @ui-sdk/react.
// Without WebGL2 it is a plain frosted list. COPY VERBATIM. MIT, see LICENSE.

import { isComposing } from '@ui-sdk/core'
import { useAsyncOptions } from '@ui-sdk/react/async-options'
import { ComboboxContent, ComboboxEmpty, ComboboxGroup, ComboboxGroupLabel, ComboboxItem, ComboboxList, createComboboxController, type ComboboxProps, type ComboboxQueryChangeReason } from '@ui-sdk/react/combobox'
import { SelectInput } from '@ui-sdk/react/select'
import { matchRanges } from '@ui-sdk/react/text-match'
import { useEffect, useMemo, useRef, useState, type ComponentProps, type CSSProperties, type ElementType, type KeyboardEvent, type MouseEvent, type ReactNode } from 'react'

import { glassHostOf, type GlassTempo } from './engine'
import { matched } from './glass-matched'
import { Glyph, GROUP_LABEL, LIST_SURFACE, OPENED_ROOM, ROW, useGoesAlong } from './glass-parts'
import { GlassPopupContext, GlassPopupSurface, useGlassPopup, type GlassPopup } from './glass-popup'
import { NAMED, rowInSight } from './glass-select'
import { GlassSoftButton } from './glass-soft-button'
import { GlassSpinner } from './glass-spinner'
import type { GlassSurface } from './glass-surface'
import { GlassScrollBar, NO_BARS } from './glass-scroll-bar'

export { matched } from './glass-matched'

export type GlassFieldOption<V extends string = string> = {
  value: V
  /** Its name: what is shown, and what typing is matched against. */
  label: string
  /** A second, quieter line under the name. Typing is matched against it too. */
  description?: string
  /** An icon or a GlassAvatar (`sm`) before the name. */
  icon?: ReactNode
  /** A few quiet letters at the row's end, before its check: a code, a count. */
  trailing?: ReactNode
  /** The heading it stands under. Options of one group stand next to each other. */
  group?: string
  /** More words it is found by. */
  keywords?: string[]
  /** What else it is called, whole: a code, another name. Written out, or filled in by the browser, it is chosen as by its own name. */
  names?: string[]
  /** How its name is drawn, in its row and in the field once it is chosen: `{ fontFamily }`. */
  nameStyle?: CSSProperties
  /** The element of its name in the row, for as long as the list is on the page. */
  nameRef?: (name: HTMLElement | null) => void | (() => void)
  disabled?: boolean
}

/** What is typed, against an option of yours: `true` or `false`, or a score over 0 by which those that match are ranked. */
export type GlassFieldFilter = Extract<ComboboxProps['filter'], (...args: never[]) => unknown>

/** Options that are fetched as you type: called with what is typed, and aborted when that changes. */
export type GlassLoadOptions<V extends string = string> = (query: string, signal: AbortSignal) => Promise<GlassFieldOption<V>[]>

type Group<V extends string = string> = { type: 'group'; label: string; items: GlassFieldOption<V>[] }

const NONE: never[] = []

/** Options as UI SDK's lists take them: those of one group, next to each other, under its name. They are found by their second line and their group's name too. */
export function toItems<V extends string>(options: GlassFieldOption<V>[]) {
  const items: (GlassFieldOption<V> | Group<V>)[] = []
  for (const option of options) {
    const { group, description, keywords = NONE, names = NONE } = option
    const item = { ...option, keywords: [...keywords, ...names, ...(description ? [description] : NONE), ...(group ? [group] : NONE)] }
    const last = items.at(-1)
    if (!group) items.push(item)
    else if (last && 'type' in last && last.label === group) last.items.push(item)
    else items.push({ type: 'group', label: group, items: [item] })
  }
  return items
}

/**
 * Options of which some stand first under a heading of their own, in the order of `suggested`, and the rest
 * under another, or under the headings they have; without them it is one plain list. `only`: no others can be chosen, but one that is `held`
 * still has its name.
 */
export function arranged(options: GlassFieldOption[], { only, suggested, suggestedLabel, allLabel, held }: { only?: readonly string[]; suggested: readonly string[]; suggestedLabel: string; allLabel: string; held: readonly string[] }): GlassFieldOption[] {
  const mine = only ? options.filter(({ value }) => only.includes(value)) : options
  const first = [...new Set(suggested)].flatMap((value) => mine.find((option) => option.value === value) ?? NONE)
  const group = first.length ? { group: allLabel } : null
  return [
    ...first.map((option) => ({ ...option, group: suggestedLabel })),
    ...mine.filter((option) => !first.includes(option)).map((option) => ({ ...group, ...option })),
    ...options.filter((option) => held.includes(option.value) && !mine.includes(option)).map((option) => ({ ...option, disabled: true, ...group })),
  ]
}

/**
 * A name as it is compared when people may write it in more than one way: without its marks and its points,
 * `&` as `and`, no `The` before it: `Côte d’Ivoire` and `cote d'ivoire`.
 */
export const plainName = (text: string) =>
  text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f'’.]/g, '')
    .replaceAll('ı', 'i')
    .replaceAll('&', ' and ')
    .replace(/[-_\s]+/g, ' ')
    .trim()
    .replace(/^the /, '')

const SAINT = /\b(saint|st)\b/g
/** Two plain names are one also where the one has `St. Lucia` and the other `Saint Lucia`. */
export const sameName = (a: string, b: string) => a === b || a.replace(SAINT, 'st') === b.replace(SAINT, 'st')

const isLetter = (letter: string | undefined) => !!letter && /\p{L}/u.test(letter)
/** Where a text has what is typed, both as `plainName` has them, for a filter that ranks: at its start 3, at the start of a word 2, inside one 1, nowhere 0. */
export const placeOf = (text: string, query: string) => {
  // (`st lucia`, and `sai` on the way to `saint lucia`.)
  const other = text.replace(SAINT, (word) => (word === 'st' ? 'saint' : 'st'))
  return Math.max(
    ...[text, other].map((written) => {
      const [at] = matchRanges(written, query, 'contains')
      return !at ? 0 : at.start === 0 ? 3 : isLetter(written[at.start - 1]) ? 1 : 2
    }),
  )
}

/**
 * The input keeps its own text: UI SDK writes it when it changes. Were it React's too (`value`), a
 * render that waits as the list opens would come in between a key and React hearing of it, and take
 * the letter away.
 */
const typedInput = ({ value, ...props }: ComponentProps<'input'>) => <input {...props} defaultValue={value} />

const tidy = (text: string) => text.replace(/\s+/g, ' ').trim()
/** One name, however its capitals are written. */
const same = (a: string, b: string) => a.localeCompare(b, undefined, { sensitivity: 'accent' }) === 0
/** Whether the caret is in it. What is written in a field without it comes from the browser, which fills in what it knows, or from a script. */
export const hasCaret = (input: Element) => (input.getRootNode() as Document | ShadowRoot).activeElement === input
const isLeft = (reason: string) => reason === 'focus-out' || reason === 'outside-press'

/**
 * What a field's list shows, and what is typed. With `load` the options come from it: for what is
 * typed, and, where there are no `options` of your own to begin with, for nothing at all when the
 * list opens. `root` goes on UI SDK's Combobox, `field` on the GlassInputGroup, `input` on the input.
 *
 * An option whose whole name is written is chosen as the field is left. What the browser fills in is
 * chosen by its name or its value, or with `custom` as it is when no option has it. `max`: no more than that.
 * `filter` finds the options in place of the letters they contain.
 */
export function useFieldOptions<V extends string, Multiple extends boolean = false>(options?: GlassFieldOption<V>[], load?: GlassLoadOptions<V>, { custom = false, max = Infinity, filter }: { custom?: boolean; max?: number; filter?: GlassFieldFilter } = {}) {
  const { controller } = useGoesAlong({}, () => createComboboxController<V, Multiple>())
  const loaded = useAsyncOptions<GlassFieldOption<V>>((text, { signal }) => (load ? load(text, signal) : Promise.resolve([])))
  // What is typed, until something is chosen or the list shuts; null while the field shows what is chosen.
  const [text, setText] = useState<string | null>(null)
  const typed = useRef(text)
  const type = (next: string | null) => {
    typed.current = next
    setText(next)
  }
  const query = text ?? ''
  const fetches = !!load && (query !== '' || !options)
  const status = fetches ? loaded.status : 'idle'
  // (For nothing typed, what the last word brought is not an answer.)
  const shown: GlassFieldOption<V>[] = (!fetches ? options : query || status === 'idle' ? loaded.items : undefined) ?? NONE
  const items = useMemo(() => toItems(shown), [shown])

  // Every option met: one that is chosen keeps its name when the list has gone on to others.
  const [met] = useState(() => new Map<string, GlassFieldOption<V>>())
  useMemo(() => {
    for (const option of [...(options ?? NONE), ...loaded.items]) met.set(option.value, option)
  }, [met, options, loaded.items])

  // ── A text that is an option, though nobody pressed its row ──
  const host = useRef<HTMLDivElement>(null)
  // The field was left, filled in, or its text taken as it is, before the options for it had come: it is asked again when they are there.
  const waits = useRef<{ text: string; filled: boolean; own?: boolean; value: unknown } | null>(null)
  const chosen = () => controller.getValue() as V | V[] | null
  const setChosen = (value: V | V[]) => controller.setValue(value as Parameters<typeof controller.setValue>[0])
  /** Chooses the option of that name. Not when two have it: nothing is guessed. `last`: no more options are on their way. */
  const take = (text: string, filled: boolean, last: boolean) => {
    const word = tidy(text)
    if (!word) return false
    const all = [...new Map([...(options ?? NONE), ...loaded.items].map((o) => [o.value, o])).values()].filter((o) => !o.disabled)
    const named = all.filter((o) => same(o.label, word))
    // (By another of its whole names, where it has some.)
    const called = named.length ? named : all.filter((o) => o.names && [o.label, ...o.names].some((name) => sameName(plainName(name), plainName(word))))
    const [hit, twin] = called.length || !filled ? called : all.filter((o) => same(o.value, word))
    const value = hit ? hit.value : filled && custom && last ? (word as V) : undefined
    if (twin || value === undefined) return false
    const now = chosen()
    if (!Array.isArray(now)) setChosen(value)
    else if (!now.includes(value) && now.length < max) setChosen([...now, value])
    return true
  }
  /** The browser has filled it in. UI SDK takes that for typing and opens the list, though the visitor is in another field. */
  const fill = (text: string, input: HTMLInputElement) => {
    const wait = !take(text, true, !load) && !!load && text !== ''
    waits.current = wait ? { text, filled: true, value: chosen() } : null
    // (Shut before it has been drawn. It is also what ends the typing for UI SDK.)
    controller.setOpen(false)
    if (wait) return
    type(null)
    if (input.value !== controller.getQuery()) input.value = controller.getQuery()
  }
  /** The text as it is, of one's own (`custom`). While its options are on their way it waits: it may be the name of one. */
  const create = (text: string) => {
    if (load && loaded.status === 'loading' && tidy(loaded.query) === tidy(text)) waits.current = { text: loaded.query, filled: true, own: true, value: chosen() }
    else setChosen(text as V)
  }
  useEffect(() => {
    const { current } = waits
    if (!current || loaded.status === 'loading') return
    waits.current = null
    // (Not when something else has been chosen meanwhile.)
    const now = chosen()
    // (A text of one's own does not need them: it stays what it is when they cannot be fetched.)
    if ((loaded.status === 'idle' || current.own) && loaded.query === current.text && (Array.isArray(now) || now === current.value)) take(current.text, current.filled, true)
    type(null)
  }, [loaded.status, loaded.query, loaded.items])

  const reload = loaded.reload
  return {
    /** What is typed, and null while the field shows what is chosen. */
    text,
    /** The same as a text: empty when nothing is typed. */
    query,
    /** The option of a value, if it has been met. */
    find: (value: string) => met.get(value),
    /** Chooses the text as it is: the row that `custom` adds. */
    create,
    /** Fetch again, after an error. */
    reload,
    /** Opens, reads and sets the Combobox from outside it. */
    controller,
    root: {
      controller,
      items,
      status,
      // What was fetched is right as it is. Until the next answer is here, the last one goes on
      // showing what still matches, so that Enter never takes an option that does not.
      filter: fetches && status === 'idle' ? (false as const) : (filter ?? ('contains' as const)),
      itemToLabel: (value: V) => met.get(value)?.label ?? value,
      onQueryChange: (next: string, { reason }: { reason: ComboboxQueryChangeReason }) => {
        const byHand = reason === 'input-change'
        // (While its options are on their way, the text stays in the field.)
        if (waits.current && (isLeft(reason) || reason === 'imperative' || (waits.current.own && reason === 'item-press'))) return
        waits.current = null
        // (In a microtask: UI SDK has done its part by then, and React has not drawn yet.)
        if (byHand)
          queueMicrotask(() => {
            const input = host.current?.querySelector('input')
            if (input && !hasCaret(input)) fill(next, input)
          })
        type(byHand ? next : null)
        // (Emptied by a choice of several, or by the clear button, the list goes back to where it began.)
        const asks = byHand || (next === '' && (reason === 'item-press' || reason === 'clear-press'))
        if (load && asks && (next || !options)) loaded.setQuery(next)
      },
      onOpenChange: (open: boolean, { reason }: { reason: string }) => {
        const text = typed.current
        if (!open) {
          if (text && isLeft(reason) && !take(text, false, true) && loaded.status === 'loading' && loaded.query === text) waits.current = { text, filled: false, value: chosen() }
          // (UI SDK empties a field of several itself.)
          if (!waits.current || Array.isArray(chosen())) type(null)
          return
        }
        if (waits.current) type((waits.current = null))
        if (!load || options || typed.current || (loaded.query === '' && loaded.status === 'idle' && loaded.items.length)) return
        loaded.setQuery('')
        reload()
      },
    },
    field: {
      ref: host,
      // A press beside the text (between chips, on an icon) is a press on the field too.
      onClick: (event: MouseEvent<HTMLElement>) => {
        if (event.defaultPrevented || !(event.target instanceof Element) || event.target.closest('button, input')) return
        controller.focus()
        controller.setOpen(true)
      },
    },
    input: {
      render: typedInput,
      // The caret never leaves the field: there, Enter is the press on Retry.
      onKeyDown: (event: KeyboardEvent<HTMLInputElement>) => {
        if (event.key !== 'Enter' || status !== 'error' || !controller.isOpen() || event.defaultPrevented || isComposing(event)) return
        event.preventDefault()
        reload()
      },
    },
  }
}

/** The parts of the UI SDK list it is drawn with. */
export type GlassFieldListParts = Record<'Content' | 'List' | 'Item' | 'Group' | 'GroupLabel' | 'Empty', ElementType>
const COMBOBOX: GlassFieldListParts = { Content: ComboboxContent, List: ComboboxList, Item: ComboboxItem, Group: ComboboxGroup, GroupLabel: ComboboxGroupLabel, Empty: ComboboxEmpty }

export type GlassFieldListProps = {
  /** The field: a GlassInputGroup. */
  children: ReactNode
  /** What is typed: its letters stand out in the rows. Default what the part itself says (TriggerMenu's does). */
  query?: string
  /** The value that is chosen, where there is one: the list opens on its row, and the rows in sight then arrive from the first of them on. */
  chosen?: string | null
  /** Rows of yours before the options, inside the listbox: UI SDK's parts with a `role="option"`. */
  first?: ReactNode
  /** The same after them. */
  last?: ReactNode
  /** What stands still over the rows. */
  header?: ReactNode
  /** What stands still under them. */
  footer?: ReactNode
  /** Shown when nothing matches. Default `No results`. */
  empty?: ReactNode
  /** The words beside the spinner while options are fetched. Default `Loading`. */
  loadingLabel?: string
  /** What it says when fetching them failed. Default `Could not load`. */
  errorLabel?: string
  /** The button that fetches them again. Default `Retry`. */
  retryLabel?: string
  /** Fetch them again. */
  onRetry?: () => void
  /** The UI SDK list around it. Default Combobox's parts. */
  parts?: GlassFieldListParts
  /** Which side of the field the list opens on. Default `bottom`; it goes over to the other where there is no room. */
  side?: Side
  /** `quick`: it opens in 250 ms and shuts in 200 (Emil Kowalski's timings for a list that opens), the same motion played faster. Default: the page's tempo (`setGlassTempo`), else `default`, the time it was made with. */
  tempo?: GlassTempo
  /** Which glass the field is made of: `hybrid`, the kit's own `liquid` or the milky `frosted` (see glass-surface.tsx). Default: the nearest GlassSurfaceProvider's, else `hybrid`. */
  surface?: GlassSurface
}

/** What the parts of a UI SDK list say of themselves. */
type State = { open: boolean; status: 'idle' | 'loading' | 'error'; items: (GlassFieldOption | Group)[]; query?: string }

/** As many rows as stand in sight before the one that is chosen, which the list opens on as its last. */
const BEFORE = 6
/** A row's place in the queue the rows arrive in. */
export const placed = (i: number) => ({ '--glass-i': i }) as CSSProperties

/** A row of the list that is not an option of yours (`first`, `last`), as the options are. */
export const LIST_ROW = `group/option ${ROW} data-[selected]:font-semibold`

/** The check of a row that is chosen. It keeps its room, so nothing in the row moves for it. */
export const ListCheck = () => <Glyph name="check" className="ms-auto opacity-0 transition-opacity duration-150 group-data-[checked]/option:opacity-100 group-data-[selected]/option:opacity-100" />

/** The search over a list of Select's (`parts`), as GlassSelect has it: its `header`. `label` is its placeholder and its name. */
export const GlassFieldListSearch = ({ label }: { label: string }) => (
  <div data-glass-item="" style={placed(0)}>
    <div className="flex h-10 items-center gap-2.5 px-3.5">
      <Glyph name="search" className="opacity-60" />
      <SelectInput
        aria-label={label}
        placeholder={label}
        autoComplete="off"
        autoCorrect="off"
        spellCheck={false}
        className="h-full min-w-0 flex-1 bg-transparent text-[16px] font-medium outline-none placeholder:font-normal placeholder:text-current/60 sm:text-[15px]"
      />
    </div>
    {/* (Select's own hairline: 10%, and not LINE's 15.) */}
    <div aria-hidden className="mx-3.5 mb-1.5 h-px bg-current/10" />
  </div>
)

type Side = 'top' | 'bottom'

/**
 * The list as it is while it is open. On its way back into the field it stays as it was, whatever
 * the field's text has become; and it keeps the side it opened on when typing makes it shorter.
 */
function Held({ open, onSide, children }: { open: boolean; onSide: (side: Side | undefined) => void; children: ReactNode }) {
  const list = useRef<HTMLDivElement>(null)
  const last = useRef(children)
  if (open) last.current = children
  useEffect(() => onSide(open ? (list.current?.parentElement?.dataset.side as Side | undefined) : undefined))
  return (
    // One content for the glass to carry: everything in it arrives and leaves together.
    <div ref={list} data-glass-list="" className="flex min-h-0 flex-col">
      {last.current}
    </div>
  )
}

export function GlassFieldList({
  children,
  query: typed,
  chosen,
  first,
  last,
  header,
  footer,
  empty = 'No results',
  loadingLabel = 'Loading',
  errorLabel = 'Could not load',
  retryLabel = 'Retry',
  onRetry,
  parts = COMBOBOX,
  side = 'bottom',
  tempo,
  surface,
}: GlassFieldListProps) {
  const { Content, List, Item, Group, GroupLabel, Empty } = parts
  const popup = useGlassPopup({ matchWidth: true, tempo, surface })
  // The list is placed against the whole field, which says who it is as it takes its glass.
  const [field, setField] = useState<HTMLElement | null>(null)
  const anchor = useMemo<GlassPopup>(
    () => ({
      ...popup,
      setTrigger: (canvas, ...rest) => {
        setField(glassHostOf(canvas))
        return popup.setTrigger(canvas, ...rest)
      },
    }),
    [popup],
  )

  const [held, setHeld] = useState<Side>()

  const option = (o: GlassFieldOption, i: number, query: string) => {
    const name = matched(o.label, query)
    // (Its second line says why it is here only when its name does not.)
    const second = o.description && matched(o.description, typeof name === 'string' ? query : '')
    return (
      <Item key={o.value} value={o.value} label={o.label} keywords={o.keywords} disabled={o.disabled} style={placed(i)} className={`${LIST_ROW} ${second ? 'h-13!' : ''}`}>
        {o.icon}
        <span className="min-w-0 text-start">
          {/* (A letter of another font may be taller than the kit's.) */}
          <span ref={o.nameRef} className={`block truncate ${o.nameStyle ? 'leading-8' : 'leading-5'}`} style={o.nameStyle}>
            {name}
          </span>
          {second && <span className={`block truncate text-[13px] leading-[18px] font-normal ${typeof second === 'string' ? 'opacity-60' : ''}`}>{second}</span>}
        </span>
        {o.trailing && <span className="ms-auto shrink-0 font-normal tabular-nums opacity-60 [&+svg]:ms-0">{o.trailing}</span>}
        <ListCheck />
      </Item>
    )
  }
  const rows = ({ items, query = '' }: State) => {
    const text = typed ?? query
    let i = first ? 1 : 0
    // Far down a long list the queue begins at the first row in sight, or the pane would stand empty until every place in it had come.
    const at = chosen == null ? -1 : items.flatMap((entry) => ('type' in entry ? entry.items : entry)).findIndex((o) => o.value === chosen) + i
    const turn = (place: number) => Math.max(0, place - Math.max(0, at - BEFORE))
    return items.map((entry) => {
      if (!('type' in entry)) return option(entry, turn(i++), text)
      return (
        <Group key={`${entry.label} ${entry.items[0].value}`}>
          <GroupLabel data-glass-item="" style={{ ...placed(turn(i)), '--glass-base': 0.55 } as CSSProperties} className={GROUP_LABEL}>
            {entry.label}
          </GroupLabel>
          {entry.items.map((o) => option(o, turn(i++), text))}
        </Group>
      )
    })
  }

  return (
    <>
      <GlassPopupContext.Provider value={anchor}>{children}</GlassPopupContext.Provider>
      <Content
        data-glass-popup=""
        data-glass-skip=""
        anchor={field}
        side={held ?? side}
        sideOffset={12}
        // (Where there is little room it is as tall as the room, down to four rows: with less than those it opens on the other side.)
        className={`${LIST_SURFACE} flex ${OPENED_ROOM} w-(--anchor-width) max-w-[calc(100vw-1rem)] flex-col`}
      >
        {(state: State) => (
          <>
            <GlassPopupSurface popup={popup} />
            <Held open={state.open} onSide={setHeld}>
              {header}
              {/* (No tab stop: a browser makes one of a box that scrolls, and the keys are the field's.) */}
              <List ref={rowInSight} tabIndex={-1} className={`max-h-72 min-h-0 overflow-y-auto [overflow-anchor:none] overscroll-contain rounded-[18px] outline-none ${NO_BARS}${NAMED}`}>
                {first}
                {rows(state)}
                {last}
              </List>
              <GlassScrollBar />
              {state.status === 'loading' && (
                <div className="flex h-10 shrink-0 items-center gap-2.5 px-3.5 opacity-60 transition-opacity duration-150 delay-150 starting:opacity-0">
                  <GlassSpinner size="sm" label="" />
                  {loadingLabel}
                </div>
              )}
              {state.status === 'error' && (
                <div className="flex min-h-10 shrink-0 items-center justify-between gap-3 ps-3.5 pe-1">
                  <span role="alert" className="min-w-0 py-2.5 leading-5">
                    {errorLabel}
                  </span>
                  <GlassSoftButton tabIndex={-1} onClick={onRetry}>
                    {retryLabel}
                  </GlassSoftButton>
                </div>
              )}
              {/* On the page at all times, empty while something matches, so that its message is announced: it takes room only with one. */}
              <Empty className="text-center text-sm opacity-60 not-empty:px-4 not-empty:py-6">{state.status === 'idle' ? empty : null}</Empty>
              {footer}
            </Held>
          </>
        )}
      </Content>
    </>
  )
}

export default GlassFieldList

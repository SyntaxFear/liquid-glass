'use client'

// GlassFilters — conditions that narrow a list, built one after another into a row that reads as a
// sentence.
//
//   (+ Filter)  ( Status is Open × )  and  ( Total is over $50 × )   Clear all        12 of 34
//
//   Press + Filter and say what to look at: its chip comes, and a pane grows out of the chip.
//
//      Total [ is over ⌄ ]        how to compare: what there is to choose from fits the type
//      (  $50                )    with what: a text, a number, options, a date, yes or no
//
//   const fields: GlassFilterField<Order>[] = [
//     { id: 'customer', label: 'Customer' },
//     { id: 'status', label: 'Status', type: 'options', options: [{ value: 'paid', label: 'Paid' }, …] },
//     { id: 'total', label: 'Total', type: 'number', format: { style: 'currency', currency: 'USD' } },
//     { id: 'placed', label: 'Placed', type: 'date' },
//   ]
//   const [filters, setFilters] = useState<GlassFilter[]>([])
//   const shown = useMemo(() => applyFilters(orders, filters, fields), [filters])
//
//   <GlassFilters fields={fields} value={filters} onValueChange={setFilters} results={shown.length} total={orders.length} />
//   <GlassDataTable columns={columns} data={shown} />
//
// The operator and the value in a chip are pressed to change them, and what is written counts at once.
// A condition is only told to you when it is whole: one that is left without a value goes again, or is
// what it was when only another operator was looked at.
// The word between two of them turns "and" into "or" for all. The value is plain data ({ field,
// operator, value }): keep it in the address of the page, or send it to your server instead of
// `applyFilters`, which does the same work here for rows you have.
//
// It is made of the kit's own parts: GlassChip for a condition, GlassMenu for the fields and the
// operators, a pane of Popover's glass with GlassListbox or GlassCalendar in it. The chips are plain;
// the glass is in the button and in what opens. The row is one tab stop with the arrow keys along it.
// UI SDK owns the behaviour of what opens (place, focus, Escape, ARIA) and of the number field. Needs
// @ui-sdk/core and @ui-sdk/react. Under reduced motion nothing travels. Without WebGL2 the panes are
// plain and frosted. COPY VERBATIM. MIT — https://github.com/bilalgursen/liquid-glass

import { isComposing } from '@ui-sdk/core'
import { formatDate, isISODate } from '@ui-sdk/react/date'
import { NumberInput, NumberInputControl } from '@ui-sdk/react/number-input'
import { Popover, PopoverContent, PopoverTitle, PopoverTrigger } from '@ui-sdk/react/popover'
import { matchRanges } from '@ui-sdk/react/text-match'
import { useEffect, useLayoutEffect, useRef, useState, type HTMLAttributes, type KeyboardEvent, type ReactNode, type RefObject } from 'react'

import { GlassCalendar } from './glass-calendar'
import { GlassChip, useComings, type GlassChipSize } from './glass-chip'
import { GlassContextMenuContent } from './glass-context-menu'
import { usePageLocale } from './glass-dates'
import { GlassEmptyState } from './glass-empty-state'
import { GlassListbox, type GlassListboxOption } from './glass-listbox'
import { GlassMenu, GlassMenuContent, GlassMenuItem, GlassMenuRadioGroup, GlassMenuRadioItem, GlassMenuTrigger } from './glass-menu'
import { FIELD_BOX, FIELD_TEXT, Glyph, INK, OPENED_ROOM, QUIET, SURFACE_INK, softButton, useValue, ownWidth, type SoftSize } from './glass-parts'
import { GlassPopupAnchor, GlassPopupSurface, useGlassPopup } from './glass-popup'
import { useRoving } from './glass-roving'
import { GlassSoftButton } from './glass-soft-button'
import { GlassScrollBar, NO_BARS } from './glass-scroll-bar'

export type GlassFilterOperator = 'contains' | 'not-contains' | 'starts-with' | 'is' | 'is-not' | 'over' | 'under' | 'before' | 'after' | 'between' | 'empty' | 'not-empty'

/** What a field is compared with: a text, a number, a day (`"2026-12-24"`), `true` or `false`, a list of options, the two ends of `between`; `null` for `empty` and `not-empty`. */
export type GlassFilterValue = string | number | boolean | (string | number | null)[] | null

/** One condition. Plain data: it can be kept as JSON. */
export type GlassFilter = {
  /** The `id` of the field it looks at. */
  field: string
  operator: GlassFilterOperator
  value: GlassFilterValue
}

/** `all`: a row must pass every condition. `any`: one is enough. */
export type GlassFilterMatch = 'all' | 'any'

export type GlassFilterField<Row = never> = {
  /** What a GlassFilter calls it, and the name of the row's own field it looks at. */
  id: string
  /** Its name, in the menu and in the chip. */
  label: string
  /** An icon before the name. */
  icon?: ReactNode
  /** What `applyFilters` compares, where it is not the row's field of that name. */
  accessor?: (row: Row) => unknown
  /** The ways to compare it, the first one first. Default: all that fit its type. */
  operators?: GlassFilterOperator[]
} & (
  | {
      /** `text` (default), `number`, `options`, `date` or `boolean`: what the pane holds, and the ways to compare. */
      type?: 'text'
    }
  | {
      type: 'number'
      /** How the number is written, as `Intl.NumberFormat` takes it. */
      format?: Intl.NumberFormatOptions
      /** What an arrow key adds; what is typed is rounded to it. Default 1. */
      step?: number
    }
  | {
      type: 'options'
      /** What can be chosen, one or several. Past eight there is a search field over them. */
      options: GlassListboxOption[]
    }
  | {
      type: 'date'
      /** The earliest day that can be chosen. */
      min?: string
      /** The latest. */
      max?: string
    }
  | { type: 'boolean' }
)

/** Every word it brings itself. */
export type GlassFiltersLabels = {
  /** The button that adds a condition. `Filter` */
  add: string
  /** The row of conditions, for a screen reader. `Filters` */
  filters: string
  /** `Clear all` */
  clear: string
  /** Before the words of the condition a × takes away. `Remove` */
  remove: string
  /** The word between two conditions. `and`, `or` */
  and: string
  or: string
  /** What a screen reader says after that word. `every condition must be met`, `one condition is enough` */
  all: string
  any: string
  /** The two choices of a `boolean`. `Yes`, `No` */
  yes: string
  no: string
  /** In the empty field of a text or a number, and its name. `Value` */
  value: string
  /** The names of the two fields of `between`. `From`, `To` */
  from: string
  to: string
  /** The field over a long list of options. `Search` */
  search: string
  /** When it finds none. `Nothing found` */
  none: string
  /** The ways to compare, as they stand in the chip. `is`, `is over`, `does not contain`… */
  operators: Record<GlassFilterOperator, string>
  /** `12 of 34`, or `12 results` without a `total`. */
  results: (count: number, total?: number) => string
}

const LABELS: GlassFiltersLabels = {
  add: 'Filter',
  filters: 'Filters',
  clear: 'Clear all',
  remove: 'Remove',
  and: 'and',
  or: 'or',
  all: 'every condition must be met',
  any: 'one condition is enough',
  yes: 'Yes',
  no: 'No',
  value: 'Value',
  from: 'From',
  to: 'To',
  search: 'Search',
  none: 'Nothing found',
  operators: {
    contains: 'contains',
    'not-contains': 'does not contain',
    'starts-with': 'starts with',
    is: 'is',
    'is-not': 'is not',
    over: 'is over',
    under: 'is under',
    before: 'is before',
    after: 'is after',
    between: 'is between',
    empty: 'is empty',
    'not-empty': 'is not empty',
  },
  results: (count, total) => (total !== undefined ? `${count} of ${total}` : count === 1 ? '1 result' : `${count} results`),
}

export type GlassFiltersProps<Row> = {
  /** What can be looked at. */
  fields: GlassFilterField<Row>[]
  /** The conditions, when they are yours to keep. */
  value?: GlassFilter[]
  /** The conditions at first. */
  defaultValue?: GlassFilter[]
  /** Runs with the conditions that are whole, on every change: a letter typed is one. */
  onValueChange?: (value: GlassFilter[]) => void
  /** Whether a row must pass `all` of them or `any`, when it is yours to keep. */
  match?: GlassFilterMatch
  /** The same at first. Default `all`. */
  defaultMatch?: GlassFilterMatch
  /** Runs when the word between two conditions is pressed. */
  onMatchChange?: (match: GlassFilterMatch) => void
  /** How many rows are left: it stands at the end of the row, and is read out as it changes. */
  results?: number
  /** Out of how many. */
  total?: number
  /** 28, 32 or 40 px tall. Default `md`. */
  size?: 'sm' | 'md' | 'lg'
  disabled?: boolean
  /** Its own words, in your language: those you give replace the English ones. */
  labels?: Partial<Omit<GlassFiltersLabels, 'operators'>> & { operators?: Partial<GlassFiltersLabels['operators']> }
  /** The language numbers and dates are written in. Default: the page's. */
  locale?: string
  /** On the whole: its width (that of its place by default). */
  className?: string
} & Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'className' | 'defaultValue' | 'onChange'>

// ── What a condition says of a row ──────────────────────────────────────────

const OPERATORS: Record<NonNullable<GlassFilterField['type']>, GlassFilterOperator[]> = {
  text: ['contains', 'not-contains', 'is', 'is-not', 'starts-with', 'empty', 'not-empty'],
  number: ['is', 'is-not', 'over', 'under', 'between', 'empty', 'not-empty'],
  options: ['is', 'is-not', 'empty', 'not-empty'],
  date: ['is', 'before', 'after', 'between', 'empty', 'not-empty'],
  boolean: ['is'],
}
const operatorsOf = (field: GlassFilterField) => field.operators ?? OPERATORS[field.type ?? 'text']

/** These are whole without a value. */
const isBare = (operator: GlassFilterOperator) => operator === 'empty' || operator === 'not-empty'

const isNothing = (value: unknown) => value === null || value === undefined || value === '' || (Array.isArray(value) && !value.length) || Number.isNaN(value instanceof Date ? value.getTime() : value)

/** Whether it says enough to be used. */
function isWhole({ operator, value }: GlassFilter) {
  if (isBare(operator)) return true
  if (operator === 'between') return Array.isArray(value) && value.length === 2 && !value.some(isNothing)
  return !isNothing(typeof value === 'string' ? value.trim() : value)
}

/** The value an operator starts with, from the one another had: what can be kept is kept. */
function valueFor(next: GlassFilterOperator, { operator, value }: GlassFilter): GlassFilterValue {
  if (isBare(next)) return null
  if (next === 'between') return Array.isArray(value) ? value : [value as string | number | null, null]
  return operator === 'between' && Array.isArray(value) ? (value[0] ?? value[1] ?? null) : value
}

/** A day as text: a `Date` by UTC, as GlassDataTable shows it, and a text with a time without it. */
const dayOf = (value: unknown) => (value instanceof Date ? value.toISOString() : String(value)).slice(0, 10)

function passes<Row>(row: Row, field: GlassFilterField<Row>, { operator, value }: GlassFilter): boolean {
  if (operator === 'is-not') return !passes(row, field, { field: field.id, operator: 'is', value })
  if (operator === 'not-contains') return !passes(row, field, { field: field.id, operator: 'contains', value })
  const has = field.accessor ? field.accessor(row) : (row as Record<string, unknown>)[field.id]
  if (operator === 'empty') return isNothing(has)
  if (operator === 'not-empty') return !isNothing(has)
  if (field.type === 'boolean') return !!has === value
  if (isNothing(has)) return false
  if (field.type === 'options') {
    const wanted = [value].flat()
    return [has].flat().some((one) => wanted.includes(String(one)))
  }
  if (field.type === 'number' || field.type === 'date') {
    const read = (one: unknown) => (field.type === 'number' ? Number(one) : Date.parse(dayOf(one)))
    const it = read(has)
    const [from, to] = [value].flat().map(read).sort((a, b) => a - b)
    if (operator === 'between') return it >= from && it <= to
    return operator === 'over' || operator === 'after' ? it > from : operator === 'under' || operator === 'before' ? it < from : it === from
  }
  // (Capitals and accents make no difference, as in every search of the kit.)
  const text = String(has).trim()
  const [found] = matchRanges(text, String(value), operator === 'contains' ? 'contains' : 'startsWith')
  return !!found && (operator !== 'is' || found.end === text.length)
}

/** The rows that pass, in their order. A condition that is not whole, or on a field that is not there, lets every row through; with none, you get `rows` itself back. */
export function applyFilters<Row>(rows: Row[], value: GlassFilter[], fields: GlassFilterField<Row>[], match: GlassFilterMatch = 'all'): Row[] {
  const tests = value.flatMap((filter) => {
    const field = fields.find(({ id }) => id === filter.field)
    return field && isWhole(filter) ? [(row: Row) => passes(row, field, filter)] : []
  })
  if (!tests.length) return rows
  return rows.filter((row) => (match === 'all' ? tests.every((test) => test(row)) : tests.some((test) => test(row))))
}

/** A day of a value, or null for what is none: it may come out of an address somebody wrote. */
const dayIn = (value: unknown) => (typeof value === 'string' && isISODate(dayOf(value)) ? dayOf(value) : null)

/** The value as it stands in the chip. */
function wordsOf(field: GlassFilterField, value: GlassFilterValue, locale: string, labels: GlassFiltersLabels): string {
  if (field.type === 'boolean' && typeof value === 'boolean') return value ? labels.yes : labels.no
  if (field.type === 'options') {
    const names = [value].flat().flatMap((one) => (isNothing(one) ? [] : [field.options.find((option) => option.value === one)?.label ?? String(one)]))
    return names.length > 2 ? `${names[0]} +${names.length - 1}` : names.join(', ') || '…'
  }
  const write = (one: string | number | boolean | null) => {
    const day = field.type === 'date' ? dayIn(one) : null
    if (day) return formatDate(day, locale, { day: 'numeric', month: 'short', year: 'numeric' })
    return isNothing(one) ? '…' : field.type === 'number' && !Number.isNaN(Number(one)) ? new Intl.NumberFormat(locale, field.format).format(Number(one)) : String(one)
  }
  return Array.isArray(value) ? value.map(write).join(' – ') : write(value)
}

// ── The pane ────────────────────────────────────────────────────────────────

/** A field in the pane. (Its element is a `label`: a press beside the input, on the icon too, leads into it.) */
const FIELD = `${FIELD_BOX} cursor-text`
/** Past this many options there is a search field over them. */
const MANY = 8

type EditorProps = { value: GlassFilterValue; onValue: (value: GlassFilterValue) => void; onDone: () => void; labels: GlassFiltersLabels }

/** GlassListbox without its panel: the pane is its ground, 12 px round the rows. */
const LIST = '-m-1.5 w-auto max-h-66 rounded-none border-0! bg-transparent! text-current! before:hidden'

function Options({ field, value, onValue, labels }: EditorProps & { field: GlassFilterField & { type: 'options' } }) {
  const [query, setQuery] = useState('')
  const pane = useRef<HTMLDivElement>(null)
  const chosen = [value].flat().filter((one): one is string => typeof one === 'string')
  const found = query.trim() ? field.options.filter(({ label }) => matchRanges(label, query, 'contains').length) : field.options
  const keys = (event: KeyboardEvent) => {
    if (isComposing(event) || (event.key !== 'Enter' && event.key !== 'ArrowDown')) return
    event.preventDefault()
    if (event.key === 'ArrowDown') return pane.current?.querySelector<HTMLElement>('[role=option]')?.focus()
    // (Enter takes the first one found, or takes it away.)
    const first = query.trim() ? found.find((option) => !option.disabled)?.value : undefined
    if (first) onValue(chosen.includes(first) ? chosen.filter((one) => one !== first) : [...chosen, first])
  }
  return (
    <div ref={pane} className="flex flex-col gap-2">
      {field.options.length > MANY && (
        <label className={`${FIELD} ps-3.5`}>
          <Glyph name="search" className="opacity-60" />
          <input type="text" aria-label={labels.search} placeholder={labels.search} value={query} onChange={(event) => setQuery(event.target.value)} onKeyDown={keys} autoComplete="off" autoCorrect="off" autoCapitalize="off" spellCheck={false} enterKeyHint="done" className={FIELD_TEXT} />
        </label>
      )}
      <GlassListbox multiple activation="manual" aria-label={field.label} options={found} value={chosen} onValueChange={onValue} empty={<GlassEmptyState size="sm" kind="search" title={labels.none} className="m-auto" />} marks="check" className={LIST} />
    </div>
  )
}

/** What a field is compared with, by its type. */
function Editor({ field, operator, locale, ...props }: EditorProps & { field: GlassFilterField; operator: GlassFilterOperator; locale: string }) {
  const { value, onValue, onDone, labels } = props
  const between = operator === 'between'
  if (field.type === 'options') return <Options field={field} {...props} />
  if (field.type === 'boolean') {
    return (
      <GlassListbox
        activation="manual"
        aria-label={field.label}
        options={[
          { value: 'yes', label: labels.yes },
          { value: 'no', label: labels.no },
        ]}
        value={typeof value === 'boolean' ? (value ? 'yes' : 'no') : null}
        onValueChange={(next) => {
          if (!next) return
          onValue(next === 'yes')
          onDone()
        }}
        marks="check"
        className={LIST}
      />
    )
  }
  if (field.type === 'date') {
    const shared = { variant: 'plain', locale, min: field.min, max: field.max, 'aria-label': field.label } as const
    const take = (next: GlassFilterValue) => {
      if (isNothing(next)) return
      onValue(next)
      onDone()
    }
    const [from, to] = [value].flat().map(dayIn)
    if (!between) return <GlassCalendar key="day" {...shared} value={from ?? null} onValueChange={take} />
    // (With one day only, from another way to compare, it opens on its month: shown as a range of a day, that day could not be chosen twice.)
    return <GlassCalendar key="range" {...shared} mode="range" value={from && to ? [from, to] : null} defaultMonth={from ?? undefined} onValueChange={take} />
  }
  if (field.type === 'number') {
    const ends = (Array.isArray(value) ? value : [value]) as (number | null)[]
    const input = (i: number, label: string) => (
      <NumberInput
        key={i}
        value={ends[i] ?? null}
        onValueChange={(next) => onValue(!between ? next : i ? [ends[0] ?? null, next] : [next, ends[1] ?? null])}
        step={field.step}
        format={field.format}
        locale={locale}
        className="min-w-0 flex-1"
      >
        <label className={FIELD}>
          <NumberInputControl aria-label={`${field.label}, ${label}`} placeholder={label} onFocus={(event) => event.currentTarget.select()} enterKeyHint="done" autoComplete="off" className={`${FIELD_TEXT} tabular-nums`} />
        </label>
      </NumberInput>
    )
    return <div className="flex gap-2">{between ? [input(0, labels.from), input(1, labels.to)] : input(0, labels.value)}</div>
  }
  return (
    <label className={FIELD}>
      <input type="text" aria-label={`${field.label}, ${labels.value}`} placeholder={labels.value} value={typeof value === 'string' ? value : ''} onChange={(event) => onValue(event.target.value)} onFocus={(event) => event.target.select()} enterKeyHint="done" autoComplete="off" className={FIELD_TEXT} />
    </label>
  )
}

/** The ways to compare, in a menu that grows out of the word that names the one there is. */
function OperatorMenu({ field, operator, labels, onOperator, finalFocus }: { field: GlassFilterField; operator: GlassFilterOperator; labels: GlassFiltersLabels; onOperator: (operator: GlassFilterOperator) => void; finalFocus?: () => HTMLElement | null | undefined }) {
  return (
    <GlassContextMenuContent aria-label={field.label} finalFocus={finalFocus}>
      <GlassMenuRadioGroup value={operator} onValueChange={(next) => onOperator(next as GlassFilterOperator)}>
        {operatorsOf(field).map((one) => (
          <GlassMenuRadioItem key={one} value={one} closeOnSelect>
            {labels.operators[one]}
          </GlassMenuRadioItem>
        ))}
      </GlassMenuRadioGroup>
    </GlassContextMenuContent>
  )
}

// ── A condition ─────────────────────────────────────────────────────────────

type Size = NonNullable<GlassFiltersProps<never>['size']>
/** One height for the row: the button, the chips (`lg` is a chip a little larger than Chip's own), and the words. */
const SIZE: Record<Size, { chip: GlassChipSize; box: string; part: string; add: string; soft: SoftSize; word: string }> = {
  sm: { chip: 'md', box: '', part: 'h-6!', add: 'h-7! gap-1! ps-2.5! pe-3! text-[13px]! [&_svg]:size-3.5!', soft: 'sm', word: 'h-7 text-[13px]' },
  md: { chip: 'lg', box: '', part: 'h-6!', add: 'h-8! gap-1.5! ps-3! pe-3.5! text-sm! [&_svg]:size-3.5!', soft: 'md', word: 'h-8 text-[13px]' },
  lg: { chip: 'lg', box: 'h-10! text-[15px]!', part: 'h-7!', add: 'h-10! gap-1.5! ps-3.5! pe-4.5!', soft: 'lg', word: 'h-10 text-sm' },
}
/** A part of a chip that is pressed to change it, in the chip's own type: its fill, under the pointer and while what it opened is there, reaches 6 px past its word, over the space beside it. (Its ring is inside, or the chip would cut it. The chip dims both when it is off.) */
const PART = '-ms-1 px-1.5! text-[length:inherit]! enabled:hover:bg-current/10 data-[open]:bg-current/10 focus-visible:-outline-offset-2!'

/**
 * Where a chip has less room than its words, each ends in dots, the way of comparing first, then the value, the name last;
 * and each keeps room for a letter or two before them, or a browser cuts the letter and shows no dots. What is that short stays whole.
 * (The shares are that far apart because a word that gives way by a hundredth of a px has its dots, too.)
 */
const CUT = {
  how: (words: string, last: boolean) => (last ? 'min-w-0 shrink!' : words.length > 3 ? 'min-w-[min(3.25rem,32%)] shrink-[1e10]!' : ''),
  what: (words: string) => (words.length > 3 ? 'min-w-10 shrink-[1e5]!' : ''),
}

type ConditionProps = {
  field: GlassFilterField
  filter: GlassFilter
  /** It is not whole, and goes if its pane closes like that. */
  draft: boolean
  /** What it was before another way to compare was looked at: it is that again if its pane closes without a value. */
  was?: GlassFilter
  open: boolean
  onOpen: (open: boolean) => void
  onFilter: (filter: GlassFilter) => void
  onRemove: () => void
  onBack: () => void
  /** Where the focus goes when it is given up. */
  add: RefObject<HTMLButtonElement | null>
  size: Size
  disabled: boolean
  locale: string
  labels: GlassFiltersLabels
}

function Condition({ field, filter, draft, was, open, onOpen, onFilter, onRemove, onBack, add, size, disabled, locale, labels }: ConditionProps) {
  const popup = useGlassPopup({ opening: 'grow' })
  const how = useRef<HTMLButtonElement>(null)
  const what = useRef<HTMLButtonElement>(null)
  const pane = useRef<HTMLDivElement>(null)
  /** The first field that has nothing in it yet, or the first. */
  const input = () => {
    const all = [...(pane.current?.querySelectorAll<HTMLElement>('[data-glass-filter-value] :is(input,[tabindex="0"])') ?? [])]
    return all.find((one) => one instanceof HTMLInputElement && !one.value) ?? all[0]
  }
  const s = SIZE[size]
  const { operator, value } = filter
  const several = operatorsOf(field).length > 1
  const [compares, says] = [labels.operators[operator], isBare(operator) ? '' : wordsOf(field, value, locale, labels)]
  const change = (next: GlassFilterOperator) => {
    const now = { ...filter, operator: next, value: valueFor(next, filter) }
    onFilter(now)
    // (A way to compare that asks for a value that is not there opens the pane for it; one that needs none shuts it.)
    if (isBare(next)) onOpen(false)
    else if (!isWhole(now)) onOpen(true)
  }
  return (
    <Popover
      open={open}
      onOpenChange={onOpen}
      onOpenChangeComplete={(isOpen) => {
        if (isOpen || !draft) return
        if (was) onBack()
        else onRemove()
      }}
    >
      <GlassMenu>
        <GlassChip size={s.chip} icon={field.icon} onRemove={onRemove} removeLabel={labels.remove} disabled={disabled} className={`min-w-0 shrink! ${s.box}`}>
          <span className="flex min-w-0 items-center gap-[7px]">
            <span className="min-w-7 truncate">{field.label}</span>
            {several ? (
              <GlassMenuTrigger asChild>
                <GlassSoftButton ref={how} size="sm" variant="bare" disabled={disabled} className={`font-normal! data-[open]:opacity-100 disabled:opacity-70! block! truncate ${isBare(operator) ? '' : '-me-1.5'} ${CUT.how(compares, isBare(operator))} ${s.part} ${PART}`}>
                  {compares}
                </GlassSoftButton>
              </GlassMenuTrigger>
            ) : (
              <span className={`truncate font-normal opacity-70 ${CUT.how(compares, isBare(operator))}`}>{compares}</span>
            )}
            {!isBare(operator) && (
              <PopoverTrigger ref={what} data-glass-pick="" disabled={disabled} className={`${softButton('sm', 'bare')} ${CUT.what(says)} opacity-100! ${s.part} ${PART}`}>
                <span className="max-w-48 truncate">{says}</span>
              </PopoverTrigger>
            )}
          </span>
        </GlassChip>
        <OperatorMenu field={field} operator={operator} labels={labels} onOperator={change} />
      </GlassMenu>
      <PopoverContent
        ref={pane}
        data-glass-popup=""
        data-glass-skip=""
        align="start"
        sideOffset={8}
        collisionPadding={8}
        initialFocus={input}
        finalFocus={() => (draft && !was ? add : what.current && !(was && isBare(was.operator)) ? what : how).current}
        className={`group/glass flex ${OPENED_ROOM} flex-col ${SURFACE_INK} ${field.type === 'date' ? '' : 'w-72 max-w-[calc(100vw-1rem)]'} ${field.type === 'options' || field.type === 'boolean' ? 'rounded-[26px]' : 'rounded-[32px]'}`}
        onKeyDown={(event) => {
          // (Not the Enter of a form around it.)
          if (event.key !== 'Enter' || event.defaultPrevented || isComposing(event) || !(event.target instanceof HTMLInputElement)) return
          event.preventDefault()
          onOpen(false)
        }}
      >
        <GlassPopupSurface popup={popup} />
        {/* It grows out of the word that was pressed: the point is as GlassContextMenu's. */}
        <span aria-hidden className="pointer-events-none absolute -top-6 -left-6 size-12 [translate:var(--transform-origin)]">
          <GlassPopupAnchor popup={popup} bare />
        </span>
        <div data-glass-list="" className={`flex min-h-0 flex-col gap-2 overflow-y-auto overscroll-contain rounded-[inherit] p-3 ${NO_BARS}`}>
          <div className="flex h-8 shrink-0 items-center gap-2 ps-3.5">
            <PopoverTitle className="truncate text-base font-semibold tracking-tight">{field.label}</PopoverTitle>
            {several ? (
              <GlassMenu>
                <GlassMenuTrigger asChild>
                  <GlassSoftButton className="gap-1! pe-2.5!">
                    {labels.operators[operator]}
                    <Glyph name="chevron-down" className="size-4! opacity-60" />
                  </GlassSoftButton>
                </GlassMenuTrigger>
                <OperatorMenu field={field} operator={operator} labels={labels} onOperator={change} finalFocus={input} />
              </GlassMenu>
            ) : (
              <span className="text-[13px] opacity-70">{labels.operators[operator]}</span>
            )}
          </div>
          <div data-glass-filter-value="" className="min-h-0">
            {!isBare(operator) && <Editor field={field} operator={operator} value={value} onValue={(next) => onFilter({ ...filter, value: next })} onDone={() => onOpen(false)} locale={locale} labels={labels} />}
          </div>
        </div>
        <GlassScrollBar />
      </PopoverContent>
    </Popover>
  )
}

// ── The row ─────────────────────────────────────────────────────────────────

const NONE: GlassFilter[] = []
/** What was written stays this long (ms) after its pane has shut, for a `value` of yours that comes later. */
const LATE = 500
/** What the arrow keys go along: the row's own controls, not those of a pane that is open. */
const STOPS = ':is([data-glass-filter],[data-glass-chip] button):enabled:not([inert] *)'

/**
 * A key for each condition, which it keeps while others come and go and while its own value is
 * written; also where you read them from the address of the page, new objects every time.
 */
function useKeys(list: GlassFilter[]) {
  const last = useRef<{ said: string; field: string; key: number }[]>([])
  const count = useRef(0)
  const left = [...last.current]
  const take = (field: string, said?: string) => {
    const i = left.findIndex((one) => one.field === field && (said === undefined || one.said === said))
    return i < 0 ? undefined : left.splice(i, 1)[0].key
  }
  // First those that are as they were; then one that has changed is the one of its field that is left.
  const said = list.map((filter) => JSON.stringify(filter))
  const same = list.map(({ field }, i) => take(field, said[i]))
  const keys = list.map(({ field }, i) => ({ said: said[i], field, key: same[i] ?? take(field) ?? ++count.current }))
  useLayoutEffect(() => {
    last.current = keys
  })
  return keys.map(({ key }) => key)
}

export function GlassFilters<Row>({
  fields,
  value: given,
  defaultValue = NONE,
  onValueChange,
  match: givenMatch,
  defaultMatch = 'all',
  onMatchChange,
  results,
  total,
  size = 'md',
  disabled = false,
  labels: own,
  locale: ownLocale,
  className = '',
  ...rest
}: GlassFiltersProps<Row>) {
  const [held, setHeld] = useValue(given, defaultValue, onValueChange)
  // What was written in a pane, as you were told it, until your `value` says it too: that may come later
  // (from the address of the page, in a transition), and the pane and its letters do not wait for it.
  // `told` are the values you have had meanwhile. Any other is a change of your own, and counts.
  const [ahead, setAhead] = useState<{ list: GlassFilter[]; told: string[] } | null>(null)
  if (ahead) {
    const now = JSON.stringify(held)
    if (now === JSON.stringify(ahead.list) || !ahead.told.includes(now)) setAhead(null)
  }
  const value = ahead?.list ?? held
  const [match, setMatch] = useValue(givenMatch, defaultMatch, onMatchChange)
  // The one that is not whole: it stands where it will be, and you are not told of it.
  const [draft, setDraft] = useState<{ at: number; filter: GlassFilter; fresh?: boolean; was?: GlassFilter } | null>(null)
  const standing = useRef(draft)
  standing.current = draft
  /** The key of the one whose pane is open: its place changes when one before it goes. */
  const [open, setOpen] = useState<number | null>(null)
  const locale = usePageLocale(ownLocale)
  const row = useRef<HTMLDivElement>(null)
  const add = useRef<HTMLButtonElement>(null)
  useRoving(row, STOPS)
  useComings(row, { folds: true, ends: true })

  const labels: GlassFiltersLabels = { ...LABELS, ...own, operators: { ...LABELS.operators, ...own?.operators } }
  const s = SIZE[size]
  const plain: GlassFilterField[] = fields
  const list = draft ? [...value.slice(0, draft.at), draft.filter, ...value.slice(draft.at)] : value
  const keys = useKeys(list)
  const opened = open !== null && keys.includes(open)
  const setValue = (next: GlassFilter[]) => {
    if (opened || ahead) setAhead({ list: next, told: [...(ahead?.told ?? [JSON.stringify(held)]), JSON.stringify(next)] })
    setHeld(next)
  }
  // (A `value` that has not taken it by then is not going to.)
  useEffect(() => {
    if (!ahead || opened) return
    const late = setTimeout(() => setAhead(null), LATE)
    return () => clearTimeout(late)
  }, [ahead, opened])

  /** The one at `i`, changed, or taken away. */
  const change = (i: number, filter: GlassFilter | null) => {
    const others = list.filter((one, at) => at !== i && one !== draft?.filter)
    const whole = filter && isWhole(filter)
    const at = draft && draft.at < i ? i - 1 : i
    // (Another way to compare that wants a value first can be given up. One whose value was taken away is not.)
    const was = draft?.at === i ? draft.was : filter && filter.operator !== list[i].operator ? list[i] : undefined
    if (filter && !whole) setDraft({ at, filter, was })
    else if (draft?.at === i) setDraft(null)
    else if (draft && !filter && i < draft.at) setDraft({ ...draft, at: draft.at - 1 })
    // (Of a draft that is still one, or is given up, there is nothing to tell.)
    if (whole || draft?.at !== i) setValue(whole ? [...others.slice(0, at), filter, ...others.slice(at)] : others)
  }
  const start = (field: GlassFilterField) => {
    const [operator] = operatorsOf(field)
    const filter = { field: field.id, operator, value: null }
    if (isWhole(filter)) return setValue([...value, filter])
    setDraft({ at: value.length, filter, fresh: true })
  }
  // (Once its chip is there: a pane that is born open does not take the focus.)
  useEffect(() => {
    if (draft?.fresh) setOpen(keys[draft.at])
  }, [draft])
  useEffect(() => {
    if (disabled) setOpen(null)
  }, [disabled])

  const known = list.flatMap((filter, i) => {
    const field = plain.find(({ id }) => id === filter.field)
    return field ? [{ field, filter, i }] : []
  })
  const word = match === 'all' ? labels.and : labels.or
  const width = ownWidth(className) ? '' : 'w-full'
  return (
    <div className={`flex min-w-0 items-start gap-3 ${width} ${className}`} {...rest}>
      {/* (Under a finger its rows stand further apart, or a button would take the presses of the one above it.) */}
      <div ref={row} role="toolbar" aria-label={labels.filters} className={`relative flex min-w-0 flex-1 flex-wrap gap-2 ${size === 'sm' ? 'pointer-coarse:gap-y-4' : 'pointer-coarse:gap-y-3'}`}>
        <span className="inline-flex">
          <GlassMenu>
            <GlassMenuTrigger ref={add} data-glass-filter="" disabled={disabled} className={`${s.add} pointer-coarse:after:absolute pointer-coarse:after:inset-x-0 pointer-coarse:after:-inset-y-1.5`}>
              <Glyph name="plus" />
              {labels.add}
            </GlassMenuTrigger>
            <GlassMenuContent>
              {plain.map((field) => (
                <GlassMenuItem key={field.id} onSelect={() => start(field)}>
                  {field.icon}
                  {field.label}
                </GlassMenuItem>
              ))}
            </GlassMenuContent>
          </GlassMenu>
        </span>
        {known.map(({ field, filter, i }, n) => (
          <span key={keys[i]} className="relative inline-flex max-w-full min-w-0 items-center gap-2">
            {/* (The first has none. Where the one before it goes, its word leaves with that one: it stands where it was, before the chip, and takes no room.) */}
            <GlassSoftButton
              size={s.soft}
              variant="bare"
              data-glass-filter={n ? '' : undefined}
              inert={!n}
              disabled={disabled}
              aria-label={`${word}, ${match === 'all' ? labels.all : labels.any}`}
              onClick={() => setMatch(match === 'all' ? 'any' : 'all')}
              className={`px-2! font-normal! ${INK} ${n ? '-mx-1' : 'absolute! end-full me-1 opacity-0! motion-reduce:transition-none!'}`}
            >
              {word}
            </GlassSoftButton>
            <Condition
              field={field}
              filter={filter}
              draft={draft?.at === i}
              was={draft?.at === i ? draft.was : undefined}
              open={open === keys[i]}
              onOpen={(next) => setOpen((was) => (next ? keys[i] : was === keys[i] ? null : was))}
              onFilter={(next) => change(i, next)}
              onRemove={() => change(i, null)}
              // (A pane also finishes closing when its chip has been taken away: then there is nothing to go back to.)
              onBack={() => standing.current?.was && change(i, standing.current.was)}
              add={add}
              size={size}
              disabled={disabled}
              locale={locale}
              labels={labels}
            />
          </span>
        ))}
        {list.length > 1 && (
          <GlassSoftButton
            size={s.soft}
            variant="bare"
            data-glass-filter=""
            disabled={disabled}
            onClick={() => {
              setDraft(null)
              setValue(NONE)
            }}
            className={`px-2.5! ${INK}`}
          >
            {labels.clear}
          </GlassSoftButton>
        )}
      </div>
      {results !== undefined && (
        <p role="status" className={`flex shrink-0 items-center tabular-nums ${s.word} ${QUIET}`}>
          {labels.results(results, total)}
        </p>
      )}
    </div>
  )
}

export default GlassFilters

'use client'

// GlassTransferList — two lists side by side: what there is, and what has been taken from it.
//
//   ☐ Available          2 of 6        ☐ Chosen                2
//   | Projector            ✓ |         | Coffee                 |
//   | Whiteboard             |   (›)   | Tea                    |      tick some, press the arrow, and they
//   | Microphone           ✓ |   (‹)   |                        |      go over; a double press sends one alone
//
//   <GlassTransferList
//     aria-label="For the room"
//     options={[{ value: 'tea', label: 'Tea' }, { value: 'coffee', label: 'Coffee' }]}
//     defaultValue={['tea']}
//   />
//
// `value` holds what is in the second list, in the order of `options`, and that is the order on both sides: what is
// sent back stands where it stood. `filterable` puts a field over each list; what it hides stays ticked, and goes
// along. In a place narrower than 480 px the lists stand one above the other, and the arrows point up and down.
//
// The lists are GlassListbox, two panes however many rows; the arrows are GlassButtons. UI SDK owns what the
// lists do (the keys, typing to an option, ARIA); what goes over, the form and the motion are written here. With `name`
// a form gets one entry for each. Needs @ui-sdk/core and @ui-sdk/react. Under reduced motion rows are at their
// places at once. Without WebGL2 the panes and the arrows are frosted ones. COPY VERBATIM. MIT, see LICENSE.

import { Field, useFieldControl } from '@ui-sdk/react/field'
import { matchRanges } from '@ui-sdk/react/text-match'
import { useId, useImperativeHandle, useLayoutEffect, useRef, useState, type HTMLAttributes, type Ref } from 'react'

import { CheckboxPlain } from './controls/Checkbox'
import { tellForm, useReset } from './controls/shared'
import { BUTTON_SQUARE, GlassButton } from './glass-button'
import { GlassEmptyState } from './glass-empty-state'
import { GlassInput } from './glass-input'
import { GlassListbox, type GlassListboxOption, type GlassListboxProps } from './glass-listbox'
import { fills, Glyph, INK, ownHeight, QUIET, SLIDE, still, useAnswers } from './glass-parts'

export type GlassTransferListProps<V extends string = string> = {
  /** All there is, in order, as GlassListbox takes it: `value`, `label`, and if you like `description`, `icon`, `trailing`, `group`, `disabled` (it stays on its side). */
  options: GlassListboxOption<V>[]
  /** What is in the second list (yours to keep, with `onValueChange`). */
  value?: V[]
  /** What is in it at first. */
  defaultValue?: V[]
  /** Runs with what is in it now, in the order of `options`. */
  onValueChange?: (value: V[]) => void
  /** The name of the first list. Default `Available`. */
  fromLabel?: string
  /** The name of the second one. Default `Chosen`. */
  toLabel?: string
  /** A field over each list: only what has every word in it is shown. Default false. */
  filterable?: boolean
  /** In those fields. Default `Filter`. */
  filterLabel?: string
  /** The accessible name of the button that empties one. Default `Clear the filter`. */
  clearFilterLabel?: string
  /** The accessible name of the arrow to the second list. Default `Add`. */
  addLabel?: string
  /** And of the one back. Default `Remove`. */
  removeLabel?: string
  /** The accessible name of the box over a list, before the list's own. Default `Select all`. */
  selectAllLabel?: string
  /** Beside a list's name. Default `6`, or `2 of 6` while some are ticked. */
  countLabel?: (ticked: number, all: number) => string
  /** What a screen reader hears once some have gone over. Default `2 moved to Chosen`. */
  movedLabel?: (count: number, list: string) => string
  /** Shown in a list with nothing in it. Default `Nothing here`. */
  empty?: GlassListboxProps['empty']
  /** Shown where nothing matches the filter. Default `Nothing matches “ana”`. */
  noMatchLabel?: (filter: string) => string
  /** Rows of 32, 40 or 48 px. Default `md`. */
  size?: GlassListboxProps['size']
  /** A form gets one entry under this name for each in the second list. Default: the name of the GlassField around it. */
  name?: string
  /** The id of a form elsewhere on the page. */
  form?: string
  /** The form asks for one at least. Default false. */
  required?: boolean
  /** Default false. */
  disabled?: boolean
  /** It can be read, and nothing goes over. Default false. */
  readOnly?: boolean
  ref?: Ref<HTMLDivElement>
  /** On the whole: its width (that of its place by default), its height (`h-96`; the lists are 15rem high by default). */
  className?: string
} & Omit<HTMLAttributes<HTMLDivElement>, 'defaultValue' | 'children' | 'className' | 'onChange'>

const NOBODY: never[] = []
/** At most this many rows of a list slide, and only those in sight. */
const MOST = 60

type Side = 'from' | 'to'

const rowsOf = (root: HTMLElement, side: Side) => root.querySelector<HTMLElement>(`[data-transfer=${side}] [role=listbox]`)
const placesOf = (list: HTMLElement | null, options: { value: string }[]) => {
  const rows = [...(list?.querySelectorAll<HTMLElement>('[role=option]') ?? [])]
  return new Map(rows.map((row, i) => [options[i]?.value, { row, y: row.offsetTop }]))
}

export function GlassTransferList<V extends string = string>({
  options,
  value: given,
  defaultValue = NOBODY,
  onValueChange,
  fromLabel = 'Available',
  toLabel = 'Chosen',
  filterable = false,
  filterLabel = 'Filter',
  clearFilterLabel = 'Clear the filter',
  addLabel = 'Add',
  removeLabel = 'Remove',
  selectAllLabel = 'Select all',
  countLabel = (ticked, all) => (ticked ? `${ticked} of ${all}` : String(all)),
  movedLabel = (count, list) => `${count} moved to ${list}`,
  empty = 'Nothing here',
  noMatchLabel = (filter) => `Nothing matches “${filter}”`,
  size = 'md',
  name,
  form,
  required = false,
  disabled = false,
  readOnly = false,
  ref,
  className = '',
  ...rest
}: GlassTransferListProps<V>) {
  const id = useId()
  const field = useFieldControl()
  const root = useRef<HTMLDivElement>(null)
  useImperativeHandle(ref, () => root.current as HTMLDivElement, [])
  const off = disabled || !!field?.disabled

  // ── What is where ──
  // (What is shown goes before your answer, so that two quick presses both count; one that you refuse goes back.)
  const [held, setHeld] = useState<V[]>(given ?? defaultValue)
  const latest = useRef({ held, given })
  latest.current = { held, given }
  const answers = useAnswers<string>(
    given && JSON.stringify(given),
    () => JSON.stringify(latest.current.held),
    () => latest.current.given && setHeld(latest.current.given),
  )
  const chosen = new Set<string>(held)
  const sides: Record<Side, GlassListboxOption<V>[]> = { from: options.filter((o) => !chosen.has(o.value)), to: options.filter((o) => chosen.has(o.value)) }

  const [ticked, setTicked] = useState<readonly V[]>(NOBODY)
  const [filters, setFilters] = useState<Record<Side, string>>({ from: '', to: '' })
  const [said, setSaid] = useState('')
  const shows = (side: Side) => {
    const words = filterable ? filters[side].trim().split(/\s+/).filter(Boolean) : []
    return words.length ? sides[side].filter(({ label, description }) => words.every((word) => matchRanges(typeof description === 'string' ? `${label}\n${description}` : label, word, 'contains').length)) : sides[side]
  }
  const shown = { from: shows('from'), to: shows('to') }
  /** Those of a side that are ticked and can go. */
  const goes = (side: Side) => sides[side].filter((o) => !o.disabled && ticked.includes(o.value)).map((o) => o.value)

  // Where the rows stood before some went over: the others slide from there, and those that have come fade in.
  const stood = useRef<Record<Side, ReturnType<typeof placesOf>> | null>(null)
  const sent = useRef<HTMLSelectElement>(null)
  const tells = useRef(false)
  const move = (values: V[], side: Side) => {
    const now = new Set<string>(latest.current.held)
    const going = values.filter((one) => now.has(one) === (side === 'to'))
    if (!going.length || off || readOnly || !root.current) return
    for (const one of going) if (!now.delete(one)) now.add(one)
    // (What is in your value and not among the options stays in it.)
    const known = new Set<string>(options.map((o) => o.value))
    const next = [...options.filter((o) => now.has(o.value)).map((o) => o.value), ...latest.current.held.filter((one) => !known.has(one))]
    const mine = { from: placesOf(rowsOf(root.current, 'from'), shown.from), to: placesOf(rowsOf(root.current, 'to'), shown.to) }
    stood.current = mine
    setTimeout(() => stood.current === mine && (stood.current = null), 100)
    latest.current.held = next
    tells.current = true
    answers(JSON.stringify(next))
    setHeld(next)
    setTicked((all) => all.filter((one) => !going.includes(one)))
    // (The same words twice would be no news to a screen reader.)
    const words = movedLabel(going.length, side === 'from' ? toLabel : fromLabel)
    setSaid((last) => (last === words ? `${words}\u00a0` : words))
    onValueChange?.(next)
  }

  useLayoutEffect(() => {
    if (tells.current) tellForm(sent.current, 'input', 'change')
    tells.current = false
    const was = stood.current
    stood.current = null
    if (!was || !root.current) return
    for (const side of ['from', 'to'] as const) {
      const list = rowsOf(root.current, side)
      if (!list) continue
      const now = placesOf(list, shown[side])
      const come = [...now].filter(([value]) => !was[side].has(value)).map(([, { row }]) => row)
      // (What came stands in sight: the first of it.)
      const first = come[0]
      const frame = { top: list.scrollTop, bottom: list.scrollTop + list.clientHeight }
      if (first && !come.some((row) => row.offsetTop >= frame.top && row.offsetTop + row.offsetHeight <= frame.bottom)) list.scrollTop = first.offsetTop - list.clientHeight / 2
      const seen = (y: number) => y < list.scrollTop + list.clientHeight && y + 60 > list.scrollTop
      let n = 0
      for (const [value, { row, y }] of now) {
        if (n > MOST) break
        const old = was[side].get(value)
        if (!old) {
          if (seen(y) && ++n) row.animate({ opacity: [0, 1] }, { duration: 150, easing: 'ease-out' })
        } else if (old.y !== y && (seen(y) || seen(old.y)) && !still() && ++n) row.animate({ translate: [`0 ${Math.max(-list.clientHeight, Math.min(list.clientHeight, old.y - y))}px`, '0 0'] }, SLIDE)
      }
    }
  }, [held])

  useReset(root, () => {
    if (given === undefined) {
      latest.current.held = defaultValue
      setHeld(defaultValue)
    }
    setTicked(NOBODY)
    setFilters({ from: '', to: '' })
  })
  // (The browser's own reset empties it. Its options are all chosen, always.)
  useLayoutEffect(() => {
    for (const option of sent.current?.options ?? []) option.selected = option.defaultSelected = true
  })

  const high = ownHeight(className)
  const side = (which: Side) => {
    const label = which === 'from' ? fromLabel : toLabel
    const all = sides[which]
    const can = shown[which].filter((o) => !o.disabled)
    const on = can.filter((o) => ticked.includes(o.value)).length
    const count = goes(which).length
    const nothing = all.length > 0 && !shown[which].length ? <GlassEmptyState size="sm" kind="search" title={noMatchLabel(filters[which].trim())} className="m-auto py-0" /> : typeof empty === 'string' ? <GlassEmptyState size="sm" title={empty} className="m-auto py-0" /> : <div className="m-auto p-3">{empty}</div>
    const own = `${id}-${which}`
    return (
      <div data-transfer={which} className={`flex min-h-0 min-w-0 flex-1 basis-0 flex-col gap-2 ${high ? '' : '@max-[480px]/transfer:flex-none'}`}>
        <div className="flex min-h-6 items-center gap-2.5 px-1 text-sm">
          <CheckboxPlain
            id={`${own}-all`}
            form={form}
            checked={on > 0 && on === can.length}
            mixed={on > 0 && on < can.length}
            disabled={off || readOnly || !can.length}
            aria-label={selectAllLabel}
            aria-labelledby={`${own}-all ${own}-name`}
            onChange={() => {
              const those = can.map((o) => o.value)
              setTicked((now) => (on < can.length ? [...new Set([...now, ...those])] : now.filter((one) => !those.includes(one))))
            }}
          />
          <span id={`${own}-name`} className="min-w-0 flex-1 truncate font-medium">
            {label}
          </span>
          <span dir="auto" className={`shrink-0 text-[13px] tabular-nums ${QUIET}`}>{countLabel(count, all.length)}</span>
        </div>
        {filterable && (
          <GlassInput
            id={`${own}-filter`}
            size="sm"
            form={form}
            name=""
            value={filters[which]}
            onValueChange={(text) => setFilters((now) => ({ ...now, [which]: text }))}
            // (The rows are found already: Enter does not send a form around the list.)
            onKeyDown={(event) => event.key === 'Enter' && event.preventDefault()}
            start={<Glyph name="search" />}
            placeholder={filterLabel}
            aria-label={filterLabel}
            aria-labelledby={`${own}-filter ${own}-name`}
            autoComplete="off"
            spellCheck={false}
            enterKeyHint="search"
            clearLabel={clearFilterLabel}
            className="w-full"
          />
        )}
        <GlassListbox<V, true>
          id={`${own}-list`}
          aria-labelledby={`${own}-name`}
          multiple
          activation="manual"
          marks="check"
          name=""
          size={size}
          options={shown[which]}
          value={shown[which].filter((o) => ticked.includes(o.value)).map((o) => o.value)}
          onValueChange={(now) => {
            const here = new Set<string>(shown[which].map((o) => o.value))
            setTicked((all) => [...all.filter((one) => !here.has(one)), ...now])
          }}
          onDoubleClick={(event) => {
            const row = (event.target as Element).closest('[role=option]')
            const at = row ? [...event.currentTarget.querySelectorAll('[role=option]')].indexOf(row) : -1
            const one = shown[which][at]
            if (one && !one.disabled) move([one.value], which)
          }}
          empty={nothing}
          disabled={off}
          readOnly={readOnly}
          className={high ? 'min-h-0 flex-1' : 'h-60 @max-[480px]/transfer:h-48'}
        />
      </div>
    )
  }
  const arrow = (from: Side) => {
    const none = off || readOnly || !goes(from).length
    return (
      <GlassButton
        type="button"
        className={BUTTON_SQUARE.md}
        // (Not `disabled`: it has the focus as the last ones go over, and would lose it.)
        aria-disabled={none || undefined}
        aria-label={from === 'from' ? addLabel : removeLabel}
        aria-describedby={`${id}-${from === 'from' ? 'to' : 'from'}-name`}
        onClick={() => !none && move(goes(from), from)}
      >
        <Glyph name={from === 'from' ? 'chevron-right' : 'chevron-left'} className="@max-[480px]/transfer:rotate-90 rtl:@max-[480px]/transfer:-rotate-90" />
      </GlassButton>
    )
  }

  const names = { ...rest, id: rest.id ?? id }
  return (
    <div role="group" {...(field ? field.props(names) : names)} ref={root} onChange={(event) => event.target !== (sent.current as EventTarget | null) && event.stopPropagation()} className={`@container/transfer [:where(&)]:relative flex min-w-0 flex-col [:where(&)]:text-start ${INK} ${fills(className)} ${className}`}>
      {/* (A Field of its own: the one around it names the whole, and not the first of what is in it.) */}
      <Field disabled={off} className="flex min-h-0 flex-1 gap-3 @max-[480px]/transfer:flex-col">
        {side('from')}
        {/* (In the middle of the lists, and not of what stands over them.) */}
        <div className={`flex shrink-0 flex-col justify-center gap-2 ${filterable ? 'pt-18' : 'pt-8'} @max-[480px]/transfer:flex-row @max-[480px]/transfer:pt-0`}>
          {arrow('from')}
          {arrow('to')}
        </div>
        {side('to')}
      </Field>
      {/* What a form reads and checks, and where the browser points if there is none yet. */}
      <select ref={sent} multiple name={name ?? field?.name} form={form} required={required} disabled={off} aria-hidden tabIndex={-1} onFocus={() => root.current?.querySelector<HTMLElement>('[role=option]')?.focus()} className="pointer-events-none absolute bottom-0 left-1/2 size-px appearance-none overflow-hidden opacity-0">
        {held.map((one) => (
          <option key={one} value={one} />
        ))}
      </select>
      <span role="status" className="sr-only fixed!">
        {said}
      </span>
    </div>
  )
}

export default GlassTransferList

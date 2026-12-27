'use client'

// GlassMultiSelect — a field that collects several values out of a list.
//
//   ( [ Design × ] [ Research × ]  |        ⌄ )     what is chosen stands before the caret, as chips
//   ( [ Design × ] [ Research × ] [ Legal × ] )
//   ( [ Finance × ]  |                      ⌄ )     no room left on the line: the glass grows by one
//   ( 3 selected  |                         ⌄ )     `summary`: a count, and always one line
//
//   <GlassField name="teams">
//     <GlassFieldLabel>Teams</GlassFieldLabel>
//     <GlassMultiSelect options={teams} selectAll className="w-full" />
//   </GlassField>
//
// It is GlassCombobox for many: the same field, the same list, the same `options` and `loadOptions`.
// The list stays open while you choose, and a check marks what is taken. Backspace in the empty
// field takes back the last one in two presses: the first marks it, the second removes it. ← goes
// into the chips. An option whose whole name is written is taken as the field is left, and one the
// browser fills in at once. `max` stops at a number and says so in the list. Each value is sent with the
// form under `name`. Words of the visitor's own, in no list, are a GlassTagsInput.
//
// UI SDK's Combobox owns the behaviour (the values, the keys of the list and of the chips, the form,
// ARIA), GlassFieldList the list, GlassInputGroup the field, whose glass follows its lines, and
// GlassChip the chips. Needs @ui-sdk/core and @ui-sdk/react.
// Without WebGL2 it is a plain frosted field and list.
// COPY VERBATIM. MIT, see LICENSE.

import { Combobox, ComboboxChip, ComboboxChips, ComboboxInput, ComboboxSelectAll, type ComboboxProps } from '@ui-sdk/react/combobox'
import { useRef, useState, type ComponentProps } from 'react'

import { GlassChip, useComings, type GlassChipSize } from './glass-chip'
import { FieldChevron } from './glass-combobox'
import { GlassFieldList, LIST_ROW, ListCheck, placed, useFieldOptions, type GlassFieldFilter, type GlassFieldListProps, type GlassFieldOption, type GlassLoadOptions } from './glass-field-list'
import type { GlassInputSize } from './glass-input'
import { GlassInputGroup, INPUT_TEXT, type GlassInputGroupProps } from './glass-input-group'
import { useValue } from './glass-parts'

export type GlassMultiSelectOption<V extends string = string> = GlassFieldOption<V>

export type GlassMultiSelectProps<V extends string = string> = {
  /** The choices, in order. */
  options?: GlassMultiSelectOption<V>[]
  /** Fetches the choices for what is typed, as GlassCombobox's. */
  loadOptions?: GlassLoadOptions<V>
  /** What finds an option for what is typed, in place of its letters: `true` or `false`, or a score over 0 that ranks it. Default: its name, its second line, its group and its `keywords`. */
  filter?: GlassFieldFilter
  /** The chosen values, when they are yours to keep, in the order they were chosen. */
  value?: V[]
  /** The values chosen at first, when the field keeps them itself. */
  defaultValue?: V[]
  /** Runs with the new values. */
  onValueChange?: (value: V[]) => void
  /** A row over the options takes them all, or those that match what is typed, and gives them back. Default false. */
  selectAll?: boolean
  /** The words of that row. Default `Select all`. */
  selectAllLabel?: string
  /** How many can be chosen at most: the others are then dimmed, and the list says why. */
  max?: number
  /** What it says. Default `No more than …`. */
  maxLabel?: (max: number) => string
  /** One line of text in place of the chips, for a field that must not grow. `true` says `3 selected`; a function says it in your words. Default false. */
  summary?: boolean | ((count: number) => string)
  /** What a screen reader says for a chip's remove button, before the chip's own words. Default `Remove`. */
  removeLabel?: string
  /** What a screen reader hears as the list changes and a chip goes: UI SDK's own option. Default its English words (`3 results`, `Design removed`). */
  announcement?: ComboboxProps<V, true>['announcement']
  readOnly?: boolean
  required?: boolean
  /** Each value is sent with the form under this name; a GlassField's `name` does it too. */
  name?: string
  /** The id of a form elsewhere on the page. */
  form?: string
  /** On the glass: its width (`w-80`, `w-full`; 18rem by default) and its corners (`rounded-*`). */
  className?: string
  /** On the native input inside. */
  inputClassName?: string
} & Pick<GlassInputGroupProps, 'size' | 'disabled' | 'shake'> &
  Pick<GlassFieldListProps, 'empty' | 'loadingLabel' | 'errorLabel' | 'retryLabel' | 'tempo' | 'surface'> &
  Omit<ComponentProps<typeof ComboboxInput>, 'className' | 'render' | 'size' | 'disabled' | 'required' | 'name' | 'form' | 'max'>

/**
 * The lines of the field: chips as far from the glass on every side as their round ends need to run
 * along its own, and an input as tall as they are. A field with none is as tall as an input, its
 * text where an input's is.
 */
export const LINES: Record<GlassInputSize, { chip: GlassChipSize; box: string; input: string }> = {
  sm: { chip: 'sm', box: 'min-h-[30px] py-[3px] has-[[data-glass-chip]:not([inert])]:-ms-[9px]', input: 'h-6' },
  md: { chip: 'md', box: 'min-h-[38px] py-[5px] has-[[data-glass-chip]:not([inert])]:-ms-[11px]', input: 'h-7' },
  lg: { chip: 'lg', box: 'min-h-[46px] py-[7px] has-[[data-glass-chip]:not([inert])]:-ms-[11px]', input: 'h-8' },
}
/** A chip that the next press of a key acts on: marked by Backspace, or reached with the arrow keys. */
export const MARKED = 'bg-[#1e6ef4]! text-white! [[data-glass-tone]_&]:text-white!'
const REACHED = 'has-[>span:focus]:bg-[#1e6ef4]! has-[>span:focus]:text-white! [[data-glass-tone]_&]:has-[>span:focus]:text-white! [&>span]:outline-none'
/** A chip in the field's glass: Search's soft fill, in the colour of the glass's own words. (A field that is off dims as a whole.) */
export const IN_FIELD = 'bg-current/10 opacity-100!'

const NONE: never[] = []

export function GlassMultiSelect<V extends string = string>({
  options,
  loadOptions,
  filter,
  value,
  defaultValue,
  onValueChange,
  selectAll = false,
  selectAllLabel = 'Select all',
  max,
  maxLabel = (most) => `No more than ${most}`,
  summary = false,
  removeLabel,
  empty,
  loadingLabel,
  errorLabel,
  retryLabel,
  announcement,
  placeholder,
  size = 'md',
  disabled = false,
  readOnly = false,
  required,
  name,
  form,
  shake,
  tempo,
  surface,
  className = '',
  inputClassName = '',
  onKeyDown,
  onBlur,
  ...rest
}: GlassMultiSelectProps<V>) {
  const list = useFieldOptions<V, true>(options, loadOptions, { max, filter })
  const [values, setValues] = useValue<V[]>(value === null ? NONE : value, defaultValue ?? NONE, onValueChange)
  const s = LINES[size]
  const lines = useRef<HTMLDivElement>(null)
  useComings(lines)
  // The last chip once Backspace has marked it: the next one takes it.
  const [mark, setMark] = useState<V | null>(null)
  const marked = mark !== null && mark === values.at(-1)
  // The one its own button took, which UI SDK says nothing of.
  const [gone, setGone] = useState<V | null>(null)
  const full = max !== undefined && values.length >= max
  const label = (v: V) => list.find(v)?.label ?? v
  const removed = (name: string) => (announcement ? announcement({ type: 'removed', label: name }) : `${name} removed`)
  const remove = (v: V) => {
    // (The focus was on its button, for whoever works without a pointer: it goes back to the field.)
    const held = lines.current?.contains(document.activeElement)
    setMark(null)
    setGone(v)
    list.controller.setValue(values.filter((other) => other !== v))
    if (held) list.controller.focus()
  }

  const chips = values.map((v, i) => (
    <ComboboxChip
      key={v}
      value={v}
      render={(props) => (
        <GlassChip
          {...props}
          size={s.chip}
          icon={list.find(v)?.icon}
          disabled={disabled}
          onRemove={readOnly ? undefined : () => remove(v)}
          removeLabel={removeLabel}
          tabStop={false}
          className={`${IN_FIELD} ${REACHED} ${marked && i === values.length - 1 ? MARKED : ''}`}
        >
          {label(v)}
        </GlassChip>
      )}
    />
  ))

  // Nothing more can be chosen and nothing is typed: the input asks for no room, or it would hold a line of its own open, empty.
  const spent = full && !summary && !list.query
  return (
    <Combobox<V, true>
      multiple
      {...list.root}
      value={value}
      defaultValue={defaultValue}
      onValueChange={setValues}
      maxSelected={max}
      autoHighlight
      announcement={announcement}
      disabled={disabled}
      readOnly={readOnly}
      required={required}
      name={name}
      form={form}
    >
      <GlassFieldList
        query={list.query}
        empty={empty}
        loadingLabel={loadingLabel}
        errorLabel={errorLabel}
        retryLabel={retryLabel}
        onRetry={list.reload}
        tempo={tempo}
        surface={surface}
        first={
          selectAll && (
            <ComboboxSelectAll style={placed(0)} className={LIST_ROW}>
              {selectAllLabel}
              <ListCheck />
            </ComboboxSelectAll>
          )
        }
        footer={
          <p role="status" className="px-3.5 text-[13px] leading-5 opacity-70 not-empty:pt-2 not-empty:pb-1.5">
            {full ? maxLabel(max) : null}
          </p>
        }
      >
        <GlassInputGroup {...list.field} size={size} disabled={disabled} shake={shake} className={className}>
          <ComboboxChips
            ref={lines}
            data-input-group-lines=""
            // (A press on a chip's button, or between the chips, leaves the caret in the field.)
            onMouseDown={(event) => event.target instanceof HTMLInputElement || event.preventDefault()}
            className={`relative flex min-w-0 flex-1 flex-wrap items-center gap-1 ${s.box}`}
          >
            {summary ? values.length > 0 && <span className="me-1 shrink-0 font-medium whitespace-nowrap">{summary === true ? `${values.length} selected` : summary(values.length)}</span> : chips}
            <ComboboxInput
              {...rest}
              render={list.input.render}
              placeholder={values.length ? undefined : placeholder}
              onKeyDown={(event) => {
                onKeyDown?.(event)
                list.input.onKeyDown(event)
                if (event.defaultPrevented) return
                const back = event.key === 'Backspace' && event.currentTarget.value === '' && values.length > 0 && !readOnly
                // Marked first. (Held down, it empties the text and stops there; what a summary counts is not taken unseen.)
                if (back && (!marked || event.repeat)) {
                  event.preventDefault()
                  if (event.repeat || summary) return
                  setMark(values[values.length - 1])
                  setGone(null)
                } else setMark(null)
              }}
              onBlur={(event) => {
                onBlur?.(event)
                setMark(null)
              }}
              // As wide as its text, on a line of its own where it does not fit after the chips.
              style={{ flexBasis: spent ? 0 : `${list.query.length + 1}ch` }}
              className={`max-w-full ${spent ? 'min-w-0!' : 'min-w-8!'} grow text-ellipsis ${s.input} ${spent ? '-ms-1' : values.length && !summary ? 'ms-1' : ''} ${INPUT_TEXT} ${inputClassName}`}
            />
            {/* What the first Backspace marked, or a chip's button took, for whoever does not see it. */}
            <span role="status" className="sr-only">
              {marked ? label(mark) : gone !== null && !values.includes(gone) ? removed(label(gone)) : ''}
            </span>
          </ComboboxChips>
          <FieldChevron readOnly={readOnly} />
        </GlassInputGroup>
      </GlassFieldList>
    </Combobox>
  )
}

export default GlassMultiSelect

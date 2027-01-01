'use client'

// GlassCombobox — a field you type in to find one value in a long list.
//
//   ( Search cities          ⌄ )          empty: a press or an arrow key opens the whole list
//   ( lis|                 ⌄ )  ( × )     typing: the list swells out of the field, narrowed to what matches
//      Lisbon     Portugal
//   ( Lisbon               ⌄ )  ( × )     chosen: its name stays in the field, the × pinches off its end
//
//   <GlassField name="city">
//     <GlassFieldLabel>City</GlassFieldLabel>
//     <GlassCombobox options={[{ value: 'lis', label: 'Lisbon' }]} placeholder="Search cities" className="w-full" />
//   </GlassField>
//
//   <GlassCombobox aria-label="Person" loadOptions={(query, signal) => findPeople(query, { signal })} />
//
// An option has a name, and may have an icon, a second line, a `group` and more words it is found
// by. `loadOptions` fetches them as you type; `options` beside it are what the list begins with.
// An option whose whole name is written is chosen when the field is left, and one the browser fills in
// at once; any other text goes back to the last choice. With `allowCustom` a row at the end takes it as it is. Name the field with a GlassField around it, or an `aria-label`.
//
// The glass, the text and the sizes are GlassInput's, and so is the clear button, a droplet of the
// field. The list is GlassFieldList's: Select's motion, out of the whole field. UI SDK's Combobox
// owns the behaviour (the caret stays in the field while the arrow keys go through the list, the
// form, ARIA); the kit's engine owns the material. Needs @ui-sdk/core and @ui-sdk/react.
// Without WebGL2 it is a plain frosted field and list.
// COPY VERBATIM. MIT, see LICENSE.

import { Combobox, ComboboxClear, ComboboxCreate, ComboboxInput, ComboboxTrigger, type ComboboxProps } from '@ui-sdk/react/combobox'
import { useLayoutEffect, useRef, useState, type ButtonHTMLAttributes, type ComponentProps, type ReactNode } from 'react'

import { GlassFieldList, LIST_ROW, placed, useFieldOptions, type GlassFieldFilter, type GlassFieldListProps, type GlassFieldOption, type GlassLoadOptions } from './glass-field-list'
import { GlassInputGroup, INPUT_TEXT, type GlassInputGroupProps } from './glass-input-group'
import { Glyph } from './glass-parts'

export type GlassComboboxOption<V extends string = string> = GlassFieldOption<V>

export type GlassComboboxProps<V extends string = string> = {
  /** The choices, in order. */
  options?: GlassComboboxOption<V>[]
  /** Fetches the choices for what is typed; `signal` is aborted when that changes. With `options` as well, those are what the list begins with; without, it is asked with an empty text when the list opens. */
  loadOptions?: GlassLoadOptions<V>
  /** What finds an option for what is typed, in place of its letters: `true` or `false`, or a score over 0 that ranks it. Default: its name, its second line, its group and its `keywords`. */
  filter?: GlassFieldFilter
  /** The chosen value, when it is yours to keep. `null`: none. */
  value?: V | null
  /** The value chosen at first, when the field keeps it itself. */
  defaultValue?: V | null
  /** Runs with the new value, `null` when it is cleared. */
  onValueChange?: (value: V | null) => void
  /** A row at the end of the list takes the text as it is written, when no option has that name: the value is then the text. Default false. */
  allowCustom?: boolean
  /** The words of that row. Default `Add “…”`. */
  customLabel?: (text: string) => string
  /** Inside the glass, before the text: an icon. The chosen option's own icon takes its place. */
  start?: ReactNode
  /** A clear button that pinches off the field's end as a droplet while there is text. Default true. */
  clearable?: boolean
  /** The clear button's accessible name. Default `Clear`. */
  clearLabel?: string
  /** What a screen reader hears as the list changes: UI SDK's own option. Default its English words (`3 results`). */
  announcement?: ComboboxProps<V>['announcement']
  readOnly?: boolean
  required?: boolean
  /** The value is sent with the form under this name; a GlassField's `name` does it too. */
  name?: string
  /** The id of a form elsewhere on the page. */
  form?: string
  /** On the glass: its width (`w-80`, `w-full`; 18rem by default) and its corners (`rounded-*`). */
  className?: string
  /** On the native input inside. */
  inputClassName?: string
} & Pick<GlassInputGroupProps, 'size' | 'disabled' | 'shake'> &
  Pick<GlassFieldListProps, 'empty' | 'loadingLabel' | 'errorLabel' | 'retryLabel' | 'tempo' | 'surface'> &
  Omit<ComponentProps<typeof ComboboxInput>, 'className' | 'render' | 'size' | 'disabled' | 'required' | 'name' | 'form'>

/** The clear button is UI SDK's, on the page also while there is nothing to clear: the droplet melts in with it. */
const Clear = (props: ButtonHTMLAttributes<HTMLButtonElement>) => <ComboboxClear keepMounted {...props} />

/** The mark of a list, at the field's end. A press on it opens and shuts the list; the keyboard has the arrow keys. */
export const FieldChevron = ({ readOnly }: { readOnly?: boolean }) => (
  // (Its field dims as a whole when it is off; where it is only read, the mark alone does.)
  <ComboboxTrigger aria-hidden disabled={readOnly || undefined} data-glass-pick="" className={`-my-px -me-2 grid h-[calc(100%+2px)] w-8 shrink-0 cursor-pointer place-items-center disabled:cursor-not-allowed ${readOnly ? 'opacity-40' : 'opacity-60'}`}>
    <Glyph name="chevron-down" className="size-4!" />
  </ComboboxTrigger>
)

export function GlassCombobox<V extends string = string>({
  options,
  loadOptions,
  filter,
  value,
  defaultValue,
  onValueChange,
  allowCustom = false,
  customLabel = (text) => `Add “${text}”`,
  start,
  clearable = true,
  clearLabel = 'Clear',
  empty = 'No results',
  loadingLabel,
  errorLabel,
  retryLabel,
  announcement,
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
  onFocus,
  onClick,
  ...rest
}: GlassComboboxProps<V>) {
  const list = useFieldOptions(options, loadOptions, { custom: allowCustom, filter })
  const [chosen, setChosen] = useState<V | null>(defaultValue ?? null)
  const [yours, setYours] = useState(false)
  if (value !== undefined && !yours) setYours(true)
  if (value !== undefined && value !== chosen) setChosen(value)
  const current = value !== undefined ? value : chosen
  // The name of what is chosen, once your code has taken it: a choice that is refused never shows.
  const text = list.text ?? (current === null ? '' : list.root.itemToLabel(current))
  const fresh = useRef(false)
  // (A name written into a field nobody has typed in yet comes as its default, which React does not note: it then takes the field's emptying for nothing new, and the choice stays. Written once more as its value, it is noted.)
  useLayoutEffect(() => {
    const input = list.field.ref.current?.querySelector('input')
    if (input && list.text === null) input.value = input.value
  }, [text])

  return (
    <Combobox<V>
      {...list.root}
      query={text}
      value={yours ? current : value}
      defaultValue={defaultValue}
      onValueChange={(next) => {
        setChosen(next)
        fresh.current = true
        onValueChange?.(next)
      }}
      // While typing, Enter takes the first match; opened on a choice, the arrow keys go from there.
      autoHighlight="selected"
      announcement={announcement}
      disabled={disabled}
      readOnly={readOnly}
      required={required}
      name={name}
      form={form}
    >
      <GlassFieldList
        query={list.query}
        chosen={current}
        empty={allowCustom && list.query ? null : empty}
        loadingLabel={loadingLabel}
        errorLabel={errorLabel}
        retryLabel={retryLabel}
        onRetry={list.reload}
        tempo={tempo}
        surface={surface}
        last={
          allowCustom && (
            <ComboboxCreate onCreate={list.create} style={placed(7)} className={LIST_ROW}>
              {(state) => (
                <>
                  <Glyph name="plus" />
                  <span className="truncate">{customLabel(state.query)}</span>
                </>
              )}
            </ComboboxCreate>
          )
        }
      >
        <GlassInputGroup {...list.field} size={size} disabled={disabled} shake={shake} droplet={clearable ? { out: text !== '' && !disabled && !readOnly, as: Clear, 'aria-label': clearLabel } : undefined} className={className}>
          {(current !== null && list.text === null && list.find(current)?.icon) || start}
          <ComboboxInput
            {...rest}
            style={current !== null && list.text === null ? { ...rest.style, ...list.find(current)?.nameStyle } : rest.style}
            render={list.input.render}
            onKeyDown={(event) => {
              onKeyDown?.(event)
              list.input.onKeyDown(event)
            }}
            onFocus={(event) => {
              onFocus?.(event)
              fresh.current = true
            }}
            onMouseDown={(event) => {
              rest.onMouseDown?.(event)
              if (fresh.current && !event.button) event.currentTarget.setSelectionRange(0, 0)
            }}
            // The press that brings the caret takes the whole name, as an address bar does: what is typed next takes its place.
            onClick={(event) => {
              onClick?.(event)
              const input = event.currentTarget
              if (fresh.current && input.selectionStart === input.selectionEnd) input.select()
              fresh.current = false
            }}
            className={`h-full flex-1 text-ellipsis ${INPUT_TEXT} ${inputClassName}`}
          />
          <FieldChevron readOnly={readOnly} />
        </GlassInputGroup>
      </GlassFieldList>
    </Combobox>
  )
}

export default GlassCombobox

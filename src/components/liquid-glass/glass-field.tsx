'use client'

// GlassField — the words around one control: its name, a hint, and what is wrong when its check
// fails. Not glass itself: what is touched is glass, what is read lies on the page.
//
//   Email                             Weekly summary                 ( ● )
//   ( hollis@example                )     Every Monday, at nine
//        Enter a whole address.
//
//   <GlassField name="email">
//     <GlassFieldLabel>Email</GlassFieldLabel>
//     <GlassInput type="email" required className="w-full" />
//     <GlassFieldHint>For the receipt.</GlassFieldHint>
//     <GlassFieldError match="valueMissing">Enter your email.</GlassFieldError>
//   </GlassField>
//
// It names whatever control stands in it: GlassInput, GlassTextarea, GlassInputGroup,
// GlassNumberInput, GlassSelect, GlassDateReel, Switch, Checkbox, RadioGroup, RangeSlider, or your
// own `<input>`. Give a Switch, a Checkbox, a RadioGroup or a RangeSlider no `label`
// of its own there; a GlassSelect keeps its `label`, which only a screen reader meets here.
// `orientation="horizontal"` puts the words at the start and the control at the end: a row of settings.
//
// GlassFieldLabel names the control (`optional` is the quiet word after it), GlassFieldHint
// describes it, GlassFieldError is GlassInputError's pill, which here stays until the value is right
// and makes its own room. GlassFieldset is a group of fields under a GlassFieldsetLegend, and
// GlassFieldRow two fields side by side that stand one under the other where there is no room.
// In a GlassForm, a message for the field's `name` shows in it by itself.
//
// UI SDK's Field owns the behaviour (which control it is, the ids, the ARIA, the browser's own
// checks, when a message shows); the kit owns the words, their places and the room they take. Needs
// @ui-sdk/core and @ui-sdk/react. Without WebGL2 nothing changes: there is no glass in it.
// COPY VERBATIM. MIT, see LICENSE.

import { Field, FieldDescription, FieldLabel, FieldLegend, FieldSet } from '@ui-sdk/react/field'
import { createContext, useContext, useLayoutEffect, useRef, useState, type ComponentProps, type HTMLAttributes, type ReactNode } from 'react'

import { GlassInputError, type GlassInputErrorProps } from './glass-input'
import { followGlass } from './glass-layer'
import { EASE, INK, LABEL, ownWidth, QUIET, still } from './glass-parts'

/** What the form around a field tells it: the messages by field name, whether it is being sent, and how a field says its message is out of date. GlassForm provides it. */
export type GlassFieldForm = { errors: Record<string, ReactNode>; pending: boolean; clear: (name: string) => void }
export const GlassFieldFormContext = createContext<GlassFieldForm | null>(null)
/** Whether the field shows a message of the form's: it then stands alone. */
const Told = createContext(false)
const Horizontal = createContext(false)

export type GlassFieldProps = {
  children?: ReactNode
  /** `vertical` (default): the label over the control. `horizontal`: the label and the hint at the start, the control at the end. */
  orientation?: 'vertical' | 'horizontal'
  className?: string
} & Omit<ComponentProps<typeof Field>, 'children' | 'className' | 'render'>

export type GlassFieldLabelProps = {
  children?: ReactNode
  /** A quiet word after the label, for a field that may be left empty: `optional="Optional"`. Write it in the page's language. */
  optional?: ReactNode
  className?: string
} & Omit<ComponentProps<typeof FieldLabel>, 'children' | 'className' | 'render'>

export type GlassFieldHintProps = { className?: string } & Omit<ComponentProps<typeof FieldDescription>, 'className' | 'render'>

export type GlassFieldErrorProps = GlassInputErrorProps

export type GlassFieldsetProps = { className?: string } & Omit<ComponentProps<typeof FieldSet>, 'className' | 'render'>

export type GlassFieldsetLegendProps = { className?: string } & Omit<ComponentProps<typeof FieldLegend>, 'className' | 'render'>

export type GlassFieldRowProps = { className?: string } & Omit<HTMLAttributes<HTMLDivElement>, 'className'>

// A grid, so that messages share one cell (its 20th row: whatever stands in the field comes before
// it) and one that takes another's place takes its room too. The space between the rows is the
// rows' own (a grid's `gap` would lie around the empty ones as well).
const LAYOUT = {
  vertical: '[:where(&)]:content-start grid-cols-[minmax(0,1fr)] [&>*+*]:mt-2 [&>[data-slot=field-label]+[data-slot=field-description]]:mt-0',
  // The control is what is neither a label, a hint nor a message. It stands beside the label, or
  // beside the label and the hint; the two words stay together at its middle.
  horizontal:
    'grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 [&>*]:col-start-2 [&>*]:row-start-1 [&>:is([data-slot=field-label],[data-slot=field-description])]:col-start-1 [&>[data-slot=field-description]]:row-start-2 has-[>[data-slot=field-description]]:[&>:not([data-slot=field-label])]:row-end-3 has-[>[data-slot=field-description]]:[&>[data-slot=field-label]]:self-end [&>[data-slot=field-description]]:self-start',
}
/** As wide as what it stands in, unless you say how wide. */
export const fieldWidth = (className: string) => (ownWidth(className) ? '' : 'w-full')
/** The words over a field of glass line up with the text in it; over a control with no body they begin where it does. */
const INSET = 'group-has-[[data-glass-host]]/field:px-4'

export function GlassField({ children, orientation = 'vertical', name, invalid, className = '', onInput, ...rest }: GlassFieldProps) {
  const form = useContext(GlassFieldFormContext)
  const said = name === undefined ? undefined : form?.errors[name]
  const told = said !== undefined
  // (A message on its way out still says what it said.)
  const last = useRef<ReactNode>(null)
  if (told) last.current = said
  return (
    <Field
      name={name}
      // (By which the form finds it.)
      data-name={name}
      data-orientation={orientation}
      invalid={told || invalid}
      // While the form is being sent nothing in it can be changed. (Behind an open dialog it is inert too, and no field that waits.)
      inert={form?.pending || undefined}
      data-waits={form?.pending ? '' : undefined}
      // What the form had against the old value says nothing about a new one.
      onInput={(event) => {
        onInput?.(event)
        if (told && name !== undefined) form?.clear(name)
      }}
      // (A GlassSelect's own label is for screen readers here: the field's stands in its place.)
      className={`group/field grid ${fieldWidth(className)} transition-opacity duration-150 data-waits:opacity-60 [&_[data-slot=select-label]]:sr-only ${LAYOUT[orientation]} [:where(&)]:text-start ${className}`}
      {...rest}
    >
      <Horizontal.Provider value={orientation === 'horizontal'}>
        <Told.Provider value={told}>{children}</Told.Provider>
        {form && name !== undefined && <GlassFieldError match={told}>{last.current}</GlassFieldError>}
      </Horizontal.Provider>
    </Field>
  )
}

/** The control's name. A press on it goes to the control. */
export function GlassFieldLabel({ children, optional, className = '', ...rest }: GlassFieldLabelProps) {
  const horizontal = useContext(Horizontal)
  return (
    <FieldLabel className={`flex w-fit max-w-full flex-wrap items-baseline gap-x-1.5 ${LABEL} data-[disabled]:opacity-40 ${horizontal ? '' : `${INSET} pe-0!`} ${className}`} {...rest}>
      <span className="min-w-0">{children}</span>
      {/* (The space is for whoever hears it as one name.) */}
      {optional && <span className={`text-[13px] font-normal ${QUIET}`}> {optional}</span>}
    </FieldLabel>
  )
}

/** What the label has no room for: short, and only when it adds something. Right in a GlassFieldset it describes the group. */
export function GlassFieldHint({ className = '', ...rest }: GlassFieldHintProps) {
  const horizontal = useContext(Horizontal)
  return <FieldDescription className={`text-[13px] leading-5 text-pretty wrap-break-word data-[disabled]:opacity-40 ${QUIET} ${horizontal ? '' : INSET} ${className}`} {...rest} />
}

/**
 * What is wrong, as GlassInputError says it: a pill that rises in under the control. Here it stays
 * while the value is wrong (`hideAfter` 0) and what is below moves down for it, so in a long form
 * every message can be read. One per problem, with `match`.
 */
export function GlassFieldError({ children, match, hideAfter = 0, onShownChange, className = '' }: GlassFieldErrorProps) {
  const told = useContext(Told)
  const [shown, setShown] = useState(false)
  // (With no words in it, it says the control's own: the room is made for those.)
  const [said, setSaid] = useState('')
  const says = children ?? said
  const room = useRef<HTMLDivElement>(null)
  // (While the pill leaves, its room is as tall as it was, also when the words have gone already.)
  const words = useRef<HTMLSpanElement>(null)
  const last = useRef<ReactNode>(null)
  useLayoutEffect(() => {
    if (shown && words.current?.textContent) last.current = says
  })
  // (At the foot of a form that scrolls, a dialog's or a sheet's, the words would lie under its edge.)
  const seen = () => {
    if (shown && room.current?.closest('[data-slot="field"]')?.contains(document.activeElement)) room.current.scrollIntoView({ block: 'nearest', behavior: still() ? 'auto' : 'smooth' })
  }
  const was = useRef(shown)
  // The glass below is carried along by the room that opens over it: it is told.
  useLayoutEffect(() => {
    if (was.current === shown) return
    was.current = shown
    const around = room.current?.closest('form') ?? room.current?.closest('[data-slot="field"]')?.parentElement
    if (around) followGlass(around)
    // (Without motion the room is there at once, and no transition ends.)
    if (still()) seen()
  }, [shown])
  return (
    // (Two at once would lie one over the other: the first is seen, and the next once that is put right.)
    <div ref={room} data-shown={shown || undefined} className="relative col-span-full col-start-1! row-start-20! mt-0! [[data-shown]~&]:invisible">
      <div className="absolute inset-x-0 top-2">
        <GlassInputError
          match={match ?? (told ? false : undefined)}
          hideAfter={hideAfter}
          onShownChange={(next) => {
            setShown(next)
            onShownChange?.(next)
          }}
          onSaid={setSaid}
          // (A long one goes over to a second line. 16 px is what a single line's round ends have.)
          className={`rounded-[16px]! text-center text-balance whitespace-normal! ${className}`}
        >
          {children}
        </GlassInputError>
      </div>
      {/* The room: as tall as the message, which stands in it unseen. It closes once the pill has left, and not at all when another takes its place. */}
      <div
        aria-hidden
        onTransitionEnd={seen}
        className={`grid transition-[grid-template-rows] ${EASE} ${shown ? 'grid-rows-[1fr]' : 'grid-rows-[0fr] delay-150'}`}
      >
        <div className="invisible flex min-h-0 justify-center overflow-clip">
          <span ref={words} className="px-3.5 pt-[18px] pb-1.5 text-center text-sm leading-5 tracking-[0.02em] text-balance">{shown ? says : last.current}</span>
        </div>
      </div>
    </div>
  )
}

/** Fields that belong together, under a GlassFieldsetLegend. `disabled` goes to every control in it. */
export function GlassFieldset({ className = '', ...rest }: GlassFieldsetProps) {
  return <FieldSet className={`m-0 flex ${fieldWidth(className)} min-w-0 flex-col gap-5 border-0 p-0 [:where(&)]:text-start ${className}`} {...rest} />
}

/** The group's name, a step over the labels in it. Its first child; a GlassFieldHint for the group stands right under it. */
export function GlassFieldsetLegend({ className = '', ...rest }: GlassFieldsetLegendProps) {
  // (A legend is no part of the set's flex layout: it keeps its distance itself.)
  return <FieldLegend className={`p-0 text-[15px] leading-5 font-semibold [&:not(:has(+[data-slot=field-description]))]:mb-5 data-[disabled]:opacity-40 ${INK} ${className}`} {...rest} />
}

/** Fields side by side. Where each would be narrower than 232 px (two of them under 480 px) they stand one under the other. */
export function GlassFieldRow({ className = '', ...rest }: GlassFieldRowProps) {
  return <div className={`grid ${fieldWidth(className)} grid-cols-[repeat(auto-fit,minmax(min(100%,232px),1fr))] items-start gap-x-4 gap-y-5 ${className}`} {...rest} />
}

export default GlassField

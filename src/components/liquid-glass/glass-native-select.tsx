'use client'

// GlassNativeSelect — the browser's own select in the kit's glass: shut it looks as GlassSelect does,
// and what opens is the system's, the wheel of a phone or the list of a desktop.
//
//   ( Georgia               ⌄ )      press it, and the browser takes over
//
//   <GlassNativeSelect aria-label="Country" name="country" defaultValue="ge">
//     <option value="ge">Georgia</option>
//     <option value="pt">Portugal</option>
//   </GlassNativeSelect>
//   <GlassNativeSelect aria-label="City" placeholder="Choose a city" options={cities} onValueChange={setCity} />
//   <GlassNativeSelect aria-label="Role" variant="soft" size="sm" options={roles} />   // one in every row of a table
//
// The choices are `<option>` and `<optgroup>` elements of yours, or `options` as GlassSelect takes them
// (words only: the system draws them). It is the one to take for a long list on a phone, for a form that
// must work without script, and for many selects on one page. It can be used, and is sent with its
// form, before the page has hydrated; a choice made by then is not lost.
// `variant="soft"` is a quiet fill with no glass of its own, for inside something that is glass or a
// panel already. The glass is GlassInput's, still under the pointer: a system list takes the press
// that opens it, and a glass that swells would wait for its end.
// Every native prop goes to the select itself (name, required, autoComplete…). In a GlassField it takes
// the field's name, label and messages, and shakes when its check fails, as GlassInput does.
//
// The browser owns the behaviour, all of it (the keys, typing to an option, the form, ARIA); UI SDK's
// Field ties it to the words around it; the kit's engine owns the material. Needs @ui-sdk/core and
// @ui-sdk/react. Without WebGL2 it is a plain frosted field.
// COPY VERBATIM. MIT — https://github.com/bilalgursen/liquid-glass

import { FieldControl } from '@ui-sdk/react/field'
import { useEffect, useImperativeHandle, useLayoutEffect, useRef, type ComponentProps, type ReactNode } from 'react'

import { INPUT_GLASS, INPUT_SIZES, useInputShake, type GlassInputSize } from './glass-input'
import { GlassLayer } from './glass-layer'
import { AUTOFILL, FITS_PLACE, fitWidth, givesWay, Glyph, onlyMost, ownHeight, upTo } from './glass-parts'
import { DEFAULT_SURFACE, useGlassSurface, type GlassSurface } from './glass-surface'

export type GlassNativeSelectOption<V extends string = string> = {
  value: V
  /** Its words. Default: the value. */
  label?: string
  disabled?: boolean
  /** The heading it stands under. Options of one group stand next to each other. */
  group?: string
}

export type GlassNativeSelectProps<V extends string = string> = {
  /** The choices, in order. Or write them as `<option>` and `<optgroup>` children. */
  options?: GlassNativeSelectOption<V>[]
  children?: ReactNode
  /** What is chosen, when it is yours to keep. `null`: nothing yet, the placeholder. */
  value?: V | null
  /** What is chosen at first, when the select keeps it itself, and again when its form resets. Default: the placeholder, else the first option. */
  defaultValue?: V | null
  /** Runs with the new value, or `null` for the placeholder and for an option whose value is empty. */
  onValueChange?: (value: V | null) => void
  /** Shown while nothing is chosen, as an option of its own; one that is `required` cannot go back to it. */
  placeholder?: string
  /** 32, 40 or 48 px tall, as GlassInput. Default `md`. */
  size?: GlassInputSize
  /** `glass`: a field on the page. `soft`: a quiet fill as wide as its longest option, inside another surface. Default `glass`. */
  variant?: 'glass' | 'soft'
  /** Shake from side to side when the value fails its check (a submit, or a Field's `invalid`); inside a Field the whole Field shakes. Default `true`. */
  shake?: boolean
  /** Which glass it is made of: `hybrid`, the kit's own `liquid` or the milky `frosted` (see glass-surface.tsx). Default: the nearest GlassSurfaceProvider's, else `hybrid`. */
  surface?: GlassSurface
  /** On the whole of it: its width (`w-80`, `w-full`, `w-fit`; 18rem by default, `soft` as wide as its words) and its corners (`rounded-*`). */
  className?: string
} & Omit<ComponentProps<'select'>, 'children' | 'className' | 'defaultValue' | 'multiple' | 'size' | 'value'>

/** The room after the words, with the chevron in it, and how far from the end that stands. */
const ENDS: Record<GlassInputSize, { room: string; chevron: string }> = {
  sm: { room: 'pe-9', chevron: 'end-3 size-4' },
  md: { room: 'pe-10', chevron: 'end-4 size-4' },
  lg: { room: 'pe-11', chevron: 'end-4.5 size-4' },
}

const Options = ({ options }: { options: GlassNativeSelectOption[] }) => {
  const item = ({ value, label = value, disabled }: GlassNativeSelectOption) => (
    <option key={value} value={value} disabled={disabled}>
      {label}
    </option>
  )
  // Options of one group, next to each other, under its name.
  const runs: { group?: string; options: GlassNativeSelectOption[] }[] = []
  for (const option of options) {
    const last = runs.at(-1)
    if (last && last.group === option.group) last.options.push(option)
    else runs.push({ group: option.group, options: [option] })
  }
  return runs.map(({ group, options }, i) =>
    group ? (
      <optgroup key={i} label={group}>
        {options.map(item)}
      </optgroup>
    ) : (
      options.map(item)
    ),
  )
}

export function GlassNativeSelect<V extends string = string>({
  options,
  children,
  value,
  defaultValue,
  onValueChange,
  placeholder,
  size = 'md',
  variant = 'glass',
  shake = true,
  surface,
  className = '',
  onChange,
  ref,
  ...rest
}: GlassNativeSelectProps<V>) {
  const s = INPUT_SIZES[size]
  const made = useGlassSurface(surface, DEFAULT_SURFACE)
  const host = useRef<HTMLSpanElement>(null)
  const select = useRef<HTMLSelectElement>(null)
  useImperativeHandle(ref, () => select.current as HTMLSelectElement, [])
  useInputShake(host, shake)

  const tell = (next: string) => onValueChange?.((next || null) as V | null)
  const latest = useRef(tell)
  latest.current = tell
  // A choice made before the script was there: the browser has kept it, and nobody has heard of it.
  useEffect(() => {
    const el = select.current
    const sent = el && [...el.options].find((option) => option.defaultSelected)
    if (sent && !sent.selected) latest.current(el.value)
  }, [])

  // (An empty value is the placeholder's. With neither of the two the browser shows its first option.)
  const own = value === undefined
  const empty = placeholder === undefined ? undefined : ''
  const chosen = own ? { defaultValue: defaultValue ?? empty } : { value: value ?? '' }

  // A form that resets goes back to the option the HTML has as `selected`. React writes that once, and only
  // for a value the select keeps itself: here it is so for one that is yours, and for options that come later.
  const first = (own || defaultValue !== undefined ? defaultValue : value) ?? empty
  const touched = useRef(false)
  useLayoutEffect(() => {
    const el = select.current
    const options = el ? [...el.options] : []
    const home = options.find((option) => option.value === first)
    if (!el || !home || home.defaultSelected) return
    const late = own && !touched.current && !options.some((option) => option.defaultSelected)
    const shown = late ? home.value : el.value
    for (const option of options) option.defaultSelected = option === home
    el.value = shown
  })
  useEffect(() => {
    const onReset = (event: Event) => {
      const el = select.current
      if (!el || event.target !== el.form) return
      const was = el.value
      // (It has not gone back yet.)
      setTimeout(() => {
        const next = el.value
        if (next === was) return
        if (!own) el.value = was
        latest.current(next)
      })
    }
    document.addEventListener('reset', onReset)
    return () => document.removeEventListener('reset', onReset)
  }, [own])

  const native = (
    <select
      ref={select}
      {...chosen}
      onChange={(event) => {
        touched.current = true
        onChange?.(event)
        tell(event.currentTarget.value)
      }}
      style={{ paddingInlineStart: s.pad }}
      // The system's own list. It takes the select's colours on some systems, where white words on glass would be white on white.
      className={`h-full w-full min-w-0 cursor-pointer appearance-none truncate rounded-[inherit] bg-transparent font-medium outline-none has-[[data-placeholder]:checked]:font-normal has-[[data-placeholder]:checked]:text-current/50 disabled:cursor-not-allowed disabled:opacity-100 ${AUTOFILL} [&_:is(option,optgroup)]:bg-white [&_:is(option,optgroup)]:text-neutral-900 dark:[&_:is(option,optgroup)]:bg-neutral-900 dark:[&_:is(option,optgroup)]:text-white ${ENDS[size].room}`}
    >
      {placeholder !== undefined && (
        <option value="" data-placeholder="" disabled={rest.required} hidden={rest.required}>
          {placeholder}
        </option>
      )}
      {options ? <Options options={options} /> : children}
    </select>
  )

  const soft = variant === 'soft'
  // Your width, or 18rem; your corners, or round ends.
  const width = soft ? (fitWidth(className) ? givesWay(className) : onlyMost(className) ? FITS_PLACE : 'w-fit max-w-full') : upTo(className, 'w-72')
  const corners = /(^|\s)!?rounded-/.test(className) ? '' : 'rounded-full'
  return (
    <span
      ref={host}
      data-glass-host={soft ? undefined : ''}
      // (On a surface of glass a press lights it, as on every soft control.)
      data-glass-pick={soft ? '' : undefined}
      // (A ring round it is for the keys: a press leaves the focus here, and some browsers show it after a press too.)
      onPointerDown={(event) => (event.currentTarget.dataset.byHand = '')}
      onKeyDown={(event) => delete event.currentTarget.dataset.byHand}
      onBlur={(event) => delete event.currentTarget.dataset.byHand}
      // (Never less than its height: in a column that is too low, what gives way in a row gives way too.)
      style={{ height: s.h, minHeight: ownHeight(className) ? undefined : s.h }}
      // No shrink under a press: the system's list takes the press, and a shrink would wait for its end
      className={`group/glass relative ${soft && onlyMost(className) ? '' : 'inline-flex'} ${soft || ownHeight(className) ? 'shrink-0' : ''} items-center not-data-by-hand:has-[select:focus-visible]:outline-2 not-data-by-hand:has-[select:focus-visible]:outline-offset-2 not-data-by-hand:has-[select:focus-visible]:outline-[#3291FF] has-[select:disabled]:opacity-40 ${s.text} ${corners} ${width} ${soft ? 'bg-current/10 transition-[background-color] duration-150 not-has-[select:disabled]:hover:bg-current/15' : INPUT_GLASS.fallback.clear} ${className}`}
    >
      {/* The glass layer must be the host's first child. Still under the pointer, as a field is. */}
      {!soft && <GlassLayer surface={made} tint={INPUT_GLASS.tint} blur={INPUT_GLASS.blur} swell={false} optics={INPUT_GLASS.optics} />}
      <FieldControl {...(rest as ComponentProps<'input'>)} render={native} />
      <Glyph name="chevron-down" className={`pointer-events-none absolute opacity-60 ${ENDS[size].chevron}`} />
    </span>
  )
}

export default GlassNativeSelect

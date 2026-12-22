'use client'

// GlassFontPicker — one font, seen in itself.
//
//   ( Aa  Georgia              ⌄ )  ( × )      the field speaks in the font that is chosen
//         Serif
//         Georgia                       ✓      and so does each name in the list
//         Times New Roman
//         Monospace
//         Courier New
//
//   <GlassFontPicker
//     aria-label="Font"
//     fonts={[{ family: 'Inter', category: 'Sans serif' }, { family: 'Lora', category: 'Serif' }]}
//     loadFont={(family) => load(family)}
//     value={font}
//     onValueChange={setFont}
//   />
//
// The value is the font's family: `Inter`. Which fonts there are is yours to say, and so is where they come
// from: `loadFont` is called once for each font, as its name comes in sight, so that a list of hundreds fetches the few
// that are looked at. Without `fonts` they are the ones that most computers have.
//
// It is GlassCombobox (the field, the list, the keys, the form, ARIA) with the fonts in it, and takes the
// rest of its props: `required`, `size`, `clearable`, `clearLabel`, `announcement`, `shake`, `tempo`,
// `surface`, `inputClassName`… Needs @ui-sdk/core and @ui-sdk/react. Without WebGL2 it is a plain frosted
// field and list.
// COPY VERBATIM. MIT, see LICENSE.

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'

import { GlassCombobox, type GlassComboboxProps } from './glass-combobox'
import { arranged, placeOf, plainName, type GlassFieldFilter, type GlassFieldOption } from './glass-field-list'

export type GlassFont = {
  /** The family's name, which is the value: `Inter`. */
  family: string
  /** The name that is shown, where it is another. */
  label?: string
  /** The heading it stands under: `Serif`. Typing finds it by this too. */
  category?: string
  /** What it is in CSS, where that is not its family: `var(--font-inter)`. */
  css?: string
  /** Its letters are pictures: its name is written in the page's font. */
  symbols?: boolean
}

/** The fonts that most computers have, with what the system itself is written in. Phones have fewer, and show their own in place of one they lack. */
export const SYSTEM_FONTS: readonly GlassFont[] = [
  { family: 'system-ui', label: 'System', category: 'Sans serif' },
  ...['Arial', 'Helvetica', 'Trebuchet MS', 'Verdana'].map((family) => ({ family, category: 'Sans serif' })),
  ...['Georgia', 'Palatino', 'Times New Roman'].map((family) => ({ family, category: 'Serif' })),
  { family: 'ui-monospace', label: 'System Mono', category: 'Monospace' },
  { family: 'Courier New', category: 'Monospace' },
]

export type GlassFontPickerProps = Omit<GlassComboboxProps, 'options' | 'loadOptions' | 'filter' | 'allowCustom' | 'customLabel' | 'value' | 'defaultValue' | 'onValueChange'> & {
  /** The fonts, in your order; those of one `category` stand together. A name alone is a font without one. Default `SYSTEM_FONTS`. */
  fonts?: readonly (string | GlassFont)[]
  /** Runs once for each font whose name comes in sight, and for the one that is chosen: add its stylesheet, or load its FontFace. When it fails, it runs again the next time. */
  loadFont?: (family: string) => void | Promise<unknown>
  /** The ones that stand first, by their families, in your order: what the document already has. Default: none. */
  suggested?: readonly string[]
  /** The heading over them. Default `Suggested`. */
  suggestedLabel?: string
  /** The heading over the rest, for those without a `category`, where some are suggested. Default `All fonts`. */
  allLabel?: string
  /** The family of the font, when it is yours to keep. `null`: none. */
  value?: string | null
  /** The font at first, when the field keeps it itself. */
  defaultValue?: string | null
  /** Runs with the family of the font that is chosen, `null` when it is cleared. */
  onValueChange?: (value: string | null) => void
}

const NONE: never[] = []
/** A family that the browser itself gives a meaning to, and must not stand in quotes. */
const GENERIC = /^(ui-(sans-serif|serif|monospace|rounded)|system-ui|sans-serif|serif|monospace|cursive|fantasy|math)$/
/** (Until its font is there, or where it never comes, a name is in the page's, which is `--font-sans`.) */
const cssOf = ({ family, css }: GlassFont) => `${css ?? (GENERIC.test(family) ? family : JSON.stringify(family))}, var(--font-sans, system-ui, sans-serif)`

/** A name that begins so, one with a word that does, one that has it inside, and then all of a category. */
const joined = (text: string) => plainName(text).replaceAll(' ', '')
const found: GlassFieldFilter = ({ label = '', keywords = NONE }, typed) => {
  const query = plainName(typed)
  if (!query) return true
  // (`jetbrainsmono` as well, as its file is called.)
  const place = placeOf(plainName(label), query) || (joined(label).startsWith(joined(typed)) ? 2 : 0)
  // (The family and the category, or the heading of the suggested, which finds none. A category from its beginning alone: `serif` is not to find what has none.)
  const [family, category = ''] = keywords
  return place ? place + 1 : placeOf(plainName(family), query) || placeOf(plainName(category), query) === 3 ? 1 : 0
}

/** Runs `seen` with the family of each name that comes in sight, or near it. */
function useSeen(seen: (family: string) => void) {
  const run = useRef(seen)
  useEffect(() => void (run.current = seen))
  const eye = useRef<{ root: Element | null; observer: IntersectionObserver } | null>(null)
  useEffect(() => () => eye.current?.observer.disconnect(), [])
  return useCallback((family: string, name: HTMLElement | null) => {
    if (!name) return
    const root = name.closest('[role=listbox]')
    if (eye.current?.root !== root) {
      eye.current?.observer.disconnect()
      const observer = new IntersectionObserver(
        (entries) => {
          for (const { isIntersecting, target } of entries) if (isIntersecting) run.current((target as HTMLElement).dataset.family!)
        },
        // (Some rows ahead of the wheel.)
        { root, rootMargin: '160px 0px' },
      )
      eye.current = { root, observer }
    }
    name.dataset.family = family
    const { observer } = eye.current!
    observer.observe(name)
    return () => observer.unobserve(name)
  }, [])
}

export function GlassFontPicker({ fonts = SYSTEM_FONTS, loadFont, suggested, suggestedLabel = 'Suggested', allLabel = 'All fonts', value, defaultValue, onValueChange, placeholder = 'Font', empty = 'No font found', start, ...rest }: GlassFontPickerProps) {
  const [now, first] = [value, defaultValue].map((family) => (family === undefined ? undefined : family || null))
  const [chosen, setChosen] = useState(first ?? null)
  const current = now === undefined ? chosen : now

  // ── Fetching ──
  const [asked] = useState(() => new Set<string>())
  const load = (family: string) => {
    if (!loadFont || asked.has(family)) return
    asked.add(family)
    // (One that fails is asked for again when it is next seen.)
    new Promise((done) => done(loadFont(family))).catch(() => asked.delete(family))
  }
  const see = useSeen(load)
  useEffect(() => {
    if (current) load(current)
  }, [current])

  // (Fonts written in render are a new list every time.)
  const list = fonts.map((font) => (typeof font === 'string' ? { family: font } : font))
  const key = JSON.stringify(list)
  const loads = !!loadFont
  const options = useMemo(() => {
    const own = [...new Map(list.map((font) => [font.family, font])).values()]
    // (Those of one category together, in the order in which the categories first come.)
    const order = [...new Set(own.map(({ category }) => category))]
    const all = order.flatMap((category) =>
      own
        .filter((font) => font.category === category)
        .map(
          (font): GlassFieldOption => ({
            value: font.family,
            label: font.label ?? font.family,
            keywords: [font.family, category ?? ''],
            names: [font.family],
            ...(category && { group: category }),
            ...(!font.symbols && { nameStyle: { fontFamily: cssOf(font) } }),
            ...(loads && { nameRef: (name) => see(font.family, name) }),
          }),
        ),
    )
    return arranged(all, { suggested: suggested ?? NONE, suggestedLabel, allLabel, held: NONE })
  }, [key, loads, see, suggested?.join('\n'), suggestedLabel, allLabel])

  return (
    <GlassCombobox
      {...rest}
      options={options}
      filter={found}
      value={now}
      defaultValue={first}
      onValueChange={(family) => {
        setChosen(family)
        onValueChange?.(family)
      }}
      placeholder={placeholder}
      empty={empty}
      start={
        start ?? (
          <span aria-hidden className="shrink-0 opacity-60">
            Aa
          </span>
        )
      }
    />
  )
}

export default GlassFontPicker

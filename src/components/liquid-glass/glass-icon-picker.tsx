'use client'

// GlassIconPicker — a round button that shows an icon, and a pane of icons to take another one from.
//
//   <GlassIconPicker aria-label="Icon of the folder" icons={ICONS} value={icon} onValueChange={setIcon} />
//   const ICONS = [{ name: 'sun', icon: <SunIcon />, group: 'Weather', keywords: ['day'] }, …]
//
// The icons are yours, of any set: the kit ships none. The value is an icon's `name`, or `null`. An icon is found
// by its name (`cloud-rain` and `CloudRainIcon` are both “cloud rain”), its `label`, its `keywords` and its `group`.
// GlassIconPanel is the pane alone, always open in the page.
//
// The board (the search, the rows, the keys, the kinds) is glass-picker-board.tsx, the one of GlassEmojiPicker;
// the pane swells out of the button as every popup of the kit does. Give `icons` an array that stays the same,
// outside the component or in a `useMemo`: only then a thousand of them cost nothing as something else renders.
// Needs @ui-sdk/core and @ui-sdk/react. COPY VERBATIM. MIT, see LICENSE.

import { useFieldControl } from '@ui-sdk/react/field'
import { Popover, PopoverContent, PopoverTrigger } from '@ui-sdk/react/popover'
import { useCallback, useId, useLayoutEffect, useMemo, useRef, type ComponentProps, type HTMLAttributes, type ReactNode } from 'react'

import { tellForm, useReset } from './controls/shared'
import type { GlassTempo } from './engine'
import { BUTTON_FALLBACK } from './glass-button'
import { GlassCard } from './glass-card'
import { FOCUS, giveWay, Glyph, noWider, onlyChild, mostly, onlyMost, ownHeight, across, ownWidth, POP, SURFACE_INK, useOpenAlong, useValue } from './glass-parts'
import { GlassPickerBoard, PANE, rankOf, wordsOf, type GlassPickerGroup } from './glass-picker-board'
import { GlassPopupAnchor, GlassPopupSurface, SURFACE_CARD, useGlassPopup } from './glass-popup'
import { GlassSoftButton } from './glass-soft-button'
import type { GlassSurface } from './glass-surface'

export type GlassIcon = {
  /** What it is known by, in the value and in the form. */
  name: string
  /** The icon itself. An `svg` or an `img` in it is drawn at the size of its place. */
  icon: ReactNode
  /** What it is called. Default its name in words: `arrow-left` is “arrow left”. */
  label?: string
  /** Other words that find it. */
  keywords?: string[]
  /** The heading it stands under. */
  group?: string
}

export type GlassIconPickerLabels = {
  /** The button and the pane. */
  open: string
  search: string
  /** The row of kinds at the foot. */
  kinds: string
  /** The foot while no icon is pointed at. */
  hint: string
  /** Shown when nothing is found. */
  empty: string
  /** The button that takes the icon away. */
  clear: string
  /** The heading over `suggested`. */
  suggested: string
  /** The heading over the icons without a `group`. */
  all: string
  found: (count: number) => string
}

const LABELS: GlassIconPickerLabels = {
  open: 'Choose an icon',
  search: 'Search icons',
  kinds: 'Kinds',
  hint: 'Pick an icon',
  empty: 'No icon found',
  clear: 'Remove icon',
  suggested: 'Suggested',
  all: 'All icons',
  found: (count) => `${count} ${count === 1 ? 'icon' : 'icons'} found`,
}

type Shared = {
  /** The icons, in your order. Keep the array the same for as long as they are. */
  icons: GlassIcon[]
  /** The name of the icon that is chosen, when it is yours to keep. `null`: none. */
  value?: string | null
  /** The one that is chosen at first. Default none. */
  defaultValue?: string | null
  onValueChange?: (value: string | null) => void
  /** The names of those that stand first, under a heading of their own, in your order. */
  suggested?: string[]
  /** What stands for a group in the row of kinds, by its heading. Default its first icon. */
  groupIcons?: Record<string, ReactNode>
  /** A button beside the search that takes the icon away. Default `true`. */
  clearable?: boolean
  /** The words in it, for another language. */
  labels?: Partial<GlassIconPickerLabels>
  /** Submits the icon's name under this name. Default: the name of the GlassField around it. */
  name?: string
  /** The id of a form elsewhere on the page. */
  form?: string
  /** The form is not sent without an icon. */
  required?: boolean
  disabled?: boolean
}

export type GlassIconPanelProps = Shared & {
  /** On the pane: its corners (`rounded-*`), its height (27rem at most by default) and its place. */
  className?: string
} & Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'className' | 'defaultValue'>

export type GlassIconPickerProps = Shared & {
  /** What the button shows while no icon is chosen. Default a plus. With `asChild`: your own button. */
  children?: ReactNode
  /** Put the picker on the single child element (a GlassButton, a button of yours) in place of its own round button. Default `false`. */
  asChild?: boolean
  /** The button: 32, 40 or 48 px, as GlassButton. Default `md`. */
  size?: 'sm' | 'md' | 'lg'
  /** Close once an icon is taken. Default `true`. */
  closeOnSelect?: boolean
  /** Whether the pane is open. Pass it to control it. */
  open?: boolean
  /** Whether it starts open. Default `false`. */
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  /** Which side of the button the pane opens on. Default `bottom`; it takes the other one where there is no room. */
  side?: 'top' | 'bottom'
  /** Where the focus goes as it closes: an element, a selector or a function. Default the button. */
  finalFocus?: ComponentProps<typeof PopoverContent>['finalFocus']
  /** Which glass the button is made of: `hybrid`, the kit's own `liquid` or the milky `frosted` (see glass-surface.tsx). Default: the nearest GlassSurfaceProvider's, else `hybrid`. */
  surface?: GlassSurface
  /** `quick`: it opens in 250 ms and shuts in 200. Default: the page's tempo (`setGlassTempo`), else `default`. */
  tempo?: GlassTempo
  id?: string
  /** The button's name. Default `labels.open`. What is chosen is said after it. */
  'aria-label'?: string
  /** On the button: its corners (`rounded-*`), its size and its place. */
  className?: string
}

/** `arrow-left`, `arrow_left` and `ArrowLeftIcon` in words. */
const spelled = (name: string) =>
  name
    .replace(/(?<=.)Icon$/, '')
    .replace(/([\p{Ll}\d])(\p{Lu})/gu, '$1 $2')
    .replace(/(\p{Lu})(\p{Lu}\p{Ll})/gu, '$1 $2')
    .replace(/[-_\s]+/g, ' ')
    .trim()
    .toLowerCase() || name
const nameOf = (one: GlassIcon) => one.label ?? spelled(one.name)
const keyOf = (one: GlassIcon) => one.name
const draw = (one: GlassIcon) => <span className="grid place-items-center [&_svg]:size-5 [&_img]:size-5 [&_img]:object-contain">{one.icon}</span>

/** What is chosen, and what a form hears of it. */
function useIcon({ value: given, defaultValue, onValueChange }: Shared) {
  const [value, set] = useValue<string | null>(given, defaultValue ?? null, onValueChange)
  const tells = useRef(false)
  const choose = (next: string | null) => {
    if (next === value) return
    tells.current = true
    set(next)
  }
  // (`''` is none, as everywhere.)
  return { value: value || null, choose, tells, back: given !== undefined && defaultValue === undefined ? null : () => set(defaultValue ?? null) }
}

/** What a form reads and checks, and where the browser points if nothing is chosen. */
function Sent({ icon: { value, tells, back }, name, form, required, disabled, onPoint }: Pick<Shared, 'name' | 'form' | 'required' | 'disabled'> & { icon: ReturnType<typeof useIcon>; onPoint: (input: HTMLInputElement) => void }) {
  const root = useRef<HTMLSpanElement>(null)
  const input = () => root.current?.querySelector('input')
  // (By the browser's own setter: past React's, an `onChange` on the form would hear nothing of it.)
  const fill = () => {
    const el = input()
    if (el) Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!.call(el, value ?? '')
  }
  useLayoutEffect(() => {
    fill()
    if (tells.current) tellForm(input(), 'input', 'change')
    tells.current = false
  }, [value])
  // (The browser has emptied the field: it says again what is shown, which may be yours to keep.)
  useReset(root, () => {
    fill()
    back?.()
  })
  return (
    <span ref={root} className="contents">
      <input type="text" aria-hidden tabIndex={-1} name={name} form={form} required={required} disabled={disabled} defaultValue={value ?? ''} onFocus={(event) => onPoint(event.currentTarget)} className="pointer-events-none absolute bottom-0 left-1/2 size-px opacity-0" />
    </span>
  )
}

type BoardProps = Pick<Shared, 'icons' | 'suggested' | 'groupIcons' | 'clearable' | 'required' | 'labels'> & { value: string | null; onChoose: (value: string | null) => void }
function Board({ icons, suggested, groupIcons, clearable = true, required, labels: own, value, onChoose }: BoardProps) {
  const labels = { ...LABELS, ...own }
  // (One name is one icon: a second under it could not be told from it.)
  const known = useMemo(() => new Map([...icons].reverse().map((one) => [one.name, one])), [icons])
  const first = suggested?.join('\n')
  const groups = useMemo(() => {
    const all = new Map<string, GlassIcon[]>()
    for (const one of icons) {
      if (known.get(one.name) !== one) continue
      const id = one.group || labels.all
      all.set(id, [...(all.get(id) ?? []), one])
    }
    const made = (id: string, label: string, list: GlassIcon[]): GlassPickerGroup<GlassIcon> => ({ id, label, icon: groupIcons?.[label] ?? list[0].icon, list })
    const top = [...new Set(first?.split('\n'))].flatMap((name) => known.get(name) ?? [])
    return [...(top.length ? [made('\nsuggested', labels.suggested, top)] : []), ...[...all].map(([label, list]) => made(label, label, list))]
  }, [icons, known, first, groupIcons, labels.all, labels.suggested])
  const words = useMemo(
    () =>
      [...known.values()].reverse().map((one) => {
        const name = wordsOf(spelled(one.name))
        // (`arrowleft` as well, as its own set writes it.)
        // (And its number apart: `volume2` by “volume 2”, `Grid3x3` by “3x3”.)
        const apart = wordsOf(spelled(one.name).replace(/(\p{L}{2,})(\d)/gu, '$1 $2'))
        const names = [...new Set([...wordsOf(nameOf(one)), ...name, name.join(''), ...apart])]
        return { one, names: names.length, words: [...names, ...wordsOf([...(one.keywords ?? []), one.group ?? ''].join(' '))] }
      }),
    [known],
  )
  const find = useCallback(
    (query: string) => {
      const asked = wordsOf(query)
      if (!asked.length) return []
      return words
        .map((entry) => ({ one: entry.one, rank: rankOf(asked, entry.words, entry.names) }))
        .filter(({ rank }) => rank < Infinity)
        .sort((a, b) => a.rank - b.rank)
        .map(({ one }) => one)
    },
    [words],
  )
  return (
    <GlassPickerBoard
      groups={groups}
      find={find}
      onPick={(one) => onChoose(one.name)}
      keyOf={keyOf}
      nameOf={nameOf}
      draw={draw}
      chosen={value}
      labels={labels}
      beside={
        clearable &&
        !required &&
        value !== null && (
          <GlassSoftButton
            size="lg"
            iconOnly
            aria-label={labels.clear}
            onClick={(event) => {
              // (The button goes, and the focus is not to go with it. Under a finger no keyboard comes up.)
              if (!matchMedia('(pointer: coarse)').matches) event.currentTarget.parentElement?.querySelector('input')?.focus()
              onChoose(null)
            }}
          >
            <Glyph name="trash" />
          </GlassSoftButton>
        )
      }
    />
  )
}

/** The pane alone, always open, in the page. */
export function GlassIconPanel({ icons, value, defaultValue, onValueChange, suggested, groupIcons, clearable, labels, name, form, required, disabled = false, className = '', ...rest }: GlassIconPanelProps) {
  const field = useFieldControl()
  const off = disabled || !!field?.disabled
  const icon = useIcon({ icons, value, defaultValue, onValueChange })
  const corners = /(^|\s)!?rounded-/.test(className) ? '' : 'rounded-[32px]'
  const width = ownWidth(className) ? across(className) : onlyMost(className) ? mostly(className, 'w-[min(19.5rem,100%)]') : 'w-78'
  const tall = ownHeight(className) ? '' : 'max-h-108'
  const named = { 'aria-label': field ? undefined : (labels?.open ?? LABELS.open), ...rest }
  return (
    // (12 px of room around it, one of which is the card's border.)
    <GlassCard role="group" {...(field ? field.props(named) : named)} {...SURFACE_CARD} inert={off || undefined} className={`flex ${noWider(className)} min-w-0 flex-col ${giveWay(className, 'p-[11px]')} ${off ? 'opacity-40' : 'in-[fieldset:disabled]:pointer-events-none in-[fieldset:disabled]:opacity-40 in-[fieldset:disabled]:[&_:disabled]:opacity-100!'} ${corners} ${width} ${tall} ${className}`}>
      <Board {...{ icons, suggested, groupIcons, clearable, required, labels }} value={icon.value} onChoose={icon.choose} />
      <Sent icon={icon} name={name ?? field?.name} form={form} required={required} disabled={off} onPoint={(input) => input.closest('[role=group]')?.querySelector('input')?.focus()} />
    </GlassCard>
  )
}

const BUTTON = { sm: 'size-8 text-[16px] [&_svg]:size-4 [&_img]:size-4', md: 'size-10 text-[20px] [&_svg]:size-5 [&_img]:size-5', lg: 'size-12 text-[24px] [&_svg]:size-6 [&_img]:size-6' }

/** The button, and the pane that swells out of it; out of a button of yours (`asChild`) it comes as a tooltip does. */
export function GlassIconPicker({ icons, value, defaultValue, onValueChange, suggested, groupIcons, clearable, labels, name, form, required, disabled = false, children, asChild = false, size = 'md', closeOnSelect = true, open: given, defaultOpen = false, onOpenChange, side = 'bottom', finalFocus, surface, tempo, id, 'aria-label': label, className = '' }: GlassIconPickerProps) {
  const field = useFieldControl({ id })
  const off = disabled || !!field?.disabled
  const [shown, setOpen] = useValue(given, defaultOpen, onOpenChange)
  const open = useOpenAlong(shown, () => setOpen(false))
  const popup = useGlassPopup({ surface, tempo })
  const icon = useIcon({ icons, value, defaultValue, onValueChange })
  const words = useId()
  const chosen = useMemo(() => icons.find((one) => one.name === icon.value), [icons, icon.value])
  const title = label ?? labels?.open ?? LABELS.open
  const content = {
    'data-glass-skip': '',
    'aria-label': title,
    side,
    sideOffset: asChild ? 8 : 12,
    // (A press on the label opens it too, and leaves the focus on the dialog around it.)
    finalFocus: finalFocus ?? (field ? () => document.getElementById(String(said.id)) : undefined),
    className: `group/glass flex max-h-[max(var(--available-height),min(9rem,50dvh-4rem))] flex-col ${PANE} ${SURFACE_INK}`,
  }
  const inside = (
    <Board
      {...{ icons, suggested, groupIcons, clearable, required, labels }}
      value={icon.value}
      onChoose={(next) => {
        icon.choose(next)
        if (closeOnSelect) setOpen(false)
      }}
    />
  )
  // (In a GlassField its label is the name, and what is chosen is said after it.)
  const named = !!field && !label
  const said: Record<string, unknown> = field ? field.props({ id }) : { id }
  // (A button of yours says itself what is chosen, and is its own name where nothing else is.)
  if (named) said['aria-labelledby'] = `${said['aria-labelledby'] ?? ''} ${asChild ? said.id : words}`
  else if (label || !asChild) Object.assign(said, { 'aria-labelledby': undefined, 'aria-label': chosen ? `${title}, ${nameOf(chosen)}` : title })
  // (The button stands right before it.)
  const sent = <Sent icon={icon} name={name ?? field?.name} form={form} required={required} disabled={off} onPoint={(input) => (input.parentElement?.previousElementSibling as HTMLElement | null)?.focus()} />
  if (asChild)
    return (
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger {...Object.fromEntries(Object.entries(said).filter(([, one]) => one !== undefined))} disabled={off} render={onlyChild(children)} />
        {sent}
        <PopoverContent {...content} className={`${content.className} p-[11px] overflow-visible! ${POP}`} render={<GlassCard {...SURFACE_CARD} />}>
          {inside}
        </PopoverContent>
      </Popover>
    )
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <span className={`[:where(&)]:relative [:where(&)]:inline-flex shrink-0 ${/(^|\s)!?rounded-/.test(className) ? '' : 'rounded-full'} ${BUTTON[size]} ${className}`}>
        <PopoverTrigger {...said} data-glass-host="" disabled={off} className={`inline-grid size-full cursor-pointer place-items-center rounded-[inherit] leading-none select-none ${FOCUS} disabled:cursor-not-allowed disabled:opacity-40 ${BUTTON_FALLBACK} ${SURFACE_INK}`}>
          <GlassPopupAnchor popup={popup} />
          <span aria-hidden className="grid place-items-center [&_img]:object-contain">
            {chosen?.icon ?? children ?? <Glyph name="plus" className="opacity-60" />}
          </span>
          {named && (
            <span id={words} className="sr-only">
              {chosen ? nameOf(chosen) : ''}
            </span>
          )}
        </PopoverTrigger>
        {sent}
      </span>
      <PopoverContent {...content} data-glass-popup="" className={`${content.className} p-3`}>
        <GlassPopupSurface popup={popup} />
        {inside}
      </PopoverContent>
    </Popover>
  )
}

export default GlassIconPicker

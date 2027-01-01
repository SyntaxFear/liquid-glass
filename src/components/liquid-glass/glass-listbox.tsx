'use client'

// GlassListbox — a list of choices that is always in view: the folders of a sidebar, the two panes of
// a picker.
//
//   | (▣ Inbox               12) |      one is chosen: a flat highlight lies on it, and slides to the
//   |  ▢ Drafts               3  |      next one, a little past it, then settled
//   |  ▢ Sent                    |
//
//   <GlassListbox
//     aria-label="Folders"
//     defaultValue="inbox"
//     options={[{ value: 'inbox', label: 'Inbox', icon: <InboxIcon />, trailing: 12 }]}
//   />
//   <GlassListbox multiple options={files} value={picked} onValueChange={setPicked} className="h-80" />
//
// A press or an arrow key chooses. With `multiple` it works as a file list does: a press takes one
// alone, ⌘ or Ctrl adds and takes away, Shift takes all up to it; on a touch screen a tap adds and
// takes away. `activation="manual"` is a list to tick: every press adds or takes away, and the arrow
// keys only move. Typing goes to the option that begins so. Options of one `group` stand under its
// name, which stays in sight while they scroll by: give the list a height (`h-80`, `max-h-80`).
//
// It rests on a GlassPanel, one pane however many rows there are, and in another glass it is that panel's
// quiet fill; `variant="glass"` is for one that floats over something, in the glass of what opens over the
// page. UI SDK's Listbox owns the behaviour (the keys, the ranges, the focus, the form, ARIA). Needs
// @ui-sdk/core and @ui-sdk/react. Without WebGL2 the glass is a plain frosted panel.
// COPY VERBATIM. MIT, see LICENSE.

import { Listbox, ListboxGroup, ListboxGroupLabel, ListboxItem, type ListboxProps } from '@ui-sdk/react/listbox'
import { useLayoutEffect, useRef, type HTMLAttributes, type ReactNode, type RefObject } from 'react'

import { GlassCard } from './glass-card'
import { GlassEmptyState } from './glass-empty-state'
import { GlassPanel } from './glass-panel'
import { FOCUS_INSIDE, FRAMED, FROST_STUCK, Glyph, GROUP_LABEL, LIST_ROWS, placed, ROW_CORNERS, SPRING } from './glass-parts'
import { SURFACE_CARD } from './glass-surface'
import { GlassScrollBar, NO_BARS } from './glass-scroll-bar'

export type GlassListboxSize = 'sm' | 'md' | 'lg'

export type GlassListboxOption<V extends string = string> = {
  value: V
  /** Its name, and what typing is matched against. */
  label: string
  /** A second, quieter line under the name. */
  description?: ReactNode
  /** An icon or a GlassAvatar before the name. */
  icon?: ReactNode
  /** At the row's end, quiet: a count, a date, a GlassKbd. It is only read. */
  trailing?: ReactNode
  /** The heading it stands under. Options of one group stand next to each other. */
  group?: string
  disabled?: boolean
}

export type GlassListboxProps<V extends string = string, Multiple extends boolean = false> = {
  /** The choices, in order. */
  options: GlassListboxOption<V>[]
  /** Several can be chosen: the value is then an array. Default false. */
  multiple?: Multiple
  /** What is chosen, when it is yours to keep. `null`: nothing. */
  value?: Multiple extends true ? V[] : V | null
  /** What is chosen at first, when the list keeps it itself. */
  defaultValue?: Multiple extends true ? V[] : V | null
  /** Runs with the new value. */
  onValueChange?: (value: Multiple extends true ? V[] : V | null) => void
  /** `automatic` (default): the arrow keys choose as they go, and with `multiple` a press takes one alone. `manual`: they only move, Space, Enter or a press chooses, and with `multiple` adds or takes away. */
  activation?: 'automatic' | 'manual'
  /** Rows of 32, 40 or 48 px; with a second line 44, 52 or 60. Default `md`, as Menu's. */
  size?: GlassListboxSize
  /** `plain` (default): a GlassPanel that lies on the page. `glass`: a pane that floats over what is behind it. */
  variant?: 'plain' | 'glass'
  /** How a chosen row is told: `fill` (default), its ground, or `check`, a check at its end, as in the lists that open. */
  marks?: 'fill' | 'check'
  /** Shown while there is nothing to choose from: words, or an element of yours in place of the mark and the words. Default `Nothing here`. */
  empty?: ReactNode
  disabled?: boolean
  /** It can be read and moved through, and not changed. Default false. */
  readOnly?: boolean
  required?: boolean
  /** The value is sent with the form under this name; a GlassField's `name` does it too. */
  name?: string
  /** The id of a form elsewhere on the page. */
  form?: string
  /** On the panel: its size (`w-64`, `h-80`), its corners (`rounded-*`). As wide as what it stands in by default. */
  className?: string
} & Omit<HTMLAttributes<HTMLDivElement>, 'defaultValue' | 'children' | 'className' | 'onChange'>

/** The room beside a group's name: its rows'. */
const NAME: Record<GlassListboxSize, string> = { sm: 'px-3!', md: '', lg: 'px-4!' }
/** A group's name while rows go by under it: a hairline at its foot, and a frost from edge to edge of the list, under its words. */
const STUCK_LINE = 'after:absolute after:inset-x-0 after:bottom-0 after:h-px after:bg-current/15 after:opacity-0 after:transition-opacity after:duration-150 data-stuck:after:opacity-100'
const STUCK_GROUND = `absolute -inset-4 opacity-0 transition-opacity duration-150 in-data-stuck:opacity-100 ${FROST_STUCK}`
/**
 * A chosen row paints itself where there are several, and those next to each other are one shape. One
 * alone is painted by the highlight that slides (`data-slides` on the list), and before the script runs by itself.
 */
const CHOSEN =
  'data-[selected]:font-semibold data-[selected]:bg-current/10 in-data-slides:data-[selected]:bg-transparent data-[selected]:has-[+[data-selected]]:rounded-b-none [[data-selected]+&[data-selected]]:rounded-t-none forced-colors:data-[selected]:not-in-data-slides:outline-2 forced-colors:data-[selected]:not-in-data-slides:outline-solid forced-colors:data-[selected]:not-in-data-slides:-outline-offset-2 forced-colors:data-[selected]:not-in-data-slides:outline-[Highlight]'

/** The spring's own steps, and how far past its place the highlight may go (px): over a long way a share of the way would be rows. */
const STEPS = SPRING.slice(7, -1).split(',').map(Number)
const PAST = 4
const PEAK = Math.max(...STEPS) - 1
/** The kit's spring for a highlight that goes `far` (px), as a CSS timing function over 0.6 s: every list's and every row of cells'. */
export const glide = (far: number) => {
  const most = Math.min(1, PAST / Math.max(Math.abs(far) * PEAK, 1e-3))
  return `linear(${STEPS.map((s) => (s > 1 ? 1 + (s - 1) * most : s).toFixed(3)).join()})`
}

/** A mark that every row has of its own (Sidebar, Tree View, Item) comes from where the last one's was. Chosen again while `last` is on its way, it hurries after the choice. Ask `still()` first. */
export function slideMark(mark: HTMLElement, from: HTMLElement, last?: Animation) {
  const far = from.getBoundingClientRect().top - mark.getBoundingClientRect().top
  const late = last?.playState === 'running'
  last?.cancel()
  return mark.animate([{ translate: `0 ${far}px` }, { translate: '0 0' }], late ? { duration: 150, easing: 'cubic-bezier(0.23,1,0.32,1)' } : { duration: 600, easing: glide(far) })
}

/** The highlight under the one chosen row: it slides when another is chosen, and is simply there when the list itself changes. */
function useHighlight(list: RefObject<HTMLElement | null>, highlight: RefObject<HTMLElement | null>) {
  useLayoutEffect(() => {
    const el = list.current
    const mark = highlight.current
    if (!el || !mark) return
    let on: HTMLElement | null = null
    let y = 0
    let height = 0
    // (Another size of the rows, or a list that comes into sight.)
    const size = new ResizeObserver(() => {
      if (on && (on.offsetTop !== y || on.offsetHeight !== height)) place(false)
    })
    size.observe(el)
    const place = (slides: boolean) => {
      const chosen = el.querySelectorAll<HTMLElement>('[role=option][data-selected]')
      const row = chosen.length === 1 ? chosen[0] : null
      el.toggleAttribute('data-slides', !!row)
      if (row) {
        const far = Math.abs(row.offsetTop - y)
        const goes = slides && !!on && on !== row && far > 0
        // (Chosen again while it is on its way, as by a held arrow key, it hurries after the choice.)
        const late = goes && mark.getAnimations().length > 0
        if (goes || !slides || !on) mark.style.transition = !goes ? 'none' : late ? 'translate .15s cubic-bezier(0.23,1,0.32,1)' : `translate .6s ${glide(far)}`
        y = row.offsetTop
        height = row.offsetHeight
        Object.assign(mark.style, { translate: `0 ${y}px`, height: `${height}px` })
      }
      if (row === on) return
      if (on) size.unobserve(on)
      if (row) size.observe(row)
      on = row
    }
    place(false)
    const watch = new MutationObserver((changes) => place(changes.every((change) => change.type === 'attributes')))
    watch.observe(el, { subtree: true, childList: true, attributeFilter: ['data-selected'] })
    return () => {
      watch.disconnect()
      size.disconnect()
    }
  }, [list, highlight])
}

/** Marks the names of the groups that stand at the top while their rows go by under them. */
function useStuck(list: RefObject<HTMLElement | null>, groups: boolean) {
  useLayoutEffect(() => {
    const el = list.current
    if (!el || !groups) return
    const look = () => {
      for (const name of el.querySelectorAll<HTMLElement>('[data-listbox-name]')) name.toggleAttribute('data-stuck', name.parentElement!.offsetTop < el.scrollTop)
    }
    look()
    el.addEventListener('scroll', look, { passive: true })
    return () => el.removeEventListener('scroll', look)
  }, [list, groups])
}

/** The focused option is taken away: the one that comes into its place has the focus, or the one before it. (UI SDK would begin again at the first.) */
function useHandOn(list: RefObject<HTMLElement | null>, options: GlassListboxOption[]) {
  const shown = useRef(options)
  const had = useRef<{ el: Element; at: number } | null>(null)
  useLayoutEffect(() => {
    const el = list.current
    if (!el) return
    const come = ({ target }: Event) => {
      const row = (target as Element).closest('[role=option]')
      had.current = row && { el: row, at: [...el.querySelectorAll('[role=option]')].indexOf(row) }
    }
    // (One that is taken away tells of it too, and is no longer in the page a moment later.)
    const go = () =>
      queueMicrotask(() => {
        if (had.current?.el.isConnected && !el.contains(document.activeElement)) had.current = null
      })
    el.addEventListener('focusin', come)
    el.addEventListener('focusout', go)
    return () => {
      el.removeEventListener('focusin', come)
      el.removeEventListener('focusout', go)
    }
  }, [list])
  useLayoutEffect(() => {
    const el = list.current
    const before = shown.current
    shown.current = options
    if (!el || !had.current) return
    const rows = el.querySelectorAll<HTMLElement>('[role=option]')
    if (had.current.el.isConnected) {
      had.current.at = [...rows].indexOf(had.current.el as HTMLElement)
      return
    }
    const { at } = had.current
    had.current = null
    if (document.activeElement !== document.body) return
    for (const { value } of [...before.slice(at), ...before.slice(0, at).reverse()]) {
      const now = options.findIndex((o) => o.value === value && !o.disabled)
      if (now >= 0) return rows[now]?.focus({ preventScroll: true })
    }
  }, [list, options])
}

export function GlassListbox<V extends string = string, Multiple extends boolean = false>({ options, multiple, activation = 'automatic', size = 'md', variant = 'plain', marks = 'fill', empty = 'Nothing here', className = '', ...rest }: GlassListboxProps<V, Multiple>) {
  const list = useRef<HTMLDivElement>(null)
  const highlight = useRef<HTMLSpanElement>(null)
  useHighlight(list, highlight)
  useStuck(
    list,
    options.some((o) => o.group),
  )
  useHandOn(list, options)
  const s = LIST_ROWS[size]
  const checks = marks === 'check'

  const row = (o: GlassListboxOption<V>) => (
    <ListboxItem
      key={o.value}
      value={o.value}
      label={o.label}
      disabled={o.disabled}
      data-glass-item=""
      className={`relative flex cursor-pointer in-aria-readonly:cursor-default! in-aria-readonly:not-data-[selected]:hover:bg-transparent! items-center font-medium whitespace-nowrap select-none transition-[background-color] duration-150 ${checks ? 'not-data-[disabled]:hover:bg-current/10' : 'not-data-[disabled]:not-data-[selected]:hover:bg-current/10'} data-[disabled]:cursor-not-allowed data-[disabled]:opacity-40 [&_svg]:shrink-0 ${ROW_CORNERS} ${s.row} ${o.description ? s.two : s.one} ${FOCUS_INSIDE} ${checks ? 'group/option data-[selected]:font-semibold' : CHOSEN}`}
    >
      {o.icon}
      <span className="min-w-0">
        <span className="block truncate">{o.label}</span>
        {o.description && <span className={`block truncate font-normal opacity-70 ${s.second}`}>{o.description}</span>}
      </span>
      {o.trailing !== undefined && <span className={`ms-auto flex shrink-0 items-center ps-2 font-normal tabular-nums opacity-70 ${s.second}`}>{o.trailing}</span>}
      {checks && <Glyph name="check" className={`${o.trailing === undefined ? 'ms-auto' : ''} opacity-0 transition-opacity duration-150 group-data-[selected]/option:opacity-100`} />}
    </ListboxItem>
  )
  // Options of one group, next to each other, under its name.
  const runs: { group?: string; options: GlassListboxOption<V>[] }[] = []
  for (const o of options) {
    const last = runs.at(-1)
    if (last && last.group === o.group) last.options.push(o)
    else runs.push({ group: o.group, options: [o] })
  }

  const rows = (
    <Listbox<V, boolean>
      ref={list}
      {...({ multiple, activation, ...rest } as ListboxProps<V, boolean>)}
      // (Its border is the px in which the rim of the glass is seen: nothing of the list goes over it. With 5 px more it is the 6 round every list.)
      // (An arrow key brings a row into sight from under the name of its group.)
      // No GlassScrollArea and no fade: that is a mask, and in a mask the frost of a name that stays sees nothing of the rows under it.
      className={`relative min-h-0 overflow-y-auto rounded-[inherit] border border-transparent outline-none ${NO_BARS} ${options.length ? 'flex-1 p-[5px]' : ''} ${runs.some((run) => run.group) ? 'scroll-pt-8' : 'scroll-pt-1.5'} scroll-pb-1.5`}
    >
      <span ref={highlight} hidden={checks} aria-hidden className={`pointer-events-none absolute inset-x-[5px] top-0 hidden bg-current/10 motion-reduce:transition-none! in-data-slides:block ${FRAMED} ${ROW_CORNERS}`} />
      {runs.map((run) =>
        run.group ? (
          <ListboxGroup key={`${run.group} ${run.options[0].value}`} className="not-first-of-type:mt-1">
            <ListboxGroupLabel data-listbox-name="" className={`sticky -top-[5px] z-1 -mx-[5px] px-[5px] ${STUCK_LINE}`}>
              <span aria-hidden className="pointer-events-none absolute inset-0 -z-1 overflow-clip">
                <span className={STUCK_GROUND} />
              </span>
              <span className={`block ${GROUP_LABEL} opacity-70! ${NAME[size]}`}>{run.group}</span>
            </ListboxGroupLabel>
            {run.options.map(row)}
          </ListboxGroup>
        ) : (
          run.options.map(row)
        ),
      )}
    </Listbox>
  )
  const nothing = !options.length && (typeof empty === 'string' ? <GlassEmptyState size="sm" title={empty} className="m-auto" /> : <div className="m-auto p-3">{empty}</div>)
  const width = placed(className)
  if (variant === 'glass') {
    return (
      <GlassCard {...SURFACE_CARD} className={`flex min-w-0 flex-col ${width} ${/(^|\s)!?rounded-/.test(className) ? '' : 'rounded-[20px]'} [:where(&)]:text-start ${className}`}>
        {rows}
        <GlassScrollBar />
        {nothing}
      </GlassCard>
    )
  }
  return (
    <GlassPanel className={`flex min-w-0 flex-col ${width} [:where(&)]:text-start ${className}`}>
      {rows}
      <GlassScrollBar />
      {nothing}
    </GlassPanel>
  )
}

export default GlassListbox

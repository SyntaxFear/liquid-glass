'use client'

// GlassCascader — one choice out of lists in lists: a country, then its region, then its city. Each press
// opens the next list beside the last.
//
//   Where from
//   ( Europe / Portugal / Lisbon     ⌄ )  ( × )
//   (  Africa    ›  |  Georgia   ›  |  Braga     )
//   (  Asia      ›  | (Portugal  ›) | (Lisbon  ✓))
//   ( (Europe    ›) |  Spain     ›  |  Porto     )
//
//   <GlassField name="place">
//     <GlassFieldLabel>Where from</GlassFieldLabel>
//     <GlassCascader options={[{ value: 'eu', label: 'Europe', children: [{ value: 'pt', label: 'Portugal' }] }]} placeholder="Choose a place" />
//   </GlassField>
//
//   <GlassCascader aria-label="Folder" options={roots} loadChildren={(folder, { signal }) => fetchFolders(folder.value, { signal })} anyLevel />
//
// The value is the way to the choice, from the first list on: `['eu', 'pt', 'lis']`. A form gets one entry for
// each step under `name`. Only what holds nothing more can be chosen; with `anyLevel` every step can, and the
// lists stay open as you go. An option whose `children` are an empty list is asked for with `loadChildren` as it
// is opened. `search` is a field over the lists that finds a choice wherever it is. The arrow keys go up and
// down a list, and into the next one and back out.
//
// The field is GlassInput's glass and the clear button its droplet, as Combobox's are; the lists swell out of it.
// UI SDK owns the behaviour (Popover: the focus, Escape, a press outside; Listbox: each list, its keys and its
// ARIA); the kit's engine owns the material. Needs @ui-sdk/core and @ui-sdk/react. Where the window is narrow
// the lists scroll sideways, to the last. Under reduced motion they are simply there. Without WebGL2 it is a
// plain frosted field and a plain frosted panel.
// COPY VERBATIM. MIT, see LICENSE.

import { Field, useFieldControl } from '@ui-sdk/react/field'
import { Listbox, ListboxItem } from '@ui-sdk/react/listbox'
import { Popover, PopoverContent, PopoverTrigger, createPopoverController } from '@ui-sdk/react/popover'
import { matchRanges } from '@ui-sdk/react/text-match'
import { Fragment, useCallback, useEffect, useId, useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type HTMLAttributes, type KeyboardEvent, type ReactNode, type Ref } from 'react'

import { tellForm, useReset } from './controls/shared'
import type { GlassTempo } from './engine'
import { placed } from './glass-field-list'
import { INPUT_SIZES, type GlassInputSize } from './glass-input'
import { GlassInputGroup } from './glass-input-group'
import { matched } from './glass-matched'
import { FOCUS_INSIDE, Glyph, LIST_SURFACE, OPENED_ROOM, SLIDE, heightOf, slideHeight, still, upTo, useGoesAlong, useValue } from './glass-parts'
import { GlassPopupContext, GlassPopupSurface, useGlassPopup } from './glass-popup'
import { GlassScrollBar, NO_BARS } from './glass-scroll-bar'
import { rowInSight } from './glass-select'
import { GlassSoftButton } from './glass-soft-button'
import { GlassSpinner } from './glass-spinner'
import type { GlassSurface } from './glass-surface'

export type GlassCascaderOption = {
  value: string
  /** Its name, and what typing is matched against. */
  label: string
  /** An icon before the name. */
  icon?: ReactNode
  disabled?: boolean
  /** The options in it. An empty list is asked for with `loadChildren`. */
  children?: GlassCascaderOption[]
}

export type GlassCascaderProps = {
  /** The options of the first list, with the others in them. */
  options: GlassCascaderOption[]
  /** The way to what is chosen, `['eu', 'pt', 'lis']`. `null`: nothing. Pass it to control the field. */
  value?: string[] | null
  /** What is chosen at first, and again when its form resets. */
  defaultValue?: string[] | null
  /** Runs with the new value and the options on the way to it, `null` when it is cleared. */
  onValueChange?: (value: string[] | null, options: GlassCascaderOption[]) => void
  /** Every step can be chosen, not only the last: the lists stay open as you go. Default false. */
  anyLevel?: boolean
  /** Fetches what is in an option whose `children` are an empty list, as it is opened. Left meanwhile, `signal` aborts it. */
  loadChildren?: (option: GlassCascaderOption, details: { signal: AbortSignal }) => Promise<GlassCascaderOption[] | void>
  /** A field over the lists that finds a choice wherever it is: this is its placeholder and its name. */
  search?: string
  /** What the field says while nothing is chosen, and the name of the first list. Default `Choose`. */
  placeholder?: string
  /** 32, 40 or 48 px tall, as GlassInput. Default `md`. */
  size?: GlassInputSize
  disabled?: boolean
  /** It can be read, and not changed. Default false. */
  readOnly?: boolean
  required?: boolean
  /** One entry for each step is sent with the form under this name; a GlassField's `name` does it too. */
  name?: string
  /** The id of a form elsewhere on the page. */
  form?: string
  /** A clear button that pinches off the field's end as a droplet while something is chosen. Default true. */
  clearable?: boolean
  /** The clear button's accessible name. Default `Clear`. */
  clearLabel?: string
  /** Shown in a list with nothing in it. Default `Nothing here`. */
  empty?: ReactNode
  /** Shown when the search finds nothing. Default `No results`. */
  noMatchLabel?: ReactNode
  /** The words beside the spinner while a list is fetched. Default `Loading`. */
  loadingLabel?: string
  /** What a list says when fetching it failed. Default `Could not load`. */
  errorLabel?: string
  /** The button that fetches it again. Default `Retry`. */
  retryLabel?: string
  /** Whether the lists are open. Pass it to control them. */
  open?: boolean
  /** Whether they start open. Default false. */
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  /** Which glass the field is made of: `hybrid`, the kit's own `liquid` or the milky `frosted` (see glass-surface.tsx). Default: the nearest GlassSurfaceProvider's, else `hybrid`. */
  surface?: GlassSurface
  /** `quick`: it opens in 250 ms and shuts in 200. Default: the page's tempo (`setGlassTempo`), else `default`. */
  tempo?: GlassTempo
  /** Its width (`w-full`; 18rem by default) and its place. */
  className?: string
  ref?: Ref<HTMLDivElement>
} & Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'className' | 'defaultValue' | 'onChange'>

// ── The options, by the way to them ─────────────────────────────────────────

/** A way as one string, to tell it from others. */
const keyOf = (way: readonly string[]) => JSON.stringify(way)
/** What was fetched, by the way to it; an error where that failed. */
type Fetched = Record<string, GlassCascaderOption[] | 'error'>
const inside = (option: GlassCascaderOption, way: readonly string[], fetched: Fetched) => {
  if (!option.children || option.children.length) return option.children
  const come = fetched[keyOf(way)]
  return come && come !== 'error' ? come : option.children
}
/** The options on a way, as far as they are known. */
function along(options: GlassCascaderOption[], way: readonly string[], fetched: Fetched) {
  const found: GlassCascaderOption[] = []
  let list: GlassCascaderOption[] | undefined = options
  for (const step of way) {
    const option: GlassCascaderOption | undefined = list?.find((one) => one.value === step)
    if (!option) break
    found.push(option)
    list = inside(option, way.slice(0, found.length), fetched)
  }
  return found
}

/** At most this many are shown for what is typed: past them it is typed further. */
const MOST = 100
/** Every choice whose way has all the words in it. */
function findAll(options: GlassCascaderOption[], fetched: Fetched, anyLevel: boolean, query: string) {
  const words = query.trim().split(/\s+/)
  const found: { way: string[]; names: string[]; name: string; icon?: ReactNode }[] = []
  const look = (list: GlassCascaderOption[], way: string[], before: string[]) => {
    for (const option of list) {
      if (found.length === MOST) return
      if (option.disabled) continue
      const to = [...way, option.value]
      const names = [...before, option.label]
      const name = names.join(' / ')
      const more = inside(option, to, fetched)
      if ((anyLevel || !more) && words.every((word) => matchRanges(name, word, 'contains').length)) found.push({ way: to, names, name, icon: option.icon })
      if (more) look(more, to, names)
    }
  }
  look(options, [], [])
  return found
}

// ── The lists ───────────────────────────────────────────────────────────────

/** The names on a way. Each by itself, so that in a page that runs right to left they stand in its order. */
function Way({ names, query = '' }: { names: string[]; query?: string }) {
  const hits = names.map((name) => !!query.trim() && matchRanges(name, query, 'contains').length > 0)
  // (Where one of them matches, the others step back, as the rest of its own letters does.)
  const back = hits.includes(true) ? 'opacity-60' : undefined
  return names.map((name, i) => (
    <Fragment key={i}>
      {i > 0 && <span className={back}>{' / '}</span>}
      <bdi className={hits[i] ? undefined : back}>{matched(name, query)}</bdi>
    </Fragment>
  ))
}

/** A row: Select's, with the ground of a chosen one while its own list is open beside it. */
const ROW = `relative flex h-10 shrink-0 cursor-pointer items-center gap-2.5 rounded-2xl px-3.5 font-medium whitespace-nowrap select-none transition-[background-color] duration-150 not-data-[disabled]:hover:bg-current/10 data-[selected]:bg-current/10 forced-colors:data-[selected]:outline-2 forced-colors:data-[selected]:outline-solid forced-colors:data-[selected]:-outline-offset-2 forced-colors:data-[selected]:outline-[Highlight] data-[disabled]:cursor-not-allowed data-[disabled]:opacity-40 [&_svg]:size-4 [&_svg]:shrink-0 ${FOCUS_INSIDE}`
/** A list: seven rows and a bit, and then it scrolls. */
const LIST = `max-h-72 min-h-0 overflow-y-auto overscroll-contain rounded-[18px] outline-none ${NO_BARS}`

/** How far the side of the lists with more to show fades (px): GlassScrollArea's. */
const FADE = 32
// (A mask, so it needs no colour of the page behind it. gradient-ok.)
const EDGES = 'linear-gradient(to right,transparent,#000 var(--fade-left,0px),#000 calc(100% - var(--fade-right,0px)),transparent)'

type ListsProps = Required<Pick<GlassCascaderProps, 'options' | 'anyLevel' | 'placeholder' | 'empty' | 'noMatchLabel' | 'loadingLabel' | 'errorLabel' | 'retryLabel'>> &
  Pick<GlassCascaderProps, 'loadChildren' | 'search'> & {
    value: string[] | null
    fetched: Fetched
    onFetched: (key: string, come: GlassCascaderOption[] | 'error' | undefined) => void
    onTake: (way: string[], shut: boolean) => void
  }

/** On the page while the field is open: opened again, it begins at what is chosen. */
function Lists({ options, value, anyLevel, placeholder, search, empty, noMatchLabel, loadingLabel, errorLabel, retryLabel, loadChildren, fetched, onFetched, onTake }: ListsProps) {
  const [trail, setTrail] = useState<string[]>(value ?? [])
  const [query, setQuery] = useState('')
  const strip = useRef<HTMLDivElement>(null)
  const own = useId()
  const chosen = keyOf(value ?? [])
  // (Chosen by you while it is open.)
  const [was, setWas] = useState(chosen)
  if (was !== chosen) {
    setWas(chosen)
    if (value) setTrail(value)
  }

  const steps = along(options, trail, fetched)
  const lists: { way: string[]; name: string; options: GlassCascaderOption[]; owner?: GlassCascaderOption }[] = [{ way: [], name: placeholder, options }]
  steps.forEach((owner, i) => {
    const way = trail.slice(0, i + 1)
    const its = inside(owner, way, fetched)
    if (its) lists.push({ way, name: owner.label, options: its, owner })
  })

  // Where the focus begins: on the last row that is open, or on the first there is.
  const start = keyOf(steps.length ? trail.slice(0, steps.length) : options.filter((one) => !one.disabled).slice(0, 1).map((one) => one.value))

  // ── Fetching: the last list alone can be one that is not there yet ──
  const last = lists[lists.length - 1]
  const asks = last.owner && !last.options.length && !Array.isArray(fetched[keyOf(last.way)]) && loadChildren ? keyOf(last.way) : null
  const failed = asks !== null && fetched[asks] === 'error'
  const latest = useRef({ loadChildren, owner: last.owner, onFetched })
  latest.current = { loadChildren, owner: last.owner, onFetched }
  useEffect(() => {
    const { loadChildren: load, owner } = latest.current
    if (asks === null || failed || !load || !owner) return
    const work = new AbortController()
    const done = (come: GlassCascaderOption[] | 'error') => work.signal.aborted || latest.current.onFetched(asks, come)
    // (One that throws at once has failed too.)
    new Promise<GlassCascaderOption[] | void>((settle) => settle(load(owner, { signal: work.signal }))).then(
      (come) => done(come ?? []),
      () => done('error'),
    )
    return () => work.abort()
  }, [asks, failed])

  // ── The keys: into the next list and back out ──
  const goes = useRef<number | null>(null)
  const [, look] = useState(0)
  const listAt = (level: number) => strip.current?.querySelector<HTMLElement>(`[data-cascader-list="${level}"]`)
  const toEnd = (el: HTMLElement, behavior: ScrollBehavior = 'instant') => el.scrollTo({ left: getComputedStyle(el).direction === 'rtl' ? -el.scrollWidth : el.scrollWidth, behavior })
  const rowIn = (list?: HTMLElement | null) => list?.querySelector<HTMLElement>('[role=option][aria-selected=true]:not([aria-disabled=true])') ?? list?.querySelector<HTMLElement>('[role=option]:not([aria-disabled=true])')
  const press = (level: number, option: GlassCascaderOption, byKey: boolean) => {
    const way = [...trail.slice(0, level), option.value]
    const more = inside(option, way, fetched)
    setTrail(way)
    if (more && byKey && !anyLevel) goes.current = level + 1
    // (What is chosen, pressed again, is what was wanted: it shuts.)
    if (!more || anyLevel) onTake(way, !more || keyOf(way) === chosen)
  }
  const onKeyDown = (event: KeyboardEvent<HTMLElement>, level: number) => {
    if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || !/^Arrow(Left|Right)$/.test(event.key)) return
    const on = (event.target as HTMLElement).closest('[role=option]')
    if (!on) return
    event.preventDefault()
    const rtl = getComputedStyle(event.currentTarget).direction === 'rtl'
    if ((event.key === 'ArrowRight') === rtl) return void (level && rowIn(listAt(level - 1))?.focus())
    const option = lists[level].options[[...event.currentTarget.querySelectorAll('[role=option]')].indexOf(on)]
    if (!option || option.disabled || !inside(option, [...lists[level].way, option.value], fetched)) return
    // (Its list is open already, with one in it open too: that stays, and is gone on to.)
    if (trail[level] !== option.value) setTrail([...trail.slice(0, level), option.value])
    goes.current = level + 1
    look((n) => n + 1)
  }

  // ── A list that comes: the pane goes to its new size, and the last list is in sight ──
  // (As it is seen, also in the middle of a slide: told by the browser once a picture is laid out.)
  const seen = useRef<{ width: number; height?: number }>(null)
  const shown = useRef<string>(null)
  useLayoutEffect(() => {
    const el = strip.current!
    const size = new ResizeObserver(() => {
      // (Its last width comes after it has scrolled to its end: to the end again, by a px or two.)
      if (seen.current?.width !== el.offsetWidth && !el.getAnimations().length) toEnd(el)
      seen.current = { width: el.offsetWidth, height: heightOf(el) }
      fade()
    })
    // (The side with more to show fades, as GlassScrollArea's do.)
    const fade = () => {
      const all = el.scrollWidth - el.clientWidth
      const left = getComputedStyle(el).direction === 'rtl' ? all + el.scrollLeft : el.scrollLeft
      el.style.setProperty('--fade-left', `${Math.min(FADE, Math.max(0, left))}px`)
      el.style.setProperty('--fade-right', `${Math.min(FADE, Math.max(0, all - left))}px`)
    }
    size.observe(el)
    el.addEventListener('scroll', fade, { passive: true })
    return () => {
      size.disconnect()
      el.removeEventListener('scroll', fade)
    }
  }, [])
  const shape = query ? 'found' : keyOf(lists.map(({ way, options: its }) => `${keyOf(way)} ${its.length}`))
  const held = useRef(false)
  useLayoutEffect(() => {
    const el = strip.current
    if (!el) return
    if (goes.current !== null) {
      const to = rowIn(listAt(goes.current))
      // (Not there yet: it is fetched, and the focus waits on the row it came from.)
      if (to) to.focus({ preventScroll: true })
      if (to || !listAt(goes.current)) goes.current = null
    }
    // The row with the focus is taken away: the last list has it.
    if (held.current && document.activeElement === document.body) (rowIn(listAt(lists.length - 1)) ?? rowIn(listAt(lists.length - 2)) ?? rowIn(listAt(0)))?.focus({ preventScroll: true })
    if (shown.current === shape) return
    const before = shown.current === null ? null : seen.current
    shown.current = shape
    const width = el.offsetWidth
    if (before && !still() && Math.abs(width - before.width) > 1) el.animate({ width: [`${before.width}px`, `${width}px`] }, SLIDE)
    if (before) slideHeight(el, before.height)
    toEnd(el, before && !still() ? 'smooth' : 'instant')
  })

  const found = useMemo(() => (query.trim() ? findAll(options, fetched, anyLevel, query) : null), [options, fetched, anyLevel, query])
  const Check = () => <Glyph name="check" className="ms-auto [&+svg]:ms-0" />
  return (
    // (Fields of their own: the one around the whole is the choice's, and what is typed or opened here is no change of the form.)
    <Field
      data-glass-list=""
      className="relative flex min-h-0 flex-col"
      onChange={(event) => event.stopPropagation()}
      onFocus={() => void (held.current = true)}
      onBlur={(event) => void (held.current = !event.relatedTarget && !event.target.isConnected)}
    >
      {search && (
        <div data-glass-item="" style={placed(0)} className="shrink-0">
          <div className="flex h-10 items-center gap-2.5 px-3.5">
            <Glyph name="search" className="opacity-60" />
            <input
              data-cascader-search=""
              aria-label={search}
              placeholder={search}
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              onKeyDown={(event) => {
                if (event.nativeEvent.isComposing) return
                if (event.key === 'ArrowDown') rowIn(strip.current?.querySelector<HTMLElement>('[data-cascader-found]') ?? listAt(0))?.focus()
                else if (event.key !== 'Enter') return
                else if (found?.[0]) onTake(found[0].way, true)
                event.preventDefault()
              }}
              autoComplete="off"
              autoCorrect="off"
              spellCheck={false}
              className="h-full min-w-0 flex-1 bg-transparent text-[16px] font-medium outline-none placeholder:font-normal placeholder:text-current/60 sm:text-[15px]"
            />
          </div>
          {/* (Select's own hairline: 10%, and not LINE's 15.) */}
          <div aria-hidden className="mx-3.5 mb-1.5 h-px bg-current/10" />
        </div>
      )}
      <div ref={strip} style={{ maskImage: EDGES }} className={`flex min-h-0 overflow-x-auto overflow-y-clip overscroll-x-contain ${found ? 'w-[min(22rem,100%)]' : ''} ${NO_BARS}`}>
        {found ? (
          <div className="relative flex min-w-0 flex-1 flex-col">
            {found.length > 0 && (
              <Listbox<string> activation="manual" id={`${own}-found`} name="" aria-label={search} data-cascader-found="" value={chosen} deselectable onValueChange={(next, { cancel }) => {
                if (next === null) cancel()
                onTake(JSON.parse(next ?? chosen) as string[], true)
              }} className={LIST}>
                {found.map(({ way, names, name, icon }) => (
                  <ListboxItem key={keyOf(way)} value={keyOf(way)} label={name} className={ROW}>
                    {icon}
                    <span className="min-w-0 truncate"><Way names={names} query={query} /></span>
                    {keyOf(way) === chosen && <Check />}
                  </ListboxItem>
                ))}
              </Listbox>
            )}
            <GlassScrollBar />
            <p role="status" className="text-center text-sm opacity-60 not-empty:px-4 not-empty:py-6">
              {found.length ? null : noMatchLabel}
            </p>
          </div>
        ) : (
          lists.map(({ way, name, options: its, owner }, level) => (
            <Fragment key={keyOf(way)}>
              {level > 0 && <span aria-hidden data-glass-item="" style={placed(2 * level)} className="mx-1.5 w-px shrink-0 self-stretch bg-current/10" />}
              <div className={`relative flex w-[min(11rem,50vw-1.375rem)] shrink-0 flex-col only:grow ${level ? 'transition-opacity duration-150 starting:opacity-0' : ''}`}>
                {its.length > 0 ? (
                  <>
                    <Listbox<string>
                      ref={rowInSight}
                      activation="manual"
                      // (A press on the row that is open is a press too.)
                      deselectable
                      id={`${own}-${level}`}
                      name=""
                      aria-label={name}
                      data-cascader-list={level}
                      value={steps[level]?.value ?? null}
                      onValueChange={(next, { event, cancel }) => {
                        if (next === null) cancel()
                        const option = its.find((one) => one.value === (next ?? steps[level]?.value))
                        if (option) press(level, option, event?.type === 'keydown')
                      }}
                      onKeyDown={(event) => onKeyDown(event, level)}
                      className={LIST}
                    >
                      {its.map((option, i) => {
                        const to = [...way, option.value]
                        const taken = value && keyOf(value.slice(0, to.length)) === keyOf(to)
                        return (
                          <ListboxItem key={option.value} value={option.value} label={option.label} disabled={option.disabled} data-cascader-start={keyOf(to) === start ? '' : undefined} style={placed(i + 2 * level + (search ? 1 : 0))} className={`${ROW} ${taken ? 'font-semibold' : ''}`}>
                            {option.icon}
                            <span className="min-w-0 truncate">{option.label}</span>
                            {keyOf(to) === chosen && <Check />}
                            {option.children && <Glyph name="chevron-right" className="ms-auto opacity-60" />}
                          </ListboxItem>
                        )
                      })}
                    </Listbox>
                    <GlassScrollBar />
                  </>
                ) : failed && owner ? (
                  <div data-cascader-list={level} className="flex min-h-10 items-center justify-between gap-2 ps-3.5 pe-1">
                    <span role="alert" className="min-w-0 py-2.5 leading-5">
                      {errorLabel}
                    </span>
                    <GlassSoftButton onClick={() => onFetched(keyOf(way), undefined)}>{retryLabel}</GlassSoftButton>
                  </div>
                ) : asks !== null && owner ? (
                  <div data-cascader-list={level} role="status" className="flex h-10 items-center gap-2.5 px-3.5 opacity-60">
                    <GlassSpinner size="sm" label="" />
                    {loadingLabel}
                  </div>
                ) : (
                  <div data-cascader-list={level} className="px-4 py-6 text-center text-sm opacity-60">
                    {empty}
                  </div>
                )}
              </div>
            </Fragment>
          ))
        )}
      </div>
      <GlassScrollBar axis="x" of={strip} />
    </Field>
  )
}

// ── The whole ───────────────────────────────────────────────────────────────

export function GlassCascader({
  options,
  value: given,
  defaultValue,
  onValueChange,
  anyLevel = false,
  loadChildren,
  search,
  placeholder = 'Choose',
  size = 'md',
  disabled,
  readOnly,
  required,
  name,
  form,
  clearable = true,
  clearLabel = 'Clear',
  empty = 'Nothing here',
  noMatchLabel = 'No results',
  loadingLabel = 'Loading',
  errorLabel = 'Could not load',
  retryLabel = 'Retry',
  open,
  defaultOpen,
  onOpenChange,
  surface,
  tempo,
  id,
  className = '',
  'aria-label': label,
  'aria-labelledby': labelledBy,
  'aria-describedby': describedBy,
  ref,
  onKeyDown,
  ...rest
}: GlassCascaderProps) {
  const made = useId()
  const root = useRef<HTMLDivElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const sent = useRef<HTMLInputElement>(null)
  const popup = useGlassPopup({ surface, tempo })
  const pane = useGoesAlong({ open, defaultOpen, onOpenChange: (next: boolean) => onOpenChange?.(next) }, createPopoverController)
  const field = useFieldControl()
  const off = disabled || !!field?.disabled
  const fixed = !!(off || readOnly)
  const [fetched, setFetched] = useState<Fetched>({})
  const onFetched = useCallback((key: string, come: GlassCascaderOption[] | 'error' | undefined) => setFetched(({ [key]: _, ...others }) => (come ? { ...others, [key]: come } : others)), [])

  const [held, setValue] = useValue<string[] | null>(given, defaultValue ?? null, (next) => onValueChange?.(next, next ? along(options, next, fetched) : []))
  const value = held?.length ? held : null
  const now = keyOf(value ?? [])
  const steps = value ? along(options, value, fetched) : []
  // (A step that is not known yet, as one that is still to be fetched, is told by its value.)
  const names = value?.map((step, i) => steps[i]?.label ?? step)
  // (A way that was kept, of lists that are still to be fetched: they are asked for one after the other, for their names.)
  const asker = useRef(loadChildren)
  asker.current = loadChildren
  const known = keyOf(value?.slice(0, steps.length) ?? [])
  const unknown = !!value && steps.length > 0 && steps.length < value.length && steps.at(-1)!.children?.length === 0 && !fetched[known]
  const last = useRef(steps.at(-1))
  last.current = steps.at(-1)
  useEffect(() => {
    if (!unknown || !asker.current || !last.current) return
    const way = new AbortController()
    const [ask, option] = [asker.current, last.current]
    // (One that throws at once has failed too.)
    new Promise<GlassCascaderOption[] | void>((settle) => settle(ask(option, { signal: way.signal }))).then(
      (come) => way.signal.aborted || onFetched(known, come ?? []),
      () => way.signal.aborted || onFetched(known, 'error'),
    )
    return () => way.abort()
  }, [unknown, known, onFetched])

  // The form is told once the field holds what was chosen: a `value` that is yours may come later, or not at all.
  const chosen = useRef<string | undefined>(undefined)
  const change = (next: string[] | null) => {
    if (fixed || keyOf(next ?? []) === now) return
    chosen.current = keyOf(next ?? [])
    setValue(next)
  }
  useLayoutEffect(() => {
    // (By the browser's own setter: past React's, an `onChange` on the form would hear nothing of it.)
    if (sent.current) Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!.call(sent.current, now === '[]' ? '' : now)
    if (chosen.current === now) tellForm(sent.current, 'input', 'change')
    chosen.current = undefined
  }, [now])
  // (Turned off, or made read-only, while it is open: there is nothing left to choose.)
  useEffect(() => {
    if (fixed) pane.controller.close()
  }, [fixed, pane.controller])
  const first = defaultValue ?? null
  useReset(root, () => {
    if (now !== keyOf(first ?? []) && (given === undefined || defaultValue !== undefined)) setValue(first)
  })
  const joined = useCallback(
    (el: HTMLDivElement | null) => {
      root.current = el
      if (typeof ref === 'function') return ref(el)
      if (ref) ref.current = el
    },
    [ref],
  )

  const out = clearable && !!value && !fixed
  const said = { id, 'aria-label': label && `${label}, ${names?.join(' / ') ?? placeholder}`, 'aria-labelledby': labelledBy, 'aria-describedby': describedBy }
  const its = field ? field.props(said) : said
  const press = {
    ...its,
    // (A label alone would hide the choice from who listens.)
    'aria-labelledby': its['aria-labelledby'] && `${its['aria-labelledby']} ${made}`,
    ref: trigger,
    type: 'button' as const,
    disabled: off,
    // (It is pressed, and has its ring, as far as the glass goes: half as far past the chevron while the cross is out.)
    style: { '--glass-cascader-pad': `${INPUT_SIZES[size].pad}px`, '--glass-cascader-end': `${out ? INPUT_SIZES[size].pad / 2 + 2 : INPUT_SIZES[size].pad}px` } as CSSProperties,
    className: `relative flex h-full min-w-0 flex-1 items-center gap-2 font-medium outline-none select-none after:absolute after:inset-y-0 after:-start-(--glass-cascader-pad) after:-end-(--glass-cascader-end) after:rounded-full after:-outline-offset-2 after:outline-[#3291FF] focus-visible:after:outline-2 focus-visible:after:outline-solid ${readOnly ? 'cursor-default' : 'cursor-pointer'} disabled:cursor-not-allowed`,
    children: (
      <>
        {steps.length === value?.length && steps.at(-1)?.icon}
        <span id={made} className="flex h-lh min-w-0 flex-1 flex-wrap-reverse content-end overflow-hidden text-start whitespace-pre">
          {names ? (
            <>
              {/* (Where there is no room for all of it, the way there gives way to what is chosen.) */}
              {names.length > 1 && <span className="max-w-max min-w-0 grow basis-[2em] truncate opacity-60"><Way names={names.slice(0, -1)} />{' /\u00a0'}</span>}
              <span className="max-w-full min-w-0 truncate">{names.at(-1)}</span>
            </>
          ) : (
            <span className="truncate font-normal text-current/50">{placeholder}</span>
          )}
        </span>
        <Glyph name="chevron-down" className={`size-4! ${readOnly ? 'opacity-40' : 'opacity-60'}`} />
      </>
    ),
  }
  return (
    <div
      {...rest}
      ref={joined}
      data-cascader-field={made}
      className={`[:where(&)]:relative flex ${upTo(className, 'w-72')} ${className}`}
      onKeyDown={(event: KeyboardEvent<HTMLDivElement>) => {
        onKeyDown?.(event)
        // As a select opens.
        if (event.defaultPrevented || event.target !== trigger.current || !/^Arrow(Down|Up)$/.test(event.key) || fixed) return
        event.preventDefault()
        void pane.controller.open()
      }}
    >
      <Popover {...pane}>
        <GlassPopupContext.Provider value={popup}>
          <GlassInputGroup
            size={size}
            surface={surface}
            disabled={off}
            droplet={
              clearable
                ? {
                    out,
                    'aria-label': clearLabel,
                    onClick: () => {
                      change(null)
                      trigger.current?.focus({ preventScroll: true })
                    },
                  }
                : undefined
            }
            className="w-full"
          >
            {/* kit-ok: the field itself, as the trigger beside it, in Input's glass; read-only, it opens nothing */}
            {readOnly ? <button {...press} aria-disabled /> : <PopoverTrigger {...press} />}
            {/* What a form checks, and where the browser points if there is none yet. */}
            <input
              ref={sent}
              form={form}
              defaultValue={value ? now : ''}
              required={required}
              disabled={off}
              aria-hidden
              tabIndex={-1}
              onFocus={() => trigger.current?.focus({ preventScroll: true })}
              className="pointer-events-none absolute bottom-0 left-1/2 size-px opacity-0"
            />
            {value?.map((step, i) => <input key={i} type="hidden" name={name ?? field?.name} form={form} value={step} disabled={off} />)}
          </GlassInputGroup>
        </GlassPopupContext.Provider>
        <PopoverContent
          data-glass-popup=""
          data-glass-skip=""
          sideOffset={12}
          align="start"
          anchor={`[data-cascader-field="${made}"]`}
          aria-label={its['aria-labelledby'] ? undefined : (label ?? placeholder)}
          aria-labelledby={its['aria-labelledby']}
          initialFocus={search ? '[data-cascader-search]' : '[data-cascader-start]'}
          className={`group/glass ${LIST_SURFACE} flex ${OPENED_ROOM} max-w-[calc(100vw-1rem)] flex-col`}
        >
          <GlassPopupSurface popup={popup} />
          <Lists
            {...{ options, value, anyLevel, placeholder, search, empty, noMatchLabel, loadingLabel, errorLabel, retryLabel, loadChildren, fetched, onFetched }}
            onTake={(way, shut) => {
              change(way)
              if (shut) pane.controller.close()
            }}
          />
        </PopoverContent>
      </Popover>
    </div>
  )
}

export default GlassCascader

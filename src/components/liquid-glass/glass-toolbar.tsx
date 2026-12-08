'use client'

// GlassToolbar — the tools of an editor in one row, as many of them as there is room for.
//
//   ( ↶ ↷ | Heading ⌄ | B I U | ≡ ≡ ≡ )        there is room for all of them
//   ( ↶ ↷ | Heading ⌄ | B I U | ··· )           there is not: the rest are in the menu of the dots
//
//   <GlassToolbar aria-label="Text">
//     <GlassToolbarGroup label="History">
//       <GlassToolbarButton label="Undo" icon={<Undo />} shortcut="mod+z" onSelect={undo} />
//       <GlassToolbarButton label="Redo" icon={<Redo />} shortcut="mod+shift+z" onSelect={redo} />
//     </GlassToolbarGroup>
//     <GlassToolbarSelect priority={1} label="Style" options={styles} value={style} onValueChange={setStyle} />
//     <GlassToolbarGroup priority={2} label="Text">
//       <GlassToolbarToggle label="Bold" icon={<Bold />} shortcut="mod+b" pressed={bold} onPressedChange={setBold} />
//     </GlassToolbarGroup>
//     <GlassToolbarToggleGroup label="Align" value={align} onValueChange={setAlign}>
//       <GlassToolbarToggle value="left" label="Left" icon={<AlignLeft />} />
//     </GlassToolbarToggleGroup>
//   </GlassToolbar>
//
// What stands directly in the bar folds as a whole: the lowest `priority` first, and of equals the
// last. Each tool is written once. In the bar it is its icon, and its `label` and `shortcut` come in a
// tooltip; in the menu it is a row that says the same. A GlassToolbarMenu opens a menu of its own,
// with GlassMenu's rows in it. Anything else (a field, faces) can stand in the bar too, and never folds.
// `variant="glass"` is one body that floats over what it is for, with a hairline between the groups.
// `variant="plain"` is a row along the top of it, each group a body of glass by itself.
// The bar measures itself against what it stands in, across or (`orientation="vertical"`) down.
// In a text editor give it `onMouseDown={(event) => event.preventDefault()}`: a press on a tool then
// leaves the caret where it is.
// UI SDK's Toolbar, Toggle, Menu and Tooltip own the behaviour (one tab stop for all of it, the arrow
// keys, focus, ARIA); the bodies are GlassButtonGroup's and GlassToggleGroup's, and the kit's engine
// owns the glass. A `shortcut` is only written: bind it with UI SDK's useShortcut. Needs @ui-sdk/core
// and @ui-sdk/react. Without WebGL2 it is a plain frosted bar.
// COPY VERBATIM. MIT — https://github.com/bilalgursen/liquid-glass

import { useShortcutHint } from '@ui-sdk/react/shortcuts'
import { Toolbar, type ToolbarOptions } from '@ui-sdk/react/toolbar'
import { TooltipTrigger } from '@ui-sdk/react/tooltip'
import { Children, Fragment, cloneElement, createContext, isValidElement, useContext, useEffect, useLayoutEffect, useMemo, useRef, useState, type ComponentProps, type HTMLAttributes, type ReactElement, type ReactNode, type RefObject } from 'react'

import type { GlassTempo } from './engine'
import { BUTTON_FALLBACK } from './glass-button'
import { GROUP_BODIES, GROUP_STACKED, GlassButtonGroup, GlassButtonGroupItem, GlassButtonGroupSeparator, GroupBar, GroupRow, type GlassButtonGroupProps, type GlassButtonGroupSize } from './glass-button-group'
import { GlassLayer, GlassSwap, OFF_AS_ONE, type GlassLayerProps } from './glass-layer'
import { GlassMenu, GlassMenuCheckboxItem, GlassMenuContent, GlassMenuGroup, GlassMenuItem, GlassMenuLabel, GlassMenuRadioGroup, GlassMenuRadioItem, GlassMenuSeparator, GlassMenuShortcut, GlassMenuSub, GlassMenuSubContent, GlassMenuSubTrigger, GlassMenuTrigger } from './glass-menu'
import { FullWidth, Glyph, PRESS, useValue, type GlassTone, ownHeight, ownWidth } from './glass-parts'
import { GlassPopupAnchor, GlassPopupContext } from './glass-popup'
import { DEFAULT_SURFACE, useGlassSurface, type GlassSurface } from './glass-surface'
import { GlassToggleGroup, GlassToggleGroupItem, ToggleRow } from './glass-toggle-group'
import { GlassTooltip, GlassTooltipContent, GlassTooltipShortcut, createTooltipController } from './glass-tooltip'

export { createToolbarController } from '@ui-sdk/react/toolbar'

export type GlassToolbarSize = GlassButtonGroupSize

export type GlassToolbarProps = {
  /** Its groups and tools, in order. */
  children?: ReactNode
  /** `glass`: one body of glass, for a bar that floats. `plain`: a row as wide as its place, each group a body by itself. Default `glass`. */
  variant?: 'glass' | 'plain'
  /** The height of all of it: 32, 40 or 48 px, as GlassButtonGroup. Default `md`. */
  size?: GlassToolbarSize
  /** Across, or down the side of what it is for. Default `horizontal`. */
  orientation?: 'horizontal' | 'vertical'
  /** The colour of a tool that is on, as GlassToggle's. Default `blue`. */
  tone?: GlassTone
  /** What a screen reader says for the three dots. Default `More tools`. */
  moreLabel?: string
  /** No tool can be used. They can still be reached. Default false. */
  disabled?: boolean
  /** Whether the arrow keys go round from the last tool to the first. Default true. */
  loop?: boolean
  /** Puts the focus on the bar from outside: createToolbarController(). */
  controller?: ToolbarOptions['controller']
  /** `quick`: what opens and what changes in it takes 250 ms. Default: the page's tempo (`setGlassTempo`), else `default`. */
  tempo?: GlassTempo
  /** Which glass it is: `hybrid`, the kit's own `liquid` or the milky `frosted` (see glass-surface.tsx). Default: the nearest GlassSurfaceProvider's, else `hybrid`. */
  surface?: GlassSurface
  /** `glass`: room in its picture of the page (px), for a bar that stays while the page scrolls under it (see GlassLayer's). Default 0. */
  slack?: GlassLayerProps['slack']
  /** On the room it stands in (`w-full` by default, `h-full` down a side): the bar folds where it does not fit in it. `justify-items-center` puts it in the middle. */
  className?: string
} & Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'className'>

/** Of whatever stands directly in the bar, a component of your own too: the bar reads it. */
type Unit = {
  /** How long it stays as the room gets less: the lowest folds first, and of equals the last. `Infinity` never folds. Default 0. */
  priority?: number
}

type Tool = {
  /** Its name: in the tooltip, in the menu, and for a screen reader. */
  label: string
  /** An icon element. */
  icon?: ReactNode
  /** Writes the name in the bar, beside the icon. Default: where there is no icon. */
  showLabel?: boolean
  /** It cannot be used. The arrow keys still reach it. */
  disabled?: boolean
  /** On it in the bar. */
  className?: string
} & Unit

export type GlassToolbarGroupProps = {
  /** The tools that belong together. */
  children?: ReactNode
  /** What they are for: for a screen reader, and over their rows in the menu. */
  label?: string
  /** None of them can be used. Default false. */
  disabled?: boolean
  className?: string
} & Unit &
  Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'className'>

export type GlassToolbarButtonProps = {
  /** Runs when it is chosen, in the bar or in the menu. */
  onSelect?: () => void
  /** The keys that do the same (`mod+z`). They are shown, not bound. */
  shortcut?: string
  /** Red, for what cannot be undone. Default false. */
  destructive?: boolean
  /** Render it on the single child element, a link with nothing in it: the icon and the label go there. */
  asChild?: boolean
  children?: ReactNode
} & Tool &
  Omit<HTMLAttributes<HTMLButtonElement>, 'children' | 'className' | 'onClick' | 'onSelect'>

export type GlassToolbarToggleProps = {
  /** In a GlassToolbarToggleGroup: what it adds to the group's value. */
  value?: string
  /** By itself: whether it is on, when that is yours to keep. */
  pressed?: boolean
  /** By itself: whether it is on at first. Default false. */
  defaultPressed?: boolean
  /** By itself: runs with the new state. */
  onPressedChange?: (pressed: boolean) => void
  /** The keys that do the same (`mod+b`). They are shown, not bound. */
  shortcut?: string
} & Tool &
  Omit<HTMLAttributes<HTMLButtonElement>, 'children' | 'className' | 'onClick' | 'onSelect' | 'onChange'>

export type GlassToolbarToggleGroupProps<V extends string = string, Multiple extends boolean = false> = {
  /** A GlassToolbarToggle with a `value` each. */
  children?: ReactNode
  /** What they are for: for a screen reader, and over their rows in the menu. */
  label: string
  /** Several can be on at once: the value is then an array. Default false. */
  multiple?: Multiple
  /** What is on, when it is yours to keep. `null`: none. */
  value?: Multiple extends true ? V[] : V | null
  /** What is on at first, when the group keeps it itself. */
  defaultValue?: Multiple extends true ? V[] : V | null
  /** Runs with the new value. */
  onValueChange?: (value: Multiple extends true ? V[] : V | null) => void
  /** Without `multiple`: whether pressing the one that is on lets it go. Default true. */
  deselectable?: boolean
  /** None of them can be used. Default false. */
  disabled?: boolean
  className?: string
} & Unit

export type GlassToolbarOption<V extends string = string> = { value: V; label: string; icon?: ReactNode; disabled?: boolean }

export type GlassToolbarSelectProps<V extends string = string> = {
  /** What there is to choose from. The bar shows the one that is chosen, and keeps room for the longest. */
  options: readonly GlassToolbarOption<V>[]
  /** The one that is chosen, when it is yours to keep. `null`: none, and it shows its `label`. */
  value?: V | null
  /** The one that is chosen at first, when it keeps that itself. */
  defaultValue?: V | null
  /** Runs with the new one. */
  onValueChange?: (value: V) => void
} & Omit<Tool, 'showLabel'>

export type GlassToolbarMenuProps = {
  /** GlassMenu's parts: items, checkboxes, radios, groups, submenus. */
  children?: ReactNode
} & Tool

// ── What the parts share ────────────────────────────────────────────────────

/** A row's height, and the glass's room round its tools (1 px of it is the border), in px. */
const SIZES: Record<GlassToolbarSize, { item: number; pad: number; across: string; down: string }> = {
  sm: { item: 28, pad: 2, across: 'h-8 px-px', down: 'w-max p-px' },
  md: { item: 32, pad: 4, across: 'h-10 px-[3px]', down: 'w-max p-[3px]' },
  lg: { item: 40, pad: 4, across: 'h-12 px-[3px]', down: 'w-max p-[3px]' },
}
/** Round a group (px): the hairline with its margins, or the space between two bodies. Single tools in one body stand side by side. */
const BETWEEN = { glass: { group: 9, tool: 0 }, plain: { group: 8, tool: 8 } }
/** The hairline, which is not there between two single tools. */
const LINE = '[:has(>[data-toolbar-part=tool])+&:has(+*>[data-toolbar-part=tool])]:hidden'

type Bar = {
  /** Where a tool is drawn: in the bar, or as a row of the menu it has folded into. */
  at: 'bar' | 'menu'
  size: GlassToolbarSize
  vertical: boolean
  /** One body for all of it: what is in it has no glass of its own. */
  glass: boolean
  tone: GlassTone
  surface?: GlassSurface
  tempo?: GlassTempo
  /** The menu that holds it is off, with its group or the whole bar. */
  off: boolean
  /** What the tools keep themselves (`defaultValue`), by unit and name: a tool that folds is another element, and goes on from there. */
  kept: Map<string, unknown>
}
const BarContext = createContext<Bar | null>(null)
const useBar = () => {
  const bar = useContext(BarContext)
  if (!bar) throw new Error('GlassToolbar’s parts stand in a <GlassToolbar>.')
  return bar
}
/** Which of the bar's units a tool is in: two of them may have a tool of the same name. */
const InUnit = createContext('')
/** Whether a group is around. A tool that stands in the bar by itself is a group of one. */
const InGroup = createContext(false)
/** The value of the toggle group around, and how a toggle changes it. */
const Choice = createContext<{ on: (value: string) => boolean; press: (value: string) => void; radio: boolean } | null>(null)

/** A value that is yours or the tool's own, which stays what it is as the tool folds and comes back. */
function useKept<T>(tool: string, value: T | undefined, initial: T, onChange?: (value: T) => void) {
  const { kept } = useBar()
  const name = `${useContext(InUnit)} ${tool}`
  return useValue<T>(value, kept.has(name) ? (kept.get(name) as T) : initial, (next) => {
    kept.set(name, next)
    onChange?.(next)
  })
}

// ── Folding ─────────────────────────────────────────────────────────────────

/** What has folded; after which unit the dots stand; and how long the bar is with all of it (px). */
type Fit = { folded: ReadonlySet<string>; last: number; full: number }

const same = (a: Fit, b: Fit) => a.last === b.last && a.full === b.full && a.folded.size === b.folded.size && [...a.folded].every((key) => b.folded.has(key))

/**
 * Which of the bar's units fold, measured: before the first paint, and again when the room or a unit
 * changes. Null until then. A unit that has folded is as long as it was when it last stood there; a
 * `made` that changes (another size) has them all stand there once more. The dots stand after the
 * last unit that can fold.
 */
function useFold(room: RefObject<HTMLElement | null>, bar: RefObject<HTMLElement | null>, units: { key: string; priority: number }[], { vertical, frame, between, dots, made }: { vertical: boolean; frame: number; between: { group: number; tool: number }; dots: number; made: string }) {
  const [fit, setFit] = useState<Fit | null>(null)
  const [was, setWas] = useState(made)
  if (was !== made) {
    setWas(made)
    setFit(null)
  }
  const sizes = useRef(new Map<string, { size: number; kind?: string }>())
  const held = useRef(false)
  const measure = () => {
    if (!room.current || !bar.current) return
    const style = getComputedStyle(room.current)
    const free = (vertical ? room.current.clientHeight - parseFloat(style.paddingTop) - parseFloat(style.paddingBottom) : room.current.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight)) - frame
    // (Out of sight it has no size: it stays as it is.)
    if (free <= 0) return
    for (const unit of bar.current.querySelectorAll<HTMLElement>('[data-toolbar-unit]')) {
      // (A menu that has opened is in there too.)
      const parts = [...unit.children].filter((part) => !part.matches('[data-glass-popup]'))
      const kinds = parts.map((part) => part.getAttribute('data-toolbar-part'))
      sizes.current.set(unit.dataset.toolbarUnit!, {
        // (The style's size, not the box on the screen: a body under the pointer is scaled.)
        size: parts.reduce((sum, part) => sum + (parseFloat(getComputedStyle(part)[vertical ? 'height' : 'width']) || 0), 0),
        // (What is not one of the parts has no row for a menu.)
        kind: kinds.every(Boolean) ? (kinds.length === 1 ? kinds[0]! : 'group') : undefined,
      })
    }
    const all = units.map((unit, i) => ({ ...unit, i, ...(sizes.current.get(unit.key) ?? { size: 0, kind: undefined }) }))
    const can = all.filter((unit) => unit.kind && unit.priority < Infinity)
    const last = can.at(-1)?.i ?? 0
    const folded = new Set<string>()
    const taken = () => {
      const shown = all.flatMap((unit) => [...(folded.has(unit.key) ? [] : [unit]), ...(folded.size && unit.i === last ? [{ size: dots, kind: 'tool' }] : [])])
      return shown.reduce((sum, { size, kind }, i) => sum + size + (i ? between[kind === 'tool' && shown[i - 1].kind === 'tool' ? 'tool' : 'group'] : 0), 0)
    }
    const next = { folded, last, full: Math.ceil(taken() + frame) }
    for (const unit of [...can].sort((a, b) => a.priority - b.priority || b.i - a.i)) {
      // (Half a px for what `clientWidth` rounds away.)
      if (taken() <= free + 0.5) break
      folded.add(unit.key)
    }
    held.current = bar.current.contains(document.activeElement)
    setFit((now) => (now && same(now, next) ? now : next))
  }
  // What had the focus has folded, or the dots have gone: what stands there now has it.
  useLayoutEffect(() => {
    if (!held.current || document.activeElement !== document.body) return
    const tools = bar.current?.querySelectorAll<HTMLElement>(fit?.folded.size ? '[data-toolbar-more]' : '[data-toolbar-unit] :is(button,a[href])')
    tools?.[tools.length - 1]?.focus()
  }, [bar, fit])
  const latest = useRef(measure)
  latest.current = measure
  useLayoutEffect(() => latest.current())
  useEffect(() => {
    const observer = new ResizeObserver(() => latest.current())
    if (room.current) observer.observe(room.current)
    if (bar.current) observer.observe(bar.current)
    return () => observer.disconnect()
  }, [room, bar])
  return fit
}

const NONE: ReadonlySet<string> = new Set()

// ── The bar ─────────────────────────────────────────────────────────────────

export function GlassToolbar({
  children,
  variant = 'glass',
  size = 'md',
  orientation = 'horizontal',
  tone = 'blue',
  moreLabel = 'More tools',
  disabled = false,
  loop,
  controller,
  tempo,
  surface,
  slack,
  className = '',
  'aria-label': label = 'Tools',
  'aria-labelledby': labelledBy,
  ...rest
}: GlassToolbarProps) {
  const room = useRef<HTMLDivElement>(null)
  const row = useRef<HTMLDivElement>(null)
  const vertical = orientation === 'vertical'
  const glass = variant === 'glass'
  const s = SIZES[size]
  const units = Children.toArray(children).map((child, i) => {
    const key = String(isValidElement(child) ? child.key : i)
    return { child: <InUnit.Provider value={key}>{child}</InUnit.Provider>, key, priority: isValidElement<Unit>(child) ? (child.props.priority ?? 0) : Infinity }
  })
  const fit = useFold(room, row, units, {
    vertical,
    frame: glass ? 2 * s.pad : 0,
    between: BETWEEN[variant],
    // (A body of its own is its item with room and a border round it.)
    dots: glass ? s.item : s.item + 2 * s.pad + 2,
    made: `${size} ${orientation} ${variant}`,
  })
  const folded = fit?.folded ?? NONE
  // (Its own state: a menu whose dots went, because there is room again, must not be open when they come back.)
  const [open, setOpen] = useState(false)
  if (open && !folded.size) setOpen(false)

  const [kept] = useState(() => new Map<string, unknown>())
  const [tips] = useState(createTooltipController)
  const bar = useMemo<Bar>(() => ({ at: 'bar', size, vertical, glass, tone, surface, tempo, off: false, kept }), [size, vertical, glass, tone, surface, tempo, kept])
  const inMenu = useMemo<Bar>(() => ({ ...bar, at: 'menu', off: disabled }), [bar, disabled])
  const line = useMemo(() => ({ size, vertical }), [size, vertical])
  const toggles = useMemo(() => ({ size, vertical, tone }), [size, vertical, tone])
  const made = useGlassSurface(surface, DEFAULT_SURFACE)

  let shown = 0
  /** A hairline before all but the first of what lies in one body. */
  const parted = (what: ReactNode) => (
    <>
      {glass && shown++ > 0 && <GlassButtonGroupSeparator className={`${vertical ? 'my-1!' : 'mx-1!'} ${LINE}`} />}
      {what}
    </>
  )
  const more = (
    <Opener label={moreLabel} icon={<Glyph name="more" />} more={{ open, onOpenChange: setOpen }}>
      <BarContext.Provider value={inMenu}>
        {units
          .filter((unit) => folded.has(unit.key))
          .map((unit, i) => (
            <Fragment key={unit.key}>
              {/* (Round a group: single tools follow one another.) */}
              {i > 0 && <GlassMenuSeparator className="hidden has-[+[role=group]]:block [[role=group]+&]:block" />}
              {unit.child}
            </Fragment>
          ))}
      </BarContext.Provider>
    </Opener>
  )
  const has = (what: string) => new RegExp(`(^|\\s)!?${what}-`).test(className)
  return (
    // (Until it is measured nothing past its end shows, or widens the page. A bar that floats leaves what is beside it to be pressed.)
    <div
      ref={room}
      className={`grid min-w-0 items-start ${glass ? 'pointer-events-none' : ''} ${vertical ? `min-h-0 w-fit ${ownHeight(className) ? '' : 'h-full'} ${fit ? '' : 'overflow-y-clip'}` : `grid-cols-[minmax(0,1fr)] ${has('justify-items') ? '' : 'justify-items-start'} ${ownWidth(className) ? '' : 'w-full'} ${fit ? '' : 'overflow-x-clip'}`} ${className}`}
      {...rest}
    >
      {/* (Where the place is only as wide as what is in it, it stays as wide as the whole bar: or there would never be room again.) */}
      {fit && !vertical && <FullWidth of={fit.full} />}
      <BarContext.Provider value={bar}>
        <Tips.Provider value={tips}>
          <GroupBar.Provider value>
            <GroupRow.Provider value={line}>
              <ToggleRow.Provider value={toggles}>
                <Toolbar
                  ref={row}
                  aria-label={label}
                  aria-labelledby={labelledBy}
                  orientation={orientation}
                  disabled={disabled}
                  loop={loop}
                  controller={controller}
                  data-glass-host={glass ? '' : undefined}
                  data-glass-tempo={tempo}
                  className={`col-start-1 row-start-1 flex ${OFF_AS_ONE} font-semibold whitespace-nowrap select-none ${vertical ? 'flex-col items-stretch' : 'items-center'} ${glass ? `pointer-events-auto ${vertical ? `${GROUP_BODIES[size].stacked} ${s.down}` : `w-max rounded-full ${s.across}`} ${BUTTON_FALLBACK}` : `gap-2 ${vertical ? 'h-max min-h-full w-max' : 'w-max min-w-full'}`}`}
                >
                  {/* The glass layer must be the host's first child. It holds still: a tool answers for itself. */}
                  {glass && <GlassLayer surface={made} swell={false} slack={slack} optics={vertical ? GROUP_STACKED : undefined} />}
                  {units.map((unit, i) => (
                    <Fragment key={unit.key}>
                      {!folded.has(unit.key) &&
                        parted(
                          <div data-toolbar-unit={unit.key} className="contents">
                            {unit.child}
                          </div>,
                        )}
                      {folded.size > 0 && i === fit?.last && parted(<div className="contents">{more}</div>)}
                    </Fragment>
                  ))}
                </Toolbar>
              </ToggleRow.Provider>
            </GroupRow.Provider>
          </GroupBar.Provider>
        </Tips.Provider>
      </BarContext.Provider>
      <Tip controller={tips} side={vertical ? 'end' : 'top'} />
    </div>
  )
}

// ── Groups ──────────────────────────────────────────────────────────────────

/** A group's body in the bar: Button Group's glass, or none where the bar is all one body. */
function Body(props: GlassButtonGroupProps & { 'data-toolbar-part'?: string }) {
  const { glass, size, vertical, surface } = useBar()
  return <GlassButtonGroup data-toolbar-part="group" bare={glass} size={size} orientation={vertical ? 'vertical' : 'horizontal'} surface={surface} {...props} />
}

/** A tool where it stands: in its group's body, or in one of its own. */
function Alone({ children }: { children: ReactNode }) {
  return useContext(InGroup) ? children : <Body data-toolbar-part="tool">{children}</Body>
}

/** A group's rows in the menu, under its name. */
function Rows({ label, disabled = false, children }: { label?: string; disabled?: boolean; children?: ReactNode }) {
  const bar = useBar()
  const off = bar.off || disabled
  return (
    <BarContext.Provider value={useMemo(() => ({ ...bar, off }), [bar, off])}>
      <GlassMenuGroup>
        {label && <GlassMenuLabel>{label}</GlassMenuLabel>}
        {children}
      </GlassMenuGroup>
    </BarContext.Provider>
  )
}

/** Tools that belong together. They fold together too. */
export function GlassToolbarGroup({ children, label, disabled, priority: _, ...rest }: GlassToolbarGroupProps) {
  if (useBar().at === 'menu')
    return (
      <Rows label={label} disabled={disabled}>
        {children}
      </Rows>
    )
  return (
    <Body aria-label={label} disabled={disabled} {...rest}>
      <InGroup.Provider value>{children}</InGroup.Provider>
    </Body>
  )
}

/** Toggles that share one value: one of them, or with `multiple` any. */
export function GlassToolbarToggleGroup<V extends string = string, Multiple extends boolean = false>({ children, label, multiple, value, defaultValue, onValueChange, deselectable = true, disabled, className, priority: _ }: GlassToolbarToggleGroupProps<V, Multiple>) {
  const { at, glass, size, vertical, tone, surface, tempo } = useBar()
  type Value = V[] | V | null
  const [chosen, choose] = useKept<Value>(`${label} group`, value as Value | undefined, (defaultValue as Value | undefined) ?? (multiple ? [] : null), onValueChange as ((value: Value) => void) | undefined)
  if (at === 'menu') {
    const list = Array.isArray(chosen) ? chosen : chosen === null ? [] : [chosen]
    const radio = !multiple && !deselectable
    const on = (one: string) => list.includes(one as V)
    const press = (one: string) => choose(multiple ? (on(one) ? list.filter((v) => v !== one) : [...list, one as V]) : on(one) ? null : (one as V))
    return (
      <Rows label={label} disabled={disabled}>
        <Choice.Provider value={{ on, press, radio }}>
          {radio ? (
            <GlassMenuRadioGroup value={list[0] ?? null} onValueChange={(next) => choose(next as V)}>
              {children}
            </GlassMenuRadioGroup>
          ) : (
            children
          )}
        </Choice.Provider>
      </Rows>
    )
  }
  return (
    <GlassToggleGroup<V, boolean>
      data-toolbar-part="group"
      aria-label={label}
      multiple={!!multiple}
      value={chosen as V[] & (V | null)}
      onValueChange={choose}
      deselectable={deselectable}
      disabled={disabled}
      bare={glass}
      size={size}
      orientation={vertical ? 'vertical' : 'horizontal'}
      tone={tone}
      surface={surface}
      tempo={tempo}
      className={className}
    >
      <InGroup.Provider value>{children}</InGroup.Provider>
    </GlassToggleGroup>
  )
}

// ── Tools ───────────────────────────────────────────────────────────────────

/** In one body a tool answers the pointer with a fill of its own. (In a small body the whole of it does, as Button Group's.) */
// Button Group's glass answers as one, which in a long bar would not say which tool the pointer is on
const FILL = `${PRESS} hover:bg-current/10 active:bg-current/15`
const RED = 'text-red-600 dark:text-red-400 [[data-glass-tone=dark]_&]:text-red-400 [[data-glass-tone=light]_&]:text-red-600'

type Hint = { label: string; shortcut?: string }
/** One tooltip for all the tools of the bar: it says the name and the keys of the one that was reached last. */
const Tips = createContext<ReturnType<typeof createTooltipController> | undefined>(undefined)

function Tip({ controller, side }: { controller: ReturnType<typeof createTooltipController>; side: 'top' | 'end' }) {
  const [hint, setHint] = useState<Hint | null>(null)
  return (
    <GlassTooltip controller={controller} type="description" onPayloadChange={(next) => setHint(next as Hint)}>
      <GlassTooltipContent side={side}>
        {hint?.label}
        {hint?.shortcut && <GlassTooltipShortcut shortcut={hint.shortcut} />}
      </GlassTooltipContent>
    </GlassTooltip>
  )
}

/** A tool with its name and its keys in the tooltip, unless it says all of that itself. */
function Named({ label, shortcut, said, children }: Hint & { said: boolean; children: ReactElement }) {
  const controller = useContext(Tips)
  // (Any key will do where there is none: it is not written then.)
  const keys = useShortcutHint(shortcut || 'escape')
  if (said && !shortcut) return children
  return (
    <TooltipTrigger
      {...(children.props as ComponentProps<'button'>)}
      controller={controller}
      payload={{ label, shortcut }}
      aria-keyshortcuts={shortcut ? keys.ariaKeyshortcuts : undefined}
      // (It has its name already: a screen reader is not told it twice.)
      render={({ 'aria-describedby': _, ...props }: ComponentProps<'button'>) => cloneElement(children, props)}
    />
  )
}

/** The keys at the end of a row that has a mark after them while it is on: without it, they stand where they would beside it. */
function Keys({ shortcut, className }: { shortcut: string; className: string }) {
  return <GlassMenuShortcut className={className}>{useShortcutHint(shortcut).text}</GlassMenuShortcut>
}

/** One action. */
export function GlassToolbarButton({ label, icon, showLabel = !icon, onSelect, shortcut, destructive = false, disabled = false, asChild = false, children, className = '', priority: _, ...rest }: GlassToolbarButtonProps) {
  const { at, off, glass } = useBar()
  const link = asChild ? (Children.only(children) as ReactElement<{ children?: ReactNode }>) : null
  if (at === 'menu')
    return (
      <GlassMenuItem asChild={asChild} disabled={disabled || off} destructive={destructive} shortcut={shortcut} label={label} onSelect={() => onSelect?.()}>
        {link ? cloneElement(link, undefined, icon, label, shortcut && <GlassMenuShortcut key="keys" />) : [icon && <Fragment key="icon">{icon}</Fragment>, label, shortcut && <GlassMenuShortcut key="keys" />]}
      </GlassMenuItem>
    )
  return (
    <Alone>
      <Named label={label} shortcut={shortcut} said={showLabel}>
        <GlassButtonGroupItem asChild={asChild} disabled={disabled} data-glass-pick={glass ? '' : undefined} aria-label={showLabel ? undefined : label} onClick={() => onSelect?.()} className={`${showLabel ? '' : 'px-0!'} ${glass ? FILL : ''} ${destructive ? RED : ''} ${className}`} {...rest}>
          {link ? cloneElement(link, undefined, icon, showLabel && label) : [icon, showLabel && label]}
        </GlassButtonGroupItem>
      </Named>
    </Alone>
  )
}

/** A tool that is on or off: by itself, or one of a GlassToolbarToggleGroup. */
export function GlassToolbarToggle({ label, icon, showLabel = !icon, value, pressed, defaultPressed = false, onPressedChange, shortcut, disabled = false, className = '', priority: _, ...rest }: GlassToolbarToggleProps) {
  const { at, off, glass } = useBar()
  const choice = useContext(Choice)
  const grouped = value !== undefined
  const [own, press] = useKept(label, pressed, defaultPressed, onPressedChange)
  if (at === 'menu') {
    const on = choice ? choice.on(value ?? label) : own
    const face = (
      <>
        {icon}
        {label}
        {shortcut && <Keys shortcut={shortcut} className={on ? '' : choice?.radio ? 'me-[34px]' : 'me-[42px]'} />}
      </>
    )
    // (The mark stands right after the keys.)
    const row = { label, disabled: disabled || off, className: shortcut && on ? '[&>:last-child]:ms-0' : '' }
    // (A choice leaves the menu open, as a tick does: it is one of several tools in there.)
    return choice?.radio ? (
      <GlassMenuRadioItem {...row} value={value ?? label}>
        {face}
      </GlassMenuRadioItem>
    ) : (
      <GlassMenuCheckboxItem {...row} value={value ?? label} checked={on} onCheckedChange={(next) => (choice ? choice.press(value ?? label) : press(next))}>
        {face}
      </GlassMenuCheckboxItem>
    )
  }
  return (
    <Alone>
      <Named label={label} shortcut={shortcut} said={showLabel}>
        <GlassToggleGroupItem
          value={value ?? label}
          {...(grouped ? {} : { pressed: own, onPressedChange: press })}
          icon={icon}
          disabled={disabled}
          data-glass-pick={glass ? '' : undefined}
          aria-label={showLabel ? undefined : label}
          className={`${glass ? FILL : ''} ${className}`}
          {...rest}
        >
          {showLabel ? label : undefined}
        </GlassToggleGroupItem>
      </Named>
    </Alone>
  )
}

/** The words a Select shows: the chosen one's, in the room of the longest. */
function Words({ words, all }: { words: string; all: readonly string[] }) {
  return (
    <span className="grid justify-items-start">
      {all.map((one, i) => (
        <span key={i} aria-hidden className="invisible col-start-1 row-start-1 h-0 overflow-hidden">
          {one}
        </span>
      ))}
      <span className="col-start-1 row-start-1">
        <GlassSwap>{words}</GlassSwap>
      </span>
    </span>
  )
}

/** Where a menu's glass comes out of a tool that has none of its own: the tool's middle. */
function Anchor() {
  const popup = useContext(GlassPopupContext)
  return (
    <span aria-hidden className="pointer-events-none absolute inset-0">
      {popup && <GlassPopupAnchor popup={popup} bare />}
    </span>
  )
}

type OpenerProps = GlassToolbarMenuProps & {
  /** What is chosen in it, and everything that can be. */
  chosen?: { words: string; all: readonly string[] }
  /** It is the three dots. */
  more?: { open: boolean; onOpenChange: (open: boolean) => void }
}

/** A tool that opens a menu: a submenu where it has folded. */
function Opener({ label, icon, showLabel = !icon, disabled = false, className = '', children, chosen, more }: OpenerProps) {
  const { at, off, glass, size, vertical, surface, tempo } = useBar()
  const grouped = useContext(InGroup)
  if (at === 'menu')
    return (
      <GlassMenuSub>
        <GlassMenuSubTrigger disabled={disabled || off} className={chosen ? '[&>:last-child]:ms-0' : ''}>
          {icon}
          {label}
          {chosen && <span className="ms-auto ps-6 text-[13px] font-normal opacity-60">{chosen.words}</span>}
        </GlassMenuSubTrigger>
        <GlassMenuSubContent>{children}</GlassMenuSubContent>
      </GlassMenuSub>
    )
  // By itself in a bar of bodies, the whole of its body is what grows into the menu.
  const whole = !glass && !grouped
  // (Down a side there is room for the icon alone.)
  const words = vertical && icon ? undefined : (chosen ?? (showLabel ? { words: label, all: [] } : undefined))
  const said = !!words && !chosen
  const chevron = !more && !vertical
  const tool = (
    <Named label={label} said={said}>
      <GlassMenuTrigger asChild disabled={disabled}>
        <GlassButtonGroupItem
          disabled={disabled}
          data-toolbar-more={more ? '' : undefined}
          data-glass-pick={glass ? '' : undefined}
          aria-label={chosen ? `${label}: ${chosen.words}` : said ? undefined : label}
          className={`relative ${words ? 'pe-2.5' : chevron ? 'gap-0.5! px-2!' : 'px-0!'} ${glass ? `${FILL} data-[open]:bg-current/10` : ''} ${className}`}
        >
          {!whole && <Anchor />}
          {icon}
          {words && <Words {...words} />}
          {chevron && <Glyph name="chevron-down" className={`${size === 'sm' ? 'size-3.5!' : 'size-4!'} opacity-60 ${words ? '-ms-0.5' : ''}`} />}
        </GlassButtonGroupItem>
      </GlassMenuTrigger>
    </Named>
  )
  const { pad } = SIZES[size]
  return (
    <GlassMenu surface={surface} tempo={tempo} {...more}>
      <Alone>{tool}</Alone>
      <GlassMenuContent side={vertical ? 'end' : 'bottom'} align={more ? 'end' : 'start'} sideOffset={8 + pad} alignOffset={-pad}>
        {children}
      </GlassMenuContent>
    </GlassMenu>
  )
}

/** A tool that opens a menu of its own. */
export function GlassToolbarMenu({ priority: _, ...props }: GlassToolbarMenuProps) {
  return <Opener {...props} />
}

/** One of several, shown in the bar: the style of a paragraph, a typeface, a zoom. */
export function GlassToolbarSelect<V extends string = string>({ options, value, defaultValue = null, onValueChange, priority: _, ...tool }: GlassToolbarSelectProps<V>) {
  const [chosen, choose] = useKept<V | null>(`${tool.label} select`, value, defaultValue, onValueChange as (value: V | null) => void)
  const now = options.find((option) => option.value === chosen)
  return (
    <Opener {...tool} chosen={{ words: now?.label ?? tool.label, all: options.map((option) => option.label) }}>
      <GlassMenuRadioGroup value={chosen} onValueChange={(next) => choose(next as V)}>
        {options.map((option) => (
          <GlassMenuRadioItem key={option.value} value={option.value} label={option.label} disabled={option.disabled} closeOnSelect>
            {option.icon}
            {option.label}
          </GlassMenuRadioItem>
        ))}
      </GlassMenuRadioGroup>
    </Opener>
  )
}

export default GlassToolbar

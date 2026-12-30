'use client'

// GlassControlCenter — the switches one reaches for all day, on one pane: tiles that turn something on,
// sliders one pulls anywhere on them, and buttons, laid out on a grid of square cells as a phone has them.
//
//   <GlassControlCenter aria-label="Controls">
//     <GlassControlGroup label="Connections">
//       <GlassControlToggle label="Wi-Fi" icon={<WifiIcon />} defaultPressed />
//       <GlassControlToggle label="Bluetooth" icon={<BluetoothIcon />} />
//     </GlassControlGroup>
//     <GlassControlSlider label="Brightness" icon={<SunIcon />} defaultValue={60} />
//     <GlassControlToggle columns={2} label="Focus" description="Until 6 pm" icon={<MoonIcon />} />
//     <GlassControlButton label="Torch" icon={<TorchIcon />} onClick={…} />
//   </GlassControlCenter>
//
// Four cells across, six or eight where there is more room; every part says how many it takes with
// `columns` and `rows`. A part of one cell shows its icon and has its `label` in a tooltip; a wider one
// shows its words. There is one pane, and nothing on it is glass: a tile is a soft fill, and what is on
// fills with colour from the press, as GlassToggle does. It rests on the page (`panel`), floats over it
// (`glass`), or has no pane (`bare`), for the inside of a GlassPopover or a GlassSheet.
//
// Behaviour comes from UI SDK (https://uisdk.com), in beta: its Toggle and its Slider own the state, the
// keyboard and the ARIA, its Tooltip the names. The hand on a slider is ours: it goes on from where it is,
// wherever on the tile you begin. COPY VERBATIM. MIT, see LICENSE.

import { Slider, SliderThumb, SliderTrack, createSliderController, type SliderOptions } from '@ui-sdk/react/slider'
import { Toggle, type ToggleOptions } from '@ui-sdk/react/toggle'
import { TooltipTrigger } from '@ui-sdk/react/tooltip'
import { cloneElement, createContext, useContext, useEffect, useRef, useState, type ComponentProps, type CSSProperties, type PointerEvent, type ReactElement, type ReactNode } from 'react'

import { tellForm } from './controls/shared'
import { clamp } from './engine'
import { GlassCard } from './glass-card'
import { GlassStyles, GlassSwap } from './glass-layer'
import { GlassPanel } from './glass-panel'
import { FILLED, SHAPED, TRACED, giveWay, noContent, onlyChild, softButton, upTo, useAnswers, type GlassTone } from './glass-parts'
import { GlassSoftButton, type GlassSoftButtonProps } from './glass-soft-button'
import { SURFACE_CARD } from './glass-surface'
import { FLOODS, TOGGLE_TONE, useFlood } from './glass-toggle'
import { GlassTooltipShared, createTooltipController } from './glass-tooltip'

/** How many cells a part takes. */
export type GlassControlSpan = 1 | 2 | 3 | 4

export type GlassControlCenterProps = {
  /** The controls, in the order they stand and are reached. */
  children?: ReactNode
  /** `panel` (default): it rests on the page. `glass`: it floats over what is behind it. `bare`: no pane, for the inside of a popover or a sheet. */
  variant?: 'panel' | 'glass' | 'bare'
  /** On the pane: its width (20rem by default). */
  className?: string
} & Omit<ComponentProps<'div'>, 'children' | 'className'>

type Place = {
  /** How many cells wide it is. */
  columns?: GlassControlSpan
  /** How many cells tall it is. */
  rows?: GlassControlSpan
  className?: string
}

type Said = {
  /** What it is. On a part of one cell it is the tooltip, and what is read out. */
  label: string
  /** An icon element (e.g. a Hugeicons icon). */
  icon?: ReactNode
}

export type GlassControlToggleProps = {
  /** A second line under the label, where there is room for words: which network, until when. */
  description?: ReactNode
  /** The icon while it is on. Default: `icon`. */
  pressedIcon?: ReactNode
  /** Its colour while it is on. Default `blue`. */
  tone?: GlassTone
  /** Whether it is on, when it is yours to keep. */
  pressed?: boolean
  /** Whether it is on at first, when it keeps that itself. Default false. */
  defaultPressed?: boolean
  /** Runs with the new state; `details.cancel()` leaves it as it was. */
  onPressedChange?: ToggleOptions['onPressedChange']
  /** Dimmed, and it keeps its state. The keyboard still reaches it. Default false. */
  disabled?: boolean
} & Said &
  Place &
  Omit<ComponentProps<typeof Toggle>, 'children' | 'className' | 'render'>

export type GlassControlButtonProps = {
  /** A second line under the label, where there is room for words. */
  description?: ReactNode
  /** Your own element (a link) in its place, empty: the icon and the words go into it. Default false. */
  asChild?: boolean
  /** With `asChild`: the link. */
  children?: ReactNode
} & Said &
  Place &
  Omit<GlassSoftButtonProps, 'children' | 'className' | 'size' | 'variant' | 'iconOnly' | 'asChild'>

export type GlassControlSliderProps = {
  /** The value, when it is yours to keep. */
  value?: number
  /** The value at first, when it keeps it itself. Default: `min`. */
  defaultValue?: number
  /** Runs with the new value, all the while it moves. */
  onValueChange?: (value: number) => void
  /** Runs once, with the value it is left at. */
  onValueCommit?: (value: number) => void
  /** Default 0. */
  min?: number
  /** Default 100. */
  max?: number
  /** Default 1. */
  step?: number
  /** `vertical` (default) fills from the foot, `horizontal` from where the text starts. */
  orientation?: 'vertical' | 'horizontal'
  /** The colour of what is filled. Default `blue`. */
  tone?: GlassTone
  /** How the value is read out: `Intl.NumberFormat` options, or a function. Default: a percentage of the way. */
  format?: ComponentProps<typeof Slider<number>>['format']
  /** Dimmed; it cannot be moved. Default false. */
  disabled?: boolean
  /** The name it is submitted under in a form. */
  name?: string
} & Said &
  Place &
  Omit<ComponentProps<'div'>, 'children' | 'className' | 'defaultValue' | 'onChange'>

export type GlassControlGroupProps = {
  /** What its controls are about. Only read out. */
  label?: string
  children?: ReactNode
} & Place &
  Omit<ComponentProps<'div'>, 'children' | 'className'>

export type GlassControlTileProps = {
  /** What it is. Only read out. */
  label?: string
  /** Anything of yours: what is playing, the weather. */
  children?: ReactNode
} & Place &
  Omit<ComponentProps<'div'>, 'children' | 'className'>

const CenterContext = createContext<{ tips?: ReturnType<typeof createTooltipController>; inGroup: boolean }>({ inGroup: false })

/** The cells are square: as tall as the columns are wide, which is why the pane is a size container. (100cqw is its width inside the padding.) What is between and around them is px: larger text would leave them no room. */
const GRID =
  'grid grid-cols-4 justify-center gap-[12px] auto-rows-[calc((100cqw-36px)/4)] @md:grid-cols-6 @md:auto-rows-[calc((100cqw-60px)/6)] @2xl:grid-cols-[repeat(8,minmax(0,5.5rem))] @2xl:auto-rows-[min(5.5rem,calc((100cqw-84px)/8))]'

export function GlassControlCenter({ children, variant = 'panel', className = '', ...rest }: GlassControlCenterProps) {
  const [tips] = useState(createTooltipController)
  const width = `${upTo(className, variant === 'bare' ? 'w-full' : 'w-80')} ${noContent(className, '[--glass-own:20rem]')}`
  const inside = (
    <CenterContext value={{ tips, inGroup: false }}>
      <div className={GRID}>{children}</div>
      <GlassTooltipShared controller={tips} />
    </CenterContext>
  )
  const named = rest['aria-label'] || rest['aria-labelledby'] ? 'group' : undefined
  if (variant === 'bare')
    return (
      <div role={named} {...rest} className={`not-prose @container ${width} ${className}`}>
        <GlassStyles />
        {inside}
      </div>
    )
  const Pane = variant === 'glass' ? GlassCard : GlassPanel
  return (
    <Pane {...(variant === 'glass' ? SURFACE_CARD : {})} role={named} {...rest} className={`not-prose @container p-[14px] ${/(^|\s)!?rounded-/.test(className) ? '' : 'rounded-[38px]'} ${width} ${className}`}>
      {inside}
    </Pane>
  )
}

/** Where a part stands: so many cells wide and tall. In a group the cells are its own, and a part is one of them. */
function usePlace(columns: number, rows: number, style?: CSSProperties) {
  const { inGroup } = useContext(CenterContext)
  return {
    style: inGroup ? style : { gridColumn: `span ${columns}`, gridRow: `span ${rows}`, ...style },
    // (In a group whose cells are wider than tall it stays a circle.)
    box: inGroup ? 'aspect-square h-full w-auto max-w-full place-self-center' : 'h-full w-full min-w-0',
  }
}

/** How a tile lies: `cell` is its icon alone, `row` has the words beside it, `block` under it. */
const shapeOf = (columns: number, rows: number, inGroup: boolean) => (inGroup || columns < 2 ? 'cell' : rows < 2 ? 'row' : 'block')
type Shape = ReturnType<typeof shapeOf>
const LIES: Record<Shape, string> = {
  cell: 'rounded-full px-0!',
  row: 'justify-start! gap-[8px]! rounded-full p-[10px]! pe-[6px]! text-start',
  block: 'flex-col items-start! justify-between! gap-[8px] rounded-3xl p-[14px]! text-start',
}
/** The disc the icon stands on. In a tile of one cell it is the whole tile, and has no fill of its own. */
const DISCS: Record<Shape, string> = {
  cell: 'absolute inset-0',
  row: 'relative aspect-square h-full bg-current/10',
  block: 'relative size-[44px] bg-current/10',
}

const TILE = '[:where(&)]:relative isolate overflow-clip'

/** One element for the icon and one for the words, the same for a toggle and a button. */
function Face({ shape, label, description, icon, on = false, tone = 'blue', fills = false }: { shape: Shape; label: string; description?: ReactNode; icon?: ReactNode; on?: boolean; tone?: GlassTone; fills?: boolean }) {
  const { inGroup } = useContext(CenterContext)
  return (
    <>
      <span
        aria-hidden={shape === 'cell' || undefined}
        data-pressed={on ? '' : undefined}
        className={`isolate grid shrink-0 place-items-center overflow-clip rounded-full transition-[color] duration-150 ${DISCS[shape]} ${TOGGLE_TONE[tone].ink} [&_svg]:shrink-0 ${inGroup || shape !== 'cell' ? '[&_svg]:size-[20px]!' : '[&_svg]:size-[24px]!'}`}
      >
        {fills && <Fill on={on} tone={tone} />}
        <GlassSwap>{icon}</GlassSwap>
      </span>
      {shape !== 'cell' && (
        <span className="flex max-w-full min-w-0 flex-col leading-tight">
          <span className="line-clamp-2 text-[13px] font-semibold wrap-break-word hyphens-auto whitespace-normal">{label}</span>
          {description && (
            <span className="truncate text-[12px] font-medium opacity-70">
              <GlassSwap>{description}</GlassSwap>
            </span>
          )}
        </span>
      )}
    </>
  )
}

/** What is on fills from where the press landed (GlassToggle's). */
function Fill({ on, tone }: { on: boolean; tone: GlassTone }) {
  const fill = useRef<HTMLSpanElement>(null)
  useFlood(fill, on)
  return <span ref={fill} aria-hidden data-off={on ? undefined : ''} data-glass-skip={on ? undefined : ''} className={`${FLOODS} inset-0 rounded-full ${TOGGLE_TONE[tone].fill}`} />
}

/** The name of what shows its icon alone, in the one tooltip of the pane. */
function Named({ label, children }: { label?: string; children: ReactElement<ComponentProps<'button'>> }) {
  const { tips } = useContext(CenterContext)
  if (!label || !tips) return children
  const { children: _, ...props } = children.props
  // (It has its name already: a screen reader is not told it twice.)
  return <TooltipTrigger {...props} controller={tips} payload={label} render={({ 'aria-describedby': _, children: __, ...own }: ComponentProps<'button'>) => cloneElement(children, own)} />
}

/** Off, a tile can still be reached and its name read, as in a GlassDock. */
const offProps = (off: boolean) => (off ? { 'aria-disabled': true, 'data-disabled': '' } : undefined)

/** Something that is on or off. */
export function GlassControlToggle({ label, icon, pressedIcon, description, tone = 'blue', columns = 1, rows = 1, disabled = false, onPressedChange, onClick, className = '', style, ...rest }: GlassControlToggleProps) {
  const { inGroup } = useContext(CenterContext)
  const place = usePlace(columns, rows, style as CSSProperties)
  const shape = shapeOf(columns, rows, inGroup)
  const alone = shape === 'cell'
  return (
    <Named label={alone ? label : undefined}>
      <Toggle
        aria-label={alone ? label : undefined}
        data-glass-pick=""
        {...rest}
        {...offProps(disabled)}
        onClick={disabled ? undefined : onClick}
        onPressedChange={(next, details) => (disabled ? details.cancel() : onPressedChange?.(next, details))}
        style={place.style}
        className={`${giveWay(`${LIES[shape]} ${place.box}`, softButton('xl'))} ${TILE} ${place.box} ${LIES[shape]} ${className}`}
      >
        {({ pressed }) => <Face shape={shape} label={label} description={description} icon={pressed ? (pressedIcon ?? icon) : icon} on={pressed} tone={tone} fills />}
      </Toggle>
    </Named>
  )
}

/** Something that is done at a press, or a link. */
export function GlassControlButton({ label, icon, description, columns = 1, rows = 1, asChild = false, disabled = false, onClick, children, className = '', style, ...rest }: GlassControlButtonProps) {
  const { inGroup } = useContext(CenterContext)
  const place = usePlace(columns, rows, style)
  const shape = shapeOf(columns, rows, inGroup)
  const alone = shape === 'cell'
  const face = <Face shape={shape} label={label} description={description} icon={icon} />
  return (
    <Named label={alone ? label : undefined}>
      <GlassSoftButton
        size="xl"
        aria-label={alone ? label : undefined}
        {...rest}
        {...(asChild ? { disabled } : offProps(disabled))}
        onClick={disabled ? (event) => event.preventDefault() : onClick}
        asChild
        style={place.style}
        className={`${TILE} ${place.box} ${LIES[shape]} ${className}`}
      >
        {/* kit-ok: the button is GlassSoftButton's. Given the face as content of its own, it would swap it for each new icon. */}
        {cloneElement(asChild ? onlyChild(children) : <button type={rest.type ?? 'button'} />, undefined, face)}
      </GlassSoftButton>
    </Named>
  )
}

/** Where the hand lies: the whole tile. (A sheet or a carousel around it does not move with it.) */
const Hand = (props: ComponentProps<'button'>) => <div data-drawer-no-drag="" data-carousel-no-drag="" {...(props as unknown as ComponentProps<'div'>)} />

/** A press this short of a drag (px) sets it where it lands; from there on a finger that goes the other way means the page. */
const SLOP = { mouse: 3, touch: 6 }

type Held = { id: number; x: number; y: number; from: number; before: number; moved: boolean }

/** How much of something: the whole tile is the slider. */
export function GlassControlSlider({
  label,
  icon,
  value,
  defaultValue,
  onValueChange,
  onValueCommit,
  min = 0,
  max = 100,
  step = 1,
  orientation = 'vertical',
  tone = 'blue',
  format,
  columns = orientation === 'vertical' ? 1 : 4,
  rows = orientation === 'vertical' ? 2 : 1,
  disabled,
  className = '',
  style,
  ...rest
}: GlassControlSliderProps) {
  const vertical = orientation === 'vertical'
  const place = usePlace(columns, rows, style)
  const root = useRef<HTMLDivElement>(null)
  const [own] = useState(() => createSliderController<number>())
  const hand = useRef<Held | null>(null)
  const span = max - min || 1

  // ── The value ─────────────────────────────────────────────────────────────

  // What is shown: yours, but for the moment between a move and your answer, which may come late. (`undefined`: it keeps its own.)
  const [held, setHeld] = useState(value)
  const latest = useRef({ held, value, onValueCommit })
  latest.current = { held, value, onValueCommit }
  const answers = useAnswers<number | undefined>(
    value,
    () => latest.current.held,
    () => setHeld(latest.current.value),
  )
  // `before`: where the move began; `left`: it has been let go; `asked`: a value of the hand's the form has not heard of; `told`: it has of one.
  const move = useRef<{ before: number | null; left: boolean; asked: number | null; told: boolean }>({ before: null, left: false, asked: null, told: false })
  const hidden = () => root.current?.querySelector('[data-slot="slider-input"]') ?? root.current
  /** Tells what stands: the form of each step, and where it was left once you have it too. (UI SDK tells the form of the keys.) */
  const hear = () => {
    const m = move.current
    const now = own.getValue()
    if (m.asked === now) {
      m.asked = null
      m.told = true
      tellForm(hidden(), 'input')
    }
    const { held, value, onValueCommit } = latest.current
    if (!m.left || !Object.is(held, value)) return
    move.current = { before: null, left: false, asked: null, told: false }
    if (m.before !== null && m.before !== now) onValueCommit?.(now)
    if (m.told) tellForm(hidden(), 'change')
  }
  useEffect(hear)
  const change: SliderOptions<number>['onValueChange'] = (next, { reason }) => {
    const m = move.current
    if (reason !== 'reset' && reason !== 'restore') m.before ??= own.getValue()
    m.left = false
    if (hand.current) m.asked = next
    if (value !== undefined) {
      latest.current.held = next
      answers(next)
      setHeld(next)
    }
    onValueChange?.(next)
  }
  const leave = () => {
    move.current.left = true
    hear()
  }

  // (Off by the field or the fieldset around it, too.)
  const off = () => !!root.current?.hasAttribute('data-disabled')
  /** How far the pointer is along it, from its least: 0–1 is in the tile. */
  const along = (event: PointerEvent<HTMLElement>, x = event.clientX, y = event.clientY) => {
    const box = event.currentTarget.getBoundingClientRect()
    if (vertical) return (box.bottom - y) / box.height
    const part = (x - box.left) / box.width
    return getComputedStyle(event.currentTarget).direction === 'rtl' ? 1 - part : part
  }
  const set = (next: number) => {
    own.setValue(next)
    // (One that it keeps itself stands already, and renders nothing here.)
    hear()
  }
  const put = (part: number) => set(min + clamp(part) * span)
  const letGo = () => {
    hand.current = null
    root.current?.removeAttribute('data-held')
    root.current?.removeAttribute('data-follows')
    window.removeEventListener('keydown', escapes.current, true)
    leave()
  }
  // Escape puts it back, and is for nothing else then: heard before a dialog around it hears it.
  const escapes = useRef((event: KeyboardEvent) => {
    if (event.key === 'Escape') drops.current(event)
  })
  const drops = useRef((_: KeyboardEvent) => {})
  drops.current = (event) => {
    event.preventDefault()
    event.stopPropagation()
    if (hand.current) set(hand.current.before)
    letGo()
  }
  useEffect(() => {
    const heard = escapes.current
    return () => window.removeEventListener('keydown', heard, true)
  }, [])
  const onPointerDown = (event: PointerEvent<HTMLElement>) => {
    if (off() || event.button !== 0 || hand.current) return
    event.preventDefault()
    event.currentTarget.setPointerCapture(event.pointerId)
    const now = own.getValue()
    hand.current = { id: event.pointerId, x: event.clientX, y: event.clientY, from: (now - min) / span - along(event), before: now, moved: false }
    root.current?.setAttribute('data-held', '')
    window.addEventListener('keydown', escapes.current, true)
  }
  const onPointerMove = (event: PointerEvent<HTMLElement>) => {
    const h = hand.current
    if (!h || event.pointerId !== h.id) return
    // (Turned off while it is held: it is let go.)
    if (off()) return onPointerUp(event)
    if (!h.moved) {
      const [dx, dy] = [Math.abs(event.clientX - h.x), Math.abs(event.clientY - h.y)]
      const [mine, other] = vertical ? [dy, dx] : [dx, dy]
      if (mine < (event.pointerType === 'mouse' ? SLOP.mouse : SLOP.touch) || mine < other) return
      h.moved = true
      // (What it took to know is not a jump.)
      h.from += along(event, h.x, h.y) - along(event)
      // Under the hand the fill is where the hand is; one whose steps are seen goes over to each.
      if ((step / span) * (vertical ? event.currentTarget.offsetHeight : event.currentTarget.offsetWidth) < 4) root.current?.setAttribute('data-follows', '')
    }
    put(along(event) + h.from)
  }
  const onPointerUp = (event: PointerEvent<HTMLElement>) => {
    const h = hand.current
    if (!h || event.pointerId !== h.id) return
    if (event.type === 'pointerup' && !off()) {
      if (!h.moved && Math.hypot(event.clientX - h.x, event.clientY - h.y) < 10) put(along(event))
      // (The keys go on from here. A ring is for them alone.)
      root.current?.setAttribute('data-by-hand', '')
      event.currentTarget.querySelector('input')?.focus({ preventScroll: true })
    }
    letGo()
  }

  // (Two cells wide and tall it is a block as a tile is, with the icon in the cell of its corner: as a pill it would be a disc.)
  const block = !useContext(CenterContext).inGroup && columns > 1 && rows > 1
  const at = {
    className: `absolute grid aspect-square place-items-center [&_svg]:size-[24px] [&_svg]:shrink-0 ${block ? 'start-0 bottom-0' : vertical ? 'inset-x-0 bottom-0' : 'inset-y-0 start-0'}`,
    style: block ? { width: `calc((100% - ${(columns - 1) * 12}px) / ${columns})` } : undefined,
  }
  return (
    <Slider<number>
      ref={root}
      {...rest}
      controller={own}
      value={value === undefined ? undefined : held}
      defaultValue={defaultValue}
      onValueChange={change}
      onValueCommit={leave}
      min={min}
      max={max}
      step={step}
      orientation={orientation}
      disabled={disabled}
      format={format ?? ((now) => `${Math.round(((now - min) / span) * 100)}%`)}
      className={`group/slide [:where(&)]:relative isolate overflow-clip ${block ? 'rounded-3xl' : 'rounded-full'} bg-current/10 select-none ${SHAPED} transition-[scale] duration-150 data-held:scale-[1.03] motion-reduce:data-held:scale-100 data-disabled:opacity-40 not-data-by-hand:has-[:focus-visible]:outline-2 not-data-by-hand:has-[:focus-visible]:outline-offset-2 not-data-by-hand:has-[:focus-visible]:outline-solid not-data-by-hand:has-[:focus-visible]:outline-[#3291FF] ${place.box} ${className}`}
      style={place.style}
      render={(props, state) => {
        const part = clamp(((state.value as number) - min) / span)
        return (
          <div {...props} style={{ ...props.style, '--glass-rest': `${((1 - part) * 100).toFixed(2)}%` } as CSSProperties} />
        )
      }}
    >
      <span aria-hidden {...at}>
        {icon}
      </span>
      {/* What is filled, with the icon once more in the colour that is read on it: one cut runs over both. */}
      <span
        aria-hidden
        data-pressed=""
        className={`absolute inset-0 transition-[clip-path] duration-150 ease-out group-data-follows/slide:transition-none motion-reduce:transition-none ${vertical ? '[clip-path:inset(var(--glass-rest)_0_0_0)]' : '[clip-path:inset(0_var(--glass-rest)_0_0)] rtl:[clip-path:inset(0_0_0_var(--glass-rest))]'} ${TOGGLE_TONE[tone].fill} ${TOGGLE_TONE[tone].ink} ${FILLED}`}
      >
        <span {...at}>{icon}</span>
      </span>
      <Named label={label}>
        <Hand
          // (For the tooltip, which wants a name on what it stands on. With no role it is not read out: the thumb's is.)
          aria-label={label}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          onLostPointerCapture={onPointerUp}
          onBlur={() => root.current?.removeAttribute('data-by-hand')}
          onKeyDownCapture={() => root.current?.removeAttribute('data-by-hand')}
          className={`absolute inset-0 [-webkit-tap-highlight-color:transparent] group-data-disabled/slide:cursor-not-allowed ${vertical ? 'cursor-ns-resize touch-pan-x' : 'cursor-ew-resize touch-pan-y'}`}
        >
          <SliderTrack className="size-full">
            <SliderThumb aria-label={label} className="pointer-events-none size-px" />
          </SliderTrack>
        </Hand>
      </Named>
    </Slider>
  )
}

/** Four controls that belong together, on a ground of their own. */
export function GlassControlGroup({ label, columns = 2, rows = 2, children, className = '', style, ...rest }: GlassControlGroupProps) {
  const center = useContext(CenterContext)
  const place = usePlace(columns, rows, style)
  return (
    <div role="group" aria-label={label} {...rest} style={{ ...place.style, gridTemplateColumns: `repeat(${columns},minmax(0,1fr))`, gridTemplateRows: `repeat(${rows},minmax(0,1fr))` }} className={`grid min-w-0 gap-[8px] rounded-3xl bg-current/5 p-[10px] ${TRACED} ${className}`}>
      <CenterContext value={{ ...center, inGroup: true }}>{children}</CenterContext>
    </div>
  )
}

/** A place on the grid for anything of yours. */
export function GlassControlTile({ label, columns = 4, rows = 1, children, className = '', style, ...rest }: GlassControlTileProps) {
  const place = usePlace(columns, rows, style)
  return (
    <div role={label ? 'group' : undefined} aria-label={label} {...rest} style={place.style} className={`min-h-0 min-w-0 overflow-clip rounded-3xl bg-current/5 p-[14px] text-sm ${TRACED} ${className}`}>
      {children}
    </div>
  )
}

export default GlassControlCenter

'use client'

// GlassToggleGroup — toggles that belong together, in one body of glass: how a paragraph is aligned
// (one of them, or none), how a word is set (bold, italic, both).
//
//   <GlassToggleGroup aria-label="Align" value={align} onValueChange={setAlign}>             // one, or null
//     <GlassToggleGroupItem value="left" icon={<AlignLeft />} aria-label="Left" />
//     <GlassToggleGroupItem value="center" icon={<AlignCenter />} aria-label="Centre" />
//   </GlassToggleGroup>
//
//   <GlassToggleGroup multiple aria-label="Style" defaultValue={['bold']}>                   // any of them
//     <GlassToggleGroupItem value="bold" icon={<Bold />} aria-label="Bold" />
//     <GlassToggleGroupItem value="italic" icon={<Italic />} aria-label="Italic" />
//   </GlassToggleGroup>
//
// A pressed item has a fill in the glass, which floods it from where the press landed as GlassToggle
// does; two pressed side by side are one shape. An item that is an icon alone is square. Without
// `multiple` the value is one item's or `null`, and pressing the pressed one lets it go
// (`deselectable={false}` keeps one down).
// A view of which there is always one is a GlassTabs; actions that do not stay down are a
// GlassButtonGroup, whose glass, sizes and stack (`orientation="vertical"`) these are.
// The group is one tab stop and the arrow keys move along it; in a GlassButtonGroup of groups it
// joins that toolbar's. UI SDK's Toggle Group owns that, the value and ARIA; the kit's engine owns
// the glass. Needs @ui-sdk/core and @ui-sdk/react. Under reduced motion a fill fades in where it
// stands. Without WebGL2 the body is a plain frosted pill.
// COPY VERBATIM. MIT, see LICENSE.

import { useFieldControl } from '@ui-sdk/react/field'
import { Toggle, ToggleGroup, type ToggleGroupOptions } from '@ui-sdk/react/toggle'
import { createContext, useContext, useRef, type ComponentProps, type HTMLAttributes, type ReactNode } from 'react'

import { BUTTON_FALLBACK } from './glass-button'
import { GROUP_BODIES, GROUP_ITEMS, GROUP_STACKED, type GlassButtonGroupProps, type GlassButtonGroupSize } from './glass-button-group'
import { GlassLayer, GlassSwap, OFF_AS_ONE } from './glass-layer'
import { inlineFit, EASE, hugs, type GlassTone } from './glass-parts'
import { DEFAULT_SURFACE, useGlassSurface } from './glass-surface'
import { FLOODS, TOGGLE_TONE, useFlood } from './glass-toggle'

export { createToggleGroupController } from '@ui-sdk/react/toggle'

export type GlassToggleGroupProps<V extends string = string, Multiple extends boolean = false> = {
  children?: ReactNode
  /** Several can be pressed at once: the value is then an array. Default false. */
  multiple?: Multiple
  /** What is pressed, when it is yours to keep. `null`: none. */
  value?: Multiple extends true ? V[] : V | null
  /** What is pressed at first, when the group keeps it itself. */
  defaultValue?: Multiple extends true ? V[] : V | null
  /** Runs with the new value. */
  onValueChange?: (value: Multiple extends true ? V[] : V | null) => void
  /** Without `multiple`: whether pressing the pressed one lets it go. Default true. */
  deselectable?: boolean
  /** The colour of what is pressed, as GlassToggle's. Default `blue`. */
  tone?: GlassTone
  className?: string
} & Pick<GlassButtonGroupProps, 'size' | 'orientation' | 'surface' | 'tint' | 'disabled' | 'loop' | 'tempo' | 'bare'> &
  Pick<ToggleGroupOptions<V>, 'controller'> &
  Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'className' | 'defaultValue' | 'onChange' | 'onSelect'>

export type GlassToggleGroupItemProps = {
  /** What it adds to the group's value. */
  value: string
  /** Its word. Without one it is a square for its icon, and needs an `aria-label`. */
  children?: ReactNode
  /** An icon element, before the word. */
  icon?: ReactNode
  /** The icon while it is pressed. Default: `icon`. */
  pressedIcon?: ReactNode
  /** It cannot be pressed. The arrow keys still reach it. */
  disabled?: boolean
  /** Whether it is pressed, where no group says so: one that stands by itself in a GlassToolbar. */
  pressed?: boolean
  className?: string
} & Omit<ComponentProps<typeof Toggle>, 'value' | 'children' | 'className' | 'render' | 'disabled' | 'pressed' | 'defaultPressed'>

/** The keyboard's ring, as a GlassButtonGroupItem has it; on a fill, which is blue too, inside it and in the colour of the words. */
const RING =
  'outline-none focus-visible:z-1 focus-visible:ring-2 focus-visible:ring-[#3291FF] data-pressed:focus-visible:ring-0 data-pressed:focus-visible:outline-2 data-pressed:focus-visible:-outline-offset-4 data-pressed:focus-visible:outline-current data-pressed:focus-visible:outline-solid'

type Group = { size: GlassButtonGroupSize; vertical: boolean; tone: GlassTone }
const GroupContext = createContext<Group>({ size: 'md', vertical: false, tone: 'blue' })

/** A fill's corners: half an item's height, in px, or they would not be seen on their way to square. */
const CORNERS: Record<GlassButtonGroupSize, string> = { sm: 'rounded-[14px]', md: 'rounded-[16px]', lg: 'rounded-[20px]' }
/**
 * Two pressed side by side are one shape: the corners that face each other go, and the second reaches
 * a px into the first, so that no light comes through between them. (The words of a GlassTooltip
 * round an item stand in the page after it.)
 */
const JOINS = {
  row: '[[data-pressed]:is([data-pressed]+*,[data-pressed]+[role=tooltip]+*)>&]:-start-px [[data-pressed]:is([data-pressed]+*,[data-pressed]+[role=tooltip]+*)>&]:rounded-s-none [[data-pressed]:has(+[data-pressed],+[role=tooltip]+[data-pressed])>&]:rounded-e-none',
  stack: '[[data-pressed]:is([data-pressed]+*,[data-pressed]+[role=tooltip]+*)>&]:-top-px [[data-pressed]:is([data-pressed]+*,[data-pressed]+[role=tooltip]+*)>&]:rounded-t-none [[data-pressed]:has(+[data-pressed],+[role=tooltip]+[data-pressed])>&]:rounded-b-none',
}

/**
 * The same for two that stand by themselves in the one body of a GlassToolbar, where each is a unit of
 * the bar with a hairline between them that is not shown. (In bodies of their own there is none, and
 * they stay apart.)
 */
const UNITS = {
  row: '[[data-toolbar-unit]:has(>[data-toolbar-part=tool]>[data-pressed])+[role=separator]+[data-toolbar-unit]>[data-toolbar-part=tool]>[data-pressed]>&]:-start-px [[data-toolbar-unit]:has(>[data-toolbar-part=tool]>[data-pressed])+[role=separator]+[data-toolbar-unit]>[data-toolbar-part=tool]>[data-pressed]>&]:rounded-s-none [[data-toolbar-unit]:has(+[role=separator]+[data-toolbar-unit]>[data-toolbar-part=tool]>[data-pressed])>[data-toolbar-part=tool]>[data-pressed]>&]:rounded-e-none',
  stack: '[[data-toolbar-unit]:has(>[data-toolbar-part=tool]>[data-pressed])+[role=separator]+[data-toolbar-unit]>[data-toolbar-part=tool]>[data-pressed]>&]:-top-px [[data-toolbar-unit]:has(>[data-toolbar-part=tool]>[data-pressed])+[role=separator]+[data-toolbar-unit]>[data-toolbar-part=tool]>[data-pressed]>&]:rounded-t-none [[data-toolbar-unit]:has(+[role=separator]+[data-toolbar-unit]>[data-toolbar-part=tool]>[data-pressed])>[data-toolbar-part=tool]>[data-pressed]>&]:rounded-b-none',
}

export function GlassToggleGroup<V extends string = string, Multiple extends boolean = false>({
  children,
  multiple,
  value,
  defaultValue,
  onValueChange,
  tone = 'blue',
  size = 'md',
  orientation = 'horizontal',
  surface,
  tint,
  tempo,
  bare = false,
  className = '',
  disabled,
  ...rest
}: GlassToggleGroupProps<V, Multiple>) {
  const off = !!useFieldControl()?.disabled || disabled
  const vertical = orientation === 'vertical'
  // (A tint of yours is that of `liquid`.)
  const glass = useGlassSurface(surface, tint === undefined && !className.includes('--glass-tint') ? DEFAULT_SURFACE : 'liquid')
  const corners = /(^|\s)!?rounded-/.test(className) ? '' : vertical ? GROUP_BODIES[size].stacked : 'rounded-full'
  // UI SDK's value is a list either way; ours is one or `null` where one is all there can be.
  const list = (one: V[] | V | null | undefined) => (one === undefined || Array.isArray(one) ? one : one === null ? [] : [one])
  return (
    <ToggleGroup<V>
      multiple={multiple}
      value={list(value)}
      defaultValue={list(defaultValue)}
      onValueChange={(next) => (onValueChange as ((value: V[] | V | null) => void) | undefined)?.(multiple ? next : (next[0] ?? null))}
      orientation={orientation}
      disabled={off}
      data-glass-host={bare ? undefined : ''}
      data-glass-tempo={tempo}
      className={`${inlineFit(className)} shrink-0 ${OFF_AS_ONE} ${vertical ? 'flex-col items-stretch' : `items-center ${hugs(className)}`} font-semibold whitespace-nowrap select-none ${bare ? '' : `${corners} ${GROUP_BODIES[size].pad} ${BUTTON_FALLBACK}`} ${className}`}
      {...rest}
    >
      {/* The glass layer must be the host's first child. */}
      {!bare && <GlassLayer surface={glass} tint={tint} optics={vertical ? GROUP_STACKED : undefined} />}
      <GroupContext.Provider value={{ size, vertical, tone }}>{children}</GroupContext.Provider>
    </ToggleGroup>
  )
}

/** One toggle of the group: a plain button that lies in the group's glass, and fills while it is pressed. */
export function GlassToggleGroupItem({ children, icon, pressedIcon, className = '', ...rest }: GlassToggleGroupItemProps) {
  const { size, tone } = useContext(GroupContext)
  const alone = children === undefined || children === null
  return (
    <Toggle
      className={`[:where(&)]:relative isolate [:where(&)]:inline-flex shrink-0 cursor-pointer items-center justify-center rounded-full transition-[color] duration-150 ${GROUP_ITEMS[size]} ${alone ? 'px-0!' : ''} ${TOGGLE_TONE[tone].ink} ${RING} aria-disabled:cursor-not-allowed aria-disabled:opacity-40 [&_svg]:shrink-0 ${className}`}
      {...rest}
    >
      {({ pressed }) => (
        <>
          <Fill on={pressed} />
          <GlassSwap>{pressed ? (pressedIcon ?? icon) : icon}</GlassSwap>
          <GlassSwap>{children}</GlassSwap>
        </>
      )}
    </Toggle>
  )
}

/** What colour and size the toggles of a row are: for one that is not a group itself (GlassToolbar). */
export { GroupContext as ToggleRow }

function Fill({ on }: { on: boolean }) {
  const { size, vertical, tone } = useContext(GroupContext)
  const fill = useRef<HTMLSpanElement>(null)
  useFlood(fill, on)
  return <span ref={fill} aria-hidden data-off={on ? undefined : ''} data-glass-skip={on ? undefined : ''} className={`${FLOODS} inset-0 transition-[border-radius] ${EASE} ${CORNERS[size]} ${vertical ? `${JOINS.stack} ${UNITS.stack}` : `${JOINS.row} ${UNITS.row}`} ${TOGGLE_TONE[tone].fill}`} />
}

export default GlassToggleGroup

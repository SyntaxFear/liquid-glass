'use client'

// GlassChoiceCard — a choice that needs explaining, as a card: what it is, what it costs, how it looks.
//
//   | Standard   Free  ( ) |  ‖ Express   $12  (•) ‖      the chosen one has a blue edge, which goes over
//   | 5 to 7 days          |  ‖ Tomorrow, by noon   ‖      from the card that was chosen before
//
//   <GlassChoiceCardGroup aria-label="Delivery" name="delivery" defaultValue="standard">
//     <GlassChoiceCard value="standard" title="Standard" description="5 to 7 days" trailing="Free" />
//     <GlassChoiceCard value="express" title="Express" description="Tomorrow, by noon" trailing="$12" />
//   </GlassChoiceCardGroup>
//
// With `multiple` any number of them can be chosen, and the value is an array. The well in the corner is
// RadioGroup's, or Checkbox's then, and swells wherever the card is pressed: all of it is the label.
// `media` is a picture over the words, from edge to edge; `children` stand under them (a list of what is
// in a plan). Something to press among them goes above the label with `className="relative z-1"`.
// The cards stand side by side, as many as fit, and are as tall as each other. They are plain panels,
// since they are mostly read; `variant="glass"` is for cards that lie over a picture.
// For choices that a word names, RadioGroup is enough.
//
// UI SDK's Radio Group and Checkbox Group own the behaviour (the arrow keys, the form, the Field around
// them, ARIA); the wells are drawn by the kit's `controls/` renderer. Needs @ui-sdk/core and
// @ui-sdk/react. Under reduced motion the edge is simply on the other card. Without WebGL2 the wells are
// plain, and the glass a frosted panel. COPY VERBATIM. MIT — https://github.com/bilalgursen/liquid-glass

import { Checkbox, CheckboxGroup } from '@ui-sdk/react/checkbox'
import { Radio, RadioGroup } from '@ui-sdk/react/radio'
import { createContext, useContext, useId, useImperativeHandle, useLayoutEffect, useMemo, useRef, type ComponentProps, type HTMLAttributes, type PointerEvent, type ReactNode, type Ref, type RefObject } from 'react'

import { useCheckCap } from './controls/Checkbox'
import { useRadioCap } from './controls/RadioGroup'
import { GlassCard } from './glass-card'
import { PAST, PEAK, STEPS } from './glass-listbox'
import { INK, PANEL, QUIET, QUIET_ON_GLASS } from './glass-parts'
import { SURFACE_CARD } from './glass-popup'

export type GlassChoiceCardGroupProps<V extends string = string, Multiple extends boolean = false> = {
  /** GlassChoiceCards. */
  children?: ReactNode
  /** Several can be chosen: the value is then an array. Default false. */
  multiple?: Multiple
  /** What is chosen, when it is yours to keep. `null`: nothing. */
  value?: Multiple extends true ? V[] : V | null
  /** What is chosen at first, when the group keeps it itself, and again when its form resets. */
  defaultValue?: Multiple extends true ? V[] : V | null
  /** Runs with the new value. */
  onValueChange?: (value: Multiple extends true ? V[] : V | null) => void
  /** `plain` (default): panels on the page. `glass`: panes over what lies behind them. */
  variant?: 'plain' | 'glass'
  disabled?: boolean
  /** It can be read and moved through, and not changed. Default false. */
  readOnly?: boolean
  required?: boolean
  /** The value is sent with the form under this name; a GlassField's `name` does it too. */
  name?: string
  /** The id of a form elsewhere on the page. */
  form?: string
  ref?: Ref<HTMLDivElement>
  /** On the grid: its columns (`grid-cols-1`) in place of as many of 200 px as fit, its `gap-*`, its width. */
  className?: string
} & Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'className' | 'defaultValue' | 'onChange'>

export type GlassChoiceCardProps = {
  /** What the value becomes. */
  value: string
  /** What it is called, in a word or two. An icon can stand before it. */
  title: ReactNode
  /** What the name cannot say. */
  description?: ReactNode
  /** At the end of the title's line: a price, a time. */
  trailing?: ReactNode
  /** A picture over the words, as wide as the card. */
  media?: ReactNode
  /** Anything more, under the words. */
  children?: ReactNode
  disabled?: boolean
  /** On the card: its corners (`rounded-*`), its place in the grid. */
  className?: string
} & Omit<HTMLAttributes<HTMLDivElement>, 'title' | 'children' | 'className'>

const Group = createContext({ multiple: false, glass: false })

/** The kit's blue, 2 px, over the card's own hairline. */
const EDGE = 'pointer-events-none absolute border-2 border-[#0088ff] dark:border-[#0091ff]'
const CARD = '[data-choice-card]'
const WELL = '[data-choice-well]'
/** RadioGroup's and Checkbox's `md`, as tall as the title's line. */
const SIZE = 22

type Box = { x: number; y: number; width: number; height: number }

/** Where a card stands in its group (not on the screen, where a dialog on its way in is smaller than it is). */
function boxOf(card: HTMLElement, group: HTMLElement): Box {
  const box = { x: 0, y: 0, width: card.offsetWidth, height: card.offsetHeight }
  for (let el: Element | null = card; el instanceof HTMLElement && el !== group; el = el.offsetParent) {
    box.x += el.offsetLeft
    box.y += el.offsetTop
  }
  return box
}

/** The one edge of a group in which one is chosen: it goes to the card that is chosen, and is simply there when the cards themselves move. */
function useEdge(group: RefObject<HTMLElement | null>, edge: RefObject<HTMLElement | null>) {
  useLayoutEffect(() => {
    const el = group.current
    const mark = edge.current
    if (!el || !mark) return
    let on: HTMLElement | null = null
    let at: Box = { x: 0, y: 0, width: 0, height: 0 }
    const place = (goes: boolean) => {
      const well = el.querySelector(`${WELL}[data-checked]`)
      const card = well?.closest<HTMLElement>(CARD) ?? null
      // (Until then, and with no script, the card draws its own.)
      el.toggleAttribute('data-choice-edge', !!card)
      if (card) {
        const next = boxOf(card, el)
        const far = Math.hypot(next.x - at.x, next.y - at.y)
        const moves = goes && !!on && on !== card && far > 0
        if (moves || on !== card || !goes) {
          // (Chosen again while it is on its way, as by a held arrow key, it hurries after the choice. Over a long way the spring goes past its place by px, not by a share of it.)
          const late = moves && mark.getAnimations().length > 0
          const most = Math.min(1, PAST / Math.max(far * PEAK, 1e-3))
          const timing = late ? '.15s cubic-bezier(0.23,1,0.32,1)' : `.6s linear(${STEPS.map((s) => (s > 1 ? 1 + (s - 1) * most : s).toFixed(3)).join()})`
          mark.style.transition = moves ? ['translate', 'width', 'height'].map((what) => `${what} ${timing}`).join() : 'opacity .15s ease-out'
        }
        at = next
        Object.assign(mark.style, { translate: `${at.x}px ${at.y}px`, width: `${at.width}px`, height: `${at.height}px`, borderRadius: getComputedStyle(card).borderRadius, opacity: well?.hasAttribute('data-disabled') ? '0.4' : '' })
      }
      on = card
    }
    place(false)
    // The cards take other places when the group is narrower, and another height with what is in them.
    const size = new ResizeObserver(() => {
      const card = on && boxOf(on, el)
      if (card && (card.x !== at.x || card.y !== at.y || card.width !== at.width || card.height !== at.height)) place(false)
    })
    const watch = () => {
      size.disconnect()
      size.observe(el)
      for (const card of el.querySelectorAll(CARD)) size.observe(card)
    }
    watch()
    const changes = new MutationObserver((list) => {
      const same = list.every((change) => change.type === 'attributes')
      if (!same) watch()
      place(same)
    })
    changes.observe(el, { subtree: true, childList: true, attributeFilter: ['data-checked', 'data-disabled'] })
    return () => {
      changes.disconnect()
      size.disconnect()
      el.removeAttribute('data-choice-edge')
    }
  }, [group, edge])
}

export function GlassChoiceCardGroup<V extends string = string, Multiple extends boolean = false>({ children, multiple, variant = 'plain', className = '', ref, ...rest }: GlassChoiceCardGroupProps<V, Multiple>) {
  const group = useRef<HTMLDivElement>(null)
  const edge = useRef<HTMLSpanElement>(null)
  useImperativeHandle(ref, () => group.current as HTMLDivElement)
  useEdge(group, edge)
  const context = useMemo(() => ({ multiple: !!multiple, glass: variant === 'glass' }), [multiple, variant])
  const columns = /(^|\s)!?grid-cols-/.test(className) ? '' : 'grid-cols-[repeat(auto-fit,minmax(min(100%,200px),1fr))]'
  const gap = /(^|\s)!?gap-/.test(className) ? '' : 'gap-3'
  const shared = {
    ref: group,
    ...rest,
    className: `relative grid ${/(^|\s)!?w-/.test(className) ? '' : 'w-full'} ${columns} ${gap} ${className}`,
  }
  return (
    <Group.Provider value={context}>
      {multiple ? (
        <CheckboxGroup {...(shared as ComponentProps<typeof CheckboxGroup>)}>{children}</CheckboxGroup>
      ) : (
        <RadioGroup {...(shared as ComponentProps<typeof RadioGroup>)}>
          {children}
          <span ref={edge} aria-hidden className={`${EDGE} top-0 left-0 z-1 opacity-0 motion-reduce:transition-none! [[data-choice-edge]>&]:opacity-100`} />
        </RadioGroup>
      )}
    </Group.Provider>
  )
}

const RadioWell = ({ on, pressed }: { on: boolean; pressed: () => boolean }) => useRadioCap({ box: SIZE, on, pressed, swell: 1.18 })
const CheckWell = ({ on, pressed }: { on: boolean; pressed: () => boolean }) => useCheckCap({ box: SIZE, on, pressed, swell: 1.18 })

export function GlassChoiceCard({ value, title, description, trailing, media, children, disabled, className = '', onPointerDown, onPointerUp, onPointerLeave, onPointerCancel, ...rest }: GlassChoiceCardProps) {
  const { multiple, glass } = useContext(Group)
  const id = useId()
  const pressed = useRef(false)
  const release = () => void (pressed.current = false)
  const described = [trailing !== undefined && `${id}-trailing`, description !== undefined && `${id}-description`].filter(Boolean).join(' ')
  const control = {
    id,
    value,
    disabled,
    'data-choice-well': '',
    'aria-describedby': described || undefined,
    // (Over the label, which covers the card, so that a press on the glass is one on the glass.)
    className: `relative z-2 order-last shrink-0 cursor-[inherit] outline-none ${multiple ? 'rounded-[6.6px]' : 'rounded-full'}`,
    style: { width: SIZE, height: SIZE },
  }
  const card = {
    ...rest,
    'data-choice-card': '',
    'data-disabled': disabled ? '' : undefined,
    'data-glass-pick': glass ? '' : undefined,
    // The well swells under a press anywhere on the card, but for one on something of yours in it.
    onPointerDown: (event: PointerEvent<HTMLDivElement>) => {
      onPointerDown?.(event)
      const on = event.currentTarget.querySelector(WELL)
      const other = (event.target as Element).closest('a, button, input, select, textarea')
      pressed.current = event.button === 0 && !on?.hasAttribute('data-disabled') && (!other || other === on)
    },
    onPointerUp: (event: PointerEvent<HTMLDivElement>) => (onPointerUp?.(event), release()),
    onPointerLeave: (event: PointerEvent<HTMLDivElement>) => (onPointerLeave?.(event), release()),
    onPointerCancel: (event: PointerEvent<HTMLDivElement>) => (onPointerCancel?.(event), release()),
  }
  const corners = /(^|\s)!?rounded-/.test(className)
  const look = `isolate flex flex-col text-start cursor-pointer has-[[data-choice-well]:focus-visible]:outline-2 has-[[data-choice-well]:focus-visible]:outline-offset-3 has-[[data-choice-well]:focus-visible]:outline-[#3291FF] has-[[data-choice-well][data-readonly]]:cursor-default has-[[data-choice-well][data-disabled]]:cursor-not-allowed has-[[data-choice-well][data-disabled]]:opacity-40`
  const quiet = glass ? QUIET_ON_GLASS : QUIET
  const inside = (
    <>
      {/* The wash of the chosen one, under its words, and its edge (in a group in which one is chosen, the group's own edge stands in its place). */}
      <span aria-hidden className="pointer-events-none absolute inset-0 -z-1 rounded-[inherit] bg-[#0088ff]/8 opacity-0 transition-opacity duration-150 [:has([data-choice-well][data-checked])>&]:opacity-100 dark:bg-[#0091ff]/14" />
      <span aria-hidden className={`${EDGE} -inset-px z-1 rounded-[inherit] opacity-0 transition-opacity duration-150 [:has([data-choice-well][data-checked])>&]:opacity-100 ${multiple ? '' : '[[data-choice-edge]>*>&]:hidden'}`} />
      {media && <div className="overflow-clip rounded-t-[inherit] [&>:is(img,svg,picture)]:block [&>:is(img,svg,picture)]:w-full">{media}</div>}
      <div className="flex flex-1 items-start gap-3 p-4">
        {multiple ? (
          <Checkbox {...control}>{({ checked }) => <CheckWell on={checked === true} pressed={() => pressed.current} />}</Checkbox>
        ) : (
          <Radio {...control}>{({ checked }) => <RadioWell on={checked} pressed={() => pressed.current} />}</Radio>
        )}
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-3 text-[15px] leading-[22px]">
            {/* (All of the card is the label: it reaches to the edges, over words of any opacity.) */}
            <label htmlFor={id} className="flex min-w-0 cursor-[inherit] items-center gap-2 font-semibold select-none after:absolute after:inset-0 after:z-1 after:rounded-[inherit] [&_svg]:size-[18px] [&_svg]:shrink-0">
              {title}
            </label>
            {trailing !== undefined && (
              <span id={`${id}-trailing`} className="shrink-0 font-medium tabular-nums">
                {trailing}
              </span>
            )}
          </div>
          {description !== undefined && (
            <div id={`${id}-description`} className={`mt-0.5 text-[13px] leading-5 text-pretty ${quiet}`}>
              {description}
            </div>
          )}
          {children}
        </div>
      </div>
    </>
  )
  if (glass) {
    return (
      <GlassCard {...SURFACE_CARD} {...card} className={`${look} ${corners ? '' : 'rounded-[20px]'} ${className}`}>
        {inside}
      </GlassCard>
    )
  }
  return (
    <div
      {...card}
      className={`relative transition-[border-color] duration-150 hover:border-black/25 has-[[data-choice-well][data-disabled]]:hover:border-black/10 dark:hover:border-white/30 dark:has-[[data-choice-well][data-disabled]]:hover:border-white/12 ${look} ${INK} ${corners ? PANEL.replace('rounded-[20px] ', '') : PANEL} ${className}`}
    >
      {inside}
    </div>
  )
}

export default GlassChoiceCard

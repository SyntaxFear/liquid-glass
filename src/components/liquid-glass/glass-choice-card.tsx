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
// The cards stand side by side, as many as fit, and are as tall as each other. Each is a
// GlassPanel, frosted enough to read on, and in a dialog or a card a quiet fill; `variant="glass"` is for cards
// that lie over a picture.
// For choices that a word names, RadioGroup is enough.
//
// UI SDK's Radio Group and Checkbox Group own the behaviour (the arrow keys, the form, the Field around
// them, ARIA); the wells are drawn by the kit's `controls/` renderer. Needs @ui-sdk/core and
// @ui-sdk/react. Under reduced motion the edge is simply on the other card. Without WebGL2 the wells are
// plain, and the cards frosted by CSS. COPY VERBATIM. MIT, see LICENSE.

import { Checkbox, CheckboxGroup } from '@ui-sdk/react/checkbox'
import { Radio, RadioGroup } from '@ui-sdk/react/radio'
import { createContext, useContext, useId, useImperativeHandle, useLayoutEffect, useMemo, useRef, type ComponentProps, type HTMLAttributes, type PointerEvent, type ReactNode, type Ref, type RefObject } from 'react'

import { useCheckCap } from './controls/Checkbox'
import { useRadioCap } from './controls/RadioGroup'
import { tellForm } from './controls/shared'
import { GlassCard } from './glass-card'
import { glide } from './glass-listbox'
import { GlassPanel } from './glass-panel'
import { ownWidth, QUIET, QUIET_ON_GLASS, useInputShake } from './glass-parts'
import { SURFACE_CARD } from './glass-surface'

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
  /** `plain` (default): a GlassPanel each, on the page. `glass`: panes over what lies behind them. */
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

const NONE: string[] = []
const Group = createContext({ multiple: false, glass: false })

/** The kit's blue, 2 px, over the card's own hairline. (GlassCard's is a border, whose px lies outside what is in it; the panel's is a ring.) */
const EDGE = 'pointer-events-none absolute border-2 border-[#0088ff] dark:border-[#0091ff]'
const CARD = '[data-choice-card]'
/** A card's own well, and not one of a group that stands inside the card. */
const OWN = ':scope > div > [data-choice-well]'
/** RadioGroup's and Checkbox's `md`, as tall as the title's line. */
const SIZE = 22

type Box = { x: number; y: number; width: number; height: number }
const same = (a: Box, b: Box) => a.x === b.x && a.y === b.y && a.width === b.width && a.height === b.height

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
    // (Not those of a group that stands in one of its cards.)
    const cards = () => [...el.querySelectorAll<HTMLElement>(CARD)].filter((card) => card.parentElement?.closest('[data-choice-group]') === el)
    let all: HTMLElement[] = []
    const place = (goes: boolean) => {
      const card = all.find((one) => one.querySelector(OWN)?.hasAttribute('data-checked')) ?? null
      // (Until then, and with no script, the card draws its own.)
      el.toggleAttribute('data-choice-edge', !!card)
      if (card) {
        const next = boxOf(card, el)
        const far = Math.hypot(next.x - at.x, next.y - at.y)
        const moves = goes && !!on && on !== card && far > 0
        if (moves || on !== card || !same(next, at)) {
          // (Chosen again while it is on its way, as by a held arrow key, it hurries after the choice. Over a long way the spring goes past its place by px, not by a share of it.)
          const late = moves && mark.getAnimations().length > 0
          const timing = late ? '.15s cubic-bezier(0.23,1,0.32,1)' : `.6s ${glide(far)}`
          mark.style.transition = moves ? ['translate', 'width', 'height'].map((what) => `${what} ${timing}`).join() : 'opacity .15s ease-out'
        }
        at = next
        Object.assign(mark.style, { translate: `${at.x}px ${at.y}px`, width: `${at.width}px`, height: `${at.height}px`, borderRadius: getComputedStyle(card).borderRadius, opacity: card.querySelector(OWN)?.hasAttribute('data-disabled') ? '0.4' : '' })
      }
      on = card
    }
    // The cards take other places when the group is narrower, and another height with what is in them.
    const size = new ResizeObserver(() => {
      if (on && !same(boxOf(on, el), at)) place(false)
    })
    /** Whether there are other cards than before. (What changes inside one, as it is chosen, is none.) */
    const watch = () => {
      const now = cards()
      if (now.length === all.length && now.every((card, i) => card === all[i])) return false
      all = now
      size.disconnect()
      size.observe(el)
      for (const card of all) size.observe(card)
      return true
    }
    watch()
    place(false)
    const changes = new MutationObserver((list) => place(!(list.some((change) => change.type === 'childList') && watch())))
    changes.observe(el, { subtree: true, childList: true, attributeFilter: ['data-checked', 'data-disabled'] })
    // (A page that runs the other way now: the cards change places and keep their size.)
    const turned = new MutationObserver(() => place(false))
    turned.observe(document.documentElement, { subtree: true, attributeFilter: ['dir'] })
    return () => {
      turned.disconnect()
      changes.disconnect()
      size.disconnect()
      el.removeAttribute('data-choice-edge')
    }
  }, [group, edge])
}

export function GlassChoiceCardGroup<V extends string = string, Multiple extends boolean = false>({ children, multiple, variant = 'plain', className = '', ref, ...rest }: GlassChoiceCardGroupProps<V, Multiple>) {
  const group = useRef<HTMLDivElement>(null)
  const edge = useRef<HTMLSpanElement>(null)
  useImperativeHandle(ref, () => group.current as HTMLDivElement, [])
  useEdge(group, edge)
  useInputShake(group, true)
  const context = useMemo(() => ({ multiple: !!multiple, glass: variant === 'glass' }), [multiple, variant])
  const columns = /(^|\s)!?grid-cols-/.test(className) ? '' : 'grid-cols-[repeat(auto-fit,minmax(min(100%,200px),1fr))]'
  const gap = /(^|\s)!?gap-/.test(className) ? '' : 'gap-3'
  const shared = {
    ref: group,
    ...rest,
    'data-choice-group': '',
    ...(multiple && rest.value === null && { value: NONE }),
    // (From none UI SDK tells the form nothing: it does so through the card that was chosen before.)
    ...(!multiple && rest.value === null && { onValueChange: (next: never) => (rest.onValueChange?.(next), tellForm(group.current?.querySelector('input'), 'input', 'change')) }),
    className: `relative grid ${ownWidth(className) ? '' : 'w-full'} ${columns} ${gap} ${className}`,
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

export const RadioWell = ({ on, pressed }: { on: boolean; pressed: () => boolean }) => useRadioCap({ box: SIZE, on, pressed, swell: 1.18 })
export const CheckWell = ({ on, pressed }: { on: boolean; pressed: () => boolean }) => useCheckCap({ box: SIZE, on, pressed, swell: 1.18 })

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
    'data-glass-pick': '',
    // The well swells under a press anywhere on the card, but for one on something of yours in it.
    onPointerDown: (event: PointerEvent<HTMLDivElement>) => {
      onPointerDown?.(event)
      const on = event.currentTarget.querySelector(OWN)
      const other = (event.target as Element).closest('a, button, [role=button], input, select, textarea, label')
      pressed.current = event.button === 0 && !on?.hasAttribute('data-disabled') && (!other || other === on || (other as HTMLLabelElement).htmlFor === id)
    },
    onPointerUp: (event: PointerEvent<HTMLDivElement>) => (onPointerUp?.(event), release()),
    onPointerLeave: (event: PointerEvent<HTMLDivElement>) => (onPointerLeave?.(event), release()),
    onPointerCancel: (event: PointerEvent<HTMLDivElement>) => (onPointerCancel?.(event), release()),
  }
  const corners = /(^|\s)!?rounded-/.test(className)
  const look = `isolate flex flex-col text-start cursor-pointer has-[>div>[data-choice-well]:focus-visible]:outline-2 has-[>div>[data-choice-well]:focus-visible]:outline-solid has-[>div>[data-choice-well]:focus-visible]:outline-offset-2 has-[>div>[data-choice-well]:focus-visible]:outline-[#3291FF] has-[>div>[data-choice-well][data-readonly]]:cursor-default has-[>div>[data-choice-well][data-disabled]]:cursor-not-allowed has-[>div>[data-choice-well][data-disabled]]:opacity-40`
  const quiet = glass ? QUIET_ON_GLASS : QUIET
  const inside = (
    <>
      {/* The wash of the chosen one, under its words, and its edge (in a group in which one is chosen, the group's own edge stands in its place). */}
      <span aria-hidden className="pointer-events-none absolute inset-0 -z-1 rounded-[inherit] bg-[#0088ff]/8 opacity-0 transition-opacity duration-150 [:has(>div>[data-choice-well][data-checked])>&]:opacity-100 dark:bg-[#0091ff]/14" />
      <span aria-hidden className={`${EDGE} ${glass ? '-inset-px' : 'inset-0'} z-1 rounded-[inherit] opacity-0 transition-opacity duration-150 [:has(>div>[data-choice-well][data-checked])>&]:opacity-100 ${multiple ? '' : '[[data-choice-edge]>*>&]:hidden'}`} />
      {media && <div className="overflow-clip rounded-t-[inherit] [&>:is(img,svg,picture)]:block [&>:is(img,svg,picture)]:w-full">{media}</div>}
      <div className="flex flex-1 items-start gap-3 p-4">
        {multiple ? (
          <Checkbox {...control}>{({ checked }) => <CheckWell on={checked === true} pressed={() => pressed.current} />}</Checkbox>
        ) : (
          <Radio {...control}>{({ checked }) => <RadioWell on={checked} pressed={() => pressed.current} />}</Radio>
        )}
        <div className="min-w-0 flex-1 wrap-anywhere">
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
    <GlassPanel {...card} className={`${look} ${className}`}>
      {inside}
    </GlassPanel>
  )
}

export default GlassChoiceCard

'use client'

// GlassAvatarGroup — the people of one thing in a row, each a little under the one before.
//
//   <GlassAvatarGroup aria-label="On this trip" max={4}>
//     {people.map((p) => <GlassAvatar key={p.id} name={p.name} src={p.photo} />)}
//   </GlassAvatarGroup>
//
//   <GlassAvatarGroup aria-label="Members" total={128} onMoreClick={openMembers}>…first few…</GlassAvatarGroup>
//
// Its children are GlassAvatars, or your own links around one (with an `aria-label`). Each stands in
// a notch cut out of the next, so the page shows between them on any ground. Point at one, or
// reach it with Tab, and the row spreads apart around it: the one you point at stays where it is, up
// by 2 px, with its name in a GlassTooltip, and the others make room. It takes no room on the page
// for that, it goes over what stands beside it; `spread={false}` keeps it as it is, names and all.
// Past `max` they are a number on a small plate: +5, a real button with `onMoreClick`.
//
// The row is one tab stop, and the arrow keys move along it. On a touch screen a tap shows the name.
// The one tooltip is shared by the row and made when it is first reached, so a table full of groups
// has no glass in it. Needs @ui-sdk/core and @ui-sdk/react. Under reduced motion nothing moves; the
// names still come. COPY VERBATIM. MIT, see LICENSE.

import { TooltipTrigger } from '@ui-sdk/react/tooltip'
import { Children, createElement, isValidElement, useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type HTMLAttributes, type MouseEvent, type ReactElement, type ReactNode } from 'react'

import { AVATAR, AVATAR_CORNER, AVATAR_EDGE, GlassAvatarContext, roundHole, type GlassAvatarProps, type GlassAvatarShape, type GlassAvatarSize } from './glass-avatar'
import { inlineFit, EASE, FOCUS, INK, PLATE, PRESS, settled, SPRING } from './glass-parts'
import { useRoving } from './glass-roving'
import { GlassTooltip, GlassTooltipContent, createTooltipController } from './glass-tooltip'

export type GlassAvatarGroupProps = {
  /** GlassAvatars, or links of yours that hold one. The group's `size` and `shape` are theirs. */
  children?: ReactNode
  /** How many are shown; the rest are a number after them. Default: all. */
  max?: number
  /** How many there are in all, where you hand over only the first few. Default: as many as there are children. */
  total?: number
  /** The size of them all, as GlassAvatar's. Default `md` (32 px). */
  size?: GlassAvatarSize
  /** The shape of them all: `circle` or `rounded`. Default `circle`. */
  shape?: GlassAvatarShape
  /** The row spreads apart under the pointer and the keyboard. Default true. */
  spread?: boolean
  /** Makes the number a button. */
  onMoreClick?: (event: MouseEvent<HTMLButtonElement>) => void
  /** What a screen reader says for the number. Default: `5 more`. */
  moreLabel?: (count: number) => string
  className?: string
} & Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'className'>

/** Each lies under the one before by this share of its size, and spread apart they stand this many px from each other. */
const OVERLAP = 0.25
const APART = 4

/**
 * How far apart they are is one length, and the row's shift that keeps the one pointed at in its
 * place another. Both are registered, so CSS can move them on the kit's spring, and every place and
 * every notch is worked out from them: they cannot come apart, however often it turns round.
 */
const CSS = `
@property --glass-avatars-apart{syntax:'<length>';inherits:true;initial-value:0px}
@property --glass-avatars-shift{syntax:'<length>';inherits:true;initial-value:0px}
[data-glass-avatars]{transition:--glass-avatars-apart .25s cubic-bezier(.2,.8,.2,1),--glass-avatars-shift .25s cubic-bezier(.2,.8,.2,1)}
[data-glass-avatars][data-apart]{transition-duration:.6s;transition-timing-function:${SPRING}}
@media (prefers-reduced-motion:reduce){[data-glass-avatars]{--glass-avatars-apart:0px!important;--glass-avatars-shift:0px!important}}
`

/** What the avatar before cuts out of this one, with its dot and its badge: `apart` px further off as the row spreads. */
function neighbour(size: GlassAvatarSize, shape: GlassAvatarShape, dotted: boolean, badged: boolean) {
  const { px, gap, dot, badge } = AVATAR[size]
  const start = (from: number) => `var(--glass-start) calc(${from}px - var(--glass-avatars-apart))`
  const before = -(1 - OVERLAP) * px
  const edge = AVATAR_EDGE[shape] * px
  const onEdge = (across: number, side: 'top' | 'bottom') => roundHole(`circle ${across / 2 + gap}px`, `${start(before + px - edge)} ${side} ${edge}px`)
  const holes = [...(dotted ? [onEdge(dot, 'bottom')] : []), ...(badged ? [onEdge(badge, dotted ? 'top' : 'bottom')] : [])]
  if (shape === 'circle') holes.push(roundHole(`circle ${px / 2 + gap}px`, `${start(before + px / 2)} top 50%`))
  else {
    // A rounded square is drawn: everything but it, with one at either end, so it is right from both sides.
    const wide = 4 * px
    const side = px + 2 * gap
    const r = AVATAR_CORNER * px + gap
    const square = (x: number) => `M${x + r} ${-gap}h${side - 2 * r}a${r} ${r} 0 0 1 ${r} ${r}v${side - 2 * r}a${r} ${r} 0 0 1 ${-r} ${r}h${2 * r - side}a${r} ${r} 0 0 1 ${-r} ${-r}v${2 * r - side}a${r} ${r} 0 0 1 ${r} ${-r}z`
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${wide} ${px}"><path fill-rule="evenodd" d="M0 0h${wide}v${px}H0z${square(-gap)}${square(wide - px - gap)}"/></svg>`
    holes.push(`url("data:image/svg+xml,${encodeURIComponent(svg)}") ${start(before)} top 0/${wide}px ${px}px no-repeat intersect`)
  }
  return holes
}

export function GlassAvatarGroup({ children, max = Infinity, total, size = 'md', shape = 'circle', spread = true, onMoreClick, moreLabel = (count) => `${count} more`, className = '', style, ...rest }: GlassAvatarGroupProps) {
  const row = useRef<HTMLDivElement>(null)
  const [tooltip] = useState(createTooltipController)
  // The one the row spreads around: the first that was pointed at. Null: the row is together.
  const [at, setAt] = useState<number | null>(null)
  const [name, setName] = useState('')
  const on = useRef({ pointer: false, focus: false })
  const over = useRef<Element | null>(null)
  useRoving(row, '[data-glass-avatar-stop]')

  const wordsOf = ({ props }: ReactElement<GlassAvatarProps>) => props.name ?? props['aria-label'] ?? ''
  const reach = (by: 'pointer' | 'focus', index: number) => {
    on.current[by] = true
    if (spread) setAt((was) => was ?? index)
  }
  const leave = (by: 'pointer' | 'focus') => {
    on.current[by] = false
    if (!on.current.pointer && !on.current.focus) setAt(null)
  }
  // (One that is taken away under the pointer never says that the pointer has left.)
  useLayoutEffect(() => {
    if (!over.current || over.current.isConnected) return
    over.current = null
    leave('pointer')
  })

  const all = Children.toArray(children).filter(isValidElement) as ReactElement<GlassAvatarProps>[]
  const shown = all.slice(0, Math.max(0, max))
  const more = Math.max(all.length, total ?? 0) - shown.length
  const { px, gap } = AVATAR[size]
  const apart = OVERLAP * px + APART
  // How far the notch reaches into an avatar while they are together.
  const cut = OVERLAP * px + gap
  // (There may be fewer of them than when it was pointed at.)
  const middle = Math.min(at ?? 0, shown.length - (more > 0 ? 0 : 1))

  // One for each way an avatar can stand: the first, and after one with nothing, a dot, a badge or both on its edge.
  const around = useMemo(() => {
    const of = (holes: string[]) => ({ size, shape, holes })
    return { first: of([]), after: [false, true].map((dotted) => [false, true].map((badged) => of(neighbour(size, shape, dotted, badged)))) }
  }, [size, shape])
  const after = ({ props }: ReactElement<GlassAvatarProps>) => {
    // (In a link of yours, what is on the edge is the avatar's in it.)
    const inside = settled(props.children)
    const { status, badge } = !props.status && props.badge == null && isValidElement<GlassAvatarProps>(inside) ? inside.props : props
    return around.after[+!!status][+(badge != null)]
  }

  const corners = shape === 'circle' ? 'rounded-full' : 'rounded-[22%]'
  const stop = { 'data-glass-avatar-stop': '', className: `${corners} ${FOCUS}` }
  const place = (index: number, item: ReactNode, key: string | number | null) => (
    <div
      key={key}
      role="listitem"
      onPointerEnter={(event) => {
        if (index < shown.length) setName(wordsOf(shown[index]))
        if (event.pointerType === 'touch') return
        over.current = event.currentTarget
        reach('pointer', index)
      }}
      onFocus={(event) => {
        if (index < shown.length) setName(wordsOf(shown[index]))
        if (event.target.matches(':focus-visible')) reach('focus', index)
      }}
      // (Spread apart, each is under the pointer as far as the next, and 2 px below it, where it rose from.)
      className={`relative flex ${corners} transition-[transform] ${EASE} group-data-[apart]/avatars:before:absolute group-data-[apart]/avatars:before:-inset-x-0.5 group-data-[apart]/avatars:before:top-0 group-data-[apart]/avatars:before:-bottom-0.5 has-focus-visible:z-50! motion-safe:group-data-[apart]/avatars:hover:[transform:translateY(-2px)] motion-safe:group-data-[apart]/avatars:has-focus-visible:[transform:translateY(-2px)]`}
      style={{
        marginInlineStart: index ? -OVERLAP * px : undefined,
        // The first is on top: the pointer is on the one it sees.
        zIndex: shown.length + 1 - index,
        translate: `calc((var(--glass-avatars-apart) * ${index} - var(--glass-avatars-shift)) * var(--glass-way))`,
        '--glass-avatar-cut': index ? `max(0px,${cut}px - var(--glass-avatars-apart) * ${cut / apart})` : undefined,
      } as CSSProperties}
    >
      <GlassAvatarContext.Provider value={index ? after(shown[index - 1]) : around.first}>{item}</GlassAvatarContext.Provider>
    </div>
  )
  // The number: the kit's small plate in an avatar's place, with the notch of the last one. (A px inside its box, or the mask of the notch would cut the plate's line.)
  const holes = shown.length ? after(shown[shown.length - 1]).holes : []
  const number = (
    <span className="absolute inset-0 rounded-[inherit]" style={holes.length ? { mask: holes.join() } : undefined}>
      {/* As initials, in 20 and 24 px there is no room for 12. */}
      <span className={`absolute inset-px grid place-items-center rounded-[inherit] ps-(--glass-avatar-cut,0px) font-semibold ${AVATAR[size].text} ${PLATE} ${INK}`}>
        <span aria-hidden className="absolute inset-0 rounded-[inherit] bg-current/10 opacity-0 transition-opacity duration-150 group-hover/more:opacity-100" />
        <bdi className="relative">{more > 99 ? '99+' : `+${more}`}</bdi>
      </span>
    </span>
  )
  const disc = `[:where(&)]:relative block shrink-0 leading-none select-none ${AVATAR[size].box}`
  return (
    <div
      ref={row}
      role="list"
      data-glass-avatars=""
      data-apart={at === null ? undefined : ''}
      onPointerLeave={() => leave('pointer')}
      onBlur={(event) => !event.currentTarget.contains(event.relatedTarget) && leave('focus')}
      className={`group/avatars [:where(&)]:relative isolate ${inlineFit(className)} shrink-0 align-middle [--glass-start:left] [--glass-way:1] rtl:[--glass-start:right] rtl:[--glass-way:-1] ${className}`}
      {...rest}
      style={{ '--glass-avatars-apart': `${at === null ? 0 : apart}px`, '--glass-avatars-shift': `${middle * apart}px`, ...style } as CSSProperties}
    >
      <style href="liquid-glass-avatars" precedence="default">
        {CSS}
      </style>
      {shown.map((avatar, index) => {
        if (!wordsOf(avatar)) return place(index, avatar, avatar.key)
        return place(
          index,
          <TooltipTrigger
            {...(avatar.props as object)}
            controller={tooltip}
            {...stop}
            className={`${stop.className} ${avatar.props.className ?? ''}`}
            // (The tooltip shows the name the avatar already has: a screen reader is not told it twice.)
            render={({ 'aria-describedby': _, type: __, ...props }) => createElement(avatar.type, props)}
          />,
          avatar.key,
        )
      })}
      {more > 0 &&
        place(
          shown.length,
          onMoreClick ? (
            // A disc of the row, as large as the avatars beside it and notched as they are: a soft button is neither.
            <button type="button" data-glass-pick="" data-glass-avatar="" aria-label={moreLabel(more)} onClick={onMoreClick} {...stop} className={`group/more cursor-pointer ${disc} ${stop.className} ${PRESS}`}>
              {number}
            </button>
          ) : (
            <span role="img" data-glass-avatar="" aria-label={moreLabel(more)} className={`${disc} ${corners}`}>
              {number}
            </span>
          ),
          'more',
        )}
      <GlassTooltip controller={tooltip} type="description" toggleable>
        {name && <GlassTooltipContent>{name}</GlassTooltipContent>}
      </GlassTooltip>
    </div>
  )
}

export default GlassAvatarGroup

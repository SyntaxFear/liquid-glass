'use client'

// GlassWorkspaceSwitcher — the team, the company or the project one is in, on a button of glass that
// grows into the list of all of them.
//
//      ( ▣ Acme  ⌄⌃ )        the logo and the name of the one that is open
//      ( Workspaces       )
//      ( ▣ Acme       ●   )  the others, each with its logo and a word about it
//      ( ▣ Home           )
//      ( ──────────────── )
//      ( + New workspace  )  yours: `onAdd`, and any of GlassMenu's items inside
//
//   <GlassWorkspaceSwitcher
//     workspaces={[
//       { value: 'acme', name: 'Acme', detail: '12 members', src: '/acme.png' },
//       { value: 'home', name: 'Home', detail: 'Just you' },
//     ]}
//     value={workspace} onValueChange={setWorkspace}
//     onAdd={() => setCreating(true)}
//   />
//
// Going over to another one may take a moment: return a promise from `onValueChange`, and the button has a
// turning mark until it settles. If it fails, the workspace that was open before is back.
// `compact` shows the logo alone. In a bar or a panel, which is glass already, `variant="plain"` leaves the
// button's own away, and `trigger` puts the list on a control of yours: a row of a GlassSidebar.
//
// It is GlassMenu (the glass, its motion, the keys, the focus, ARIA) with GlassAvatar's square on its button.
// Needs @ui-sdk/core and @ui-sdk/react. Without WebGL2 it is a plain frosted list.
// COPY VERBATIM. MIT, see LICENSE.

import { useEffect, useRef, useState, type ButtonHTMLAttributes, type ReactElement, type ReactNode, type Ref } from 'react'

import { GlassAvatar, type GlassAvatarProps } from './glass-avatar'
import { GlassMenu, GlassMenuContent, GlassMenuGroup, GlassMenuItem, GlassMenuLabel, GlassMenuRadioGroup, GlassMenuRadioItem, GlassMenuSeparator, GlassMenuTrigger, type GlassMenuContentProps, type GlassMenuProps } from './glass-menu'
import { FOCUS, Glyph, PRESS, useHeld } from './glass-parts'
import { GlassSpinner } from './glass-spinner'

export type GlassWorkspace = {
  /** Its own among them. */
  value: string
  name: string
  /** A word about it, under the name in the list: how many members, which plan. */
  detail?: string
  /** Its logo. Without one: its first letter, on a colour of its own. */
  src?: string
  /** The colour behind that letter, any that carries white. Default: one of eight, chosen by the name. */
  color?: string
  disabled?: boolean
}

export type GlassWorkspaceSwitcherProps = {
  /** All of them, in order. */
  workspaces: readonly GlassWorkspace[]
  /** The one that is open, `null` for none: yours to keep, with `onValueChange`. */
  value?: string | null
  /** The one that is open at first. Default: the first of them. */
  defaultValue?: string | null
  /** Runs with the one that was chosen. Return a promise, and the button has a turning mark until it settles; if it fails, the one before is back. (Where the `value` is yours: change it once the promise has come through.) */
  onValueChange?: (value: string) => unknown
  /** Puts an item for a new one under the list, and runs when it is chosen. */
  onAdd?: () => void
  /** What that item says. Default `New workspace`. */
  addLabel?: ReactNode
  /** More under the list: GlassMenuItem, GlassMenuSeparator, any part of Menu's. */
  children?: ReactNode
  /** The button for a screen reader, before the name. Default `Workspace`. */
  label?: string
  /** The quiet heading over the list. Default `Workspaces`; `null` for none. */
  heading?: ReactNode
  /** What the button says while none is open. Default `Choose a workspace`. */
  placeholder?: string
  /** The logo alone, without the name. Default `false`. */
  compact?: boolean
  /** The button: 32, 40 or 48 px. Default `md`. */
  size?: 'sm' | 'md' | 'lg'
  /** `plain`: no glass of its own, for a bar or a panel that is glass already. Default `glass`. */
  variant?: 'glass' | 'plain'
  /** A control of yours in place of the button: a row of a GlassSidebar. Its `className`, its name and its `ref` go on it, not here, and no mark turns on it. */
  trigger?: ReactElement
  disabled?: boolean
  /** On the button. */
  className?: string
  ref?: Ref<HTMLButtonElement>
} & Pick<GlassMenuProps, 'open' | 'defaultOpen' | 'onOpenChange' | 'controller' | 'tempo' | 'surface'> &
  Pick<GlassMenuContentProps, 'side' | 'align'> &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'className' | 'disabled' | 'value' | 'defaultValue'>

/** (The logo is a square: it stands as far from the glass as its corner needs to be clear of the round end.) */
const SIZES = {
  sm: { disc: 'size-8 p-0', row: 'h-8 gap-1.5 ps-1.5 pe-2', logo: 'xs', name: 'text-[13px]' },
  md: { disc: 'size-10 p-0', row: 'h-10 gap-2 ps-2 pe-2.5', logo: 'sm', name: 'text-sm' },
  lg: { disc: 'size-12 p-0', row: 'h-12 gap-2.5 ps-2 pe-3', logo: 'md', name: 'text-[15px]' },
} as const

/** A name begins where the others do, in whatever direction it is written. */
const ONE_LINE = 'block w-fit max-w-full truncate'

/** (`busy`: the mark turns on it, in place of its letter.) */
const Logo = ({ of, size, busy = false }: { of: GlassWorkspace; size: GlassAvatarProps['size']; busy?: boolean }) => (
  <span aria-hidden className="relative grid shrink-0">
    <GlassAvatar shape="rounded" size={size} name={of.name} src={of.src} color={of.color}>
      {busy ? <span /> : [...of.name.trim()][0]?.toUpperCase()}
    </GlassAvatar>
    {busy && (
      // (The logo's own corner: AVATAR_CORNER.)
      <span className="absolute inset-0 grid place-items-center rounded-[22%] bg-black/55 text-white">
        <GlassSpinner label="" size="xs" />
      </span>
    )}
  </span>
)

export function GlassWorkspaceSwitcher({
  workspaces,
  value: given,
  defaultValue,
  onValueChange,
  onAdd,
  addLabel = 'New workspace',
  children,
  label = 'Workspace',
  heading = 'Workspaces',
  placeholder = 'Choose a workspace',
  compact = false,
  size = 'md',
  variant = 'glass',
  trigger,
  side,
  align = 'start',
  disabled,
  className = '',
  ref,
  open,
  defaultOpen,
  onOpenChange,
  controller,
  tempo,
  surface,
  ...rest
}: GlassWorkspaceSwitcherProps) {
  const answer = useRef<unknown>(undefined)
  const quietly = useRef(false)
  const [value, change] = useHeld<string | null>(given, defaultValue ?? null, (next) => {
    if (!quietly.current && next !== null) answer.current = onValueChange?.(next)
  })
  // On the way to it, while your promise runs. (Of several the last one counts.)
  const [going, setGoing] = useState<string | null>(null)
  const turn = useRef(0)
  const settled = useRef<string | null>(null)
  // (Where nobody says which, it is the first of them, also when they come later; and stays that one when another is put before it.)
  const [first, setFirst] = useState<string | null>(null)
  if (first === null && workspaces.length > 0) setFirst(workspaces[0].value)
  const shown = going ?? value ?? (given === undefined && defaultValue === undefined ? first : null)
  const choose = async (next: string) => {
    if (next === shown) return
    const mine = ++turn.current
    if (going === null) settled.current = value
    answer.current = undefined
    change(next)
    const way = answer.current as Promise<unknown> | undefined
    setGoing(typeof way?.then === 'function' ? next : null)
    if (typeof way?.then !== 'function') return
    try {
      await way
      settled.current = next
    } catch {
      // Why it failed is yours to say. (Where the value is yours, so is the way back.)
      if (mine === turn.current && given === undefined) {
        quietly.current = true
        change(settled.current)
        quietly.current = false
      }
    }
    if (mine === turn.current) setGoing(null)
  }

  // (A page the browser had kept, left for the other one's own with the promise still running: here it is the one before.)
  useEffect(() => {
    if (going === null) return
    const back = (event: PageTransitionEvent) => {
      if (!event.persisted) return
      turn.current++
      setGoing(null)
      if (given !== undefined) return
      quietly.current = true
      change(settled.current)
      quietly.current = false
    }
    window.addEventListener('pageshow', back)
    return () => window.removeEventListener('pageshow', back)
  })

  const s = SIZES[size]
  const current = workspaces.find((one) => one.value === shown)
  const busy = going !== null
  const tall = workspaces.some((one) => one.detail)
  const written = !compact || !current
  const inside = (
    <>
      {current && <Logo of={current} size={s.logo} busy={busy && !written} />}
      {written && (
        <>
          <span className={`min-w-0 flex-1 leading-5 font-medium ${s.name}`}>
            <span dir="auto" className={ONE_LINE}>
              {current ? current.name : placeholder}
            </span>
          </span>
          {/* (Both 16 px: nothing moves as one takes the other's place.) */}
          <span aria-hidden className="grid size-4 shrink-0 place-items-center">
            {busy ? <GlassSpinner label="" size="xs" /> : <Glyph name="chevrons-up-down" className="size-4 opacity-60" />}
          </span>
        </>
      )}
    </>
  )
  // (No wider than its place: a long name gives way.)
  const shape = `${written ? `${s.row} ${current ? '' : 'ps-3.5!'} max-w-full min-w-0 shrink!` : s.disc} ${className}`
  const says = { 'aria-label': current ? `${label}: ${current.name}` : placeholder, 'aria-busy': busy || undefined }
  return (
    <GlassMenu {...{ open, defaultOpen, onOpenChange, controller, tempo, surface }}>
      {trigger ? (
        <GlassMenuTrigger asChild disabled={disabled}>
          {trigger}
        </GlassMenuTrigger>
      ) : variant === 'plain' ? (
        <GlassMenuTrigger asChild disabled={disabled}>
          {/* kit-ok: a logo is part of the button; a soft button's words are centred, and its 70% would lie over a picture */}
          <button
            type="button"
            {...says}
            {...rest}
            ref={ref}
            data-glass-pick=""
            className={`[:where(&)]:relative [:where(&)]:inline-flex shrink-0 cursor-pointer items-center justify-center rounded-full whitespace-nowrap select-none hover:bg-current/10 disabled:cursor-not-allowed disabled:opacity-40 data-[open]:bg-current/10 ${PRESS} ${FOCUS} ${shape}`}
          >
            {inside}
          </button>
        </GlassMenuTrigger>
      ) : (
        <GlassMenuTrigger {...says} disabled={disabled} {...rest} ref={ref} className={`${shape} ${written ? '[&>span]:w-full [&>span]:min-w-0' : ''}`}>
          {inside}
        </GlassMenuTrigger>
      )}
      <GlassMenuContent side={side} align={align} className="max-w-[min(20rem,calc(100vw-1rem))]">
        {workspaces.length > 0 && (
          <GlassMenuGroup>
            {heading != null && <GlassMenuLabel>{heading}</GlassMenuLabel>}
            <GlassMenuRadioGroup value={shown ?? ''} onValueChange={(next) => void choose(next)}>
              {workspaces.map((one) => (
                <GlassMenuRadioItem key={one.value} value={one.value} disabled={one.disabled} closeOnSelect className={`ps-2! pe-3.5! ${tall ? 'h-13!' : ''}`}>
                  <Logo of={one} size={tall ? 'md' : 'sm'} />
                  <span className="min-w-0 flex-1 text-start">
                    <span dir="auto" className={`${ONE_LINE} leading-5`}>
                      {one.name}
                    </span>
                    {one.detail && (
                      <span dir="auto" className={`${ONE_LINE} text-[12px] leading-4 font-normal opacity-70`}>
                        {one.detail}
                      </span>
                    )}
                  </span>
                </GlassMenuRadioItem>
              ))}
            </GlassMenuRadioGroup>
          </GlassMenuGroup>
        )}
        {workspaces.length > 0 && (onAdd || children) && <GlassMenuSeparator />}
        {onAdd && (
          <GlassMenuItem onSelect={() => onAdd()}>
            <Glyph name="plus" />
            {addLabel}
          </GlassMenuItem>
        )}
        {children}
      </GlassMenuContent>
    </GlassMenu>
  )
}

export default GlassWorkspaceSwitcher

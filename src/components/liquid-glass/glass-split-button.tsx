'use client'

// GlassSplitButton — the usual action, and its variations behind a chevron. One body of glass with a
// hairline in it: the long part does the action, the chevron lets a list of the others out of the
// whole body (GlassDropdownMenu).
//
//   <GlassSplitButton
//     actions={[
//       { value: 'send', label: 'Send' },
//       { value: 'later', label: 'Send tomorrow at 9:00', icon: <Clock /> },
//       { value: 'quiet', label: 'Send without a sound', icon: <BellOff /> },
//     ]}
//     onAction={(value) => send(value)}          // return the promise: busy until it settles
//     pendingLabel="Sending"
//   />
//
// The first of `actions` is the usual one, and a press on another in the list does that one at once.
// With `remember` the list says which one the button does: what is chosen there takes the button's
// place, its label coming in letter by letter, and nothing is done until the button is pressed.
// `value` and `onValueChange` keep that choice in your own state.
// `material="tinted"` with a `bg-*` class colours it, and the list with it.
// Actions that have nothing to do with each other are a GlassButtonGroup, and a button that only
// opens a list is a GlassDropdownMenu. Something that is done once, with its success shown on the
// button, is a GlassActionButton.
// It is Button Group's glass, sizes and toolbar (one tab stop, the arrow keys go between the two
// parts) and UI SDK's Menu; the kit's engine owns the glass. Needs @ui-sdk/core and @ui-sdk/react.
// Without WebGL2 it is a plain frosted pill and list.
// COPY VERBATIM. MIT — https://github.com/bilalgursen/liquid-glass

import { useEffect, useId, useRef, useState, type HTMLAttributes, type ReactNode } from 'react'

import { GlassButtonGroup, GlassButtonGroupItem, GlassButtonGroupSeparator, type GlassButtonGroupProps, type GlassButtonGroupSize } from './glass-button-group'
import { GlassDropdownMenu, GlassDropdownMenuContent, GlassDropdownMenuItem, GlassDropdownMenuTrigger, type GlassDropdownMenuContentProps } from './glass-dropdown-menu'
import { GlassMenuRadioGroup, GlassMenuRadioItem } from './glass-menu'
import { Glyph, ownWidth, QUIET_ON_GLASS, useValue } from './glass-parts'
import { GlassSpinner } from './glass-spinner'

export type GlassSplitButtonAction<V extends string = string> = {
  value: V
  /** What the button says when it does this one, and its row in the list. */
  label: string
  /** An icon before the label, on the button and in the list. */
  icon?: ReactNode
  /** A quieter line under the label in the list: what is different about it. */
  description?: string
  /** Its row is red. */
  destructive?: boolean
  disabled?: boolean
}

export type GlassSplitButtonProps<V extends string = string> = {
  /** The usual action first, then its variations. */
  actions: GlassSplitButtonAction<V>[]
  /** Does the action with this value. Return a promise and the button is busy until it settles. */
  onAction: (value: V) => unknown
  /** The list says which action the button does, and does none itself. Default false: a press in the list does it at once. */
  remember?: boolean
  /** With `remember`: the action the button does, when it is yours to keep. */
  value?: V
  /** With `remember`: the action it does at first. Default: the first one. */
  defaultValue?: V
  /** With `remember`: runs with the new choice. */
  onValueChange?: (value: V) => void
  /** What the button says while it is busy. Default: its label. */
  pendingLabel?: string
  /** What a screen reader says for the chevron. Write it in the page's language. Default `More options`. */
  menuLabel?: string
  /** 32, 40 or 48 px tall, as GlassButton. Default `md`. */
  size?: GlassButtonGroupSize
  /** Neither part can be pressed. Default false. */
  disabled?: boolean
  /** On the body: with `material="tinted"`, its colour (`bg-*`). */
  className?: string
} & Pick<GlassButtonGroupProps, 'material' | 'surface' | 'tint' | 'tempo'> &
  Pick<GlassDropdownMenuContentProps, 'side' | 'align'> &
  Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'className' | 'defaultValue' | 'onChange' | 'onSelect'>

/** The label stands as far from the glass as GlassButton's does, whose line, on clear glass, comes on top of its padding; the chevron's part is about as wide as it is tall. */
const PARTS: Record<GlassButtonGroupSize, Record<'clear' | 'tinted' | 'main' | 'more', string>> = {
  sm: { clear: 'ps-3.75', tinted: 'ps-3.5', main: 'pe-2.5', more: 'px-2' },
  md: { clear: 'ps-4.25', tinted: 'ps-4', main: 'pe-3', more: 'px-2.5' },
  lg: { clear: 'ps-5.25', tinted: 'ps-5', main: 'pe-3.5', more: 'px-3' },
}

/** A row that destroys, as Dropdown Menu's has it, for a list of choices, whose rows know no such thing. */
const RED = 'text-red-600 dark:text-red-400 group-data-[glass-tone=light]/glass:text-red-600 group-data-[glass-tone=dark]/glass:text-red-400'

export function GlassSplitButton<V extends string = string>({
  actions,
  onAction,
  remember = false,
  value,
  defaultValue,
  onValueChange,
  pendingLabel,
  menuLabel = 'More options',
  size = 'md',
  disabled = false,
  material,
  surface,
  tint,
  tempo,
  side,
  align,
  className = '',
  ...rest
}: GlassSplitButtonProps<V>) {
  const id = useId()
  const [chosen, choose] = useValue<V | undefined>(value, defaultValue ?? actions[0]?.value, onValueChange as (value: V | undefined) => void)
  const main = (remember && actions.find((action) => action.value === chosen)) || actions[0]
  const [busy, setBusy] = useState(false)
  // (What React has not drawn yet counts too: two presses in one frame are one.)
  const running = useRef(false)
  const alive = useRef(true)
  useEffect(() => {
    alive.current = true
    return () => void (alive.current = false)
  }, [])

  const run = (action: V) => {
    if (running.current) return
    const work = onAction(action)
    if (!work || typeof (work as Promise<unknown>).then !== 'function') return
    running.current = true
    setBusy(true)
    // (A failure stays yours to catch.)
    void Promise.resolve(work).finally(() => {
      running.current = false
      if (alive.current) setBusy(false)
    })
  }

  if (!main) return null
  /** There are others. */
  const more = actions.length > 1
  // (On a colour, white that is let through a little is too faint to read.)
  const made = material ?? (/(^|\s)!?bg-/.test(className) ? 'tinted' : 'clear')
  const quiet = made === 'tinted' ? '' : QUIET_ON_GLASS
  const face = (action: GlassSplitButtonAction<V>) => (
    <>
      {action.icon}
      <span className="min-w-0">
        <span className="block">{action.label}</span>
        {action.description && <span className={`block max-w-60 text-[13px] leading-[18px] font-normal text-pretty whitespace-normal ${quiet}`}>{action.description}</span>}
      </span>
    </>
  )
  const row = (action: GlassSplitButtonAction<V>) => (action.description ? 'h-auto min-h-10 py-2 [&>svg]:self-start [&>svg]:mt-[3px]' : '')
  const s = PARTS[size]
  return (
    <GlassDropdownMenu surface={surface} tempo={tempo}>
      <GlassButtonGroup data-glass-split={id} size={size} material={material} surface={surface} tint={tint} tempo={tempo} disabled={disabled} className={`${ownWidth(className) ? '' : 'w-auto'} ${className}`} {...rest}>
        {/* (Busy, it is not dimmed: it is the one at work. A press on it then does nothing, and leaves the focus where it is.) */}
        <GlassButtonGroupItem aria-busy={busy || undefined} aria-disabled={busy || main.disabled || disabled || undefined} onClick={() => !busy && !main.disabled && run(main.value)} className={`flex-1 ${more ? `${s[made]} ${s.main}` : ''} ${busy ? 'pointer-events-auto! cursor-progress! opacity-100!' : ''}`}>
          {busy ? <GlassSpinner size={size === 'sm' ? 'xs' : 'sm'} label="" /> : main.icon}
          {busy ? (pendingLabel ?? main.label) : main.label}
        </GlassButtonGroupItem>
        {more && <GlassButtonGroupSeparator />}
        {more && (
          <GlassDropdownMenuTrigger asChild disabled={busy || disabled}>
            <GlassButtonGroupItem aria-label={menuLabel} className={s.more}>
              <Glyph name="chevron-down" className={`${size === 'sm' ? 'size-3.5!' : 'size-4!'} opacity-60`} />
            </GlassButtonGroupItem>
          </GlassDropdownMenuTrigger>
        )}
      </GlassButtonGroup>
      <span role="status" className="sr-only fixed!">
        {busy ? pendingLabel : ''}
      </span>
      <GlassDropdownMenuContent anchor={`[data-glass-split="${id}"]`} side={side} align={align}>
        {remember ? (
          <GlassMenuRadioGroup value={main.value} onValueChange={(next) => choose(next as V)}>
            {actions.map((action, i) => (
              <GlassMenuRadioItem key={action.value} value={action.value} disabled={action.disabled} closeOnSelect style={{ '--glass-i': i } as object} className={`${row(action)} ${action.destructive ? RED : ''}`}>
                {face(action)}
              </GlassMenuRadioItem>
            ))}
          </GlassMenuRadioGroup>
        ) : (
          actions.slice(1).map((action) => (
            <GlassDropdownMenuItem key={action.value} disabled={action.disabled} destructive={action.destructive} onSelect={() => run(action.value)} className={row(action)}>
              {face(action)}
            </GlassDropdownMenuItem>
          ))
        )}
      </GlassDropdownMenuContent>
    </GlassDropdownMenu>
  )
}

export default GlassSplitButton

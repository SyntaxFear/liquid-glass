'use client'

// GlassActionBar — what can be done with the things that are chosen. While there are any, a pill of
// glass stands at the foot of the window: how many, the actions, and a cross that lets them all go.
//
//   ( 3 selected | Archive  Move ⌄  Delete  ✕ )
//
//   <GlassActionBar count={chosen.length} onClear={() => setChosen([])}>
//     <GlassToolbarButton priority={1} label="Archive" icon={<Archive />} showLabel onSelect={archive} />
//     <GlassToolbarMenu label="Move" icon={<Folder />} showLabel>…</GlassToolbarMenu>
//     <GlassToolbarButton label="Delete" icon={<Trash />} destructive onSelect={remove} />
//   </GlassActionBar>
//
// It comes up from under the edge on Sheet's spring, and is gone in 150 ms. Leave it in the page and
// let `count` (or `open`) say when it is there: that is what it comes and goes by.
// Write it last in what scrolls, the page or a box of its own: it floats over the rows while their end
// is out of sight, and at the end it stands under the last one, so it covers none for good. Until it is
// there it takes no room. `className="fixed inset-x-0"` keeps it at the window's foot wherever it is
// written, over whatever is there.
// The actions are GlassToolbar's parts, and what has no room for them folds as in one, the lowest
// `priority` first: Delete on a phone is behind the three dots. The count and the cross always stay.
// Escape lets go too, unless it is something else's: a menu that is open, a dialog, a field. The focus
// goes back to where it came from, or to what is left there. A screen reader hears how many there are.
// UI SDK has no such part: this is the kit's own, on GlassToolbar, which needs UI SDK's packages.
// Under reduced motion it fades. Without WebGL2 it is a plain frosted pill.
// COPY VERBATIM. MIT, see LICENSE.

import { isComposing } from '@ui-sdk/core'
import { useEffect, useLayoutEffect, useRef, type FocusEvent, type HTMLAttributes, type ReactNode, type RefObject } from 'react'

import { getGlassEngine, stepSpring, type Spring } from './engine'
import { FOLD, useFold } from './glass-alert'
import { GlassButtonGroupText } from './glass-button-group'
import { GlassCounter } from './glass-counter'
import { Glyph, Going, hugs, openedOver, STAYS, useAsOpen, useStays } from './glass-parts'
import { GlassToolbar, GlassToolbarButton, type GlassToolbarProps, type GlassToolbarSize } from './glass-toolbar'

export type GlassActionBarProps = {
  /** What can be done: GlassToolbar's parts, a GlassToolbarButton each or a group of them. */
  children?: ReactNode
  /** How many are chosen. */
  count: number
  /** Whether it is there. Default: while `count` is not 0. */
  open?: boolean
  /** Lets them all go: with it the bar has a cross, and Escape does the same. */
  onClear?: () => void
  /** What it says, for its count. Default `3 selected`. */
  selectedLabel?: (count: number) => string
  /** What a screen reader says for the cross. Default `Clear the selection`. */
  clearLabel?: string
  /** What a screen reader says for the three dots. Default `More actions`. */
  moreLabel?: string
  /** 32, 40 or 48 px tall. Default `lg`, whose actions are 40 px: enough for a thumb. */
  size?: GlassToolbarSize
  /** On its place: another distance from the edge (`bottom-24`, over a tab bar), or `fixed inset-x-0`. */
  className?: string
} & Pick<GlassToolbarProps, 'surface' | 'tempo' | 'tone' | 'disabled'> &
  Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'className'>

/** GlassSheet's spring. */
const RISE = { omega: 16, zeta: 0.82 }
/** The page goes by under it, and it crosses the edge: it reads from one picture of the page for this long a way (px). */
const SLACK = { y: 128 }

/** The bar's way up from under the edge, on the engine's frame. (What was there from the start is there. It goes by fading, where it is: one that comes back before it has gone is still on its way, or in its place.) */
function useRise(bar: RefObject<HTMLElement | null>, there: boolean) {
  const away = useRef(false)
  useLayoutEffect(() => {
    if (!there) away.current = true
    const el = bar.current
    const engine = getGlassEngine()
    if (!el || !away.current || !engine || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    // (All of it, and its distance from the edge.)
    const spring: Spring = { x: el.offsetHeight + (parseFloat(getComputedStyle(el.parentElement!).bottom) || 0), v: 0 }
    const glass = el.querySelector('[data-glass-host]')
    const write = () => {
      el.style.translate = spring.x ? `0 ${spring.x.toFixed(2)}px` : ''
      glass?.dispatchEvent(new Event('glass-measure'))
    }
    write()
    return engine.drive((dt) => {
      const moving = stepSpring(spring, 0, RISE, Math.min(dt, 1 / 30))
      write()
      return moving
    })
  }, [bar, there])
}

/** What can have the focus. */
const STOPS = ':is(a[href],button,input,select,textarea,[tabindex]):not(:disabled,[tabindex="-1"],[type=hidden])'

export function GlassActionBar({
  children,
  count,
  open = count > 0,
  onClear,
  selectedLabel = (n) => `${n} selected`,
  clearLabel = 'Clear the selection',
  moreLabel = 'More actions',
  size = 'lg',
  surface,
  tempo,
  tone,
  disabled,
  className = '',
  onFocus,
  ...rest
}: GlassActionBarProps) {
  const place = useRef<HTMLDivElement>(null)
  const bar = useRef<HTMLDivElement>(null)
  const { there, folded } = useFold(bar, open)
  useRise(bar, there)
  useStays(place, there)

  // (On its way out it says what it said.)
  const said = useAsOpen(open, { count, children })
  const words = selectedLabel(said.count)
  const [, before = '', figure, after = ''] = /^(\D*)(\d+)(\D*)$/.exec(words) ?? []

  /** Where the focus was before it came in here, and all that is around that. */
  const from = useRef<Element[]>([])
  const enter = (event: FocusEvent<HTMLDivElement>) => {
    onFocus?.(event)
    let el = event.relatedTarget as Element | null
    // (Out of a question or a list that was opened from here it only comes back.)
    if (!el || place.current?.contains(el) || el.closest('dialog,[role=dialog],[role=alertdialog],[popover]')?.contains(place.current) === false) return
    from.current = []
    for (; el; el = el.parentElement) from.current.push(el)
  }
  useLayoutEffect(() => {
    if (open || !place.current?.contains(document.activeElement)) return
    for (const el of from.current) {
      if (!el.isConnected) continue
      const to = el.matches(STOPS) ? el : [...el.querySelectorAll<HTMLElement>(STOPS)].find((one) => !place.current?.contains(one))
      if (!to) continue
      ;(to as HTMLElement).focus({ preventScroll: true })
      break
    }
  }, [open])

  const clear = useRef(onClear)
  clear.current = onClear
  useEffect(() => {
    if (!open) return
    const layer = 'dialog,[role=dialog],[popover]'
    // (In a dialog it is asked first, and the dialog stays.)
    const inside = !!place.current?.closest(layer)
    const key = (event: KeyboardEvent) => {
      if (!clear.current || event.key !== 'Escape' || event.defaultPrevented || isComposing(event)) return
      const at = event.target as Element
      const over = at.closest?.(layer)
      if (over && !over.contains(place.current)) return
      if (at.matches?.('input:not([type=checkbox],[type=radio]),textarea,select,[contenteditable]')) return
      // (A tooltip or a list of the bar's goes first.)
      if (place.current && openedOver(place.current)) return
      event.preventDefault()
      if (inside) event.stopPropagation()
      clear.current()
    }
    document.addEventListener('keydown', key, inside)
    return () => document.removeEventListener('keydown', key, inside)
  }, [open])

  const has = (what: string) => new RegExp(`(^|\\s)!?${what}-`).test(className)
  const placed = /(^|\s)!?(fixed|absolute|relative|static)(\s|$)/.test(className) ? '' : 'sticky'
  return (
    <>
      {there && (
        <div
          ref={place}
          data-glass-skip=""
          data-folded={folded ? '' : undefined}
          // (At its own place it takes a phone's whole foot: GlassFloatingActionButton and GlassBackToTop go meanwhile.)
          data-glass-foot={open && !has('bottom') && !has('top') ? '' : undefined}
          inert={!open}
          onFocus={enter}
          // (The room at the end of the page is there at once, and folds away after it: it is the glass that moves.)
          className={`${FOLD} not-data-folded:[transition:opacity_.15s_ease-out]! ${placed} ${has('z') ? '' : 'z-41'} ${has('bottom') ? '' : 'bottom-[max(1rem,env(safe-area-inset-bottom))]'} ${has('m') || has('mt') ? '' : 'mt-4'} mx-auto ${hugs(className)} ${has('max-w') ? '' : 'max-w-[calc(100%-1rem)]'} content-end items-end ${className}`}
          {...rest}
        >
          <Going open={open}>
            <div ref={bar} className={`min-h-0 ${STAYS}`}>
              <GlassToolbar aria-label={words} moreLabel={moreLabel} size={size} surface={surface} tempo={tempo} tone={tone} disabled={disabled} slack={SLACK} className="justify-items-center">
                {/* (What the bar is about, and over any colour: not stepped back.) */}
                <GlassButtonGroupText className="tabular-nums opacity-100!">
                  {figure ? (
                    <span>
                      {before}
                      <GlassCounter value={+figure} text={figure} follow />
                      {after}
                    </span>
                  ) : (
                    words
                  )}
                </GlassButtonGroupText>
                {said.children}
                {onClear && <GlassToolbarButton priority={Infinity} label={clearLabel} icon={<Glyph name="close" />} onSelect={onClear} />}
              </GlassToolbar>
            </div>
          </Going>
        </div>
      )}
      <span role="status" className="sr-only">
        {open ? selectedLabel(count) : ''}
      </span>
    </>
  )
}

export default GlassActionBar

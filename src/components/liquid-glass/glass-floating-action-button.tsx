'use client'

// GlassFloatingActionButton — the one main action of a screen, floating over it at a corner.
//
//   <GlassFloatingActionButton label="New trip" onClick={create} />                  // a round button, 56 px
//   <GlassFloatingActionButton label="Compose" icon={<Pencil />} extended />         // with its word
//   <GlassFloatingActionButton label="Add" actions={[                                // several of them
//     { label: 'Photo', icon: <Camera />, onSelect: takePhoto },
//     { label: 'Note', icon: <Pencil />, onSelect: writeNote },
//   ]} />
//
// `extended` shows the word beside the icon. While the page under it is scrolled down the word folds
// away and leaves the page more room; scrolled up again, or at the top, it is back.
// With `actions` a press lets them out: droplets that bud off the button one after another, still
// one body with it as they leave, each opening into its word where it comes to rest. The plus turns
// into a cross. The page behind stays as it is and can be used; a press on it takes them back in.
// It stands at the end of the bottom edge, clear of a phone's rounded corners and home bar;
// `position` is another place along that edge, and `className` moves it (`bottom-24`, `absolute` in
// a frame of your own). `material="tinted"` with a `bg-*` class in `buttonClassName` colours it.
// One to a screen. Actions that belong to a part of the page stand in it, as GlassButtons.
//
// The button and the droplets are GlassButtons: what melts them together is the engine's own
// (COHESION), and they travel on its springs for a droplet (SPRINGS.budOut). The actions are a menu
// written here, UI SDK has no such part: ↑ and ↓ move through it, a letter goes to the
// action that begins with it, Escape shuts it. Needs UI SDK's
// packages, which GlassButton is built on. Under reduced motion, and without WebGL2, the actions fade
// in where they stand.
// COPY VERBATIM. MIT, see LICENSE.

import { createTypeahead, isTypeaheadKey } from '@ui-sdk/core'
import { createContext, useContext, useEffect, useId, useLayoutEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type FocusEvent, type KeyboardEvent, type MouseEvent, type ReactNode, type RefObject } from 'react'

import { BUD, SPRINGS, getGlassEngine, lerp, smooth, stepSpring, type Spring } from './engine'
import { GlassButton, type GlassButtonProps } from './glass-button'
import { GlassReveal, GlassSwap, followGlass } from './glass-layer'
import { Glyph, SPRING, useScrolledDown, useValue } from './glass-parts'

export type GlassFloatingAction = {
  /** Its word. */
  label: string
  /** An icon element. */
  icon: ReactNode
  /** Runs when it is pressed; the actions go back in. */
  onSelect?: () => void
  disabled?: boolean
}

export type GlassFloatingActionButtonProps = {
  /** What it does, in a word or two: its name, and what it shows when `extended`. */
  label: string
  /** An icon element. Default: a plus. */
  icon?: ReactNode
  /** Show the label beside the icon. It folds away while the page is scrolled down. Default false. */
  extended?: boolean
  /** Whether that label folds away. Default true. */
  foldOnScroll?: boolean
  /** Several actions in place of one: a press lets them out, the first nearest to the button. */
  actions?: GlassFloatingAction[]
  /** Whether the actions are out: yours to keep, with `onOpenChange`. */
  open?: boolean
  /** Whether they are out at first. Default false. */
  defaultOpen?: boolean
  /** Runs as they come out and go back in. */
  onOpenChange?: (open: boolean) => void
  /** 48 or 56 px. Default `md`. */
  size?: 'sm' | 'md'
  /** Where it stands along the bottom edge. Default `bottom-end`. */
  position?: 'bottom-start' | 'bottom-center' | 'bottom-end'
  /** On its place: `bottom-24` lifts it over a tab bar, `absolute` keeps it in a frame of your own. */
  className?: string
  style?: CSSProperties
  /** On the glass, and that of its actions: with `material="tinted"`, its colour (`bg-*`). */
  buttonClassName?: string
} & Pick<GlassButtonProps, 'material' | 'surface' | 'tint' | 'pull' | 'tempo'> &
  Omit<GlassButtonProps, 'children' | 'className' | 'style' | 'icon' | 'iconPosition' | 'size' | 'asChild' | 'slack'>

type Position = NonNullable<GlassFloatingActionButtonProps['position']>

/** The button (`sm` is GlassButton's `lg`); the size of an action's GlassButton, its height, and how far in it stands to have its icon over the button's. */
const SIZE = {
  sm: { button: 'min-w-12 px-[14px]!', across: 48, action: 'md', pad: 'px-[11px]!', tall: 40, inset: 'mx-1' },
  // 56 px, between Button's `lg` and `xl`: it is found without looking, and 64 would hide a whole row of a phone's list.
  md: { button: 'h-14! min-w-14 px-[15px]! text-base! [&_svg]:size-6!', across: 56, action: 'lg', pad: 'px-[14px]!', tall: 48, inset: 'mx-1' },
} as const
const EDGE = 'bottom-[max(1rem,env(safe-area-inset-bottom))]'
const PLACE: Record<Position, string> = {
  'bottom-start': 'start-[max(1rem,env(safe-area-inset-left),env(safe-area-inset-right))]',
  'bottom-center': 'inset-x-0 mx-auto w-fit',
  'bottom-end': 'end-[max(1rem,env(safe-area-inset-left),env(safe-area-inset-right))]',
}
/** On a phone GlassActionBar takes the whole foot: what stands there goes meanwhile. */
const FOOT = 'transition-[opacity,visibility] duration-150 ease-out max-md:in-[body:has([data-glass-foot]:not([hidden]_*,.hidden_*,[style*="display:_none"],[style*="display:_none"]_*))]:invisible max-md:in-[body:has([data-glass-foot]:not([hidden]_*,.hidden_*,[style*="display:_none"],[style*="display:_none"]_*))]:opacity-0'
/** Over the page at the foot of it, wherever your `className` does not say otherwise: GlassBackToTop's too. */
export const floats = (className: string, position: Position) => {
  const placed = /(^|\s)!?(absolute|relative|sticky|static)(\s|$)/.test(className) ? '' : 'fixed'
  const has = (side: string) => new RegExp(`(^|\\s)!?-?${side}-`).test(className)
  return `${has('z') ? '' : 'z-40'} ${placed} ${has('bottom') || has('top') ? '' : `${EDGE} ${FOOT}`} ${has('start') || has('end') || has('left') || has('right') || has('inset') ? '' : PLACE[position]}`
}
const dials: Position[] = []
const hears = new Set<() => void>()
/** Whether a button's actions are out at this corner: they come over what stands above it, and GlassBackToTop goes meanwhile. */
export const useDial = (position: Position) => useSyncExternalStore((hear) => (hears.add(hear), () => void hears.delete(hear)), () => dials.includes(position), () => false)
const LIST: Record<Position, string> = { 'bottom-start': 'start-0 items-start', 'bottom-center': 'start-1/2 -translate-x-1/2 items-center rtl:translate-x-1/2', 'bottom-end': 'end-0 items-end' }
/** In a low window they stand in several columns (`fitIn`): the first over the button, the next beside it, or with the button in the middle all of them about it. */
const COLUMNS: Record<Position, string> = {
  'bottom-start': 'data-columns:w-0 data-columns:flex-wrap data-columns:content-start',
  'bottom-center': 'data-columns:w-0 data-columns:flex-wrap data-columns:content-center',
  // (Turned round, its start is the page's end.)
  'bottom-end': 'data-columns:w-0 data-columns:flex-wrap-reverse data-columns:content-start data-columns:items-start',
}
/** Lets the list be no taller than the room over the button: under the top of the window and of every box that cuts it. */
function fitIn(list: HTMLElement) {
  delete list.dataset.columns
  list.style.maxHeight = ''
  let top = visualViewport?.offsetTop ?? 0
  for (let el = list.parentElement; el && el !== document.body && getComputedStyle(el).position !== 'fixed'; el = el.parentElement) {
    const box = el.parentElement
    if (box && box !== document.body && getComputedStyle(box).overflowY !== 'visible') top = Math.max(top, box.getBoundingClientRect().top)
  }
  const room = (list.parentElement?.getBoundingClientRect().top ?? 0) - top - 8
  if (list.offsetHeight <= room) return
  // (One has its place however low it is.)
  const first = list.firstElementChild as HTMLElement
  list.style.maxHeight = `${Math.max(room, first.offsetHeight + parseFloat(getComputedStyle(list).paddingBottom))}px`
  list.dataset.columns = ''
}
/** The page goes by under it: it reads from one picture of it for this long a way (px), and so do its droplets. */
export const SLACK = { y: 256 }
/** The one that goes furthest sets off first, so that none passes another, and the next this long after it (s). A droplet's word opens over the end of its way, from here on (0–1). */
const DROPLETS = { stagger: 0.035, opens: 0.45 }
/**
 * The droplets' way out of the button and back in. Each stands where CSS has it; on the way it is
 * drawn between the button's middle and there, small at first, a circle until near the end, when it
 * opens into its word. (One of a second column comes from the button too, sideways.) All of it is written on the engine's frame, and turns round from where it is.
 */
function useBudding(list: RefObject<HTMLElement | null>, mounted: RefObject<boolean>, open: boolean, across: number, tall: number, onGone: () => void) {
  const springs = useRef(new WeakMap<Element, Spring>())
  const gone = useRef(onGone)
  gone.current = onGone
  useLayoutEffect(() => {
    const el = list.current
    if (!el) return
    if (open) fitIn(el)
    // (Out from the start, they are there from the start.)
    if (!mounted.current && open) return el.childNodes.forEach((item) => springs.current.set(item as Element, { x: 1, v: 0 }))
    const engine = getGlassEngine()
    if (!engine || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const fade = el.animate([{ opacity: open ? 0 : 1 }, { opacity: open ? 1 : 0 }], { duration: 150, easing: 'ease-out', fill: 'forwards' })
      fade.onfinish = () => (open ? fade.cancel() : gone.current())
      return () => fade.cancel()
    }
    const items = [...el.children] as HTMLElement[]
    // (Their own widths: what is written on them from a way they have not finished is off for a moment.)
    for (const item of items) item.style.width = (item.firstElementChild as HTMLElement).style.width = ''
    const button = el.parentElement!.firstElementChild as HTMLElement
    const buds = items.map((item) => {
      const spring = springs.current.get(item) ?? { x: open ? 0 : 1, v: 0 }
      springs.current.set(item, spring)
      const glass = item.firstElementChild as HTMLElement
      const [icon, word] = ['[data-icon]', '[data-word]'].map((part) => glass.querySelector<HTMLElement>(part))
      // How far the point it grows from, its icon's middle, is from the button's middle: in one column it is over it.
      const aside = 'columns' in el.dataset ? button.offsetLeft + button.offsetWidth / 2 - el.offsetLeft - item.offsetLeft - parseFloat(getComputedStyle(item).transformOrigin) : 0
      return { item, glass, icon, word, spring, aside, wide: glass.offsetWidth, far: el.offsetHeight + across / 2 - item.offsetTop - item.offsetHeight / 2 }
    })
    // (Each keeps its room while its glass is narrower, or a column beside it would move with it.)
    for (const { item, wide } of buds) item.style.width = `${wide}px`
    const write = ({ item, glass, icon, word, spring, wide, far, aside }: (typeof buds)[number]) => {
      const x = Math.min(spring.x, 1 + BUD.overshoot)
      item.style.transform = `translate(${((1 - x) * aside).toFixed(2)}px, ${((1 - x) * far).toFixed(2)}px) scale(${lerp(BUD.seed, 1, smooth(0, BUD.grown, x)).toFixed(4)})`
      glass.style.width = `${lerp(tall, wide, smooth(DROPLETS.opens, 1, x)).toFixed(2)}px`
      if (icon) icon.style.opacity = smooth(0.3, 0.7, x).toFixed(3)
      if (word) word.style.opacity = smooth(0.6, 1, x).toFixed(3)
      glass.dispatchEvent(new Event('glass-measure'))
    }
    const land = () => {
      for (const { item, glass, icon, word } of buds) {
        item.style.transform = item.style.width = glass.style.width = ''
        for (const part of [icon, word]) if (part) part.style.opacity = ''
        glass.dispatchEvent(new Event('glass-measure'))
      }
    }
    let clock = 0
    buds.forEach(write)
    const release = engine.drive((dt) => {
      clock += dt
      let moving = false
      buds.forEach((bud, i) => {
        const waits = open && clock < (buds.length - 1 - i) * DROPLETS.stagger
        if (waits || stepSpring(bud.spring, open ? 1 : 0, open ? SPRINGS.budOut : SPRINGS.budIn, Math.min(dt, 1 / 30))) moving = true
        write(bud)
      })
      if (!moving) {
        if (open) land()
        else gone.current()
      }
      return moving
    })
    return release
  }, [list, mounted, open, across, tall])
  // (Another window, a phone turned over.)
  useEffect(() => {
    const again = () => list.current && open && fitIn(list.current)
    addEventListener('resize', again)
    return () => removeEventListener('resize', again)
  }, [list, open])
}

const Shown = createContext<{ icon: ReactNode; label: string; word: boolean; open: boolean }>({ icon: null, label: '', word: false, open: false })
/** The icon and its word. (By context, not by props: GlassButton's GlassSwap builds anew whatever is given something else.) */
function Face() {
  const { icon, label, word, open } = useContext(Shown)
  return (
    <GlassReveal keep shown={word} word={<span className="block ps-0.5 pe-1">{label}</span>}>
      {icon ? (
        <GlassSwap>{open ? <Glyph name="close" /> : icon}</GlassSwap>
      ) : (
        <span className="inline-flex motion-reduce:transition-none!" style={{ rotate: open ? '45deg' : '0deg', transition: open ? `rotate .6s ${SPRING}` : 'rotate .25s cubic-bezier(0.2,0.8,0.2,1)' }}>
          <Glyph name="plus" />
        </span>
      )}
    </GlassReveal>
  )
}

export function GlassFloatingActionButton({
  label,
  icon,
  extended = false,
  foldOnScroll = true,
  actions,
  open: ownOpen,
  defaultOpen = false,
  onOpenChange,
  size = 'md',
  position = 'bottom-end',
  className = '',
  buttonClassName = '',
  style,
  onClick,
  material,
  surface,
  tint,
  pull,
  tempo,
  disabled,
  ...rest
}: GlassFloatingActionButtonProps) {
  const s = SIZE[size]
  const id = useId()
  const root = useRef<HTMLDivElement>(null)
  const list = useRef<HTMLDivElement>(null)
  const mounted = useRef(false)
  useEffect(() => void (mounted.current = true), [])
  const dial = !!actions?.length
  const [find] = useState(() => createTypeahead())
  const [asked, setOpen] = useValue(ownOpen, defaultOpen, onOpenChange)
  const open = dial && asked && !disabled
  const down = useScrolledDown(root, extended && foldOnScroll)
  const word = extended && !down && !open
  // They stay in the page until they are back in the button.
  const [there, setThere] = useState(open)
  if (open && !there) setThere(true)
  // (Until they are back in it.)
  useEffect(() => {
    if (!there) return
    dials.push(position)
    for (const hear of hears) hear()
    return () => {
      dials.splice(dials.indexOf(position), 1)
      for (const hear of hears) hear()
    }
  }, [there, position])
  const glass = { material, surface, tint, tempo }

  // The word opens and folds by CSS, and the glass goes with it.
  const settled = useRef(word)
  useLayoutEffect(() => {
    if (settled.current === word || !root.current) return
    settled.current = word
    followGlass(root.current)
  }, [word])

  // A press anywhere else takes them back in, and does there what it does.
  useEffect(() => {
    if (!open) return
    const press = (event: PointerEvent) => {
      if (event.target instanceof Node && !root.current?.contains(event.target)) setOpen(false)
    }
    document.addEventListener('pointerdown', press, true)
    return () => document.removeEventListener('pointerdown', press, true)
  }, [open, setOpen])

  const button = () => root.current?.querySelector<HTMLElement>(':scope > button')
  const items = () => [...(list.current?.querySelectorAll<HTMLElement>('[role=menuitem]') ?? [])]
  /** Which action has the focus once they are out: opened by a key, one of them does. */
  const wanted = useRef<number>(undefined)
  useEffect(() => {
    if (open && wanted.current !== undefined) items().at(wanted.current)?.focus({ preventScroll: true })
    wanted.current = undefined
  }, [open])

  const keys = (event: KeyboardEvent) => {
    if (!dial || disabled || event.altKey || event.ctrlKey || event.metaKey) return
    const { key } = event
    const step = key === 'ArrowUp' ? 1 : key === 'ArrowDown' ? -1 : 0
    if (!open) {
      if (!step) return
      wanted.current = step > 0 ? 0 : -1
      setOpen(true)
    } else if (key === 'Escape') {
      // (What it stands in, a dialog, stays open.)
      event.stopPropagation()
      setOpen(false)
      button()?.focus()
    } else if (key === 'Tab') {
      return setOpen(false)
    } else {
      const all = items()
      const at = all.indexOf(document.activeElement as HTMLElement)
      const to = key === 'Home' ? 0 : key === 'End' ? all.length - 1 : step ? (at < 0 ? (step > 0 ? 0 : all.length - 1) : (at + step + all.length) % all.length) : -1
      if (to < 0) {
        // A letter goes to the next action that begins with it, as in every menu.
        if (isTypeaheadKey(event.nativeEvent)) all[find(key, all.map((item) => item.textContent ?? ''), at)]?.focus()
        return
      }
      all[to]?.focus()
    }
    event.preventDefault()
  }
  const select = (action: GlassFloatingAction) => {
    if (action.disabled || !open) return
    setOpen(false)
    if (list.current?.contains(document.activeElement)) button()?.focus()
    action.onSelect?.()
  }

  return (
    <div
      ref={root}
      style={style}
      data-glass-skip=""
      onKeyDown={keys}
      onBlur={(event: FocusEvent) => open && event.relatedTarget && !root.current?.contains(event.relatedTarget) && setOpen(false)}
      className={`isolate ${floats(className, position)} ${className}`}
    >
      <Shown.Provider value={{ icon, label, word, open }}>
        <GlassButton
          {...glass}
          pull={pull}
          slack={SLACK}
          size="lg"
          disabled={disabled}
          aria-label={label}
          aria-haspopup={dial ? 'menu' : undefined}
          aria-expanded={dial ? open : undefined}
          aria-controls={dial && there ? id : undefined}
          onClick={(event: MouseEvent<HTMLElement>, details) => {
            const done = onClick?.(event, details)
            if (!dial) return done
            // (A key's click lands nowhere. Safari gives a pressed button no focus, and Escape is heard from where that is.)
            if (!open && event.detail === 0) wanted.current = 0
            else event.currentTarget.focus({ preventScroll: true })
            setOpen(!open)
          }}
          className={`${s.button} ${buttonClassName}`}
          {...rest}
        >
          <Face />
        </GlassButton>
      </Shown.Provider>
      {there && actions && (
        <Dial id={id} label={label} actions={actions} open={open} size={size} position={position} list={list} mounted={mounted} glass={{ ...glass, className: buttonClassName }} onSelect={select} onGone={() => setThere(false)} />
      )}
    </div>
  )
}

type DialProps = {
  id: string
  label: string
  actions: GlassFloatingAction[]
  open: boolean
  size: 'sm' | 'md'
  position: Position
  list: RefObject<HTMLDivElement | null>
  mounted: RefObject<boolean>
  glass: GlassButtonProps
  onSelect: (action: GlassFloatingAction) => void
  onGone: () => void
}

function Dial({ id, label, actions, open, size, position, list, mounted, glass, onSelect, onGone }: DialProps) {
  const s = SIZE[size]
  useBudding(list, mounted, open, s.across, s.tall, onGone)
  // The icon is on the button's side of the word, so that the icons stand in a column over it.
  const last = position === 'bottom-end'
  const origin = position === 'bottom-center' ? 'origin-center' : last ? 'ltr:origin-[calc(100%-var(--half))_50%] rtl:origin-[var(--half)_50%]' : 'ltr:origin-[var(--half)_50%] rtl:origin-[calc(100%-var(--half))_50%]'
  return (
    // (Under the button, out of which they come. The nearest is the first.)
    <div ref={list} id={id} role="menu" aria-label={label} aria-orientation="vertical" inert={!open} className={`absolute bottom-full -z-1 flex w-max flex-col-reverse gap-3 pb-3 ${LIST[position]} ${COLUMNS[position]}`} style={{ '--half': `${s.tall / 2}px` } as object}>
      {actions.map((action) => (
        <div key={action.label} role="none" className={`flex w-max *:shrink-0 ${position === 'bottom-center' ? 'justify-center' : last ? 'justify-end' : ''} ${s.inset} ${origin}`}>
          <GlassButton
            {...glass}
            slack={SLACK}
            size={s.action}
            role="menuitem"
            tabIndex={-1}
            aria-disabled={action.disabled || undefined}
            onClick={() => onSelect(action)}
            className={`gap-0! ${s.pad} ${position === 'bottom-center' ? '' : last ? 'justify-end!' : 'justify-start!'} aria-disabled:cursor-not-allowed ${glass.className}`}
          >
            <span className={`flex min-w-0 items-center ${last ? 'flex-row-reverse' : ''}`}>
              <span data-icon="" className="flex shrink-0">
                {action.icon}
              </span>
              {/* (It lies still beside its icon, and the glass's edge uncovers it.) */}
              <span data-word="" className={`flex min-w-0 overflow-x-clip ${last ? 'justify-end' : ''}`}>
                <span className={`shrink-0 ${last ? 'ps-1.5 pe-2' : 'ps-2 pe-1.5'}`}>{action.label}</span>
              </span>
            </span>
          </GlassButton>
        </div>
      ))}
    </div>
  )
}

export default GlassFloatingActionButton

'use client'

// GlassSheet — a pane of glass pulled in from the edge of the screen, and pushed back out by hand.
// The page dims and waits behind it; the pane comes up from the bottom edge (or in from a side), a
// little past its place, then settled. It follows the finger or the pointer that drags it, resists
// past its place, and goes when it is thrown or left near its edge.
//
//   <GlassSheet>
//     <GlassSheetTrigger>Share</GlassSheetTrigger>
//     <GlassSheetContent>
//       <GlassSheetTitle>Share Board</GlassSheetTitle>
//       <GlassSheetDescription>Anyone with the link can view it.</GlassSheetDescription>
//       <GlassSheetBody>…</GlassSheetBody>
//       <GlassSheetFooter>
//         <GlassSheetClose>Cancel</GlassSheetClose>
//         <GlassSheetClose variant="solid" onClick={copy}>Copy Link</GlassSheetClose>
//       </GlassSheetFooter>
//     </GlassSheetContent>
//   </GlassSheet>
//
// `side` is the edge it comes from: `bottom` (default), `top`, `left`, `right`, or `start` and `end`,
// which follow the direction of the text. `snapPoints` gives it places to rest on the way
// (`[0.5, 1]`), and the grabber then steps between them. The pane is Dialog's: its glass, its
// corners, its title and its buttons. A question that must be answered is a GlassDialog; a sheet is
// for what is done beside the page (a filter, a cart, the details of a row).
// The trigger is a GlassButton (`asChild` puts it on your own element); without one, open it
// yourself with `open` / `onOpenChange` or a controller (`createDrawerController`).
// UI SDK owns the behaviour (the drag, the throw, the snap points, the top layer, the inert page,
// the focus trap, Escape, the outside press, ARIA); the kit's engine owns the material. Needs
// @ui-sdk/core and @ui-sdk/react. Under reduced motion it fades in where it stands. Without WebGL2
// it is a plain frosted panel. COPY VERBATIM. MIT, see LICENSE.

import { Drawer, DrawerBackdrop, DrawerClose, DrawerContent, DrawerDescription, DrawerHandle, DrawerTitle, DrawerTrigger, createDrawerController, type DrawerProps } from '@ui-sdk/react/drawer'
import { createContext, useContext, useLayoutEffect, useMemo, useRef, type ComponentProps, type CSSProperties, type ReactNode, type Ref } from 'react'

import { GlassButton, type GlassButtonProps } from './glass-button'
import { GlassCard, type GlassCardProps } from './glass-card'
import { GlassDialogClose, GlassDialogFooter, PANE_GLASS, PANE_SHADOW, paneButton, useOpener, usePaneGlass, useScrollingWords, type GlassDialogCloseProps } from './glass-dialog'
import { followGlass } from './glass-layer'
import { AsOpen, giveWay, heedless, heedlessClick, noWider, useGoesAlong, usePageBody, KEEPS_FOCUS, onlyChild } from './glass-parts'
import { GlassScrollBar, NO_BARS, useCut, useWordsStop } from './glass-scroll-bar'

export { createDrawerController }

export type GlassSheetProps = DrawerProps

export type GlassSheetTriggerProps = {
  children?: ReactNode
  /** Render the trigger on the single child element (your own button, a GlassButtonGroupItem) instead of a GlassButton. */
  asChild?: boolean
  className?: string
} & Pick<GlassButtonProps, 'material' | 'size' | 'icon' | 'iconPosition' | 'tint' | 'pull'> &
  Omit<ComponentProps<typeof DrawerTrigger>, 'children' | 'className' | 'render'>

export type GlassSheetContentProps = {
  children?: ReactNode
  className?: string
  /** The bar at the edge that says the pane can be pulled. Default: on a sheet from the top or the bottom. */
  grabber?: boolean
  /** The grabber's accessible name, where it is a button (with `snapPoints`). Write it in the page's language. Default `'Resize'`. */
  grabberLabel?: string
  /** How dark the page goes behind the sheet, 0–1 (default 0.3). `0` leaves it as it is, and so does `modal={false}`. */
  dim?: number
  /** The pane's glass: how much tint covers the page (0–1, default 0.6: white on a light page, black on a dark one). */
  tint?: number
  /** The pane's glass: how much the page is frosted, in px like CSS `blur()` (default 10.25). */
  blur?: number
} & Pick<GlassCardProps, 'optics'> &
  Omit<ComponentProps<typeof DrawerContent>, 'children' | 'className' | 'render'>

export type GlassSheetCloseProps = {
  /** As GlassDialogClose's: `quiet` (Cancel, and every other answer), `solid` (the main action), `destructive`. */
  variant?: GlassDialogCloseProps['variant']
  className?: string
} & Omit<ComponentProps<typeof DrawerClose>, 'className' | 'render'>

/**
 * How it travels: the kit's press spring (omega 16, as UI SDK's `response` 2π / 16), damped so a
 * pane as tall as the screen lands about 1% past its place: a few px, inside its own margin.
 */
const PHYSICS = { response: (2 * Math.PI) / 16, dampingRatio: 0.82 }
/**
 * The page behind stays where it is while the pane crosses it. The pane takes its picture of that
 * page this many px longer than itself, each way along its travel, and reads from it as it moves,
 * instead of picturing the page again on every frame; one that goes further takes one more.
 */
const SLACK = { vertical: { y: 256 }, horizontal: { x: 256, fixedWidth: true } }

type Side = NonNullable<DrawerProps['side']>
/**
 * The pane stands 8 px in from the edges of the screen, on every side it can. From the bottom or the
 * top it is as tall as what it holds and 32rem wide at most; from a side, as tall as the screen and
 * 24rem wide at most. (Its place and its `translate` are UI SDK's: only margins and a size here.)
 */
const PLACE = {
  vertical: 'mx-auto w-[min(32rem,calc(100%-1rem))] max-h-[calc(100dvh-var(--keyboard-inset,0px)-2rem-max(0.5rem,env(safe-area-inset-top)+env(safe-area-inset-bottom)))]',
  horizontal: 'my-2 w-[min(24rem,calc(100%-3rem))] max-h-[calc(100dvh-max(0.5rem,env(safe-area-inset-top))-max(0.5rem,env(safe-area-inset-bottom)))]',
}
/** Clear of a notch. A margin of yours stands in its place: these would be written after it. */
const CLEAR = 'mt-[max(0.5rem,env(safe-area-inset-top))] mb-[max(0.5rem,env(safe-area-inset-bottom))]'
/** A width or a height of yours keeps to the screen as ours do. */
const MOST = { vertical: 'max-w-[calc(100%-1rem)]', horizontal: 'max-w-[calc(100%-3rem)]' }
const EDGE: Record<Side, string> = {
  bottom: 'mb-[max(0.5rem,env(safe-area-inset-bottom))]',
  top: 'mt-[max(0.5rem,env(safe-area-inset-top))]',
  left: 'ml-2 mr-auto',
  right: 'mr-2 ml-auto',
  start: 'ms-2',
  end: 'me-2',
}
/** Dialog's layout, with room for the grabber on the side the pane is pulled by. (And a form of yours in it lets its GlassSheetBody scroll.) */
const PANE_LAYOUT = 'flex flex-col gap-4 rounded-[38px] px-[22px] pt-[23px] pb-3.5 wrap-break-word [&>form]:min-h-0'

/**
 * Under reduced motion it fades where it stands, on whatever step that is: UI SDK has it at the edge again
 * at once, and it is seen until it is gone. (No `!` on the opacity, or it would not fade.)
 */
const HELD = 'motion-reduce:data-[closed]:[translate:var(--glass-sheet-held,none)]! motion-reduce:data-[closed]:opacity-0'

const isVertical = (side: Side) => side === 'bottom' || side === 'top'

const Sheet = createContext<{ side: Side; steps: boolean; dimmed: boolean }>({ side: 'bottom', steps: false, dimmed: true })

export function GlassSheet({ children, side = 'bottom', snapPoints, modal = true, driver = 'pointer', container, physics, onOpenChange, ...options }: GlassSheetProps) {
  const motion = useMemo(() => ({ ...PHYSICS, ...physics }), [physics])
  // It stands in the page's `body`, not beside its trigger: UI SDK lets a mouse drag the pane by
  // whatever is not a control, and looks for a control all the way up the page, so a sheet written
  // inside a tab panel (which the keyboard can reach, as a control can) could not be pulled at all.
  const body = usePageBody()
  const steps = (snapPoints?.length ?? 1) > 1
  const dimmed = modal !== false
  const sheet = useMemo(() => ({ side, steps, dimmed }), [side, steps, dimmed])
  return (
    <Drawer side={side} snapPoints={snapPoints} modal={modal} driver={driver} container={container ?? body} physics={motion} {...useGoesAlong({ onOpenChange: heedless(onOpenChange), ...options }, createDrawerController)}>
      <Sheet.Provider value={sheet}>{children}</Sheet.Provider>
    </Drawer>
  )
}

/** The button that opens the sheet: a GlassButton, with its props. Outside the sheet, connect it with `controller`. */
export function GlassSheetTrigger({ children, asChild = false, className, material, size, icon, iconPosition, tint, pull, ...rest }: GlassSheetTriggerProps) {
  if (asChild) return <DrawerTrigger render={onlyChild(children)} {...rest} />
  return (
    <DrawerTrigger render={<GlassButton material={material} size={size} icon={icon} iconPosition={iconPosition} tint={tint} pull={pull} className={className} />} {...rest}>
      {children}
    </DrawerTrigger>
  )
}

/** In the pane while it is open (closed there is none to follow), and its shadow. */
function Moving() {
  const inner = useRef<HTMLSpanElement>(null)
  // Whatever moves the pane (UI SDK writes its `translate` as it opens, as it is dragged and as it
  // is let go of, and scrolls the box around it with `driver="scroll-snap"`) has its glass follow.
  useLayoutEffect(() => {
    const host = inner.current?.parentElement
    if (!host) return
    const follow = () => {
      // (Where it stands, for `HELD`: as it closes, UI SDK writes the edge at once.)
      const { translate } = host.style
      if (translate && host.hasAttribute('data-open') && host.style.getPropertyValue('--glass-sheet-held') !== translate) host.style.setProperty('--glass-sheet-held', translate)
      followGlass(host)
    }
    follow()
    const watch = new MutationObserver(follow)
    watch.observe(host, { attributes: true, attributeFilter: ['style'] })
    const around = host.parentElement
    around?.addEventListener('scroll', follow, { passive: true })
    return () => {
      watch.disconnect()
      around?.removeEventListener('scroll', follow)
    }
  }, [])
  return <span ref={inner} aria-hidden className={PANE_SHADOW} />
}

/**
 * The pane, at its edge of the screen, and the dim behind it. It is never a scroll box itself (the
 * glass is drawn a little past its edge): what is long goes in a GlassSheetBody.
 */
export function GlassSheetContent({ children, className = '', grabber, grabberLabel = 'Resize', dim = PANE_GLASS.dim, tint = PANE_GLASS.tint, blur = PANE_GLASS.blur, optics, onFocus, onPointerDownCapture, onPointerCancelCapture, onKeyDownCapture, onClickCapture, ...rest }: GlassSheetContentProps) {
  const pressed = useRef<[Element, number][]>([])
  const { side, steps, dimmed } = useContext(Sheet)
  const glass = usePaneGlass(optics)
  const opener = useOpener()
  const axis = isVertical(side) ? 'vertical' : 'horizontal'
  const grabs = grabber ?? axis === 'vertical'

  // A mark and not a fill: at 15% nobody would find what to pull by.
  const bar = 'block h-[5px] w-9 rounded-full bg-current/25'
  // At the edge the pane is pulled by: the inner one.
  const at = side === 'top' ? 'bottom-0' : 'top-0'
  return (
    <>
      {dimmed && dim > 0 && (
        <DrawerBackdrop
          {...KEEPS_FOCUS}
          // The glass pictures the page as it is, not its dim. (Its opacity is UI SDK's: it follows the pane.)
          data-glass-skip=""
          className="fixed inset-0 m-0 size-auto border-0 bg-black/(--glass-sheet-dim) p-0"
          style={{ '--glass-sheet-dim': `${Math.min(1, dim) * 100}%` } as CSSProperties}
        />
      )}
      <DrawerContent
        data-glass-skip=""
        finalFocus={opener.finalFocus}
        // (UI SDK brings what gets the focus into sight, for the keyboard of a phone. Under a press the button would go
        // away from the hand and the press be lost, so what has scrolled goes back. A field that is written in keeps the help.)
        onPointerDownCapture={(event) => {
          pressed.current = []
          onPointerDownCapture?.(event)
          if ((event.target as Element).closest('input:not([type=checkbox], [type=radio]), textarea, select, [contenteditable]')) return
          for (let el = event.target as Element | null; el && el !== event.currentTarget; el = el.parentElement) if (el.scrollHeight > el.clientHeight) pressed.current.push([el, el.scrollTop])
        }}
        onPointerCancelCapture={(event) => {
          pressed.current = []
          onPointerCancelCapture?.(event)
        }}
        onKeyDownCapture={(event) => {
          pressed.current = []
          onKeyDownCapture?.(event)
        }}
        onFocus={(event) => {
          for (const [el, top] of pressed.current) el.scrollTo({ top, behavior: 'instant' })
          opener.seen(event)
          onFocus?.(event)
        }}
        onClickCapture={(event) => {
          pressed.current = []
          heedlessClick(event)
          onClickCapture?.(event)
        }}
        render={
          <GlassCard
            surface="liquid"
            tint={tint}
            blur={blur}
            slack={SLACK[axis]}
            optics={glass}
            className={`group/glass [:where(&)]:relative ${HELD} ${giveWay(className, `${PLACE[axis]} ${PANE_LAYOUT}`)} ${noWider(className, MOST[axis])} ${axis === 'horizontal' && !/(^|\s)!?-?m[tby]-/.test(className) ? CLEAR : ''} ${EDGE[side]} ${grabs ? (side === 'top' ? 'pb-7' : 'pt-7') : ''} overflow-visible! text-[15px] outline-none ${className}`}
          />
        }
        {...rest}
      >
        {({ open }) => (
          <>
            {/* A deeper shadow than a card's, under it: the pane stands off the page. */}
            <Moving />
            {grabs &&
              (steps ? (
                <DrawerHandle
                  aria-label={grabberLabel}
                  className={`absolute left-1/2 ${at} grid h-6 w-16 -translate-x-1/2 cursor-grab place-items-center rounded-full outline-none focus-visible:outline-2 focus-visible:outline-solid focus-visible:-outline-offset-2 focus-visible:outline-[#3291FF] active:cursor-grabbing`}
                >
                  <span aria-hidden className={bar} />
                </DrawerHandle>
              ) : (
                <span aria-hidden className={`absolute left-1/2 ${at} grid h-6 w-16 -translate-x-1/2 place-items-center`}>
                  <span className={bar} />
                </span>
              ))}
            <AsOpen open={open || !!rest.keepMounted}>{children}</AsOpen>
          </>
        )}
      </DrawerContent>
    </>
  )
}

/** Names the sheet (an `h2`): what it is for, in a few words. */
export function GlassSheetTitle({ className = '', ...rest }: { className?: string } & Omit<ComponentProps<typeof DrawerTitle>, 'className' | 'render'>) {
  return <DrawerTitle className={`text-[17px] leading-[22px] font-semibold text-pretty ${className}`} {...rest} />
}

/** Says what the title cannot (a `p`): short, in whole sentences, and only when it adds something. With more than there is room for, it scrolls. */
export function GlassSheetDescription({ className = '', ref, ...rest }: { className?: string } & Omit<ComponentProps<typeof DrawerDescription>, 'className' | 'render'>) {
  const words = useScrollingWords(ref as Ref<HTMLElement>, true)
  return (
    <>
      <DrawerDescription ref={words.ref} tabIndex={words.tabIndex} className={`-mt-2.5 text-[15px] leading-5 text-pretty opacity-70 ${words.className} ${className}`} {...rest} />
      {words.bar}
    </>
  )
}

/** What the sheet holds. It takes the room that is left and scrolls in it; at its top, pulling on moves the sheet. */
export function GlassSheetBody({ className = '', ref, ...rest }: { className?: string } & Omit<ComponentProps<'div'>, 'className'>) {
  const words = useCut(ref as Ref<HTMLElement>)
  const tabIndex = useWordsStop(words.box, words.cut, true)
  return (
    <>
      <div ref={words.ref} tabIndex={tabIndex} className={`-mx-[22px] -my-1.5 min-h-0 flex-1 focus-visible:-outline-offset-2 overflow-y-auto overscroll-contain px-[22px] py-1.5 ${NO_BARS} ${className}`} {...rest} />
      <GlassScrollBar />
    </>
  )
}

/** The answers, at the end of the pane: Dialog's footer. Write them in the order of a row: Cancel first, the main action last. */
export function GlassSheetFooter({ className = '', ...rest }: ComponentProps<typeof GlassDialogFooter>) {
  return <GlassDialogFooter className={`shrink-0 ${className}`} {...rest} />
}

/**
 * A button that closes the sheet; `onClick` runs as it does. An `action` that returns a Promise keeps the sheet open until it settles.
 * With `type="submit"` it submits the form around it instead, and a `<form method="dialog">` closes the sheet once it is valid.
 */
export function GlassSheetClose({ variant = 'quiet', className = '', type, action, ...rest }: GlassSheetCloseProps) {
  if (type === 'submit') return <GlassDialogClose type="submit" variant={variant} className={className} {...(rest as Omit<GlassDialogCloseProps, 'type' | 'action'>)} />
  // A press lights the pane where it lands, as a choice in a menu does.
  return <DrawerClose data-glass-pick="" action={action} className={`${giveWay(className, paneButton(variant))} ${className}`} {...rest} />
}

export default GlassSheet

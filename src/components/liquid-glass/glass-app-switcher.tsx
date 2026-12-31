'use client'

// GlassAppSwitcher — the way from one app of a family to another: a button of nine dots, which opens
// into a grid of them.
//
//      ( ⠿ )             a round button of glass, in the corner of each of the apps
//   ( ▢     ▢     ▢ )
//   (Mail  Docs  Pay)    their icons and names; the one that is open is marked
//   ( ▢     ▢     ▢ )
//
//   <GlassAppSwitcher
//     value="mail"
//     apps={[
//       { value: 'mail', label: 'Mail', icon: <MailIcon />, color: '#0a6cff', href: 'https://mail.example.com' },
//       { value: 'docs', label: 'Docs', icon: <img src="/docs.png" alt="" />, href: 'https://docs.example.com' },
//     ]}
//   />
//
// An app with an `href` is a link, and one without calls `onValueChange` alone. What you put inside
// stands under the grid (a link to all of them). In a bar that is glass already, `variant="plain"` leaves
// the button's own glass away.
//
// It is GlassPopover (the glass, its motion, Escape, the focus) around a list of links: one tab stop,
// and the arrow keys go in all four directions. Needs @ui-sdk/core and @ui-sdk/react.
// Without WebGL2 it is a plain frosted pane. COPY VERBATIM. MIT, see LICENSE.

import { PopoverTrigger, createPopoverController } from '@ui-sdk/react/popover'
import { useContext, useEffect, useRef, useState, type ButtonHTMLAttributes, type ComponentProps, type KeyboardEvent, type MouseEvent, type PointerEvent, type ReactNode, type Ref, type RefObject } from 'react'

import { FRAMED, LINE, QUIET, softButton, useHeld, useValue } from './glass-parts'
import { GlassPopover, GlassPopoverContent, GlassPopoverTrigger, type GlassPopoverContentProps, type GlassPopoverProps } from './glass-popover'
import { GlassPopupAnchor, GlassPopupContext } from './glass-popup'
import { useRoving } from './glass-roving'

export type GlassApp = {
  /** Its own among them. */
  value: string
  /** Its name, under the icon. */
  label: string
  /** Its sign on a tile, or an `<img alt="">` that fills the tile. Without one: the first letter of its name. */
  icon?: ReactNode
  /** Any CSS colour for the tile. The icon on it is white. */
  color?: string
  /** Where it is: the app is a link then. */
  href?: string
  /** Where the link opens, as an `<a>`'s: `_blank` for a tab of its own. */
  target?: string
  disabled?: boolean
}

export type GlassAppSwitcherProps = {
  /** The apps, in order. */
  apps: readonly GlassApp[]
  /** The app that is open. Yours to keep, with `onValueChange`. */
  value?: string | null
  /** The app that is open at first. */
  defaultValue?: string | null
  /** Runs with the app that was chosen, unless it is the one that is open. */
  onValueChange?: (value: string) => void
  /** How many stand side by side, where the window has room for them. Default 3. */
  columns?: number
  /** What stands under the grid: a GlassSoftButton with a link to all of the apps. (A line of text needs `px-2`, to be clear of the round corner.) */
  children?: ReactNode
  /** Said in place of the grid while there are no apps. Default `No apps`. */
  empty?: ReactNode
  /** The button and its pane for a screen reader. Default `Apps`. */
  label?: string
  /** The button: 32, 40 or 48 px. Default `md`. */
  size?: 'sm' | 'md' | 'lg'
  /** `plain`: no glass of its own, for a bar or a panel that is glass already (GlassNavbar). Default `glass`. */
  variant?: 'glass' | 'plain'
  /** An icon of yours in place of the nine dots. */
  icon?: ReactNode
  /** Which edge of the button the pane is in line with. Default `start`. */
  align?: GlassPopoverContentProps['align']
  /** On the button. */
  className?: string
  ref?: Ref<HTMLButtonElement>
} & Pick<GlassPopoverProps, 'open' | 'defaultOpen' | 'onOpenChange' | 'tempo' | 'surface'> &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'className' | 'value' | 'defaultValue'>

const SIZES = {
  sm: { button: 'size-8', soft: 'md', icon: '[&_svg]:size-4!' },
  md: { button: 'size-10', soft: 'lg', icon: '[&_svg]:size-5!' },
  lg: { button: 'size-12', soft: 'xl', icon: '[&_svg]:size-6!' },
} as const

const DOTS = [6, 12, 18].flatMap((y) => [6, 12, 18].map((x) => `M${x} ${y}h.01`)).join('')
/** How wide one app is (px). */
const CELL = 84
/** The same where a name has a word of more than ten letters (`Presentations`), or it would be torn. */
const wide = (apps: readonly GlassApp[]) => (apps.some((app) => app.label.split(/[\s-]+/).some((word) => [...word].length > 10)) ? 104 : CELL)

export function GlassAppSwitcher({
  apps,
  value: given,
  defaultValue = null,
  onValueChange,
  columns = 3,
  children,
  empty = 'No apps',
  label = 'Apps',
  size = 'md',
  variant = 'glass',
  icon,
  align = 'start',
  className = '',
  ref,
  open: isOpen,
  defaultOpen = false,
  onOpenChange,
  tempo,
  surface,
  ...rest
}: GlassAppSwitcherProps) {
  const [value, choose, now] = useHeld<string | null>(given, defaultValue, (next) => next !== null && onValueChange?.(next))
  const [open, setOpen] = useValue(isOpen, defaultOpen)
  const [controller] = useState(() => createPopoverController<string>())
  const list = useRef<HTMLUListElement>(null)
  /** The address it began at. */
  const begun = useRef('')
  useEffect(() => void (begun.current = location.href), [])
  // (No wider than what is in it, and never nothing.)
  const across = Math.max(1, Math.min(Math.floor(columns) || 1, apps.length || 3))
  const onSelect = (app: GlassApp, event: MouseEvent) => {
    // A link that is opened beside this page changes nothing here.
    if (app.href && (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)) return
    controller.close()
    // (Its address would load the page again.)
    if (app.target !== '_blank' && app.value === now.current && (given !== undefined ? app.value === given : app.value === defaultValue && [begun.current, (event.currentTarget as HTMLAnchorElement).href].includes(location.href))) event.preventDefault()
    if (app.target !== '_blank' && app.value !== now.current) choose(app.value)
  }
  return (
    <GlassPopover
      tempo={tempo}
      surface={surface}
      controller={controller}
      open={open}
      onOpenChange={(next, details) => {
        onOpenChange?.(next, details)
        if (!details.canceled) setOpen(next)
      }}
    >
      <Opener plain={variant === 'plain'} size={size} aria-label={label} {...rest} ref={ref} className={`${SIZES[size].icon} ${className}`}>
        {icon ?? (
          <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3.4} strokeLinecap="round">
            <path d={DOTS} />
          </svg>
        )}
      </Opener>
      {/* (Opened, the focus is on the app that is open, and else on the first.) */}
      <GlassPopoverContent over="edge" align={align} aria-label={label} initialFocus={() => list.current?.querySelector<HTMLElement>('[aria-current]') ?? list.current?.querySelector<HTMLElement>('[data-glass-app]:not([aria-disabled])')} className="p-2.5" style={{ width: `calc(${across * wide(apps) + 2}px + ${(across - 1) * 0.25 + 1.25}rem)` }}>
        {apps.length ? <Grid list={list} apps={apps} value={value} onSelect={onSelect} /> : <p className={`px-2 py-4 text-center text-sm ${QUIET}`}>{empty}</p>}
        {children != null && (
          <div className="flex flex-col gap-2.5" onClick={(event) => !(event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) && (event.target as Element).closest('a[href]') && controller.close()}>
            <div role="separator" className={`mx-1 h-px ${LINE}`} />
            {children}
          </div>
        )}
      </GlassPopoverContent>
    </GlassPopover>
  )
}

/** Glass that becomes the pane, or in glass GlassSoftButton's look, out of which the pane swells. */
function Opener({ plain, size, className, children, ...rest }: { plain: boolean; size: 'sm' | 'md' | 'lg'; children: ReactNode } & Omit<ComponentProps<typeof GlassPopoverTrigger>, 'children'>) {
  const popup = useContext(GlassPopupContext)
  const s = SIZES[size]
  if (!plain)
    return (
      <GlassPopoverTrigger className={`${s.button} px-0! ${className}`} {...rest}>
        {children}
      </GlassPopoverTrigger>
    )
  return (
    <PopoverTrigger data-glass-host="" data-glass-pick="" className={`${softButton(s.soft, 'quiet', true)} ${className}`} {...rest}>
      {popup && <GlassPopupAnchor popup={popup} bare />}
      {children}
    </PopoverTrigger>
  )
}

/** The apps: a list of links with one tab stop. Left and right go along it and round (`useRoving`), up and down to the one over it or under it. */
function Grid({ list, apps, value, onSelect }: { list: RefObject<HTMLUListElement | null>; apps: readonly GlassApp[]; value: string | null; onSelect: (app: GlassApp, event: MouseEvent) => void }) {
  useRoving(list, '[data-glass-app]')
  // Longer than the window has room for, it opens at the app that is open. (Once the pane has its height, and only then scrolls.)
  useEffect(() => {
    const [box, app] = [list.current?.closest<HTMLElement>('[data-glass-list]'), list.current?.querySelector<HTMLElement>('[aria-current]')]
    if (!box || !app) return
    const once = new ResizeObserver(() => {
      once.disconnect()
      const [all, one] = [box.getBoundingClientRect(), app.getBoundingClientRect()]
      if (one.bottom > all.bottom || one.top < all.top) box.scrollTop += one.top + one.height / 2 - all.top - all.height / 2
    })
    once.observe(box)
    return () => once.disconnect()
  }, [list])
  const onKeyDown = (event: KeyboardEvent) => {
    if ((event.key !== 'ArrowUp' && event.key !== 'ArrowDown') || event.metaKey || event.ctrlKey || event.altKey) return
    const from = event.target as HTMLElement
    const all = [...list.current!.querySelectorAll<HTMLElement>('[data-glass-app]')]
    if (!all.includes(from)) return
    // (Always: the pane does not scroll under the focus.)
    event.preventDefault()
    const cell = (el: HTMLElement) => el.parentElement!
    const here = cell(from)
    const down = event.key === 'ArrowDown'
    const beyond = all.filter((el) => (down ? cell(el).offsetTop > here.offsetTop : cell(el).offsetTop < here.offsetTop))
    if (!beyond.length) return
    const row = down ? Math.min(...beyond.map((el) => cell(el).offsetTop)) : Math.max(...beyond.map((el) => cell(el).offsetTop))
    const far = (el: HTMLElement) => Math.abs(cell(el).offsetLeft - here.offsetLeft)
    beyond.filter((el) => cell(el).offsetTop === row).reduce((a, b) => (far(b) < far(a) ? b : a)).focus()
  }
  return (
    // (Safari takes a list without marks for no list, unless it says so.)
    <ul ref={list} role="list" onKeyDown={onKeyDown} className="grid gap-1" style={{ gridTemplateColumns: `repeat(auto-fill, minmax(${wide(apps)}px, 1fr))` }}>
      {apps.map((app) => {
        const current = app.value === value
        const props = {
          'data-glass-app': '',
          'data-glass-item': app.disabled ? undefined : '',
          'aria-current': current ? ('true' as const) : undefined,
          'aria-disabled': app.disabled || undefined,
          // (A name that was cut after two lines is whole under the pointer.)
          onPointerEnter: ({ currentTarget: cell }: PointerEvent<HTMLElement>) => {
            const name = cell.lastElementChild!
            if (name.scrollHeight > name.clientHeight + 1) cell.title = app.label
            else cell.removeAttribute('title')
          },
          onClick: (event: MouseEvent) => (app.disabled ? event.preventDefault() : onSelect(app, event)),
          className: `group/app flex size-full flex-col items-center gap-1.5 rounded-2xl px-1 pt-2.5 pb-2 text-center text-[13px] leading-4 text-inherit no-underline outline-none select-none [-webkit-touch-callout:none] focus-visible:outline-2 focus-visible:outline-solid focus-visible:-outline-offset-2 focus-visible:outline-[#3291FF] ${current ? `bg-current/10 font-semibold ${FRAMED}` : 'font-medium'} ${app.disabled ? 'cursor-not-allowed opacity-40' : 'cursor-pointer hover:bg-current/10'}`,
          children: (
            <>
              <span aria-hidden style={{ backgroundColor: app.color }} className={`grid size-12 place-items-center overflow-clip rounded-[14px] text-xl leading-none font-semibold [&>img]:size-full [&>img]:object-cover [&_svg]:size-6 ${app.color ? 'text-white forced-color-adjust-none' : 'bg-current/10 has-[>img]:bg-transparent'}`}>
                {app.icon ?? [...app.label.trim()][0]}
              </span>
              <span dir="auto" className="line-clamp-2 w-full wrap-anywhere hyphens-auto">
                {app.label}
              </span>
            </>
          ),
        }
        return (
          <li key={app.value} className="min-w-0">
            {app.href && !app.disabled ? (
              <a href={app.href} target={app.target} rel={app.target === '_blank' ? 'noreferrer' : undefined} draggable={false} {...props} />
            ) : app.href ? (
              // (A link that is off has no address, and is still named one.)
              <a role="link" {...props} />
            ) : (
              // kit-ok: a cell of the grid with an icon over its name, as Emoji Picker's, not a button's look.
              <button type="button" {...props} />
            )}
          </li>
        )
      })}
    </ul>
  )
}

export default GlassAppSwitcher

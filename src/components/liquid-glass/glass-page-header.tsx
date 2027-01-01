'use client'

// GlassPageHeader — the top of a page: the way back, its name in large letters, and what can be done with it.
//
//   (‹ Trips)                    (Share) (Book)     at the top of the page
//   Svaneti
//   Six days on foot, from Mestia to Ushguli.
//
//   ( (‹ Trips)      Svaneti     (Share) (Book) )   scrolled: the name goes into a bar of glass, 56 px,
//                                                   that the page goes by under
//
//   <main>
//     <GlassPageHeader
//       title="Svaneti"
//       description="Six days on foot, from Mestia to Ushguli."
//       back={<GlassPageHeaderBack href="/trips">Trips</GlassPageHeaderBack>}
//       actions={<GlassSoftButton size="lg" variant="solid">Book</GlassSoftButton>}
//     />
//     …
//   </main>
//
// Put it first in the box that holds the page: it stays at the top of the window for as long as that
// box is there. Back and the actions are the same ones all the time, so nothing that is open or has
// the focus is lost as the bar comes. They are GlassSoftButtons, for glass never lies on glass.
// `top-20` leaves room for a Navbar over it. `sticky={false}` lets all of it go with the page.
// The site's own bar, with its links, is GlassNavbar.
// The kit's own: no part of UI SDK, and React alone. Under reduced motion the bar and the name in it
// only fade. Without WebGL2 the bar is a plain frosted one. COPY VERBATIM. MIT, see LICENSE.

import { cloneElement, useCallback, useEffect, useLayoutEffect, useRef, useState, type AnchorHTMLAttributes, type ComponentProps, type ReactElement, type ReactNode } from 'react'

import { GlassCard, type GlassCardProps } from './glass-card'
import { EASE, Glyph, INK, QUIET, fills, giveWay, goesWith, onlyChild, softButton, STAYS, useStays } from './glass-parts'
import { GlassHeading, type GlassHeadingProps } from './glass-typography'

export type GlassPageHeaderProps = {
  /** The page's name. It is the page's heading, and stands in the bar too once the page is scrolled. */
  title: ReactNode
  /** A line or two under it. */
  description?: ReactNode
  /** The way back: a GlassPageHeaderBack. */
  back?: ReactNode
  /** What can be done with the page: GlassSoftButtons of `size="lg"`. */
  actions?: ReactNode
  /** Anything more under the words, that goes with the page: chips, tabs. */
  children?: ReactNode
  /** What the name is on the page: `h1` to `h6`. Default 1. */
  level?: GlassHeadingProps['level']
  /** The bar comes, and stays at the top of the window, as the page is scrolled. Default true. */
  sticky?: boolean
  /** On the whole of it: its room, its layer (`z-*`), how far from the top the bar stays (`top-20` under a Navbar). */
  className?: string
} & Pick<GlassCardProps, 'surface'> &
  Omit<ComponentProps<'header'>, 'children' | 'className' | 'title'>

export type GlassPageHeaderBackProps = {
  /** Where it goes: the name of the page before. In little room only the chevron is seen. */
  children?: ReactNode
  /** Put it on the single child element (a router's link, a button) instead of an `<a>`. Default false. */
  asChild?: boolean
  className?: string
} & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'children' | 'className'>

/** It pictures this much more of the page above and below itself, and reads from that as the page goes by. */
const SLACK = { y: 128, fixedWidth: true }
/** Navbar's edge and shadow, until the glass draws one and where it never does. */
const PILL = 'size-full rounded-full shadow-[0_0_0_0.5px_rgb(0_0_0/0.12),0_8px_24px_rgb(0_0_0/0.08)] dark:shadow-none [--glass-card-blur:16px]!'
/** How long the bar takes to go (ms). */
const OUT = 150

/**
 * Whether the page has been scrolled so far that its name goes by under the bar. All of the header is
 * `sticky`, and so far over the top of the window that only its last 56 px are left: the bar, `sticky`
 * in it, has gone down there by then. (So there is one box, and not a bar and a title that the page
 * has to keep together. How tall the header is only a script knows: without one it goes with the page.)
 * What is under the name has stopped behind the bar by then, and is out of sight (`data-gone`), or it
 * would show at the bar's round ends.
 */
function usePassed(root: { current: HTMLElement | null }, bar: { current: HTMLElement | null }, name: { current: HTMLElement | null }, on: boolean) {
  const [passed, setPassed] = useState(false)
  useLayoutEffect(() => {
    const el = root.current
    const pill = bar.current
    if (!on || !el || !pill) return
    const look = () => {
      const words = name.current?.getBoundingClientRect()
      if (!words?.width) return
      // (With nothing in it the bar lies over the name from the start: there the name has gone by at its top.)
      const { top, bottom } = pill.getBoundingClientRect()
      const end = parseFloat(getComputedStyle(pill).marginBottom) < 0 ? top : bottom
      setPassed(words.top + words.height / 2 < end)
      for (let part = name.current!.nextElementSibling; part; part = part.nextElementSibling) part.toggleAttribute('data-gone', part.getBoundingClientRect().bottom <= end + 1)
    }
    const place = () => {
      const { paddingBottom, borderBottomWidth } = getComputedStyle(el)
      const { top, marginBottom } = getComputedStyle(pill)
      const below = el.offsetHeight - parseFloat(paddingBottom) - parseFloat(borderBottomWidth) - pill.offsetHeight - parseFloat(marginBottom)
      el.style.setProperty('--glass-page-header', `${(parseFloat(top) || 0) - below}px`)
      look()
    }
    place()
    const hear = (event: Event) => {
      const box = event.target instanceof Element ? event.target : document.scrollingElement
      if (box?.contains(el) && !goesWith(el, box)) look()
    }
    const sizes = new ResizeObserver(place)
    sizes.observe(el)
    sizes.observe(pill)
    window.addEventListener('scroll', hear, { capture: true, passive: true })
    window.addEventListener('resize', place)
    return () => {
      sizes.disconnect()
      window.removeEventListener('scroll', hear, { capture: true })
      window.removeEventListener('resize', place)
      setPassed(false)
      for (const part of el.querySelectorAll('[data-gone]')) part.removeAttribute('data-gone')
    }
  }, [root, bar, name, on])
  return passed
}

/** The bar's glass, behind what is in it, and there only while it is seen. What is in the bar goes by its tone, as if it lay in it. */
function Pane({ shown, surface, tells }: { shown: boolean; surface: GlassPageHeaderProps['surface']; tells: { current: HTMLElement | null } }) {
  const [there, setThere] = useState(shown)
  if (shown && !there) setThere(true)
  useEffect(() => {
    if (shown || !there) return
    const timer = setTimeout(() => setThere(false), OUT)
    return () => clearTimeout(timer)
  }, [shown, there])
  const box = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const host = box.current?.firstElementChild as HTMLElement | null
    const words = tells.current
    if (!host || !words) return
    const tell = () => {
      const tone = host.dataset.glassTone
      if (tone) words.dataset.glassTone = tone
      else delete words.dataset.glassTone
    }
    tell()
    const tones = new MutationObserver(tell)
    tones.observe(host, { attributeFilter: ['data-glass-tone'] })
    return () => {
      tones.disconnect()
      delete words.dataset.glassTone
    }
  }, [there, tells])
  if (!there) return null
  return (
    <div ref={box} aria-hidden className={`absolute inset-0 transition-opacity duration-150 starting:opacity-0 print:hidden ${shown ? '' : 'opacity-0'}`}>
      <GlassCard surface={surface} tintAmount={1} slack={SLACK} className={PILL} />
    </div>
  )
}

export function GlassPageHeader({ title, description, back, actions, children, level = 1, sticky = true, surface, className = '', style, ref, ...rest }: GlassPageHeaderProps) {
  const root = useRef<HTMLElement | null>(null)
  const bar = useRef<HTMLDivElement>(null)
  const inside = useRef<HTMLDivElement>(null)
  const name = useRef<HTMLDivElement>(null)
  const small = usePassed(root, bar, name, sticky)
  useStays(root)
  // (The same function from render to render, or a `ref` of yours would be called on each of them.)
  const hold = useCallback(
    (el: HTMLElement | null) => {
      root.current = el
      if (typeof ref === 'function') return ref(el)
      if (ref) ref.current = el
    },
    [ref],
  )
  // What has gone behind the bar and gets the focus (a chip, by Tab): the page goes back to it. (Of itself no browser does: what is `sticky` counts as seen.)
  const goBack = ({ target }: { target: Element }) => {
    const el = root.current
    if (!el || (!target.closest('[data-gone]') && !(small && name.current?.contains(target)))) return
    el.style.position = 'relative'
    target.scrollIntoView({ block: 'center' })
    el.style.position = ''
  }
  // Your `top-*` says where the bar stays; where the header does follows from that.
  const all = className.split(/\s+/)
  const isTop = (one: string) => /^(.*:)?!?-?top-/.test(one)
  const top = all.filter(isTop).join(' ')
  const own = sticky ? all.filter((one) => !isTop(one)).join(' ') : className
  // With nothing in it the bar takes no room of the page.
  const empty = !back && !actions
  // Nor is there one where nothing stays: what can be done stands beside the name then.
  const beside = !sticky && !back
  return (
    <header
      ref={hold}
      // No glass pictures it: its bar stands over the page, with its own glass.
      data-glass-skip=""
      data-small={small ? '' : undefined}
      className={`not-prose [:where(&)]:text-start group/page-header @container/page-header ${fills(own)} ${INK} print:static! ${sticky ? `pointer-events-none sticky *:pointer-events-auto ${/(^|\s)!?z-/.test(own) ? '' : 'z-30'}` : '[:where(&)]:relative'} ${giveWay(own, 'pb-6')} ${own}`}
      style={{ ...style, ...(sticky && { top: 'var(--glass-page-header, -100vh)' }) }}
      {...rest}
    >
      {/* (Empty it is in nobody's way.) */}
      <div ref={bar} className={`z-10 h-14 print:static! ${sticky ? `sticky ${top || 'top-[max(0.5rem,env(safe-area-inset-top))]'}` : 'relative'} ${empty ? `pointer-events-none! -mb-14` : ''} ${beside ? 'hidden' : ''}`}>
        {sticky && <Pane shown={small} surface={surface} tells={inside} />}
        <div ref={inside} className={`relative flex h-full items-center gap-3 ${INK} ${STAYS}`}>
          <div className={`flex min-w-0 items-center transition-[translate] ${EASE} group-data-small/page-header:translate-x-2 rtl:group-data-small/page-header:-translate-x-2`}>{back}</div>
          {/* (The name is said once: this one is for the eye.) */}
          <div inert className={`print:invisible @container/name min-w-0 flex-1 truncate px-2 text-center text-[15px] leading-6 font-semibold opacity-0 transition-[opacity,translate] ${EASE} motion-safe:translate-y-1 motion-reduce:[transition:opacity_.15s_ease-out]! group-data-small/page-header:translate-y-0 group-data-small/page-header:opacity-100`}>
            {/* (With room for a letter or two it says nothing.) */}
            {sticky && <span className="@max-[3rem]/name:hidden">{title}</span>}
          </div>
          <div className={`flex shrink-0 items-center gap-1 transition-[translate] ${EASE} group-data-small/page-header:-translate-x-2 rtl:group-data-small/page-header:translate-x-2`}>{!beside && actions}</div>
        </div>
      </div>
      <div onFocus={goBack} className={empty || beside ? '' : 'pt-2'}>
        <div ref={name} className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 transition-opacity duration-150 group-data-small/page-header:opacity-0 print:opacity-100!">
          <GlassHeading level={level} size="xl" className="min-w-0">
            {title}
          </GlassHeading>
          {beside && actions && <div className="flex items-center gap-1">{actions}</div>}
        </div>
        {description && <div className={`transition-opacity duration-150 data-gone:opacity-0 print:opacity-100! mt-1 max-w-[65ch] text-[15px] leading-6 text-pretty wrap-anywhere ${QUIET}`}>{description}</div>}
        {children && <div className="mt-4 transition-opacity duration-150 data-gone:opacity-0 print:opacity-100!">{children}</div>}
      </div>
    </header>
  )
}

/** The way back: a chevron, and the name of the page it goes to. */
export function GlassPageHeaderBack({ children, asChild = false, className = '', ...rest }: GlassPageHeaderBackProps) {
  const child = asChild ? onlyChild<{ className?: string; children?: ReactNode }>(children) : null
  const look = `${giveWay(className, softButton('lg', 'quiet'))} ps-3.5! pe-4! @max-[30rem]/page-header:w-10 @max-[30rem]/page-header:gap-0 @max-[30rem]/page-header:px-0! ${className}`
  const inside = (words: ReactNode) => (
    <>
      <Glyph name="chevron-left" />
      <span className="max-w-48 truncate @max-[30rem]/page-header:sr-only">{words}</span>
    </>
  )
  if (child) return cloneElement(child as ReactElement<Record<string, unknown>>, { ...rest, 'data-glass-pick': '', className: `${look} ${child.props.className ?? ''}` }, inside(child.props.children))
  return (
    <a data-glass-pick="" className={look} {...rest}>
      {inside(children)}
    </a>
  )
}

export default GlassPageHeader

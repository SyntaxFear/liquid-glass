'use client'

// GlassFooter — the end of a page: whose site it is, where else one can go, and the small print.
//
//   ◆ Wayfare          Trips        Places      Company        with room: the groups side by side
//   Slow travel,       Svaneti      Tbilisi     About
//   since 2014.        Lofoten      Bergen      Jobs
//   ──────────────────────────────────────────────────
//   © 2026 Wayfare   Terms   Privacy        English ⌄
//
//   ◆ Wayfare                                                  without: each group is a row, and
//   Trips            ⌄                                         a press unfolds its links
//   Places           ⌄
//
//   <GlassFooter>
//     <GlassFooterBrand href="/" description="Slow travel, since 2014."><Logo /> Wayfare</GlassFooterBrand>
//     <GlassFooterLinks>
//       <GlassFooterGroup title="Company">
//         <GlassFooterLink href="/about">About</GlassFooterLink>
//         <GlassFooterLink asChild><Link to="/jobs">Jobs</Link></GlassFooterLink>
//       </GlassFooterGroup>
//     </GlassFooterLinks>
//     <GlassFooterEnd>
//       © 2026 Wayfare
//       <GlassFooterLink href="/terms">Terms</GlassFooterLink>
//       <GlassFooterActions>…</GlassFooterActions>
//     </GlassFooterEnd>
//   </GlassFooter>
//
// Every part is yours to leave out: GlassFooterEnd alone is a footer of one line. Put it last in the
// page, beside `<main>` and not in it, or a screen reader does not know it for the page's footer.
// It is read, so it is plain and lies on the page; `variant="glass"` is one GlassPanel for all of it,
// for a page with a picture down to its end. The groups fold by the room the footer has, not by the
// window, and a page whose script has not run shows them open.
// The groups are GlassCollapsibles, UI SDK's: needs @ui-sdk/core and @ui-sdk/react. Under reduced
// motion they are open at once. Without WebGL2 the panel is a plain frosted one.
// COPY VERBATIM. MIT, see LICENSE.

import { Children, cloneElement, createContext, useContext, useId, type AnchorHTMLAttributes, type ComponentProps, type HTMLAttributes, type ReactElement, type ReactNode, type Ref } from 'react'

import { GlassCollapsible, GlassCollapsibleContent, GlassCollapsibleTrigger, type GlassCollapsibleProps } from './glass-collapsible'
import { joined } from './glass-layer'
import { GlassPanel } from './glass-panel'
import { EDGE, FOCUS, INK, QUIET, fills, giveWay, onlyChild, useWritten } from './glass-parts'
import { GlassSeparator } from './glass-separator'

export type GlassFooterProps = {
  /** A GlassFooterBrand, GlassFooterLinks and a GlassFooterEnd, any of them. */
  children?: ReactNode
  /** `plain`: on the page, under a hairline. `glass`: on one GlassPanel, for over a picture. Default `plain`. */
  variant?: 'plain' | 'glass'
  /** On the whole of it: its room at the edges (`p-*`), its place (`mt-auto`), its corners. */
  className?: string
} & Omit<ComponentProps<'footer'>, 'children' | 'className'>

export type GlassFooterBrandProps = {
  /** The site's mark and its name. */
  children?: ReactNode
  /** A line or two under the name. */
  description?: ReactNode
  /** Put it on the single child element (a router's link) instead of an `<a>`. Default false. */
  asChild?: boolean
  /** On the link. */
  className?: string
} & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'children' | 'className'>

export type GlassFooterLinksProps = {
  /** A GlassFooterGroup each. */
  children?: ReactNode
  /** What a screen reader calls them all. Default `Footer`. */
  'aria-label'?: string
  className?: string
} & Omit<HTMLAttributes<HTMLElement>, 'children' | 'className'>

export type GlassFooterGroupProps = {
  /** What the links have in common, in a word. */
  title: ReactNode
  /** A GlassFooterLink each. */
  children?: ReactNode
  /** Whether it is unfolded where the groups fold, when that is yours to keep. */
  open?: boolean
  /** Whether it is unfolded there at first. Default false. */
  defaultOpen?: boolean
  /** Runs when it is unfolded or folded there. */
  onOpenChange?: GlassCollapsibleProps['onOpenChange']
  className?: string
} & Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'className' | 'title'>

export type GlassFooterLinkProps = {
  children?: ReactNode
  /** It is the page one is on. Default false. */
  current?: boolean
  /** Put it on the single child element (a router's link) instead of an `<a>`. Default false. */
  asChild?: boolean
  className?: string
} & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'children' | 'className'>

export type GlassFooterEndProps = {
  /** The small print, and GlassFooterLinks and GlassFooterActions beside it. */
  children?: ReactNode
  className?: string
} & Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'className'>

export type GlassFooterActionsProps = { children?: ReactNode; className?: string } & Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'className'>

/**
 * From 42rem of room on the groups are open, whatever UI SDK has folded, and their rows are headings.
 * So they are without a script, which nobody could unfold them with.
 */
const UNFOLDED =
  '@2xl/footer:[&_[data-slot=collapsible-panel]]:block! @2xl/footer:[&_[data-slot=collapsible-panel]]:h-auto! @2xl/footer:[&_[data-slot=collapsible-panel]]:overflow-visible! @2xl/footer:[&_[data-slot=collapsible-panel]]:opacity-100! @2xl/footer:[&_[data-slot=collapsible-panel]]:[content-visibility:visible]! noscript:[&_[data-slot=collapsible-panel]]:block! noscript:[&_[data-slot=collapsible-panel]]:h-auto! noscript:[&_[data-slot=collapsible-panel]]:[content-visibility:visible]!'
/** Where the groups lie side by side, and what is there only where they fold. */
const HEADING = 'hidden @2xl/footer:block noscript:block'
const ROW = '-mx-3.5 w-[calc(100%+1.75rem)]! @2xl/footer:hidden! noscript:hidden!'

/** The id of the group's title, for a link in a group; null for one that stands by itself. */
const InGroup = createContext<string | null>(null)

/** The look on your own element, or on an `<a>`. */
function put(asChild: boolean, children: ReactNode, props: AnchorHTMLAttributes<HTMLAnchorElement>, inside: (words: ReactNode) => ReactNode = (words) => words) {
  const child = asChild ? onlyChild<{ className?: string; children?: ReactNode }>(children) : null
  if (!child) return <a {...props}>{inside(children)}</a>
  return cloneElement(child as ReactElement<Record<string, unknown>>, { ...props, className: `${props.className} ${child.props.className ?? ''}` }, inside(child.props.children))
}

export function GlassFooter({ children, variant = 'plain', className = '', ref, ...rest }: GlassFooterProps) {
  const inside = <div className="mx-auto flex max-w-5xl flex-col gap-x-12 gap-y-8 @2xl/footer:flex-row @2xl/footer:flex-wrap @2xl/footer:gap-y-10">{children}</div>
  const all = `not-prose @container/footer ${fills(className)} [:where(&)]:text-start`
  if (variant === 'plain')
    return (
      // (A row of a folded group is a little wider than its words. With little room of yours at the edges it ends there, and not past the page.)
      <footer ref={ref} className={`${all} overflow-x-clip border-t ${EDGE} ${INK} ${giveWay(className, 'px-6 pt-10 pb-[max(2rem,env(safe-area-inset-bottom))]')} ${className}`} {...rest}>
        {inside}
      </footer>
    )
  const { 'aria-label': label, 'aria-labelledby': by, ...own } = rest
  return (
    // (The panel is the box, and what makes it a footer is around it: a panel is a plain `<div>`.)
    <footer aria-label={label} aria-labelledby={by} className="contents">
      <GlassPanel ref={ref as Ref<HTMLDivElement>} className={`${all} ${giveWay(className, 'px-6 pt-8 pb-6')} ${className}`} {...own}>
        {inside}
      </GlassPanel>
    </footer>
  )
}

/** Whose site it is: a link to its first page, and a line or two under it. */
export function GlassFooterBrand({ children, description, asChild = false, className = '', ...rest }: GlassFooterBrandProps) {
  return (
    <div className="min-w-0 @2xl/footer:w-52 @2xl/footer:shrink-0">
      {put(
        asChild,
        children,
        {
          ...(asChild ? undefined : { href: '/' }),
          ...rest,
          className: `-mx-3 [:where(&)]:inline-flex h-10 max-w-[calc(100%+1.5rem)] items-center gap-2 rounded-full px-3 text-[15px] font-semibold whitespace-nowrap @2xl/footer:-mt-2.5 [&_svg]:size-5 [&_svg]:shrink-0 ${FOCUS} ${className}`,
        },
        (words) => Children.map(joined(words), (word) => (typeof word === 'string' && word.trim() ? <span className="truncate">{word}</span> : word)),
      )}
      {description && <div className={`max-w-80 text-sm leading-5 text-pretty wrap-anywhere ${QUIET}`}>{description}</div>}
    </div>
  )
}

/** The groups: side by side as many as there is room for, or a row each. */
export function GlassFooterLinks({ children, 'aria-label': label = 'Footer', className = '', ...rest }: GlassFooterLinksProps) {
  return (
    <nav aria-label={label} className={`grid min-w-0 flex-1 gap-x-8 @2xl/footer:min-w-[min(100%,21rem)] @2xl/footer:grid-cols-[repeat(auto-fit,minmax(7rem,1fr))] @2xl/footer:gap-y-8 noscript:gap-y-6 ${className}`} {...rest}>
      {children}
    </nav>
  )
}

/** Links that belong together. */
export function GlassFooterGroup({ title, children, open, defaultOpen, onOpenChange, className = '', ...rest }: GlassFooterGroupProps) {
  const id = useId()
  // (A server writes a bare `hidden`, whose `display: none !important` no rule of ours can beat: until a script runs a class folds it.)
  const written = useWritten()
  return (
    <div className={`min-w-0 ${UNFOLDED} ${written ? '[&_[data-slot=collapsible-panel][data-closed]]:hidden' : ''} ${className}`} {...rest}>
      <GlassCollapsible open={open} defaultOpen={defaultOpen} onOpenChange={onOpenChange}>
        <GlassCollapsibleTrigger className={ROW}>
          <span className="min-w-0 wrap-anywhere">{title}</span>
        </GlassCollapsibleTrigger>
        <div id={id} className={`pb-2 text-sm leading-5 font-medium wrap-anywhere ${HEADING}`}>
          {title}
        </div>
        <GlassCollapsibleContent render={(props) => <div {...props} hidden={written ? undefined : props.hidden} />} className="p-0 pb-2 @2xl/footer:pb-0">
          <InGroup.Provider value={id}>
            <ul aria-labelledby={id}>{children}</ul>
          </InGroup.Provider>
        </GlassCollapsibleContent>
      </GlassCollapsible>
    </div>
  )
}

/** One place to go, in a group or by itself in the last line. */
export function GlassFooterLink({ children, current = false, asChild = false, className = '', ...rest }: GlassFooterLinkProps) {
  const inGroup = useContext(InGroup) !== null
  const link = put(asChild, children, {
    ...rest,
    'aria-current': current ? 'page' : undefined,
    // (44 px for a thumb where the groups fold.)
    className: `-mx-1.5 [:where(&)]:inline-flex max-w-[calc(100%+0.75rem)] items-center gap-1.5 rounded-[14px] px-1.5 py-1 text-start wrap-anywhere hyphens-auto transition-[color] duration-150 [&_svg]:size-4 [&_svg]:shrink-0 ${inGroup ? 'min-h-11 text-sm leading-5 @2xl/footer:min-h-7' : ''} ${current ? `font-medium ${INK}` : `${QUIET} hover:text-neutral-900 dark:hover:text-white in-data-[glass-tone]:hover:text-inherit!`} ${FOCUS} ${className}`,
  })
  return inGroup ? <li>{link}</li> : link
}

/** The last line: the small print, and what else has to be there. */
export function GlassFooterEnd({ children, className = '', ...rest }: GlassFooterEndProps) {
  return (
    <div className={`w-full text-[13px] leading-5 first:[&>[data-line]]:hidden ${className}`} {...rest}>
      <GlassSeparator decorative data-line="" className="mb-4" />
      {/* (Only the bare words step back here: a link does so by itself, and on glass twice would be too faint.) */}
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 *:min-w-0">{Children.map(joined(children), (part) => (typeof part === 'string' && part.trim() ? <span className={`wrap-anywhere ${QUIET}`}>{part}</span> : part))}</div>
    </div>
  )
}

/** What one can do from here, at the end of that line: a language, your other places. */
export function GlassFooterActions({ children, className = '', ...rest }: GlassFooterActionsProps) {
  return (
    <div className={`flex max-w-full flex-wrap items-center gap-1 wrap-anywhere @2xl/footer:ms-auto ${className}`} {...rest}>
      {children}
    </div>
  )
}

export default GlassFooter

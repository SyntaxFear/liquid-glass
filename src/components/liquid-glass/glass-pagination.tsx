'use client'

// GlassPagination — the pages of a list: their numbers in one body of glass, the current one under a
// lens that travels to the next as Tabs' does, and a round button at each side to go back and on.
//
//   (‹)  ( 1  ···  5 [6] 7  ···  12 )  (›)        a container of 420 px and up
//   (‹)              6 of 12              (›)        a narrower one
//
//   <GlassPagination total={118} pageSize={10} page={page} onPageChange={setPage} />
//   <GlassPagination pages={12} getHref={(page) => `/orders?page=${page}`} />
//
// The row keeps its width: every number, and every gap, has a slot of one size, as wide as the last
// page's number. In a long list the current page then stays in the middle slot, and the numbers go by
// under it. With `getHref` the pages are real links, which open in a new tab and work before the
// script does; a router takes them over in `onPageChange` (`details.event.preventDefault()`).
// UI SDK owns the behaviour (which pages show, the links, the focus that stays on the page it was on,
// ARIA); the kit's engine owns the material. Needs @ui-sdk/core and @ui-sdk/react. Without WebGL2, or
// with reduced motion, the current page's pill simply jumps.
// COPY VERBATIM. MIT — https://github.com/bilalgursen/liquid-glass

import { Pagination, PaginationEllipsis, PaginationItem, PaginationLink, PaginationList, PaginationNext, PaginationPrevious, type PaginationState } from '@ui-sdk/react/pagination'
import { useLayoutEffect, useRef, type ComponentProps, type CSSProperties } from 'react'

import { GlassButton } from './glass-button'
import { GlassLayer } from './glass-layer'
import { GlassLens } from './glass-lens'
import { fills, Glyph, INK, SLIDE, SURFACE_INK } from './glass-parts'
import { DEFAULT_SURFACE, useGlassSurface, type GlassSurface } from './glass-surface'
import { CHOSEN, CHOSEN_INK, COVERED, GROUND, GROUND_ON_GLASS, LABEL_OVER_TEXT } from './glass-tabs'

export { createPaginationController } from '@ui-sdk/react/pagination'

export type GlassPaginationSize = 'sm' | 'md' | 'lg'

/** UI SDK's options come with it: `page`, `defaultPage`, `onPageChange`, `total`, `pageSize`, `siblings`, `boundaries`, `getHref`, `disabled`, `controller`. */
export type GlassPaginationProps = {
  /** How many pages there are. Or give `total` and `pageSize`. */
  pages?: number
  /** The height of the row, as Button's: 32, 40 or 48 px. Default `md`. */
  size?: GlassPaginationSize
  /** The accessible name of a page. Default `Page 4`. */
  pageLabel?: (page: number) => string
  /** What stands between the arrows where there is no room for the numbers; it is also read out when the page changes. Default `4 of 12`. */
  summary?: (page: number, pages: number) => string
  /** The accessible name of the button that goes back. Default `'Previous page'`. */
  previousLabel?: string
  /** The accessible name of the button that goes on. Default `'Next page'`. */
  nextLabel?: string
  /** Which glass: `hybrid`, the kit's own `liquid` or the milky `frosted` (see glass-surface.tsx). Default: the nearest GlassSurfaceProvider's, else `hybrid`. */
  surface?: GlassSurface
  /** On the row's container: where the row stands in it (`justify-end`; in the middle by default) and its width (`w-full` by default). */
  className?: string
} & Omit<ComponentProps<typeof Pagination>, 'children' | 'className' | 'render' | 'pageCount'>

/** Button Group's body and items, so that the row is one height with the buttons beside it. `row`, `slot`, `text`: that height, a page's and its text's in px. */
const sizes: Record<GlassPaginationSize, { font: string; body: string; page: string; round: string; row: number; slot: number; text: number }> = {
  sm: { font: 'text-[13px]', body: 'p-0.5', page: 'h-7', round: 'w-8', row: 32, slot: 28, text: 13 },
  md: { font: 'text-sm', body: 'p-1', page: 'h-8', round: 'w-10', row: 40, slot: 32, text: 14 },
  lg: { font: 'text-[15px]', body: 'p-1', page: 'h-10', round: 'w-12', row: 48, slot: 40, text: 15 },
}

/**
 * The narrowest container the numbers show in: 420 px, and past that the first step their row fits
 * in (more of them, larger ones, or four digits take more). Two classes each: the numbers go under
 * it, and the words between the arrows from it on.
 */
const STEPS: [number, string, string][] = [
  [420, '@max-[420px]:hidden', '@min-[420px]:sr-only'],
  [520, '@max-[520px]:hidden', '@min-[520px]:sr-only'],
  [640, '@max-[640px]:hidden', '@min-[640px]:sr-only'],
  [800, '@max-[800px]:hidden', '@min-[800px]:sr-only'],
  [1024, '@max-[1024px]:hidden', '@min-[1024px]:sr-only'],
  [1280, '@max-[1280px]:hidden', '@min-[1280px]:sr-only'],
]

/** The track the lens travels on is lit by the lens, not by the press under it, as in Tabs. */
const TRACK = { pointerLight: false }

/**
 * A page that has another slot than before goes there from the one it had, and one that was not there
 * fades up. Pressed again on the way, it turns round from where it is.
 */
function useSlide(items: PaginationState['items']) {
  const list = useRef<HTMLUListElement>(null)
  const places = useRef(new Map<string, number>())
  useLayoutEffect(() => {
    const before = places.current
    places.current = new Map()
    // (In a container with no room for them they have no place: they come back without a move.)
    if (!list.current?.offsetWidth) return
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    for (const link of list.current.querySelectorAll<HTMLElement>('[data-glass-page]')) {
      const page = link.dataset.glassPage ?? ''
      const from = before.get(page)
      places.current.set(page, link.offsetLeft)
      const number = link.lastElementChild
      if (still || !before.size || !number || from === link.offsetLeft) continue
      const { transform } = getComputedStyle(number)
      const x = (from ?? link.offsetLeft) - link.offsetLeft + (transform === 'none' ? 0 : new DOMMatrix(transform).m41)
      for (const move of number.getAnimations()) move.cancel()
      number.animate(from === undefined ? [{ opacity: 0 }, { opacity: 1 }] : [{ transform: `translateX(${x}px)` }, { transform: 'none' }], SLIDE)
    }
  }, [items])
  return list
}

/** The numbers, in their body of glass. */
function Pages({ state, size, surface, disabled, pageLabel, className }: { state: PaginationState; size: GlassPaginationSize; surface: GlassSurface; disabled?: boolean; pageLabel: (page: number) => string; className: string }) {
  const list = useSlide(state.items)
  const frosted = surface !== 'liquid'
  // One slot for all: a circle, or as wide as the last page's number and the room at its sides.
  const slot = { width: `max(${sizes[size].slot}px, ${String(state.pageCount).length}ch + 0.9em)` } as CSSProperties
  return (
    <div
      data-glass-host=""
      className={`relative isolate rounded-full font-semibold group-data-[disabled]/pages:opacity-40 ${sizes[size].font} ${sizes[size].body} ${frosted ? `bg-white/70 backdrop-blur-md dark:bg-neutral-800/70 ${SURFACE_INK}` : `${GROUND} ${GROUND_ON_GLASS} ${COVERED}`} ${className}`}
    >
      {/* The glass layer must be the host's first child. */}
      {frosted && <GlassLayer surface={surface} swell={false} optics={TRACK} />}
      <GlassLens value={state.page} orientation="horizontal" disabled={disabled} options="[data-glass-page]" surface={surface} />
      <PaginationList ref={list} className="flex items-center gap-1">
        {state.items.map((item) => (
          <PaginationItem key={item} className="flex shrink-0 justify-center" style={slot}>
            {typeof item === 'number' ? (
              <PaginationLink
                page={item}
                aria-label={pageLabel(item)}
                data-glass-page={item}
                className={`relative inline-flex w-full cursor-pointer items-center justify-center rounded-full tabular-nums transition-colors duration-200 outline-none select-none [[data-glass-moving]_&]:transition-none focus-visible:ring-2 focus-visible:ring-[#3291FF] aria-disabled:cursor-not-allowed ${sizes[size].page} ${
                  frosted
                    ? ''
                    : item === state.page
                    ? `${CHOSEN_INK} [[data-glass-traveling]_&]:text-neutral-600 dark:[[data-glass-traveling]_&]:text-neutral-400 [[data-glass-tone=light]_[data-glass-traveling]_&]:text-neutral-600 [[data-glass-tone=dark]_[data-glass-traveling]_&]:text-neutral-400`
                    : `text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white [[data-glass-tone=light]_&]:text-neutral-600 [[data-glass-tone=light]_&]:hover:text-neutral-900 [[data-glass-tone=dark]_&]:text-neutral-400 [[data-glass-tone=dark]_&]:hover:text-white ${LABEL_OVER_TEXT}`
                }`}
              >
                {item === state.page && (
                  <span
                    aria-hidden
                    data-glass-highlight=""
                    // Tabs' own highlight, white where the glass is `liquid`
                    className={`absolute inset-0 rounded-full [[data-glass-moving]_&]:opacity-0 ${frosted ? CHOSEN.glass : CHOSEN.plain}`}
                  />
                )}
                <span className="relative z-20">{item}</span>
              </PaginationLink>
            ) : (
              <PaginationEllipsis className="flex opacity-60">
                <Glyph name="more" />
              </PaginationEllipsis>
            )}
          </PaginationItem>
        ))}
      </PaginationList>
    </div>
  )
}

export function GlassPagination({
  pages,
  size = 'md',
  pageLabel = (page) => `Page ${page}`,
  summary = (page, all) => `${page} of ${all}`,
  previousLabel = 'Previous page',
  nextLabel = 'Next page',
  surface: ownSurface,
  className = '',
  ...options
}: GlassPaginationProps) {
  const surface = useGlassSurface(ownSurface, DEFAULT_SURFACE)
  const s = sizes[size]
  // (Pressed a little past its edge too: a finger has 46 px of a 40 px disc.)
  const round = `${s.round} px-0! before:absolute before:-inset-1 before:rounded-full aria-disabled:cursor-not-allowed`
  // The arrows are links where the pages are.
  const button = (label: string, glyph: 'chevron-left' | 'chevron-right') =>
    options.getHref ? (
      <GlassButton asChild size={size} surface={surface} className={round} aria-label={label}>
        <a>
          <Glyph name={glyph} />
        </a>
      </GlassButton>
    ) : (
      <GlassButton size={size} surface={surface} className={round} aria-label={label}>
        <Glyph name={glyph} />
      </GlassButton>
    )
  const place = `${/(^|\s)!?justify-/.test(className) ? '' : 'justify-center'} ${fills(className)}`
  // A size container has no width of its content's: beside something else it is as wide as its arrows and the words between them.
  const last = pages ?? Math.max(1, Math.ceil((options.total ?? 1) / (options.pageSize ?? 10)))
  const least = Math.ceil(2 * s.row + 34 + summary(last, last).length * 0.6 * s.text)
  return (
    <Pagination pageCount={pages} aria-label="Pagination" className={`group/pages @container flex min-w-0 items-center gap-2 ${place} ${className}`} {...options} style={{ containIntrinsicInlineSize: least, ...options.style }}>
      {(state) => {
        // What the row takes, a little over: digits are at most 0.65 em wide.
        const slot = Math.max(s.slot, (String(state.pageCount).length * 0.65 + 0.9) * s.text)
        const row = state.items.length * (slot + 4) + 4 + 2 * (s.row + 8)
        const [, numbers, words] = STEPS.find(([from]) => from >= row) ?? STEPS[STEPS.length - 1]
        return (
          <>
            <PaginationPrevious render={button(previousLabel, 'chevron-left')} />
            <Pages state={state} size={size} surface={surface} disabled={options.disabled} pageLabel={pageLabel} className={numbers} />
            {/* As wide as its longest, so the arrows stand still. (Each in the direction of its own words: "4 of 12" is English on an Arabic page too.) */}
            <span className={`grid px-2 text-center font-medium tabular-nums group-data-[disabled]/pages:opacity-40 ${INK} ${s.font} ${words}`}>
              <span aria-hidden dir="auto" className="invisible col-start-1 row-start-1">
                {summary(state.pageCount, state.pageCount)}
              </span>
              <span aria-live="polite" dir="auto" className="col-start-1 row-start-1">
                {summary(state.page, state.pageCount)}
              </span>
            </span>
            <PaginationNext render={button(nextLabel, 'chevron-right')} />
          </>
        )
      }}
    </Pagination>
  )
}

export default GlassPagination

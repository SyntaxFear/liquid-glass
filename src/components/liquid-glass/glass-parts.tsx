'use client'

// The plain parts the components share, so that a row, a label, a hairline or a mark is the same one
// everywhere: classes, a few glyphs, hooks, and what a browser remembers. No glass and no engine: a table
// or a chip brings none along. (A glass host that grows with its content is glass-grow.ts.)
// Everything the visitor touches is glass (glass-button.tsx, glass-input.tsx, GlassCard…); what they
// read lies on the page or on a surface in these words and colours. (Each constant is one literal:
// Tailwind reads class names from the source as they are written.)
// COPY VERBATIM. MIT, see LICENSE.

import { Children, createContext, useCallback, useContext, useDeferredValue, useEffect, useLayoutEffect, useMemo, useRef, useState, useSyncExternalStore, use as waitFor, type ComponentProps, type DOMAttributes, type FocusEvent, type MouseEvent, type ReactElement, type ReactNode, type Ref, type RefObject } from 'react'
import { flushSync } from 'react-dom'

// ── Words ───────────────────────────────────────────────────────────────────

/** Text on the page. On glass it is the glass's own, which follows what is behind it and not the page's theme. */
export const INK = 'text-neutral-900 dark:text-white in-data-[glass-tone]:text-inherit!'
/** Text that steps back: a description, a unit, a date. A grey on the page, 70% of the glass's own words on glass; 4.5:1 on both. (A colour and not an opacity: a green or a red word in it keeps its strength.) */
export const QUIET = 'text-neutral-600 dark:text-neutral-400 in-data-[glass-tone]:text-current/70!'
/** The same on glass, whose tone may not be the page's. */
export const QUIET_ON_GLASS = 'opacity-70'
/** The name over a field or a group of controls. */
export const LABEL = 'min-w-0 wrap-break-word text-sm font-medium text-neutral-900 dark:text-white in-data-[glass-tone]:text-inherit!'
/** The quiet heading over a group of rows in a list that has opened. */
export const GROUP_LABEL = 'px-3.5 pt-2 pb-1 text-start text-xs font-medium opacity-55 select-none'

// ── Focus ───────────────────────────────────────────────────────────────────

/** The keyboard's ring, outside what it is on. */
export const FOCUS = 'outline-none focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-[#3291FF]'
/** The same inside its edge, where the outside is cut off (a row in a list that scrolls, a table's cell). */
export const FOCUS_INSIDE = 'outline-none focus-visible:outline-2 focus-visible:outline-solid focus-visible:-outline-offset-2 focus-visible:outline-[#3291FF]'

// ── Lines and fills ─────────────────────────────────────────────────────────

/** A hairline drawn as an element, on the page or on glass. */
export const LINE = 'bg-current/15 forced-colors:bg-[CanvasText]'
/** The edge of a plain panel or a cell. */
export const EDGE = 'border-black/10 dark:border-white/15'
/** The soft fill of a quiet control that lies on a surface. */
export const SOFT = 'bg-current/10 hover:bg-current/15'
/** What a soft control does under a press. */
export const PRESS = 'transition-[background-color,scale] duration-150 active:scale-[0.97] motion-reduce:active:scale-100'

/**
 * A button that lies on glass or on a panel: ONE look in four sizes, those of Search's chips (28 px),
 * Toast's actions (32), Popover's (40) and Dialog's (48). Its element carries `data-glass-pick`, which
 * lights the glass around a press. GlassSoftButton is the element; the classes are for a part of UI SDK
 * that is the button itself (a close, a trigger).
 */
export type SoftSize = 'sm' | 'md' | 'lg' | 'xl'
export type SoftVariant = 'quiet' | 'bare' | 'solid' | 'destructive'
const SOFT_BASE =
  '[:where(&)]:relative [:where(&)]:inline-flex shrink-0 cursor-pointer items-center justify-center rounded-full whitespace-nowrap select-none transition-[background-color,scale,opacity,filter] duration-150 active:scale-[0.97] motion-reduce:active:scale-100 disabled:active:scale-100 aria-disabled:active:scale-100 data-[disabled]:active:scale-100 disabled:cursor-not-allowed disabled:opacity-40 aria-disabled:cursor-not-allowed aria-disabled:opacity-40 data-[disabled]:cursor-not-allowed data-[disabled]:opacity-40 [&_svg]:shrink-0'
// (Under a finger the two small ones answer 44 px of height: `before` is the room around them. To the sides it is 2 px, half the least gap of a row (`gap-1`), or a button would take the presses of the one before it.)
const SOFT_SIZES: Record<SoftSize, { box: string; square: string }> = {
  sm: { box: 'h-7 gap-1 px-2.5 text-[13px] font-medium pointer-coarse:before:absolute pointer-coarse:before:inset-x-0 pointer-coarse:before:-inset-y-2 [&_svg]:size-3.5', square: 'w-7 px-0! pointer-coarse:before:-inset-x-0.5!' },
  md: { box: 'h-8 gap-1.5 px-3.5 text-[13px] font-semibold pointer-coarse:before:absolute pointer-coarse:before:inset-x-0 pointer-coarse:before:-inset-y-1.5 [&_svg]:size-4', square: 'w-8 px-0! pointer-coarse:before:-inset-x-0.5!' },
  lg: { box: 'h-10 gap-2 px-5 text-sm font-semibold [&_svg]:size-4', square: 'w-10 px-0!' },
  xl: { box: 'h-12 gap-2 px-5 text-[15px] font-semibold [&_svg]:size-[18px]', square: 'w-12 px-0!' },
}
// (Dark or light by the page, and once there is glass around it by the tone of that: a light page has dark glass over a strong colour.)
const SOFT_LOOKS: Record<SoftVariant, string> = {
  quiet: 'bg-current/10 [@media(hover:hover)]:[&:where(:hover:not(:disabled,[aria-disabled=true]))]:bg-current/15',
  bare: 'opacity-70 hover:opacity-100 focus-visible:opacity-100',
  solid: 'bg-[#0088ff] text-white hover:brightness-95 dark:bg-[#0091ff] dark:hover:brightness-110',
  destructive: 'bg-neutral-900/10 text-[#ff383c] [@media(hover:hover)]:[&:where(:hover:not(:disabled,[aria-disabled=true]))]:bg-neutral-900/15 dark:bg-white/10 dark:text-[#ff4245] dark:[@media(hover:hover)]:[&:where(:hover:not(:disabled,[aria-disabled=true]))]:bg-white/15 [[data-glass-tone=light]_&]:bg-neutral-900/10 [[data-glass-tone=light]_&]:text-[#ff383c] [[data-glass-tone=light]_&]:[@media(hover:hover)]:[&:where(:hover:not(:disabled,[aria-disabled=true]))]:bg-neutral-900/15 [[data-glass-tone=dark]_&]:bg-white/10 [[data-glass-tone=dark]_&]:text-[#ff4245] [[data-glass-tone=dark]_&]:[@media(hover:hover)]:[&:where(:hover:not(:disabled,[aria-disabled=true]))]:bg-white/15',
}
/** Red words of 13 or 14 px on the soft fill, for the same (4.5:1): TONE's red. */
const DESTRUCTIVE_SMALL =
  'bg-neutral-900/10 text-red-700 hover:bg-neutral-900/15 dark:bg-white/10 dark:text-red-300 dark:hover:bg-white/15 [[data-glass-tone=light]_&]:bg-neutral-900/10 [[data-glass-tone=light]_&]:text-red-700 [[data-glass-tone=light]_&]:hover:bg-neutral-900/15 [[data-glass-tone=dark]_&]:bg-white/10 [[data-glass-tone=dark]_&]:text-red-300 [[data-glass-tone=dark]_&]:hover:bg-white/15'
/** White words of 13 px need a darker blue (PICKED's, 4.5:1) than Dialog's 15 px. */
const SOLID_SMALL = 'bg-[#1e6ef4] text-white hover:brightness-95 dark:hover:brightness-110'
export const softButton = (size: SoftSize = 'md', variant: SoftVariant = 'quiet', iconOnly = false) =>
  `${SOFT_BASE} ${SOFT_SIZES[size].box} ${iconOnly ? SOFT_SIZES[size].square : ''} ${variant === 'solid' && (size === 'sm' || size === 'md') ? SOLID_SMALL : variant === 'destructive' && size !== 'xl' ? DESTRUCTIVE_SMALL : SOFT_LOOKS[variant]} ${variant === 'bare' ? '' : SHAPED} ${FOCUS}`

/**
 * A small thing there are many of, on the page or on a panel: a card on a board, a message, a mark on a
 * line. The look of the kit's glass before it draws (a white cover, its thin line, its small shadow),
 * with no canvas and no blur, so a thousand cost nothing.
 */
export const PLATE = 'bg-white/60 ring-1 ring-black/8 shadow-[0_1px_2px_rgb(0_0_0/0.05)] dark:bg-white/10 dark:ring-white/8 [[data-glass-tone=light]_&]:bg-white/60 [[data-glass-tone=light]_&]:ring-black/8 [[data-glass-tone=dark]_&]:bg-white/10 [[data-glass-tone=dark]_&]:ring-white/8'

/**
 * The ground of what stays on a panel while something goes by under it (a table's header and first column,
 * the days over the hours, the name of a group): GlassPanel's frost in the colour the panel has on the page, so that it is no box of
 * its own, light or dark as the glass around it is. A third of it is colour: more is a box of its own over
 * a picture. Where there is no glass, the panel's CSS frost hides from it what lies behind, and it is solid. It is an element under the words, 16 px larger all
 * round (`-inset-4`) in a box that cuts it: at its own edges a frost is thin, and words show there. `--glass-table-ground`
 * is a colour of yours for a `bare` table.
 */
export const FROST_STUCK =
  '[--ground:#f7f7f9] dark:[--ground:#08090a] [[data-glass-tone=light]_&]:[--ground:#f7f7f9] [[data-glass-tone=dark]_&]:[--ground:#08090a] [--cover:100%] in-data-[glass-ready]:[--cover:35%] bg-[color-mix(in_srgb,var(--glass-table-ground,var(--ground))_var(--cover),transparent)] backdrop-blur-[10.25px]'

/** A field on a surface that has opened (a search over a list, a colour's code, a time): a soft capsule, since the surface is the glass. With an icon before it, `ps-3.5`; the input in it is `FIELD_TEXT`. */
export const FIELD_BOX = 'flex h-10 w-full min-w-0 items-center gap-2 rounded-full bg-current/5 px-4'
export const FIELD_TEXT = 'min-w-0 flex-1 bg-transparent text-[16px] font-medium outline-none placeholder:font-normal placeholder:text-current/60 sm:text-sm autofill:[transition:background-color_999999s_step-end,color_999999s_step-end] autofill:caret-(--glass-ink) autofill:[-webkit-text-fill-color:var(--glass-ink)]'

/**
 * For whatever a browser may fill in (a name, a card, a code). It paints what it has filled: a pale blue ground,
 * a hard box in the round field of glass, and black letters, whatever is behind them. A page cannot say otherwise,
 * but a transition goes over it: these two hold the ground and the colour there were, for as long as a page is
 * open. So held, the letters would not follow the glass any more as it turns dark or light: on glass with a tone
 * they and the caret take its colour by value (`--glass-ink`, in glass-layer.tsx).
 */
export const AUTOFILL = 'autofill:[transition:background-color_999999s_step-end,color_999999s_step-end] autofill:caret-(--glass-ink) autofill:[-webkit-text-fill-color:var(--glass-ink)]'

/** Toast's white disc: opaque, since it lies on pictures, with a hair of shadow; light or dark by the page, and by the glass around it. */
export const DISC =
  'bg-white text-neutral-600 shadow-[0_0_0_0.5px_rgb(0_0_0/0.12),0_2px_6px_rgb(0_0_0/0.12)] hover:text-neutral-900 dark:bg-neutral-800 dark:text-neutral-300 dark:shadow-[0_0_0_0.5px_rgb(255_255_255/0.2),0_2px_6px_rgb(0_0_0/0.3)] dark:hover:text-white [[data-glass-tone=light]_&]:bg-white [[data-glass-tone=light]_&]:text-neutral-600 [[data-glass-tone=light]_&]:shadow-[0_0_0_0.5px_rgb(0_0_0/0.12),0_2px_6px_rgb(0_0_0/0.12)] [[data-glass-tone=light]_&]:hover:text-neutral-900 [[data-glass-tone=dark]_&]:bg-neutral-800 [[data-glass-tone=dark]_&]:text-neutral-300 [[data-glass-tone=dark]_&]:shadow-[0_0_0_0.5px_rgb(255_255_255/0.2),0_2px_6px_rgb(0_0_0/0.3)] [[data-glass-tone=dark]_&]:hover:text-white'
/** The disc on the corner of a thing (a cross on an attachment, a pencil on a picture). Its place is yours. */
export const CORNER_DISC = `absolute grid size-5.5 place-items-center rounded-full [&_svg]:size-3 ${DISC}`

// ── How a component reads the size in its `className` ───────────────────────

/*
 * THE RULE, for every component of the kit; write a new one with
 * the helper of its column and never test `className` for a width by hand.
 *
 *   what you give      a FIELD (`upTo`)                 AS WIDE AS ITS CONTENT      A CONTAINER (`fills`)     A PANE, A CARD with a width of ours
 *                      Input, Select, Date Picker…      (`noWider`, `placed`, `hugs`) Table, Stepper, Slide…    Color Panel, Audio Player (`ownWidth`)
 *   nothing            our width, or its place if       its content, or its place   its place                 as a field
 *                      that has less room               if that has less room
 *   `w-80`, `size-*`   that; a field no wider than its place (in a row that is too full a thing gives way, as any box does: `shrink-0` is yours to say)
 *   `w-full`, `w-1/2`  that share, and it gives way beside a neighbour in a row, whichever it is
 *   `w-fit`, `w-auto`, its content; ours where what is  its content, or its place   its place: its content    its content
 *   `w-min`, `w-max`   in it has no width (`noContent`)  if that has less room      does not count
 *   `max-w-60` alone   its place, up to that            its content, up to that     its place, up to that     our width, up to that
 *                                                       and to its place                                      and to its place
 *   `max-w-full` alone as `w-fit`, up to its place      as nothing                  as nothing                as nothing
 *   `max-w-none`       as nothing, but it may be wider than its place, whichever it is
 *   `sm:w-80`, `sm:w-fit`  from there on what the plain class is, over what holds below, whichever it is
 *
 * In a row a field gives way like any other box, to a field, a button and to words: two of them share a phone's row, and
 * `flex-1` shares any. (No least width of ours: it ran them out of the row. A sentence beside a field narrows it as well as
 * itself; where the field is to hold, say `shrink-0`.) Nothing gets lower than it is in a column that has too little room.
 */

/** Laid over a box by both its sides (`fixed inset-x-4`, `absolute left-2 right-2`): they say how wide it is, and a width of ours would push it out at the far one. */
const bySides = (className: string) => {
  const own = (what: string) => new RegExp(`(^|\\s)!?(${what})-(?!auto)`).test(className)
  return /(^|\s)!?(absolute|fixed)!?(\s|$)/.test(className) && (/(^|\s)!?inset-(?!y-|(x-)?auto)/.test(className) || (own('left|start') && own('right|end')))
}
/**
 * Whether you say how wide a thing is: its own width goes then. What stands behind a breakpoint (`sm:w-80`) does not
 * count: it goes over the default by itself, and the default is what holds below it. Nor does `flex-1`: in a row it
 * goes before any width, and in a column it says how high. Both sides of a place (`fixed inset-x-4`) do, unless it stands in the middle
 * between them (`mx-auto`).
 */
export const ownWidth = (className: string) => /(^|\s)!?(w-|size-)/.test(className) || (bySides(className) && !/(^|\s)!?mx?-auto/.test(className))
/** Whether you keep it away from the sides of its place, or pull it out over them (`mx-4`, `-mx-4 md:mx-0`, `lg:ml-64`, `md:absolute md:inset-x-4`): all of its place is then what that leaves. (A share of 100% takes no notice of it, and runs out on the right.) */
const aside = (className: string) => /(^|[\s:])!?(-?m[xselr]?-(?!auto|0(\s|$))|inset-(?!y-|(x-)?auto))/.test(className)
/** For what fills its place unless you say how wide it is, whatever is in it. */
export const across = (className: string) =>
  /(^|\s)!?(w-|size-)/.test(className) ? '' : bySides(className) ? LEFT : aside(className) ? `w-full ${LEFT}` : 'w-full'
/** What its sides, its margins and its neighbours leave of its place. (Also where it lies by both its sides on a phone and in the page from a breakpoint on, `fixed inset-x-4 md:static`: as wide as its place there, as any box, and not as nothing.) */
const LEFT = 'supports-[width:-webkit-fill-available]:w-[-webkit-fill-available]'
/** Where you ask for the width of its content (`w-fit`, `w-auto`, `w-min`, `w-max`): '' for at all times, `sm:` from there on. */
const byContent = (className: string) => [...className.matchAll(/(?:^|\s)([\w-]+:)?!?(?:w|size)-(?:fit|auto|min|max)(?=!|\s|$)/g)].map(([, at = '']) => at)
/** The same as `ownWidth` where `max-w-full` alone means as wide as what is in it, and no wider than its place: a field, a row of words. */
export const fitWidth = (className: string) => ownWidth(className) || /(^|\s)!?max-w-full/.test(className)
/** How wide it may be at most, unless you say it: Tailwind writes `max-w-60` before `max-w-full` in its sheet, whose word would be the last. (As it does `w-60` before `w-full`, which is why a default always goes for yours.) */
export const noWider = (className: string, most = 'max-w-full') => 
  /(^|\s)!?max-w-/.test(className) ? '' : most === 'max-w-full' && aside(className) ? 'max-w-full supports-[width:-webkit-fill-available]:max-w-[-webkit-fill-available]' : most
/** The same for what has no width of its own and is as wide as its content where nothing stretches it. (Not with a margin of yours that pulls it out over its place, `-mx-3`: there it is meant to be wider.) */
export const inPlace = (className: string) => (/(^|\s)!?-m[xselr]?-/.test(className) ? '' : noWider(className))
/** In what folds and may be as wide as its content (a grid of one column, `justify-items-start`): as wide as all of it was, or, folded, it would never have room again. */
export const FullWidth = ({ of }: { of: number }) => <span aria-hidden className="col-start-1 row-start-1 h-0 max-w-full" style={{ width: of }} />
/** Whether a row of words is ever as wide as they are: then it is that grid. */
export const isFit = (className: string) => fitWidth(className) || byContent(className).length > 0
/** Whether you say only how wide it may be at most (`max-w-60`). */
export const onlyMost = (className: string) => !fitWidth(className) && /(^|\s)!?max-w-(?!none)/.test(className)
/** Its own width, but never more than its place (`max-w-md`). With margins too (`mx-4 max-w-md`), on a phone it fills what they leave. */
export const mostly = (className: string, width: string) => (aside(className) ? `${width} max-sm:supports-[width:-webkit-fill-available]:w-[-webkit-fill-available]` : width)
/** For what is as wide as its content, with a most of yours alone: no wider than its place either. (A grid whose column may be less than what is in it. A row is never less than that, and yours has taken the place of `max-w-full`.) */
export const FITS_PLACE = '[:where(&)]:inline-grid grid-cols-[minmax(0,1fr)] min-w-0 shrink!'
/** A share of the place (`w-full`, `w-1/2`) gives way beside a neighbour in a row, or it would push that one out: for what else holds its width. (Not where you say `shrink-0`, nor with a height of yours: what gives way in a row does so in a low column too, and there it would lose that.) */
export const givesWay = (className: string) => (!ownHeight(className) && /(^|[\s:])!?w-(full|\d+\/\d+|\[[\d.]+%\])(!|\s|$)/.test(className) && !/(^|[\s:])!?(shrink|flex-none)/.test(className) ? 'min-w-0 shrink!' : '')
/** `--glass-own` as its width there: over your `w-fit`, whichever it is, and under a width of yours that begins further up (`w-fit sm:w-80`, which a `!` would beat). */
const OWN: Record<string, string> = {
  '': 'supports-[width:0]:w-(--glass-own)',
  'sm:': 'sm:supports-[width:0]:w-(--glass-own)',
  'md:': 'md:supports-[width:0]:w-(--glass-own)',
  'lg:': 'lg:supports-[width:0]:w-(--glass-own)',
  'xl:': 'xl:supports-[width:0]:w-(--glass-own)',
  '2xl:': '2xl:supports-[width:0]:w-(--glass-own)',
  'max-sm:': 'max-sm:supports-[width:0]:w-(--glass-own)',
  'max-md:': 'max-md:supports-[width:0]:w-(--glass-own)',
  'max-lg:': 'max-lg:supports-[width:0]:w-(--glass-own)',
  'max-xl:': 'max-xl:supports-[width:0]:w-(--glass-own)',
}
/**
 * For what has nothing in it to be as wide as (it lies over it, or is measured by it, or it is a size container): its width
 * wherever you ask for that of its content, or it would be gone. `own` says which: `[--glass-own:20rem]`.
 */
export const noContent = (className: string, own: string) => {
  const at = byContent(className).map((one) => OWN[one] ?? '')
  return at.length ? `${own} ${at.join(' ')}` : ''
}
/**
 * All a field says about its width, as classes: it gives way in a row and is no wider than its place. `width` is ours; with
 * `max-w-full` alone it is as wide as its content, or `bare`, where that has no width.
 */
export const upTo = (className: string, width: string, bare = '') =>
  `min-w-0 ${noWider(className)} ${ownWidth(className) || onlyMost(className) || (width === 'w-full' && !fitWidth(className)) ? across(className) : fitWidth(className) ? bare : width}`
/** For a row of choices on a ground of its own, a segmented control: as wide as they are, also in a column or a grid, which would stretch it and leave the ground empty after the last. (`w-full` stretches it.) */
export const hugs = (className: string) => (/(^|\s)!?(w-|size-)/.test(className) ? '' : 'w-fit')
/** For what fills its place unless you say how wide: with `w-fit` it is as wide as its content, and no wider than its place. */
export const placed = (className: string) => `${across(className)} ${byContent(className).length ? noWider(className) : ''}`
/** The width of a container, as classes: a size container (`@container`), or a part whose content lies over it, has none of its content's. */
export const fills = (className: string) => `${across(className)} ${noContent(className, '[--glass-own:100%]')}`
/** And how high. (Or it is laid over a box by its top and its foot, `absolute inset-0`; `m-auto` puts it in the middle of that, as high as it is.) */
export const ownHeight = (className: string) =>
  /(^|\s)!?(h-|size-)/.test(className) || (/(^|\s)!?(absolute|fixed)!?(\s|$)/.test(className) && /(^|\s)!?inset-(?!x-|(y-)?auto)/.test(className) && !/(^|\s)!?my?-auto/.test(className))
/** A field you put in the middle (`mx-auto`): what stands in a line of words, as a field does, takes no notice of that. */
export const inline = (className: string, kind: keyof typeof KINDS = 'flex') => KINDS[kind][/(^|[\s:])!?mx?-auto/.test(className) ? 1 : 0]
/** In a line of words, and as a box of its own. (Written out: Tailwind finds no class that is put together.) */
const KINDS = {
  flex: ['[:where(&)]:inline-flex', '[:where(&)]:flex'],
  grid: ['[:where(&)]:inline-grid', '[:where(&)]:grid'],
  block: ['[:where(&)]:inline-block', '[:where(&)]:block'],
}
/** The same for what is as wide as what is in it (a row of choices, a clock). */
export const inlineFit = (className: string, kind: keyof typeof KINDS = 'flex') => (/(^|[\s:])!?mx?-auto/.test(className) ? `${inline(className, kind)} ${hugs(className)}` : inline(className, kind))
/** A part whose content lies over it is pressed flat by a flex column that scrolls: its own height is its least one too (`least`), unless you say how it gives way (`flex-1`, `min-h-0`). */
export const holds = (className: string, least: string) => (/(^|[\s:])!?(min-h-|max-h-|flex-1|flex-auto|grow|shrink|basis-)/.test(className) ? '' : least)
/**
 * A row's `onSelect` as UI SDK gets it. It would keep the menu open, over the dialog you wait for, until a Promise of yours
 * settles, and keep a failure to itself: the menu closes with the press, and your log hears of the failure. One that stays
 * open anyway (`closeOnSelect={false}`) keeps the Promise: its row is busy that long.
 */
export const selects = (onSelect: ((event: Event) => unknown) | undefined, stays: boolean) =>
  onSelect &&
  ((event: Event) => {
    const work = onSelect(event)
    if (!stays && !event.defaultPrevented) return
    void Promise.resolve(work).then()
    return work
  })
/** Whether anything you say, at any width of the window, can make it lower than what is in it, which then scrolls. (`[&_svg]:h-4` is not about it.) */
export const lowerThanContent = (className: string) => /(^|\s)([^\s&*]*:)?!?(h-|max-h-|size-|flex-(auto|\d|\[)|grow)/.test(className)
/** `classes` of ours (a pane's) without those that yours take the place of: its corners, its room at the edges, its width, its height, how high it may be. */
export const giveWay = (className: string, classes: string) => {
  const own = (what: string) => new RegExp(`(^|\\s)!?(${what})-`).test(className)
  const goes = (one: string) =>
    one.startsWith('rounded-') ? own('rounded') : one.startsWith('p-') ? own('p') : one.startsWith('w-') ? own('w|size') : one.startsWith('h-') ? own('h|size') : one.startsWith('max-h-') ? own('max-h') : (/^p[xytb]-/.test(one) && own(`p|${/[tb]/.test(one[1]) ? 'py|' : ''}${one.slice(0, 2)}`))
  return classes.split(' ').filter((one) => !goes(one)).join(' ')
}
/**
 * The height of what has no height of its own content (a board, a week), as classes: `height` unless you say one. With
 * `flex-1` it is only what the thing would like: in a row it stands beside its neighbours so high or as high as the row
 * is, and in a column it takes the room there is, however little. (`max-h-*` takes from the default and does not replace it.)
 */
export const boardHeight = (className: string, height: string, wish: string) =>
  ownHeight(className) ? '' : /(^|\s)!?(flex-(auto|\d+|\[\S+)|grow)!?(\s|$)/.test(className) ? `min-h-0 [contain:size] ${wish}` : height

// ── Rows of a list that has opened (Menu's, Select's) ───────────────────────

/** One row: 40 px, corners inside the surface's. The state of the pointer or the arrow keys is UI SDK's `data-highlighted`. */
export const ROW =
  'relative flex h-10 cursor-pointer items-center gap-2.5 rounded-2xl px-3.5 font-medium whitespace-nowrap outline-none select-none data-[disabled]:cursor-not-allowed data-[disabled]:opacity-40 data-[highlighted]:bg-current/10 [&_svg]:size-4 [&_svg]:shrink-0'
/** The surface those rows lie on: `<GlassCard {...SURFACE_CARD} className={LIST_SURFACE} />`, or a GlassPopupSurface. */
export const LIST_SURFACE = 'min-w-44 rounded-3xl p-1.5 text-[15px] text-neutral-900 outline-none dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900'

/**
 * How tall what has opened may be: as tall as the room UI SDK finds beside its control, past which its list scrolls.
 * With less than four rows of it (in a window under 480 px, less than what is always there on one side of a control)
 * it opens on the other side.
 */
export const OPENED_ROOM = 'max-h-[max(var(--available-height),min(11rem,50dvh-4rem))]'

/** What UI SDK has open over the page and Escape closes. (Not a dialog: it stands by itself. Not what is on its way out, which has had its Escape.) */
const ESCAPES = ':is([data-slot$=-content],[data-slot$=-popup])[popover][data-open]:not([data-ending-style],[data-slot$=dialog-content],[data-slot=drawer-content])'
/**
 * Whether something is open that Escape is for first: a list, a calendar, a tooltip in a window or a card of yours. UI SDK
 * hears the key at the document, after your component has. `root` is your component's own element, `at` where the key was
 * pressed: React hands on the key of a dialog that was opened from in it, too.
 */
export const openedOver = (root: Element, at: EventTarget | null = root) =>
  !root.contains(at as Node) || [...document.querySelectorAll(ESCAPES)].some((el) => !el.contains(root))

/** The bare words of a row in an element of their own, which are cut where the row is as wide as the window lets it be: words that lie in the row itself could not be. */
export const cutWords = (children: ReactNode) => {
  const parts: ReactNode[] = []
  let words = ''
  const close = () => {
    if (words.trim()) parts.push(<span key={`words-${parts.length}`} className="min-w-0 truncate">{words}</span>)
    words = ''
  }
  for (const part of Children.toArray(children)) {
    if (typeof part === 'string' || typeof part === 'number') words += part
    else close(), parts.push(part)
  }
  close()
  return parts
}

/**
 * What a server component handed over, without the wrapper it may come in. An element from there can be a
 * `react.lazy` in place of itself (in Next.js' development a plain `<a>` often is), and so is the type of
 * every component with `"use client"`. React opens it as it draws; who reads `props` or `type` before that
 * opens it here, as UI SDK does for its `render`. One that has not arrived yet is waited for (React's `use`).
 */
export function settled<T>(value: T): T {
  let own = value
  for (;;) {
    const lazy = own as { $$typeof?: symbol; _init?: (payload: unknown) => T; _payload?: unknown } | null | undefined
    if (lazy?.$$typeof !== Symbol.for('react.lazy')) return own
    let waits: PromiseLike<unknown> | undefined
    try {
      own = lazy._init!(lazy._payload)
    } catch (thrown) {
      if (typeof (thrown as PromiseLike<unknown> | null)?.then !== 'function') throw thrown
      waits = thrown as PromiseLike<unknown>
    }
    // (What it gives is not read: the next turn opens the wrapper, which is ready by then. `use`, alone of the hooks, may stand in a loop and in a function that a component calls as it draws; the linter's rule only knows it by its name.)
    if (waits) waitFor(waits)
  }
}

/** The one element of yours that a part is put on (`asChild`). Two of them, or a text, are React's own error. */
export const onlyChild = <P = unknown,>(children: unknown) => Children.only(settled(children) as ReactNode) as ReactElement<P>

/** The words on a surface that has opened, dark or light by the tone of its glass, where it is not a list of those rows (a date picker's pane, a question). */
export const SURFACE_INK = 'text-neutral-900 outline-none dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900'

// ── Rows of a list that stays on the page (GlassListbox, GlassSortableList) ──

/** 32, 40 or 48 px with `one` line, 44, 52 or 60 with `two`. */
export const LIST_ROWS = {
  sm: { row: 'gap-2 px-3 text-[13px] leading-[18px] [&_svg]:size-3.5', one: 'h-8', two: 'h-11', second: 'text-xs leading-4' },
  md: { row: 'gap-2.5 px-3.5 text-[15px] leading-5 [&_svg]:size-4', one: 'h-10', two: 'h-13', second: 'text-[13px] leading-[18px]' },
  lg: { row: 'gap-3 px-4 text-[17px] leading-6 [&_svg]:size-[18px]', one: 'h-12', two: 'h-15', second: 'text-sm leading-5' },
}
/** Their corners: the panel's less the room around the rows. */
export const ROW_CORNERS = 'rounded-[14px]'
/** What GlassItems stand in: a GlassItemGroup, or a list of another kind on a pane (GlassVirtualList). It gives them their size, their corners and the line between them. `inRows`: each stands in an `<li>` of that list's own. */
export const ItemGroup = createContext<{ size: 'sm' | 'md' | 'lg'; variant: 'panel' | 'bare'; inRows?: boolean } | null>(null)

// ── Motion ──────────────────────────────────────────────────────────────────

/**
 * How a small surface comes and goes beside its control (Tooltip's): up from 92% on Dialog's spring
 * (omega 16, zeta 0.6), out of the control it belongs to, while it fades up; out to 97% and gone in
 * 150 ms. It reads UI SDK's `data-starting-style`, `data-ending-style`, `data-instant` and `--transform-origin`.
 */
export const POP =
  'origin-(--transform-origin) [transition:opacity_.2s_ease-out,scale_.6s_linear(0,0.094,0.303,0.54,0.752,0.914,1.02,1.076,1.094,1.089,1.07,1.048,1.027,1.011,1,0.993,0.991,0.991,0.993,0.995,1)] data-[starting-style]:scale-[0.92] data-[starting-style]:opacity-0 data-[ending-style]:scale-[0.97] data-[ending-style]:opacity-0 data-[ending-style]:[transition:opacity_.15s_cubic-bezier(0.23,1,0.32,1),scale_.15s_cubic-bezier(0.23,1,0.32,1)] data-[instant]:[transition:none]! motion-reduce:scale-100!'
/** The same spring as a CSS timing function, for a move over 0.6 s of your own. */
export const SPRING = 'linear(0,0.094,0.303,0.54,0.752,0.914,1.02,1.076,1.094,1.089,1.07,1.048,1.027,1.011,1,0.993,0.991,0.991,0.993,0.995,1)'
/** A plain part that moves on the page: 250 ms, nothing under reduced motion. */
export const EASE = 'duration-[250ms] ease-[cubic-bezier(0.2,0.8,0.2,1)] motion-reduce:transition-none'
/** A chevron that turns over as what it is on opens: Accordion's 200 ms, on EASE's curve. */
export const TURNS = 'transition-[rotate] duration-200 ease-[cubic-bezier(0.2,0.8,0.2,1)] motion-reduce:transition-none'
/** EASE for `element.animate()`; ask `still()` first. */
export const SLIDE = { duration: 250, easing: 'cubic-bezier(0.2,0.8,0.2,1)' }
/** Whether the visitor asked for less motion. */
export const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches
const heights = new WeakMap<Element, Animation>()
/** Whether it is in the page to be seen: nothing around it, nor itself, is `display: none` (a tab that is not open). What changes there, or as it is shown, has nowhere to come from and nothing slides. */
export const isShown = (el: Element) => el.getClientRects().length > 0
/** How tall it is seen (px), for `slideHeight`. */
export const heightOf = (el?: HTMLElement | null) => (el && isShown(el) ? el.offsetHeight : undefined)
/**
 * What rows slide in goes from the height it was `seen` at (`heightOf`) to the one it has now, in step with them,
 * and what stands under it goes along. Half way through, `seen` is where it is then. It returns how much taller it was.
 */
export function slideHeight(el: HTMLElement, seen?: number) {
  heights.get(el)?.cancel()
  if (seen === undefined) return 0
  const height = el.offsetHeight
  if (Math.abs(seen - height) < 1 || still()) return 0
  const { flexWrap, flexDirection, alignContent } = getComputedStyle(el)
  const way: PropertyIndexedKeyframes = { height: [`${seen}px`, `${height}px`] }
  if (flexWrap !== 'nowrap' && flexDirection.startsWith('column')) {
    // A column that is lower on the way would wrap, into a second one beside it. (One that has several at rest does not go by height at all.)
    const own = el.style.flexWrap
    el.style.flexWrap = 'nowrap'
    // (Not what is on its way out: that lies where it stood.)
    const one = el.offsetHeight === height && ([...el.children] as HTMLElement[]).every((row) => row.inert || row.offsetTop + row.offsetHeight <= height + 1)
    el.style.flexWrap = own
    if (!one) return 0
    way.flexWrap = ['nowrap', 'nowrap']
    // (Lines of a row that wraps stay at its top, or they would share the room between them.)
  } else if (flexWrap === 'wrap' && alignContent === 'normal') way.alignContent = ['flex-start', 'flex-start']
  heights.set(el, el.animate(way, SLIDE))
  return seen - height
}
/** Tells the glass that is moved by that, for whom knows no engine: each host is told on every frame it stands elsewhere (`followGlass` of glass-layer.tsx is this on the engine's own frame). */
export function tellGlass(el: HTMLElement) {
  const run = heights.get(el)
  const tops = new Map<Element, number>()
  const step = () => {
    for (const host of document.querySelectorAll('[data-glass-host]')) {
      const { top } = host.getBoundingClientRect()
      if (tops.get(host) !== top && tops.has(host)) host.dispatchEvent(new Event('glass-measure'))
      tops.set(host, top)
    }
    if (run?.playState === 'running') requestAnimationFrame(step)
  }
  step()
}
/**
 * A glass host that goes to a new size or place from script: critically damped, within 2% of it by
 * 250 ms (Search's quick opening). It never swings: it goes there many times a day, or a minute.
 */
export const SETTLE = { omega: Math.sqrt(545), zeta: 1 }

// ── A value that fails its check ─────────────────────────────────────────────

/**
 * The shake of a value that fails its check: these steps of `translateX` (px) in this long (ms),
 * each step on this curve (motion's easeIn). Lué Studio's numbers: do not tune them casually.
 */
export const INPUT_SHAKE = { x: [0, -2, 2, -2, 2, 0], ms: 200, ease: 'cubic-bezier(.42,0,1,1)' }

/**
 * Starts an animation on the frame it was asked for, as motion does (its time counts from that
 * frame's start), not on the next one, where Web Animations would begin it: a frame sooner.
 */
export function startNow(animation: Animation) {
  const time = document.timeline.currentTime
  if (time !== null) animation.startTime = time
  return animation
}

/** The words over a control that a Field (`group/field`) or a fieldset around it turns off dim with it. */
export const OFF_AROUND = 'group-data-[disabled]/field:opacity-40 in-[fieldset:disabled]:opacity-40'

/**
 * A value that fails its check shakes the field (INPUT_SHAKE): on a submit (`invalid`, also
 * when it comes again for the same value) and when it is marked invalid. The two come together
 * on a first submit: the second is let go if the shake has only just begun.
 * Inside UI SDK's Field the whole Field shakes, its label and its message with the field, as the
 * card around Lué's field does; alone, the field.
 */
export function useInputShake(host: RefObject<HTMLElement | null>, shake: boolean) {
  useEffect(() => {
    const glass = host.current
    const el = glass?.closest<HTMLElement>('[data-slot="field"]') ?? glass
    if (!el || !glass || !shake) return
    let running: Animation | undefined
    const play = () => {
      if (still()) return
      if (running?.playState === 'running' && Number(running.currentTime ?? 0) < 60) return
      running?.cancel()
      running = startNow(
        el.animate(
          INPUT_SHAKE.x.map((x) => ({ transform: `translateX(${x}px)`, easing: INPUT_SHAKE.ease })),
          { duration: INPUT_SHAKE.ms },
        ),
      )
    }
    // (Heard on the glass: the input in it may be put in anew, with a `key`, or come later.)
    const WRONG = '[aria-invalid="true"]'
    const wrong = () => glass.matches(WRONG) || !!glass.querySelector(WRONG)
    let was = wrong()
    const watch = new MutationObserver(() => {
      const now = wrong()
      if (now && !was) play()
      was = now
    })
    watch.observe(glass, { subtree: true, childList: true, attributeFilter: ['aria-invalid'] })
    // (What a form reads of a Select or a Combobox stands beside it, not in it, after its list.)
    const around = glass.parentElement ?? glass
    const refused = ({ target }: Event) => {
      let beside = glass.nextElementSibling
      while (beside?.matches('[data-glass-popup]')) beside = beside.nextElementSibling
      if (target instanceof Element && (glass.contains(target) || (target === beside && target.matches('[data-slot$="-form-input"]')))) play()
    }
    around.addEventListener('invalid', refused, true)
    return () => {
      watch.disconnect()
      around.removeEventListener('invalid', refused, true)
      running?.cancel()
    }
  }, [host, shake])
}

// ── Colours ─────────────────────────────────────────────────────────────────

export type GlassTone = 'neutral' | 'blue' | 'green' | 'orange' | 'red'
/**
 * Apple's system colours, as Dialog's buttons take them. `solid` is the fill of a dot or behind a
 * mark: white on it is 3.5:1 on blue and red and 2.2:1 on green and orange, so words go on a `wash`
 * and a mark is never the only sign. `text` is words in the colour (4.5:1), `wash` a quiet ground
 * behind such words.
 */
export const TONE: Record<GlassTone, { solid: string; text: string; wash: string }> = {
  neutral: { solid: 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-900', text: 'text-neutral-900 dark:text-white in-data-[glass-tone]:text-inherit!', wash: 'bg-neutral-900/8 dark:bg-white/10' },
  blue: { solid: 'bg-[#0088ff] text-white dark:bg-[#0091ff]', text: 'text-blue-700 dark:text-blue-400 in-data-[glass-tone=light]:text-blue-700! in-data-[glass-tone=dark]:text-blue-400!', wash: 'bg-[#0088ff]/12 dark:bg-[#0091ff]/18' },
  green: { solid: 'bg-[#34c759] text-white dark:bg-[#30d158]', text: 'text-green-800 dark:text-green-400 in-data-[glass-tone=light]:text-green-800! in-data-[glass-tone=dark]:text-green-400!', wash: 'bg-[#34c759]/15 dark:bg-[#30d158]/18' },
  orange: { solid: 'bg-[#ff8d28] text-white dark:bg-[#ff9230]', text: 'text-orange-800 dark:text-orange-300 in-data-[glass-tone=light]:text-orange-800! in-data-[glass-tone=dark]:text-orange-300!', wash: 'bg-[#ff8d28]/15 dark:bg-[#ff9230]/18' },
  red: { solid: 'bg-[#ff383c] text-white dark:bg-[#ff4245]', text: 'text-red-700 dark:text-red-300 in-data-[glass-tone=light]:text-red-700! in-data-[glass-tone=dark]:text-red-300!', wash: 'bg-[#ff383c]/12 dark:bg-[#ff4245]/18' },
}

/**
 * Where the system has its own few colours (a high contrast theme) no fill of ours is seen: what is chosen has a frame
 * in its colour for that instead, round words that stay as they are, and a bar or a dot takes the colour itself.
 */
export const FRAMED = 'forced-colors:outline-2 forced-colors:outline-solid forced-colors:-outline-offset-2 forced-colors:outline-[Highlight]'
export const FILLED = 'forced-colors:bg-[Highlight]! [print-color-adjust:exact]'
/** (And a soft button has a line, and the track under a bar. A fill that says something, and its track, are printed too.) */
export const SHAPED = 'forced-colors:outline-1 forced-colors:outline-solid forced-colors:-outline-offset-1'
export const TRACED = `${SHAPED} [print-color-adjust:exact]`

/** A small thing that is picked (a filter that is on, a day, a page), with white words of 13 px or so on it: this blue carries them at 4.5:1, which the system's own does not. */
export const PICKED = `bg-[#1e6ef4] text-white ${FRAMED}`
/** The red that carries them, for the same: a tone that is on, a banner, a fall. */
export const PICKED_RED = `bg-[#df2530] text-white ${FRAMED}`
/** And the green. */
export const PICKED_GREEN = `bg-[#168529] text-white ${FRAMED}`

/**
 * The colour of an icon that is full (a star of GlassRating, the heart of GlassLikeButton), and of the line round it: darker than the fill on a light page, where yellow on
 * its own is 1.5:1 (the line is 3.9:1 or more), and the fill's own on a dark one.
 */
export const FULL: Record<GlassTone | 'yellow', string> = {
  yellow: 'text-[#a36a00] dark:text-[#ffd60a] [[data-glass-tone=light]_&]:text-[#a36a00] [[data-glass-tone=dark]_&]:text-[#ffd60a] [&_svg_*]:fill-[#ffcc00] dark:[&_svg_*]:fill-[#ffd60a]',
  orange: 'text-[#b34d00] dark:text-[#ff9230] [[data-glass-tone=light]_&]:text-[#b34d00] [[data-glass-tone=dark]_&]:text-[#ff9230] [&_svg_*]:fill-[#ff8d28] dark:[&_svg_*]:fill-[#ff9230]',
  red: 'text-[#c4161c] dark:text-[#ff4245] [[data-glass-tone=light]_&]:text-[#c4161c] [[data-glass-tone=dark]_&]:text-[#ff4245] [&_svg_*]:fill-[#ff383c] dark:[&_svg_*]:fill-[#ff4245]',
  green: 'text-[#1d7a35] dark:text-[#30d158] [[data-glass-tone=light]_&]:text-[#1d7a35] [[data-glass-tone=dark]_&]:text-[#30d158] [&_svg_*]:fill-[#34c759] dark:[&_svg_*]:fill-[#30d158]',
  blue: 'text-[#0062c4] dark:text-[#0091ff] [[data-glass-tone=light]_&]:text-[#0062c4] [[data-glass-tone=dark]_&]:text-[#0091ff] [&_svg_*]:fill-[#0088ff] dark:[&_svg_*]:fill-[#0091ff]',
  neutral: `${INK} [&_svg_*]:fill-current`,
}

/** An icon that has just been filled by a press grows by this much in the time of a press and comes back on the spring. */
export const SWELL = { by: 1.25, up: 150, ms: 750 }

// ── Glyphs ──────────────────────────────────────────────────────────────────

const GLYPHS = {
  check: 'm5 12.5 4.5 4.5L19 7.5',
  close: 'M6 6l12 12M18 6 6 18',
  plus: 'M12 5v14M5 12h14',
  minus: 'M5 12h14',
  search: 'M18 11a7 7 0 1 1-14 0 7 7 0 0 1 14 0m2 9-4-4',
  'chevron-down': 'm6 9 6 6 6-6',
  'chevron-up': 'm6 15 6-6 6 6',
  'chevron-left': 'm15 6-6 6 6 6',
  'chevron-right': 'm9 6 6 6-6 6',
  'chevrons-up-down': 'm8 9.5 4-4 4 4M8 14.5l4 4 4-4',
  'arrow-up': 'M12 19V5m-6 6 6-6 6 6',
  'arrow-down': 'M12 5v14m-6-6 6 6 6-6',
  'arrow-left': 'M19 12H5m6-6-6 6 6 6',
  'arrow-right': 'M5 12h14m-6-6 6 6-6 6',
  calendar: 'M8 3v3.5M16 3v3.5M4 10h16M6 5h12a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2',
  clock: 'M12 7.5V12l3 2M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0',
  pencil: 'M5 19l1-4L16.2 4.8a2 2 0 0 1 3 3L9 18zM14.5 6.5l3 3',
  trash: 'M4.5 7h15M9.5 7V4.8a.8.8 0 0 1 .8-.8h3.4a.8.8 0 0 1 .8.8V7M6.5 7l.8 11.2a2 2 0 0 0 2 1.8h5.4a2 2 0 0 0 2-1.8L17.5 7M10.2 11v5M13.8 11v5',
  download: 'M12 4v11m-5-5 5 5 5-5M5 19.5h14',
  upload: 'M12 16V5m-5 5 5-5 5 5M5 19.5h14',
  file: 'M13.5 3.5H7.5a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h9a2 2 0 0 0 2-2v-10zM13.5 3.5v5h5',
  backspace: 'M9.2 5.5H18a2.5 2.5 0 0 1 2.5 2.5v8a2.5 2.5 0 0 1-2.5 2.5H9.2a2.5 2.5 0 0 1-1.9-.9L2.9 12.6a1 1 0 0 1 0-1.2l4.4-5a2.5 2.5 0 0 1 1.9-.9M11 9.5l5 5M16 9.5l-5 5',
  shift: 'M12 4.5 4.5 12h4v6.5h7V12h4z',
  'caps-lock': 'M12 3 4.5 10.5h4V16h7v-5.5h4zM8.5 20h7',
  retry: 'M19.5 12a7.5 7.5 0 1 1-2.3-5.4M17.5 3v4h-4',
  undo: 'M8.5 5 4.5 9l4 4M4.5 9H14a5 5 0 0 1 0 10h-3.5',
  rotate: 'M20 12a8 8 0 1 1-2.6-5.9L20 8.5M20 4v4.5h-4.5',
  more: 'M5.5 12h.01M12 12h.01M18.5 12h.01',
  copy: 'M9 11a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2h-7a2 2 0 0 1-2-2zM5.5 15A1.5 1.5 0 0 1 4 13.5V6a2 2 0 0 1 2-2h7.5A1.5 1.5 0 0 1 15 5.5',
  grip: 'M9 6h.01M15 6h.01M9 12h.01M15 12h.01M9 18h.01M15 18h.01',
  play: 'M8 5.5v13l10.5-6.5z',
  pause: 'M9 5.5v13M15 5.5v13',
  info: 'M12 11v5.5m0-9h.01M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0',
  success: 'm8 12.3 2.8 2.8L16 9.6M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0',
  warning: 'M12 9v4.2m0 3.3h.01M10.4 4.3 2.9 17.2A1.9 1.9 0 0 0 4.5 20h15a1.9 1.9 0 0 0 1.6-2.8L13.6 4.3a1.9 1.9 0 0 0-3.2 0',
  error: 'M12 7.5v5.2m0 3.3h.01M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0',
} as const

export type GlyphName = keyof typeof GLYPHS

/** The kit's few marks, drawn as Select's and Menu's are: one line, round ends, 16 px or a `size-*` of yours. Your own icons are yours to bring. */
export function Glyph({ name, className = '', strokeWidth }: { name: GlyphName; className?: string; strokeWidth?: number }) {
  // (Dots are strokes of no length: they take a heavier pen. A direction turns with the text's.)
  const dots = name === 'more' || name === 'grip'
  const turns = /-(left|right)$|^undo$/.test(name) ? 'rtl:-scale-x-100' : ''
  const size = /(^|\s)!?size-/.test(className) ? '' : 'size-4'
  return (
    <svg aria-hidden viewBox="0 0 24 24" fill={name === 'play' ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth={strokeWidth ?? (dots ? 3 : name === 'check' ? 2.4 : 2)} strokeLinecap="round" strokeLinejoin="round" className={`${size} shrink-0 ${turns} ${className}`}>
      <path d={GLYPHS[name]} />
    </svg>
  )
}

// ── What a browser remembers ────────────────────────────────────────────────

/** Whether what is shown once (a banner, a tour) was closed in this browser, under this name. Where nothing is kept (a private window), it comes back. */
export const isKept = (key?: string) => {
  try {
    return !!key && localStorage.getItem(key) === 'closed'
  } catch {
    return false
  }
}
/** Remembers that it was. */
export const keep = (key: string) => {
  try {
    localStorage.setItem(key, 'closed')
  } catch {}
}

// ── Hooks ───────────────────────────────────────────────────────────────────

/**
 * A value that is yours (`value` given) or the component's own (`initial`, then what was chosen), as
 * every control of the kit takes it. `undefined` says that it is not yours, so a control that can be
 * empty takes `null` (or an empty string) for "none", and says so on its `value`.
 */
export function useValue<T>(value: T | undefined, initial: T, onChange?: (value: T) => void) {
  const [own, setOwn] = useState(initial)
  const controlled = value !== undefined
  // (Yours until it is `undefined`: what is shown then stays, as UI SDK keeps it for the form.)
  if (controlled && !Object.is(own, value)) setOwn(value)
  const latest = useRef(onChange)
  latest.current = onChange
  const set = useCallback(
    (next: T) => {
      setOwn(next)
      latest.current?.(next)
    },
    [],
  )
  return [controlled ? value : own, set] as const
}

/** How long a parent that keeps the text may take to answer before what was written is taken for refused (ms). */
const ANSWER = 300
/**
 * For a field that keeps its own text beside a `value` of yours: that may answer late (a transition, a request),
 * when more has been written. Gives the function that is told each new text, before your handler is. `put` makes
 * the text what `value` says: another one than was told, or one that was refused. (`waits`: some was still on its way.)
 */
export function useAnswers<T>(value: T | undefined, now: () => T, put: (waits: boolean) => void) {
  // (`prompt`: this parent has answered at once.)
  const told = useRef({ all: [] as T[], turn: 0, value, prompt: false, drawn: true })
  const [turn, setTurn] = useState(0)
  // (Whether React is through with all that waits, a transition of the parent's too: on a slow machine that is late, and no refusal.)
  const through = useDeferredValue(turn) === turn
  useLayoutEffect(() => {
    const t = told.current
    const said = t.turn !== turn
    const moved = t.value !== value
    Object.assign(t, { turn, value })
    if (said) t.drawn = true
    if (value === undefined) return
    const back = () => {
      const waits = t.all.length > 0
      t.all = []
      put(waits)
    }
    if (moved) {
      const echo = t.all.indexOf(value)
      // (Not what was said here: it is a text of the parent's own.)
      if (echo < 0 && value !== now()) back()
      else t.all.splice(0, echo < 0 ? t.all.length : echo + 1)
      if (said && !t.all.length) t.prompt = true
    }
    if (!t.all.length || value === now()) return
    // One that answers at once and has not is one that refused; another is given a moment.
    if (t.prompt && said && !moved) return back()
    if (!through) return
    const timer = setTimeout(() => flushSync(back), ANSWER)
    return () => clearTimeout(timer)
  }, [value, turn, through])
  return (text: T) => {
    if (value === undefined) return
    const t = told.current
    t.all.push(text)
    t.drawn = false
    setTurn((n) => n + 1)
    // (React draws a move of the pointer later, maybe with what you set a frame after it: that would look like an answer at once.)
    queueMicrotask(() => t.drawn || flushSync(() => setTurn((n) => n + 1)))
  }
}

/**
 * A value as it is seen and as the next change starts from (`now`, before a render does): yours, but for the moment between
 * what was done to it here and your answer, which may come late, and back to yours where you refuse. For a list or a choice
 * that is changed twice before it is answered once; `useValue` is for the rest.
 */
export function useHeld<T>(given: T | undefined, first: T, onChange?: (value: T) => void) {
  const [seen, setSeen] = useState(given === undefined ? first : given)
  const now = useRef(seen)
  const tell = useAnswers(
    given,
    () => now.current,
    () => {
      if (given === undefined) return
      now.current = given
      setSeen(given)
    },
  )
  const latest = useRef({ tell, onChange })
  latest.current = { tell, onChange }
  const change = useCallback((next: T) => {
    now.current = next
    setSeen(next)
    latest.current.tell(next)
    latest.current.onChange?.(next)
  }, [])
  return [seen, change, now] as const
}

type OnInput<E> = DOMAttributes<E>['onInput']
/**
 * The text of a field while a letter is on its way. UI SDK hears of a letter at the field itself, React only
 * at the root of the page, and what one of the two is told may render the field in between: React would write
 * the old `value` over the letter and then have no change to tell of. So from the letter until React has told
 * of it, a render leaves the field as it is; after that the value is yours again, taken or refused.
 */
function useTyped<E extends HTMLInputElement | HTMLTextAreaElement>(value: ComponentProps<'input'>['value'], onInputCapture: OnInput<E>, onInput: OnInput<E>) {
  const typing = useRef<E | null>(null)
  const kept = useRef(false)
  const [, again] = useState(0)
  const done = () => {
    typing.current = null
    if (!kept.current) return
    kept.current = false
    again((n) => n + 1)
  }
  if (value !== undefined && typing.current) {
    kept.current = true
    value = typing.current.value
  }
  return {
    // (`null`, as a server says that there is none, is an empty text: React would leave the old one there.)
    value: value === null ? '' : value,
    onInputCapture: (event: Parameters<NonNullable<OnInput<E>>>[0]) => {
      typing.current = event.currentTarget
      // (Somebody on the way may stop the event: React never hears of it then.)
      setTimeout(done)
      onInputCapture?.(event)
    },
    onInput: (event: Parameters<NonNullable<OnInput<E>>>[0]) => {
      done()
      onInput?.(event)
    },
  }
}
/** The native input and textarea of every field whose `value` may be yours: what goes in the `render` of UI SDK's. */
export const TypedInput = ({ value, onInputCapture, onInput, ...rest }: ComponentProps<'input'>) => <input {...rest} {...useTyped(value, onInputCapture, onInput)} />
export const TypedTextarea = ({ value, onInputCapture, onInput, ...rest }: ComponentProps<'textarea'>) => <textarea {...rest} {...useTyped(value, onInputCapture, onInput)} />

/**
 * The same for a field that keeps its own text and is told of another in an effect: whether the browser has written in
 * `field` and React has not told of it yet. That effect waits then, or the letter would be gone; who hears of it sets it back.
 */
export function useLetter(field: RefObject<HTMLElement | null>) {
  const comes = useRef(false)
  useEffect(() => {
    const el = field.current
    const note = () => {
      comes.current = true
      setTimeout(() => (comes.current = false))
    }
    el?.addEventListener('input', note, true)
    return () => el?.removeEventListener('input', note, true)
  }, [field])
  return comes
}

const never = () => () => {}
/** The page's `body`, for what is to stand in it and not where it is written. `undefined` on the server and in the first render, so that both write the same. */
export const usePageBody = () => useSyncExternalStore<HTMLElement | undefined>(never, () => document.body, () => undefined)
/** True while React takes over what the server wrote, and false in a page that the browser made. */
export const useWritten = () => useSyncExternalStore(never, () => false, () => true)

/**
 * What something that closes still says on its way out: what it was given last while it was open. An error
 * that is taken away closes its alert, and the words would be gone from it before it is.
 */
export function useAsOpen<T>(open: boolean, given: T): T {
  const last = useRef(given)
  if (open) last.current = given
  return open ? given : last.current
}
/** The same for what a popup holds, in the popup. */
export function AsOpen({ open, children }: { open: boolean; children: ReactNode }) {
  return <Going open={open}>{useAsOpen(open, children)}</Going>
}

const Goes = createContext(false)
/**
 * Around what something holds that can close, and says that it does. What is held is kept as it was (above), so a
 * dialog in it that you shut in the same moment is still told `open`: it, and all else that opens from in here,
 * however deep, goes by this instead, or it would stand there whole until it is gone in one frame.
 */
export function Going({ open, children }: { open: boolean; children: ReactNode }) {
  const around = useContext(Goes)
  return <Goes.Provider value={around || !open}>{children}</Goes.Provider>
}
/** Whether what this stands in is closing. Whatever opens over the page is closed then, whatever its own `open` says. */
const useGoes = () => useContext(Goes)
/**
 * That, for what keeps its `open` with `useValue`: whether it is open now. As it goes along it is shut for good (`close`
 * is told, once), or it would stand there by itself the next time that what it is in is opened.
 */
export function useOpenAlong(open: boolean, close?: () => void) {
  const goes = useGoes()
  const latest = useRef(close)
  latest.current = close
  useLayoutEffect(() => {
    if (goes && open) latest.current?.()
  }, [goes, open])
  return open && !goes
}
/**
 * The same for the options of a part of UI SDK that opens: one with an `open` of yours is shown shut and you are told
 * (`onOpenChange`, as UI SDK would, which has nothing left to say by then), one that keeps it itself is shut by its
 * controller (yours, or one that `make` makes).
 */
export function useGoesAlong<C extends object, T extends { open?: boolean; controller?: C }>(options: T, make: () => C) {
  const goes = useGoes()
  const [own] = useState(make)
  const controller = options.controller ?? own
  const yours = options.open !== undefined
  const { onOpenChange } = options as { onOpenChange?: (open: boolean, details: object) => void }
  const open = useOpenAlong(!!options.open, () => onOpenChange?.(false, { reason: 'imperative', source: 'programmatic', canceled: false, cancel: () => {} }))
  useLayoutEffect(() => {
    if (goes && !yours) (controller as { close?: () => unknown }).close?.()
  }, [goes, yours, controller])
  return { ...options, controller, ...(yours ? { open } : null) }
}

// ── Forms in panes ──────────────────────────────────────────────────────────

/** What a `<form method="dialog">` closes: a dialog of any kind, a hover card, the panel of a menu. */
export const PANES = '[role=dialog],[role=alertdialog],[data-slot=hover-card-content],[data-glass-popup]'
/**
 * Whether a pane is asked to close by the submit of a form in another one that stands in it. That one has closed by it already,
 * and as soon as it has UI SDK takes the form for the next pane's, all the way out. (The way the event goes is asked, and
 * not the page: what has closed may be out of it by now.)
 */
export const isInnerSubmit = ({ reason, event }: { reason: string; event?: Event }) => {
  if (reason !== 'close-press' || event?.type !== 'submit' || !event.currentTarget) return false
  const path = event.composedPath()
  return path.slice(0, path.indexOf(event.currentTarget)).some((el) => el instanceof Element && el.matches(PANES))
}

// ── What opens out of a pane ────────────────────────────────────────────────

type Hold = {
  /** On what the pane holds (`onFocusCapture`): React brings the focus in whatever opened out of it through here, wherever that stands in the page. */
  onFocusCapture: (event: FocusEvent) => void
  /** For what opened out of it and is no part of UI SDK (GlassFloatingWindow): a press in it is none outside the pane. */
  own: (el: Element) => () => void
}
const Holds = createContext<Hold | null>(null)
/** Around the pane and its trigger, with what `useHoldsFocus` gives. */
export const Holding = Holds.Provider
export const useHold = () => useContext(Holds)

/**
 * For a pane that shuts when the focus leaves it (a popover, a hover card) and holds what you like: a sheet that a button
 * of yours opens in it stands in the page's `body`, where UI SDK cannot tell whose it is. It would shut the pane, and
 * the sheet in it goes along before it is seen. React knows whose it is: while the focus is in there, it has not left.
 */
export function useHoldsFocus<V, D extends { reason: string; event?: Event; cancel: () => void }>(onOpenChange?: (open: V, details: D) => void) {
  const around = useHold()
  /** Where the focus is, while it is in something that opened out of the pane; and the event that said so. */
  const away = useRef<{ el: Element; event: Event } | null>(null)
  const [owned] = useState(() => new Set<Element>())
  const hold = useMemo<Hold>(
    () => ({
      onFocusCapture: ({ target, currentTarget, nativeEvent }) => {
        away.current = target.closest('[popover]') === currentTarget.closest('[popover]') ? null : { el: target, event: nativeEvent }
      },
      own: (el) => {
        owned.add(el)
        const release = around?.own(el)
        return () => {
          owned.delete(el)
          release?.()
        }
      },
    }),
    [owned, around],
  )
  const change = (open: V, details: D) => {
    const { reason, event } = details
    const there = away.current
    const held =
      reason === 'focus-out'
        ? !!there && event === there.event
        : reason === 'outside-press'
          ? [...owned].some((el) => el.contains(event?.target as Node | null))
          : // (The pointer goes from a hover card to the sheet that it opened, or the visitor to another window and back.)
            (reason === 'trigger-hover' || reason === 'window-blur') && !!there && there.el === document.activeElement
    if (!open && (held || isInnerSubmit(details))) details.cancel()
    else onOpenChange?.(open, details)
  }
  return [change, hold] as const
}

// ── A finger whose target goes ──────────────────────────────────────────────

/** What stands over the page and shuts at a press beside it. */
const LAYER = '[data-slot$=-content],[data-slot$=-popup],[role=dialog],[role=alertdialog],[popover]'
/**
 * UI SDK judges a finger's press at its click, by what the finger came down on. That may have left the page by then: a letter or an icon
 * that the button has swapped, a figure that rolls, a picture that is over. Out of the page it is in no pane, so the press would count
 * as one beside the pane it was made in, shut that, and never reach the button. So UI SDK is told, before it hears the click, that the
 * finger is on the pane; nothing else hears of it. (This listens from the start, and so before UI SDK, which begins with its first pane.)
 */
if (typeof window !== 'undefined') {
  let began: EventTarget[] = []
  addEventListener('pointerdown', (event) => void (event.isTrusted && (began = event.pointerType === 'touch' ? event.composedPath() : [])), { capture: true, passive: true })
  addEventListener(
    'click',
    (event) => {
      const [target, ...around] = began
      began = []
      if (!event.isTrusted || !(target instanceof Node) || target.isConnected) return
      const pane = around.find((el): el is Element => el instanceof Element && el.isConnected && el.matches(LAYER))
      if (!pane) return
      addEventListener('pointerdown', (told) => told.stopImmediatePropagation(), { capture: true, once: true })
      pane.dispatchEvent(new PointerEvent('pointerdown', { pointerType: 'touch', button: -1, clientX: event.clientX, clientY: event.clientY, bubbles: true, composed: true }))
    },
    true,
  )
}

// ── Double clicks ───────────────────────────────────────────────────────────

/** The last two clicks on the page, the newest first, and all that each of them went through (what was pressed may be gone by the next). */
let clicks: { click: Event; at: number; x: number; y: number; path: EventTarget[] }[] = []
const note = (event: globalThis.MouseEvent) => {
  clicks = [{ click: event, at: event.timeStamp, x: event.clientX, y: event.clientY, path: event.composedPath() }, ...clicks.slice(0, 1)]
}
/** For whatever opens over the button that opens it: the clicks are kept from here on. (Heard once for all: the page takes the same listener only once.) */
export function useClicks() {
  useEffect(() => addEventListener('click', note, true), [])
}

/** A press this soon after another (ms), and this near to it (px), is the second half of a double click. */
const DOUBLE = { time: 400, way: 10 }
/**
 * Whether a press is the second half of a double click on the button that opened the pane. The first half has opened it, and
 * this one lands on the dim, or on an answer that has come up under the pointer: it is meant for neither.
 * (A click that a script sends is always meant: a test presses the next thing at once, and its clicks have no place, so all are near.)
 */
const isSecondHalf = (event: Event, pane?: Element) =>
  event.isTrusted &&
  'clientX' in event &&
  clicks.some(({ click, at, x, y, path }) => {
    const since = event.timeStamp - at
    // (Itself it has not followed. By the time alone that can't be told: a careful browser gives all presses of a tenth of a second the same.)
    return click !== event && since >= 0 && since < DOUBLE.time && !(pane && path.includes(pane)) && Math.hypot(x - (event as PointerEvent).clientX, y - (event as PointerEvent).clientY) < DOUBLE.way
  })
/** What opens over a pane and holds choices or a question: a list, a menu, a calendar. (What only says something is none, and a dialog on a dialog shields it itself.) */
const OVER = ':is([data-slot$=-content],[data-slot$=-popup]):popover-open:not([data-slot=tooltip-content],[data-slot=hover-card-content],[data-slot$=dialog-content],[data-slot=drawer-content])'
/**
 * Whether this press shuts something that has opened out of the pane. UI SDK tells every layer it is outside of, so that with a
 * list open one press on the dim would shut the form under it too, and what is written in it is lost. As with Escape, it is
 * for the uppermost alone. (That one is on its way out by now, without its `data-open`, or it still stands: in the pane, or,
 * out of a Sheet, after it in the page.)
 */
const isForAnother = () => {
  const sheet = document.querySelector('[data-slot=drawer-viewport][data-open]')
  return [...document.querySelectorAll(OVER)].some(
    (el) =>
      !el.hasAttribute('data-open') ||
      el.parentElement?.closest('[data-slot$=dialog-content],[data-slot=drawer-content]') ||
      (sheet && sheet.compareDocumentPosition(el) & Node.DOCUMENT_POSITION_FOLLOWING),
  )
}
/** For the `onOpenChange` of a dialog: `onOpenChange` hears nothing of such a press on the dim, nor of one that shuts a list in it, nor of a form that another pane in it has closed by. */
export const heedless =
  <D extends { reason: string; event?: Event; cancel: () => void }>(onOpenChange?: (open: boolean, details: D) => void) =>
  (open: boolean, details: D) =>
    !open && (isInnerSubmit(details) || (details.reason === 'outside-press' && (isForAnother() || (details.event && isSecondHalf(details.event))))) ? details.cancel() : onOpenChange?.(open, details)
/** For the dim: a finger's press on it does not take the focus out of the pane, where the pane stays. (UI SDK sees to a mouse's.) */
export const KEEPS_FOCUS = { onMouseDown: (event: { preventDefault: () => void }) => event.preventDefault() }
/** For its pane, on the way down (`onClickCapture`): none of its buttons does. (A key's click has no `detail`: it is always meant.) */
export const heedlessClick = (event: globalThis.MouseEvent | MouseEvent<HTMLElement>) => {
  const pane = event.currentTarget as HTMLElement
  // (React hands on the clicks in what has opened from it, too: those are not its own.)
  if (!event.detail || !pane.contains(event.target as Node) || !isSecondHalf('nativeEvent' in event ? event.nativeEvent : event, pane)) return
  event.preventDefault()
  event.stopPropagation()
}

// ── The click after a finger ────────────────────────────────────────────────

const taps = new WeakMap<Element, () => void>()
/**
 * For what closes, goes or moves as a finger is lifted (`pointerup`). After that the browser sends a click, to whatever lies
 * under the finger by then: the page, once a pane is gone from over it. Call what this gives as it goes, and none is sent.
 * It cancels the `touchend`, which comes after the `pointerup` and before the click: no click and no mouse event follow one that is
 * cancelled (the Touch Events specification, in Safari as elsewhere). It listens from the start and not once it is needed, for a browser
 * asks as the finger comes down whether anything can cancel its touch. And it is never taken off: what goes with the finger still on it
 * hears the `touchend` out of the page.
 * `gone` is asked then too, for what others take away or move.
 */
export function ownsTap(el: HTMLElement, gone?: (touch: Touch) => boolean) {
  const known = taps.get(el)
  if (known) return known
  let spent = false
  el.addEventListener('touchstart', () => void (spent = false), { capture: true, passive: true })
  el.addEventListener(
    'touchend',
    (event) => {
      if ((spent || gone?.(event.changedTouches[0])) && event.cancelable) event.preventDefault()
      spent = false
    },
    { passive: false },
  )
  const spend = () => void (spent = true)
  taps.set(el, spend)
  return spend
}
/** The key that has held it to the end is still down: whatever has the focus now (a dialog that shut gave it back) is not pressed by it. */
export function spendKey(el: HTMLElement, code: string) {
  const on = (event: KeyboardEvent) => {
    if (event.type === 'keydown' && !event.repeat) return done()
    if (event.target !== el) {
      event.preventDefault()
      event.stopImmediatePropagation()
    }
    if (event.type === 'keyup' && event.code === code) done()
  }
  const done = () => {
    removeEventListener('keydown', on, true)
    removeEventListener('keyup', on, true)
    removeEventListener('blur', done)
  }
  addEventListener('keydown', on, true)
  addEventListener('keyup', on, true)
  addEventListener('blur', done)
}

/**
 * For a control that has answered by the time the finger is lifted, and has no use for the click: its page may have taken it away or
 * moved it for that (the last one of a row's count, a switch that opens something over itself). The click is only sent where the control still is.
 */
export const keepsTap = (el: HTMLElement | null) =>
  void (
    el &&
    ownsTap(el, ({ clientX, clientY }) => {
      const at = el.isConnected && document.elementFromPoint(clientX, clientY)
      return !at || !el.contains(at)
    })
  )

/**
 * Whether `el` goes along as `box` (the page, or a box around it) is scrolled, so that nothing of it goes by
 * under `el`: `el` stands in a scroll box of its own further in, or is `absolute` in a frame, beside what
 * scrolls there. What is `fixed`, or `sticky`, itself or by something around it, stays where it is.
 */
export function goesWith(el: Element, box: Element) {
  if (!box.contains(el)) return false
  let loose = false
  let held = false
  for (let at: Element | null = el; at && at !== box; at = at.parentElement) {
    const { position, overflowY } = getComputedStyle(at)
    if (at !== el && /auto|scroll/.test(overflowY) && at.scrollHeight > at.clientHeight) return true
    if (position === 'fixed') return false
    if (position === 'sticky') held = true
    if (position === 'absolute') loose = true
  }
  return loose && !held
}

/**
 * For a bar that stays while the page goes by, on what holds its controls. A page keeps room free at its ends for
 * what is jumped to (`scroll-pt-20`), and to a browser a button that is stuck in that room is one that is out of
 * sight: at each focus in the bar Chromium moves the page by half a window. So what is in the bar takes that room
 * back, exactly as much as the page keeps (`useStays` measures it), and one that has gone by is still gone back to.
 * (What opens out of the bar lies in it, and is no part of it.)
 */
export const STAYS = '**:[scroll-margin-block:calc(-1*var(--glass-stays-top,0px))_calc(-1*var(--glass-stays-bottom,0px))] [&_:is([popover],dialog)]:[--glass-stays-top:0px] [&_:is([popover],dialog)]:[--glass-stays-bottom:0px]'
/** With it, on a box in the bar that scrolls by itself: there what STAYS takes away is given back. */
export const STAYS_IN = '[scroll-padding-block:var(--glass-stays-top,0px)_var(--glass-stays-bottom,0px)]'
/** How much room the page, or the box around `root` that scrolls, keeps free at its ends, on `root` as `--glass-stays-top` and `-bottom`: where `root` stays, by itself or by something around it. `there` is whether it is on the page. */
export function useStays(root: RefObject<HTMLElement | null>, there = true) {
  useLayoutEffect(() => {
    const el = root.current
    if (!el || !there) return
    const measure = () => {
      let stays = false
      let room = ['0px', '0px']
      for (let at: Element | null = el; at; at = at.parentElement) {
        const { position, overflowY, scrollPaddingTop, scrollPaddingBottom } = getComputedStyle(at)
        // (What is `fixed` moves no page.)
        if (position === 'fixed') break
        if (position === 'sticky') stays = true
        // (The page's own is said on `<html>`, whatever `<body>` says of its overflow.)
        const page = at === document.documentElement
        if (!page && (at === el || at === document.body || !/auto|scroll/.test(overflowY))) continue
        const high = page ? innerHeight : at.clientHeight
        // (`auto`, a length, or a share of the box.)
        if (stays) room = [scrollPaddingTop, scrollPaddingBottom].map((size) => `${Math.round((parseFloat(size) || 0) * (size.endsWith('%') ? high / 100 : 1))}px`)
        break
      }
      el.style.setProperty('--glass-stays-top', room[0])
      el.style.setProperty('--glass-stays-bottom', room[1])
    }
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [root, there])
}

/** A scroll shorter than this (px) says nothing about which way one is going. */
const SCROLLED = 8
/** Whether the page, or the box that `root` floats over, is on its way down. `onScroll` is told how far down that page is, each time it scrolls (GlassNavbar). */
export function useScrolledDown(root: RefObject<HTMLElement | null>, on: boolean, onScroll?: (at: number) => void) {
  const [down, setDown] = useState(false)
  const told = useRef(onScroll)
  told.current = onScroll
  useEffect(() => {
    if (!on) return
    const last = new WeakMap<Element, number>()
    const hear = (event: Event) => {
      const el = root.current
      const page = document.scrollingElement
      const box = event.target instanceof Element ? event.target : page
      if (!el || !box || el.contains(box) || goesWith(el, box)) return
      if (box !== page) {
        const a = box.getBoundingClientRect()
        const b = el.getBoundingClientRect()
        if (b.left < a.left || b.right > a.right || b.top < a.top || b.bottom > a.bottom) return
      }
      // (Pulled past its ends, a page on a phone comes back by itself.)
      const at = Math.max(0, Math.min(box.scrollTop, box.scrollHeight - box.clientHeight))
      told.current?.(at)
      const from = last.get(box) ?? (last.set(box, at), at)
      if (at > 0 && Math.abs(at - from) < SCROLLED) return
      last.set(box, at)
      setDown(at > from)
    }
    window.addEventListener('scroll', hear, { capture: true, passive: true })
    return () => {
      window.removeEventListener('scroll', hear, { capture: true })
      setDown(false)
    }
  }, [root, on])
  return down
}
/** Your `ref` and its own on one element. (The same function from render to render, or a `ref` of yours that is one would be called on each of them.) */
export const useBoth = <T extends HTMLElement>(yours: Ref<T> | undefined, own: RefObject<T | null>) =>
  useCallback(
    (el: T | null) => {
      own.current = el
      if (typeof yours === 'function') return yours(el)
      if (yours) yours.current = el
    },
    [yours, own],
  )

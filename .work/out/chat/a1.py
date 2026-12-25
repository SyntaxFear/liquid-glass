from ed import ed
ed('glass-marker.tsx',
(r"""there
// may be one for every day of a year.""",r"""there
// may be one for every day of a year; on dark glass it is dark, whatever the page is."""),
(r"import { EDGE, FOCUS, INK,",r"import { FOCUS, INK,"),
(r"export type GlassMarkerProps = {",r"""/**
 * A pill over words that go by, frosted by CSS: dark or light by the page, and by the glass around it where
 * there is any. (GlassMessage's actions lie on it too, under a finger.)
 */
export const FROST_PILL =
  'rounded-full border border-black/8 bg-white/75 shadow-[0_1px_2px_rgb(0_0_0/0.05)] backdrop-blur-md backdrop-saturate-150 dark:border-white/8 dark:bg-[#2c2d31]/75 [[data-glass-tone=light]_&]:border-black/8 [[data-glass-tone=light]_&]:bg-white/75 [[data-glass-tone=dark]_&]:border-white/8 [[data-glass-tone=dark]_&]:bg-[#2c2d31]/75'

export type GlassMarkerProps = {"""),
(r"pointer-events-auto min-w-0 truncate rounded-full border bg-white/75 px-3 text-[13px] leading-[26px] font-medium shadow-[0_1px_4px_rgb(0_0_0/0.06)] backdrop-blur-md backdrop-saturate-150 dark:bg-[#2c2d31]/75 ${EDGE} ${tone",r"pointer-events-auto min-w-0 truncate px-3 text-[13px] leading-[26px] font-medium ${FROST_PILL} ${tone"),
(r"""    <button
      type="button"
      className={`relative shrink-0""",r"""    // kit-ok: a word in a line of small text and as tall as it: a soft button of 28 px would push the lines apart
    <button
      type="button"
      data-glass-pick=""
      className={`relative shrink-0"""),
)
ed('glass-message.tsx',
(r"theirs at the start on a soft fill;",r"theirs at the start on a thin white plate;"),
(r"import { GlassMarkerAction } from",r"import { FROST_PILL, GlassMarkerAction } from"),
(r"import { EDGE, FOCUS, Glyph, INK, PICKED, POP, PRESS, QUIET, SOFT, SPRING, TONE } from './glass-parts'",r"""import { FOCUS, Glyph, INK, PICKED, PLATE, POP, PRESS, QUIET, SPRING, TONE } from './glass-parts'
import { GlassSoftButton } from './glass-soft-button'"""),
(r"/** A small round button for `actions`: an icon and its name. */",r"/** A small round button for `actions`: an icon and its name, on GlassSoftButton's `sm`. */"),
(r"""    <button
      type="button"
      aria-label={label}
      title={label}
      className={`relative grid size-7 shrink-0 cursor-pointer place-items-center rounded-full before:absolute before:-inset-x-0.5 before:-inset-y-1.5 disabled:cursor-not-allowed disabled:opacity-40 [&_svg]:size-3.5 ${SOFT} ${PRESS} ${FOCUS} ${className}`}
      {...rest}
    >
      {children}
    </button>""",r"""    <GlassSoftButton size="sm" iconOnly aria-label={label} title={label} className={className} {...rest}>
      {children}
    </GlassSoftButton>"""),
(r"""        const side = (bubble.closest<HTMLElement>(ONE)?.dataset.glassMessage === 'me') === (getComputedStyle(bubble).direction === 'rtl') ? `0 ${wide}px` : `0 0`
        const from = `inset(${side} ${Math.max(0, box.height - dots.height)}px ${side === '0 0' ? wide : 0}px round ${far})`
        if (!still) bubble.animate([{ clipPath: from }, { clipPath: `inset(0 0 0 0 round ${far})` }]""",r"""        const toRight = (bubble.closest<HTMLElement>(ONE)?.dataset.glassMessage === 'me') === (getComputedStyle(bubble).direction === 'rtl')
        // (A plate's thin line and its hair of shadow lie outside its box, and are not cut.)
        const out = -3
        const from = `inset(${out}px ${out + (toRight ? wide : 0)}px ${out + Math.max(0, box.height - dots.height)}px ${out + (toRight ? 0 : wide)}px round ${far})`
        if (!still) bubble.animate([{ clipPath: from }, { clipPath: `inset(${out}px round ${far})` }]"""),
(r"/** One emoji and how many gave it, on the edge of the bubble. One that comes later lands there. */",r"""/** What stands on the edge of a bubble, half on it: opaque, as the disc on Toast's corner is, and with its hair of shadow. */
const ON_EDGE =
  'shadow-[0_0_0_0.5px_rgb(0_0_0/0.12),0_2px_6px_rgb(0_0_0/0.12)] dark:shadow-[0_0_0_0.5px_rgb(255_255_255/0.2),0_2px_6px_rgb(0_0_0/0.3)] [[data-glass-tone=light]_&]:shadow-[0_0_0_0.5px_rgb(0_0_0/0.12),0_2px_6px_rgb(0_0_0/0.12)] [[data-glass-tone=dark]_&]:shadow-[0_0_0_0.5px_rgb(255_255_255/0.2),0_2px_6px_rgb(0_0_0/0.3)]'
const FACE = {
  // kit-ok: opaque, as Toast's disc: it lies half on the bubble and half on the page
  theirs: 'bg-white dark:bg-neutral-800 [[data-glass-tone=light]_&]:bg-white [[data-glass-tone=dark]_&]:bg-neutral-800',
  mine: 'bg-[color-mix(in_srgb,#0088ff_14%,#fff)] dark:bg-[color-mix(in_srgb,#0091ff_30%,#262626)] [[data-glass-tone=light]_&]:bg-[color-mix(in_srgb,#0088ff_14%,#fff)] [[data-glass-tone=dark]_&]:bg-[color-mix(in_srgb,#0091ff_30%,#262626)]',
}

/** One emoji and how many gave it, on the edge of the bubble. One that comes later lands there. */"""),
(r"""rounded-full border px-1.5 text-[13px] leading-none font-medium tabular-nums ${
    mine ? `border-[#0088ff]/40 bg-[color-mix(in_srgb,#0088ff_14%,#fff)] dark:bg-[color-mix(in_srgb,#0091ff_30%,#1c1d20)] ${TONE.blue.text}` : `bg-white dark:bg-[#2c2d31] ${EDGE} ${INK}`
  }`""",r"""rounded-full px-2 text-[13px] leading-none font-medium tabular-nums ${ON_EDGE} ${mine ? `${FACE.mine} ${TONE.blue.text}` : `${FACE.theirs} ${INK}`}`"""),
(r"""    <button ref={pill as RefObject<HTMLButtonElement>} type="button" title""",r"""    // kit-ok: a count of 24 px on the bubble's edge, opaque, which no soft button is
    <button ref={pill as RefObject<HTMLButtonElement>} type="button" data-glass-pick="" title"""),
(r"fill: `${TONE.neutral.wash} ${INK}` }",r"fill: `${PLATE} ${INK}` }"),
(r"none they lie on a small panel over it,",r"none they lie on Marker's frosted pill over it,"),
(r"items-center gap-1 rounded-full border border-black/10 bg-white p-1 opacity-0 shadow-lg transition",r"items-center gap-1 p-1 opacity-0 transition"),
(r"starting:opacity-0! dark:border-white/15 dark:bg-[#2c2d31] [@media(hover:hover)]:inset-y-0 [@media(hover:hover)]:mb-0 [@media(hover:hover)]:border-0 [@media(hover:hover)]:bg-transparent [@media(hover:hover)]:p-0 [@media(hover:hover)]:shadow-none group",r"starting:opacity-0! [@media(hover:hover)]:inset-y-0 [@media(hover:hover)]:mb-0 [@media(hover:hover)]:border-0! [@media(hover:hover)]:bg-transparent! [@media(hover:hover)]:p-0 [@media(hover:hover)]:shadow-none! [@media(hover:hover)]:[backdrop-filter:none]! group"),
(r"<div className={`${TRAY} ${s.tray}",r"<div className={`${FROST_PILL} ${TRAY} ${s.tray}"),
)
ed('glass-message-scroller.tsx',(r"transition-[padding] duration-[320ms] motion-reduce",r"transition-[padding] duration-[250ms] motion-reduce"))
ed('glass-attachment.tsx',
(r"import { useSideFade } from './glass-side-fade'",r"""import { useSideFade } from './glass-side-fade'
import { GlassSoftButton } from './glass-soft-button'"""),
(r"thumb: 'size-12 rounded-lg'",r"thumb: 'size-12 rounded-[8px]'"),
(r"thumb: 'size-9 rounded-md'",r"thumb: 'size-9 rounded-[6px]'"),
(r"mark: string; kind: string }> = {",r"mark: string; kind: string; reach: string }> = {"),
(r"kind: 'sr-only' },",r"kind: 'sr-only', reach: 'before:absolute before:-inset-2!' },"),
(r"text-[11px] leading-4' },",r"text-xs leading-4', reach: 'before:absolute before:-inset-4!' },"),
(r"bottom-5 text-[13px] leading-5' },",r"bottom-5 text-[13px] leading-5', reach: 'before:absolute before:-inset-12!' },"),
(r"/** A tile: its size, its corners, and how a file that is no picture stands in it: the mark, and its ending under that. */",r"/** A tile: its size, its corners, how a file that is no picture stands in it (the mark, and its ending under that), and how far round Retry a press on it counts: to the tile's edge. */"),
(r"/** A ring that is full",r"""/** Over a picture whose ring turns, or that did not get there: light or dark by the page, and by the glass around it where there is any. */
const VEIL = 'bg-white/75 dark:bg-[#1c1d20]/75 [[data-glass-tone=light]_&]:bg-white/75 [[data-glass-tone=dark]_&]:bg-[#1c1d20]/75'
/** The cross on the corner is Toast's: an opaque disc, since it lies on pictures, with a hair of shadow. */
const DISC =
  // kit-ok: Toast's white disc, by its classes
  'bg-white text-neutral-600 shadow-[0_0_0_0.5px_rgb(0_0_0/0.12),0_2px_6px_rgb(0_0_0/0.12)] hover:text-neutral-900 dark:bg-neutral-800 dark:text-neutral-300 dark:shadow-[0_0_0_0.5px_rgb(255_255_255/0.2),0_2px_6px_rgb(0_0_0/0.3)] dark:hover:text-white [[data-glass-tone=light]_&]:bg-white [[data-glass-tone=light]_&]:text-neutral-600 [[data-glass-tone=light]_&]:shadow-[0_0_0_0.5px_rgb(0_0_0/0.12),0_2px_6px_rgb(0_0_0/0.12)] [[data-glass-tone=light]_&]:hover:text-neutral-900 [[data-glass-tone=dark]_&]:bg-neutral-800 [[data-glass-tone=dark]_&]:text-neutral-300 [[data-glass-tone=dark]_&]:shadow-[0_0_0_0.5px_rgb(255_255_255/0.2),0_2px_6px_rgb(0_0_0/0.3)] [[data-glass-tone=dark]_&]:hover:text-white'
/** A ring that is full"""),
(r"place-items-center bg-white/80 transition-opacity duration-200 dark:bg-[#1c1d20]/80 ${round}",r"place-items-center transition-opacity duration-200 ${VEIL} ${round}"),
(r"`bg-current/8 ${s.pad}`",r"`bg-current/10 ${s.pad}`"),
(r"'hover:bg-current/12'",r"'hover:bg-current/15'"),
(r"<a href={href} download={download} onClick",r"""<a href={href} download={download} data-glass-pick="" onClick"""),
(r"""        <button type="button" onClick={onClick} className={`${look}""",r"""        // kit-ok: all of the tile or the row is the button, with a picture or two lines in it
        <button type="button" data-glass-pick="" onClick={onClick} className={`${look}"""),
(r"place-items-center bg-white/75 inset-ring-2 inset-ring-[#ff383c] dark:bg-[#1c1d20]/75 dark:inset-ring-[#ff4245] ${round}",r"place-items-center inset-ring-2 inset-ring-[#ff383c] dark:inset-ring-[#ff4245] ${VEIL} ${round}"),
(r"""            <button type="button" aria-label={`${retryLabel}: ${file.name}`} title={failedLabel} onClick={() => onRetry()} className={`grid size-8 cursor-pointer place-items-center rounded-full before:absolute before:inset-0 ${TONE.red.wash} ${TONE.red.text} ${PRESS} ${FOCUS}`}>
              <Glyph name="retry" strokeWidth={2.4} />
            </button>""",r"""            <GlassSoftButton variant="danger" iconOnly aria-label={`${retryLabel}: ${file.name}`} title={failedLabel} onClick={() => onRetry()} className={t.reach}>
              <Glyph name="retry" strokeWidth={2.4} />
            </GlassSoftButton>"""),
(r"""        // (20 px to see, 32 to press: on the corner, half out of it.)
        <button
          type="button\"""".replace('\\"','"'),r"""        // (22 px to see, 34 to press: on the corner, half out of it.)
        // kit-ok: Toast's cross, opaque and smaller than any soft button
        <button
          type="button"
          data-glass-pick="" """.rstrip()),
(r"z-1 grid size-5 cursor-pointer place-items-center rounded-full shadow-sm before:absolute before:-inset-1.5 ${TONE.neutral.solid} ${PRESS} ${FOCUS}",r"z-1 grid size-5.5 cursor-pointer place-items-center rounded-full before:absolute before:-inset-1.5 ${DISC} ${PRESS} ${FOCUS}"),
(r"""<Glyph name="close" strokeWidth={3} className="size-3" />""",r"""<Glyph name="close" strokeWidth={2.75} className="size-2.5" />"""),
)

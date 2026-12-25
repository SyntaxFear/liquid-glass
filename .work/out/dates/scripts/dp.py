R=[
("import { FOCUS, Glyph, PICKED, PRESS, SOFT, SURFACE_INK, useValue } from","import { Glyph, SURFACE_INK, softButton, useValue } from"),
("whitespace-pre opacity-50 select-none","whitespace-pre opacity-60 select-none"),
("    const cell = 'rounded-md","    // kit-ok: a marked piece of a text and no control: rounder, its blue would cut the figures\n    const cell = 'rounded-md"),
("""/** A soft button on the pane, round at its ends. */
export const CAPSULE = `inline-flex cursor-pointer items-center justify-center rounded-full font-semibold whitespace-nowrap select-none disabled:cursor-not-allowed disabled:opacity-40 ${PRESS} ${FOCUS}`

""",""),
("""flex flex-wrap gap-1.5 pb-2">""","""flex flex-wrap gap-x-1.5 gap-y-3 pb-2">"""),
("className={({ selected }) => `h-8 px-3 text-[13px] ${CAPSULE} ${selected ? PICKED : SOFT}`}","className={({ selected }) => softButton('md', selected ? 'solid' : 'quiet')}"),
("/** A button under the calendar: 40 px, round in the pane's round corner. */\nexport const FOOT = `h-10 flex-1 px-5 text-sm ${CAPSULE} ${SOFT}`","/** A button under the calendar: Popover's, 40 px, round in the pane's round corner. (As classes, for UI SDK's own.) */\nexport const FOOT = `${softButton('lg')} flex-1`"),
]

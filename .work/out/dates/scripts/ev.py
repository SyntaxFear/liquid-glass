R=[
("""// The controls over it are glass, and so are what is held and what opens; the hours, the days and the events
// are read, so they are plain.""","""// The controls over it are glass, and so are what is held, what opens and the one pane all the days lie on
// (GlassPanel); the hours, the days and the events on that pane are plain."""),
("event is a plain frosted one.\n","event is a plain frosted one, and so is the pane.\n"),
("import { dayOf, usePageLocale, weekdaysOf } from './glass-dates'\n","import { dayOf, usePageLocale, weekdaysOf } from './glass-dates'\nimport { GlassEmptyState } from './glass-empty-state'\n"),
("import { EASE, FOCUS, FOCUS_INSIDE, Glyph, INK, PANEL, PICKED, POP, QUIET, TONE, useValue, type GlassTone } from './glass-parts'\nimport { SURFACE_CARD } from './glass-popup'\nimport { useRoving } from './glass-roving'\n",
 "import { GlassPanel } from './glass-panel'\nimport { EASE, FOCUS, FOCUS_INSIDE, Glyph, INK, LIST_ROWS, PICKED, POP, QUIET, ROW_CORNERS, TONE, softButton, useValue, type GlassTone } from './glass-parts'\nimport { useRoving } from './glass-roving'\nimport { GlassScrollArea } from './glass-scroll-area'\nimport { GlassSoftButton } from './glass-soft-button'\n"),
("import { LIFTED_GLASS, LIFTED_SLACK } from './glass-sortable-list'\n","import { LIFTED_GLASS, LIFTED_SLACK } from './glass-sortable-list'\nimport { SURFACE_CARD } from './glass-surface'\n"),
("const HEAD = 28\n","const HEAD = 30\n"),
("""const GROUND = 'bg-white dark:bg-[#1c1d20]'
const RULE = 'border-black/8 dark:border-white/10'
""","""/** The cover of the pane once more, light or dark as the pane is: under an event, so that the lines of the hours do not run through its words, and under what stands over the hours, which also blurs them (`FROST`). */
const GROUND = 'bg-white/60 dark:bg-black/60 [[data-glass-tone=light]_&]:bg-white/60 [[data-glass-tone=dark]_&]:bg-black/60'
const FROST = `${GROUND} backdrop-blur-[10.25px] backdrop-saturate-150`
const RULE = 'border-current/15'
"""),
("/** An event: its corners, and what the pointer does to it. The ground under its wash is solid, so no line shows through. */\nconst EVENT = `absolute z-10 cursor-pointer rounded-lg p-0",
 "/** Half of a lane's bar, which so has the round ends of every control of the kit; an event among the hours has the same corners. */\nconst CORNERS = 'rounded-[11px]'\n/** An event, and what the pointer does to it. */\nconst EVENT = `absolute z-10 cursor-pointer ${CORNERS} p-0"),
("after:bg-current after:opacity-0 after:transition-opacity after:duration-150 hover:after:opacity-[0.06] data-[open]:after:opacity-10 disabled","after:bg-current/10 after:opacity-0 after:transition-opacity after:duration-150 hover:after:opacity-100 data-[open]:after:opacity-100 disabled"),
("/** What is on an event: the bar and","/** The colours of an event on the pane. (Neutral is the pane's own words, whose tone may not be the page's.) */\nconst washOf = (tone: GlassTone = 'blue') => (tone === 'neutral' ? 'bg-current/10' : `${TONE[tone].wash} ${TONE[tone].text}`)\nconst barOf = (tone: GlassTone = 'blue') => (tone === 'neutral' ? 'bg-current' : TONE[tone].solid)\n\n/** What is on an event: the bar and"),
("  const tone = TONE[event.tone ?? 'blue']\n  return (\n    <span className={`pointer","  return (\n    <span className={`pointer"),
("rounded-[inherit] px-1 font-medium","rounded-[inherit] px-1.5 font-medium"),
("${plain ? INK : `${tone.wash} ${tone.text}`}`}>","${plain ? '' : washOf(event.tone)}`}>"),
("rounded-full ${tone.solid} ${cut","rounded-full ${barOf(event.tone)} ${cut"),
("      data-event-value={event.value}\n      data-event-locked","      data-glass-pick=\"\"\n      data-event-value={event.value}\n      data-event-locked"),
("const ROOM = 'absolute rounded-lg bg-current/10'","const ROOM = `absolute ${CORNERS} bg-current/10`"),
("overflow-visible rounded-lg border-0","overflow-visible ${CORNERS} border-0"),
("    <button type=\"button\" data-event-stop={slotId(day, at)} aria-label={name} onClick={make} style={style} className={`pointer-events-none absolute flex items-center gap-1 rounded-lg bg-current/6 px-1.5",
 "    // kit-ok: an event that is not there yet, as large as its place and with an event's corners; no pointer ever sees it\n    <button type=\"button\" data-event-stop={slotId(day, at)} aria-label={name} onClick={make} style={style} className={`pointer-events-none absolute flex items-center gap-1 ${CORNERS} bg-current/10 px-1.5"),
("          className={`absolute inset-x-0.5 z-10 h-[22px] cursor-pointer truncate rounded-lg px-2 text-start text-xs font-medium ${QUIET} hover:bg-current/8 data-[open]:bg-current/10 ${FOCUS_INSIDE}`}\n        >\n          {words.labels.more(row.more[i])}\n",
 "          data-glass-pick=\"\"\n          // (As tall as a lane, and no taller under a finger: the bar over it is another press.)\n          className={`${softButton('sm', 'bare')} absolute! inset-x-0.5 z-10 h-[22px]! justify-start! px-1.5! text-xs! before:hidden! data-[open]:opacity-100`}\n        >\n          <span className=\"truncate\">{words.labels.more(row.more[i])}</span>\n"),
("font-semibold text-white [transition:color_.1s_.1s,background-color_0s_.6s] motion-reduce:transition-none'","font-semibold! text-white [transition:color_.1s_.1s,background-color_0s_.6s,scale_.15s]! motion-reduce:transition-none!'"),
("        const look = `flex size-8 items-center justify-center rounded-full text-[15px] tabular-nums ${day === chosen ? ON_DISC : day === today ? 'font-semibold text-blue-700 dark:text-blue-400' : 'font-medium'}`\n",
 "        const look = `text-[15px]! tabular-nums ${day === chosen ? ON_DISC : day === today ? `font-semibold! ${TONE.blue.text}` : 'font-medium!'}`\n"),
("              <button type=\"button\" aria-label={formatDate(dayAt(day), locale, { weekday: 'long', day: 'numeric', month: 'long' })} aria-pressed={chosen === null ? undefined : day === chosen} onClick={() => press(day)} className={`relative cursor-pointer before:absolute before:-inset-x-2 before:-top-5 before:-bottom-1 ${day === chosen ? '' : 'hover:bg-current/8'} ${look} ${FOCUS}`}>\n                {number}\n              </button>",
 "              // (A day, as Calendar's: in the full ink, with the row's grey under a pointer. The name over it is pressed with it.)\n              <GlassSoftButton variant=\"bare\" iconOnly aria-label={formatDate(dayAt(day), locale, { weekday: 'long', day: 'numeric', month: 'long' })} aria-pressed={chosen === null ? undefined : day === chosen} onClick={() => press(day)} className={`opacity-100! before:absolute before:-inset-x-2! before:-top-5! before:-bottom-1! ${day === chosen ? '' : 'hover:bg-current/10'} ${look}`}>\n                {number}\n              </GlassSoftButton>"),
("              <span className={look}>{number}</span>\n            )}\n          </div>\n        )\n      })}\n    </div>","              <span className={`grid size-8 place-items-center rounded-full ${look}`}>{number}</span>\n            )}\n          </div>\n        )\n      })}\n    </div>"),
("sticky top-0 z-30 border-b ${RULE} ${GROUND}`","sticky top-0 z-30 border-b ${RULE} ${FROST}`"),
("pt-1 pe-2 text-end text-[11px] leading-3.5","pt-2 pe-2 text-end text-xs leading-3.5"),
("shrink-0 text-[11px] leading-4 tabular-nums","shrink-0 text-xs leading-4 tabular-nums"),
("const look = `absolute start-1 top-0.5 z-10 grid h-6 min-w-6 place-items-center rounded-full px-1 text-[13px] tabular-nums ${day === today ? 'font-semibold text-blue-700 dark:text-blue-400' : date.startsWith(month) ? 'font-medium' : QUIET}`",
 "const look = `absolute! start-0.5 top-px z-10 tabular-nums ${day === today ? `font-semibold! ${TONE.blue.text}` : ''}`\n                  const dim = date.startsWith(month) || day === today ? 'opacity-100!' : ''"),
("                        <button type=\"button\" tabIndex={-1} aria-label={long} onClick={open} className={`${look} cursor-pointer hover:bg-current/8`}>\n                          {number}\n                        </button>",
 "                        <GlassSoftButton size=\"sm\" variant=\"bare\" iconOnly tabIndex={-1} aria-label={long} onClick={open} className={`${look} ${dim} hover:bg-current/10`}>\n                          {number}\n                        </GlassSoftButton>"),
("                        <span className={look}>{number}</span>\n                      )}\n                      <Bars","                        <span className={`grid size-7 place-items-center text-[13px] font-medium ${look} ${dim || 'opacity-70'}`}>{number}</span>\n                      )}\n                      <Bars"),
("const ROWS = 'flex w-full cursor-pointer items-stretch gap-3 rounded-[14px] px-3 py-2 text-start text-sm leading-5 transition-[background-color] duration-150 hover:bg-current/5 data-[open]:bg-current/8'",
 "/** A row of two lines, 52 px, as Listbox's; a long name takes more. */\nconst ROWS = `flex min-h-13 w-full cursor-pointer items-stretch py-[7px] text-start transition-[background-color] duration-150 hover:bg-current/10 data-[open]:bg-current/10 ${LIST_ROWS.md.row}`"),
("rounded-full ${TONE[event.tone ?? 'blue'].solid}`} />\n      <span className=\"min-w-0 flex-1\">","rounded-full ${barOf(event.tone)}`} />\n      <span className=\"min-w-0 flex-1\">"),
("rounded-full ${TONE[event.tone ?? 'blue'].solid}`} />\n      <div className=\"flex min","rounded-full ${barOf(event.tone)}`} />\n      <div className=\"flex min"),
("<span className=\"block text-[13px] leading-[18px] tabular-nums opacity-70\">","<span className={`block tabular-nums opacity-70 ${LIST_ROWS.md.second}`}>"),
(" className=\"[&_[data-outside]:not([data-selected])]:opacity-60!\" />"," />"),
("""    const el = scroller.current
    const group""","""    const el = scroller.current?.querySelector<HTMLElement>('[data-slot="scroll-area-viewport"]')
    const group"""),
("""      <div ref={scroller} tabIndex={-1} data-event-scroll="" className="relative min-h-0 flex-1 overflow-y-auto overscroll-contain p-1.5 outline-none [scrollbar-width:none]">
        {!groups.length && <p className={`grid h-full place-items-center text-sm ${QUIET}`}>{labels.empty}</p>}
""","""      <GlassScrollArea ref={scroller} className="min-h-0 flex-1 rounded-[inherit]" contentClassName="relative min-h-full p-1.5">
        {!groups.length && <GlassEmptyState size="sm" title={labels.empty} className="absolute inset-0" />}
"""),
("""          </section>
        ))}
      </div>
    </div>""","""          </section>
        ))}
      </GlassScrollArea>
    </div>"""),
("`shrink-0 px-3 pt-2 pb-1 text-sm leading-5 font-semibold @min-[640px]/events:w-52 ${dayAt(day) === today ? 'text-blue-700 dark:text-blue-400' : ''}`","`shrink-0 px-3.5 pt-2 pb-1 text-[15px] leading-5 font-semibold @min-[640px]/events:w-52 @min-[640px]/events:pt-[7px] ${dayAt(day) === today ? TONE.blue.text : ''}`"),
("tab={tab === eventId(day, item.event.value)} className={`${ROWS} ${FOCUS_INSIDE}`}>","tab={tab === eventId(day, item.event.value)} className={`${ROWS} ${ROW_CORNERS} ${FOCUS_INSIDE}`}>"),
("              <p className={`px-3 py-2 text-sm ${QUIET}`}>{labels.empty}</p>","              <GlassEmptyState size=\"sm\" title={labels.empty} />"),
("<PopoverTitle className=\"px-3 pt-1.5 pb-1 font-semibold\">","<PopoverTitle className=\"px-3.5 pt-2 pb-1.5 text-base font-semibold tracking-tight\">"),
("            <button type=\"button\" data-glass-pick=\"\" onClick={() => open(item.event.value)} className={`${ROWS} ${FOCUS_INSIDE}`}>","            {/* kit-ok: a row of two lines (LIST_ROWS), its corners the pane's 26 px less the 6 around it */}\n            <button type=\"button\" data-glass-item=\"\" onClick={() => open(item.event.value)} className={`${ROWS} rounded-[20px] ${FOCUS_INSIDE}`}>"),
("<PopoverTitle className=\"font-semibold text-pretty\">","<PopoverTitle className=\"text-base font-semibold tracking-tight text-pretty\">"),
("      <div className={`relative min-h-0 flex-1 overflow-clip ${PANEL}`}>","      <GlassPanel className=\"min-h-0 flex-1 overflow-clip\">"),
("        </Shared.Provider>\n      </div>","        </Shared.Provider>\n      </GlassPanel>"),
]

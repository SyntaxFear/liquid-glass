import sys
def ed(f,rs):
    s=open(f).read()
    for a,b,*n in rs:
        c=s.count(a); w=n[0] if n else 1
        if c!=w: print('!!',f,c,a[:90])
        s=s.replace(a,b)
    open(f,'w').write(s)
ed('glass-command.tsx',[
("import { FOCUS_INSIDE, Glyph, GROUP_LABEL, LINE, PRESS, QUIET_ON_GLASS, ROW, SOFT, useValue } from './glass-parts'\n","import { Glyph, GROUP_LABEL, LINE, QUIET_ON_GLASS, ROW, useValue } from './glass-parts'\nimport { GlassSoftButton } from './glass-soft-button'\n"),
("""            <button
              key={here}
              type="button"
              data-glass-pick=""
              aria""","""            <GlassSoftButton
              key={here}
              aria"""),
("""className={`ms-3 flex h-8 max-w-1/2 shrink-0 cursor-pointer items-center gap-1 rounded-full ps-2 pe-3 text-[13px] font-medium motion-safe:transition-[background-color,scale,opacity,translate] motion-safe:starting:-translate-x-2 starting:opacity-0 rtl:motion-safe:starting:translate-x-2 ${SOFT} ${PRESS} ${FOCUS_INSIDE}`}""",
"""className="ms-3 max-w-1/2 gap-1! ps-2! starting:opacity-0 motion-safe:transition-[background-color,scale,opacity,translate]! motion-safe:starting:-translate-x-2 rtl:motion-safe:starting:translate-x-2\""""),
(""".replace(/…$/, '')}</span>
            </button>""",""".replace(/…$/, '')}</span>
            </GlassSoftButton>"""),
("""                <button
                  type="button"
                  data-glass-pick=""
                  onClick={() => {
                    reload()
                    control.focus()
                  }}
                  className={`h-8 shrink-0 cursor-pointer rounded-full px-3 text-[13px] font-medium ${SOFT} ${PRESS} ${FOCUS_INSIDE}`}
                >
                  {retryLabel}
                </button>""","""                <GlassSoftButton
                  onClick={() => {
                    reload()
                    control.focus()
                  }}
                >
                  {retryLabel}
                </GlassSoftButton>"""),
("pe-5 text-[17px] font-medium outline-none placeholder:font-normal placeholder:text-current/50","pe-5 text-base font-medium outline-none placeholder:font-normal placeholder:text-current/60"),
("text-center text-sm opacity-70 not-empty:min-h-24","text-center text-sm opacity-60 not-empty:min-h-24"),
])
ed('glass-context-menu.tsx',[("after:bg-current/8","after:bg-current/10")])
ed('glass-menubar.tsx',[("    <MenuTrigger\n      className","    <MenuTrigger\n      data-glass-pick=\"\"\n      className"),("hover:bg-current/6","hover:bg-current/10")])
ed('glass-hover-card.tsx',[("`rounded-sm font-medium","`rounded-[2px] font-medium")])
ed('glass-tooltip.tsx',[("ms-1.5 opacity-60","ms-1.5 opacity-50")])
ed('glass-sheet.tsx',[("  const bar =","  // kit-ok: a mark and not a fill: at 15% nobody would find what to pull by.\n  const bar =")])
ed('glass-popconfirm.tsx',[
("import { FOCUS, Glyph, PICKED, POP, PRESS, SOFT, SURFACE_INK, useValue } from './glass-parts'","import { Glyph, POP, SURFACE_INK, TONE, useValue } from './glass-parts'"),
("import { GlassSpinner } from './glass-spinner'","import { GlassSoftButton } from './glass-soft-button'\nimport { GlassSpinner } from './glass-spinner'"),
("  /** The colour of the answer that does it: `red` where something is destroyed. Default `blue`. */","  /** The colour of the answer that does it: `red`, in red words as a dialog's `destructive` answer, where something is destroyed. Default `blue`. */"),
("""const ANSWER = `inline-flex h-10 cursor-pointer items-center justify-center rounded-full px-4 text-sm font-semibold whitespace-nowrap select-none aria-disabled:cursor-default ${PRESS} ${FOCUS}`
/** (White words of 14 px need a deeper red than the system's, as GlassBanner's do.) */
const SOLID = { blue: `${PICKED} hover:brightness-95`, red: 'bg-[#e0202a] text-white hover:brightness-95' }
""",""),
("gap-3.5\">","gap-3\">"),
("""<PopoverTitle className="text-[15px] leading-5 font-semibold text-pretty">""","""<PopoverTitle className="text-base leading-[22px] font-semibold tracking-tight text-pretty">"""),
("""className="text-sm leading-5 text-pretty text-red-700 group-data-[glass-tone=dark]/glass:text-red-400 group-data-[glass-tone=light]/glass:text-red-700 dark:text-red-400">""","""className={`text-sm leading-5 text-pretty ${TONE.red.text}`}>"""),
("flex flex-wrap-reverse gap-2 *:grow *:basis-[calc(50%-4px)]","flex flex-wrap-reverse gap-2.5 *:grow *:basis-[calc(50%-5px)]"),
("""<button type="button" data-glass-pick="" aria-disabled={busy || undefined} onClick={(event) => answer(event, false)} className={`${ANSWER} ${SOFT} aria-disabled:opacity-40`}>
          {cancelLabel}
        </button>""","""<GlassSoftButton size="lg" aria-disabled={busy || undefined} onClick={(event) => answer(event, false)}>
          {cancelLabel}
        </GlassSoftButton>"""),
("""        <button type="button" data-glass-pick="" aria-disabled={busy || undefined} aria-busy={busy || undefined} onClick={(event) => answer(event, true)} className={`${ANSWER} ${SOLID[tone]}`}>""",
"""        {/* (The one that is at work is not dimmed: its spinner is what there is to see.) */}
        <GlassSoftButton size="lg" variant={tone === 'red' ? 'danger' : 'solid'} aria-disabled={busy || undefined} aria-busy={busy || undefined} onClick={(event) => answer(event, true)} className="aria-busy:cursor-progress! aria-busy:opacity-100!">"""),
("""          </span>
        </button>
      </div>""","""          </span>
        </GlassSoftButton>
      </div>"""),
])
ed('glass-tour.tsx',[
("PANE_SHADOW, paneButton, useOpener","PANE_SHADOW, useOpener"),
("import { FOCUS, POP, isKept, keep, useValue } from './glass-parts'\n","import { POP, isKept, keep, useValue } from './glass-parts'\nimport { GlassSoftButton } from './glass-soft-button'\n"),
("""<button type="button" onClick={onClose} className={`h-12 cursor-pointer rounded-full px-2 text-[15px] font-medium opacity-70 transition-opacity duration-150 hover:opacity-100 ${FOCUS}`}>
                {skipLabel}
              </button>""","""<GlassSoftButton size="xl" variant="bare" onClick={onClose} className="px-2!">
                {skipLabel}
              </GlassSoftButton>"""),
("""rounded-full bg-current transition-opacity duration-[250ms] ${i === at ? 'opacity-90' : 'opacity-25'}""","""rounded-full bg-current transition-opacity duration-[250ms] ${i === at ? '' : 'opacity-40'}"""),
("""<button type="button" data-glass-pick="" onClick={() => move(-1)} className={paneButton('quiet')}>
                  {previousLabel}
                </button>""","""<GlassSoftButton size="xl" onClick={() => move(-1)}>
                  {previousLabel}
                </GlassSoftButton>"""),
("""<button ref={next} type="button" data-glass-tour-next="" data-glass-pick="" onClick={() => move(1)} className={paneButton('solid')}>
                {last ? doneLabel : nextLabel}
              </button>""","""<GlassSoftButton ref={next} size="xl" variant="solid" data-glass-tour-next="" onClick={() => move(1)}>
                {last ? doneLabel : nextLabel}
              </GlassSoftButton>"""),
])
ed('glass-floating-window.tsx',[
("import { CLOSE } from './glass-alert'\n",""),
("useValue } from './glass-parts'\n","useValue } from './glass-parts'\nimport { GlassSoftButton } from './glass-soft-button'\n"),
("const BUTTON = `${CLOSE} opacity-80`\n\n",""),
("            {docked && <span","            {/* kit-ok: Sheet's grabber, a mark and not a fill. */}\n            {docked && <span"),
("""            {/* The title bar: what is dragged, and what the keys move. */}
""","""            {/* The title bar: what is dragged, and what the keys move. kit-ok: a handle as wide as the window, not a button to be seen. */}
"""),
("""<button ref={fold} type="button" aria-label={minimizeLabel} aria-expanded onClick={() => turn(true)} className={BUTTON}>
              <Glyph name="minus" strokeWidth={2.4} className="size-3.5" />
            </button>
            <button type="button" aria-label={closeLabel} onClick={close} className={BUTTON}>
              <Glyph name="close" strokeWidth={2.4} className="size-3.5" />
            </button>""","""<GlassSoftButton ref={fold} size="sm" variant="bare" iconOnly aria-label={minimizeLabel} aria-expanded onClick={() => turn(true)}>
              <Glyph name="minus" strokeWidth={2.4} />
            </GlassSoftButton>
            <GlassSoftButton size="sm" variant="bare" iconOnly aria-label={closeLabel} onClick={close}>
              <Glyph name="close" strokeWidth={2.4} />
            </GlassSoftButton>"""),
("opacity-0 duration-100","opacity-0 duration-150",2),
("""        <button
          ref={pill}
          type="button"
""","""        {/* kit-ok: the window's own glass is this pill's body: a fill on it would be a second one. */}
        <button
          ref={pill}
          type="button"
          data-glass-pick=""
"""),
])
ed('glass-lightbox.tsx',[
("import { FOCUS, Glyph, still,","import { FOCUS, Glyph, PRESS, still,"),
("place-items-center rounded-xl bg-white/8\"","place-items-center bg-current/10\""),
("const fade = `transition-opacity duration-300 ","const fade = `transition-opacity duration-200 "),
("      {/* (One element for the dark and the blur: under a parent that fades there would be no page to blur.) */}","      {/* (One element for the dark and the blur: under a parent that fades there would be no page to blur.) kit-ok: 300 ms, for the dark lies behind the flight and goes with it; Dialog's 200 would leave the picture flying home over a bright page. */}"),
("""              {items.map(({ id, src, thumbnail = src, alt }, i) => (
""","""              {/* kit-ok: each button is a picture, with nothing of a button's to be seen. */}
              {items.map(({ id, src, thumbnail = src, alt }, i) => (
"""),
("opacity-55 transition-opacity duration-150 hover:opacity-100","opacity-60 transition-[opacity,scale] duration-150 hover:opacity-100 active:scale-[0.97] motion-reduce:active:scale-100"),
("""  return (
    <button
      ref={button}""","""  return (
    // kit-ok: the button is the picture itself, with its own corners.
    <button
      ref={button}"""),
("overflow-hidden transition-[scale] duration-150 select-none active:scale-[0.97] disabled:cursor-default disabled:opacity-40 motion-reduce:active:scale-100 ${FOCUS}","overflow-hidden select-none disabled:cursor-default disabled:opacity-40 ${PRESS} ${FOCUS}"),
("rounded-full bg-black/55 text-white\">","rounded-full bg-black/55 text-white backdrop-blur-md\">"),
])

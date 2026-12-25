from ed import ed
ed('glass-prompt-input.tsx',
(r"import { useSideFade } from './glass-side-fade'",r"""import { useSideFade } from './glass-side-fade'
import { GlassSoftButton } from './glass-soft-button'"""),
(r"import { FOCUS, Glyph, TONE, useValue }",r"import { Glyph, TONE, useValue }"),
(r"""/** A quiet one has no ground until the pointer is on it. */
const QUIET = 'bg-transparent! hover:bg-current/8!'
const RED = 'text-red-700 group-data-[glass-tone=dark]/glass:text-red-400 group-data-[glass-tone=light]/glass:text-red-700 dark:text-red-400'
""",r"""/** A quiet one is GlassSoftButton's `bare`: no ground, and its words come forward under the pointer. */
const BARE = 'bg-transparent! opacity-70 transition-[background-color,color,scale,opacity]! hover:opacity-100 focus-visible:opacity-100 aria-expanded:opacity-100'
"""),
(r"group-data-[drops]/prompt:opacity-20'",r"group-data-[drops]/prompt:opacity-0'"),
(r"what is in the box steps back for the words",r"what is in the box makes way for the words"),
(r"wrap-anywhere ${RED}`",r"wrap-anywhere ${TONE.red.text}`"),
(r"className={`${ROUND} ${QUIET}`}",r"className={`${ROUND} ${BARE}`}"),
(r"""        <button
          type="button"
          data-glass-pick=""
          aria-label={stops""",r"""        <GlassSoftButton
          size="lg"
          variant={stops ? 'quiet' : 'solid'}
          iconOnly
          aria-label={stops"""),
(r"className={`relative grid size-10 shrink-0 cursor-pointer place-items-center rounded-full transition-[background-color,scale,opacity] duration-150 active:scale-[0.97] aria-disabled:not-aria-busy:cursor-not-allowed aria-disabled:not-aria-busy:opacity-40 group-has-[textarea:disabled]/glass:opacity-100! motion-reduce:active:scale-100 ${FOCUS} ${stops ? 'bg-neutral-900 text-white group-data-[glass-tone=dark]/glass:bg-white group-data-[glass-tone=dark]/glass:text-neutral-900 dark:bg-white dark:text-neutral-900' : TONE.blue.solid}`}",r"""className="group-has-[textarea:disabled]/glass:opacity-100! aria-busy:opacity-100!" """.rstrip()),
(r"""          </GlassSwap>
        </button>""",r"""          </GlassSwap>
        </GlassSoftButton>"""),
(r"className={`text-sm! transition-[background-color,color,scale]! @max",r"className={`text-sm! @max"),
(r"${turns && on ? `${TONE.blue.wash} ${TONE.blue.text} hover:bg-[#0088ff]/20 dark:hover:bg-[#0091ff]/25` : QUIET}",r"${turns && on ? `transition-[background-color,color,scale,opacity]! ${TONE.blue.wash} ${TONE.blue.text} hover:bg-[#0088ff]/20 dark:hover:bg-[#0091ff]/25` : BARE}"),
(r"${/(^|\s)m[sxe]?-/.test(className) ? '' : 'ms-auto'} ${QUIET} ${className}",r"${/(^|\s)m[sxe]?-/.test(className) ? '' : 'ms-auto'} ${BARE} ${className}"),
(r"""className="size-3.5! opacity-70" />
          <Anchor""",r"""className="size-3.5!" />
          <Anchor"""),
(r"leading-[18px] font-normal opacity-70",r"leading-[18px] font-normal opacity-60"),
)
ed('glass-voice-input.tsx',
(r"import { FOCUS_INSIDE, Glyph, PRESS, SOFT, TONE } from './glass-parts'",r"""import { FOCUS_INSIDE, Glyph, TONE } from './glass-parts'
import { GlassSoftButton } from './glass-soft-button'"""),
(r"border border-transparent transition-[background-color] duration-150 ${open ? 'bg-current/8' : 'hover:bg-current/8'}`",r"border border-transparent transition-[background-color,opacity] duration-150 ${open ? 'bg-current/10' : 'opacity-70 hover:opacity-100 has-[:focus-visible]:opacity-100'}`"),
(r"'opacity-0 duration-100'}",r"'opacity-0 duration-150'}"),
(r"${armed ? 'text-red-600 in-data-[glass-tone=dark]:text-red-400' : 'opacity-70'}",r"${armed ? TONE.red.text : 'opacity-70'}"),
(r"""<button type="button" data-glass-pick="" aria-label={words.cancel} onClick={cancel} className={`relative grid shrink-0 cursor-pointer place-items-center rounded-full after:absolute after:-inset-1.5 ${round} ${SOFT} ${PRESS} ${FOCUS_INSIDE}`}>
                <Glyph name="close" className="size-3.5" strokeWidth={2.4} />
              </button>""",r"""<GlassSoftButton iconOnly aria-label={words.cancel} onClick={cancel} className={`after:absolute after:-inset-1.5 focus-visible:-outline-offset-2! ${round}`}>
                <Glyph name="close" className="size-3.5!" strokeWidth={2.4} />
              </GlassSoftButton>"""),
(r"""      <button
        ref={main}
        type="button\"""".replace('\\"','"'),r"""      {/* kit-ok: the button of the glass around it, which is its host; one element for all it does, so that it keeps the focus and the finger */}
      <button
        ref={main}
        type="button" """.rstrip()),
)
s=open('/home/user/liquid-glass/.work/trees/chat/src/components/liquid-glass/glass-voice-input.tsx').read()
for z in ("size-[24px]","size-[32px]","size-[40px]"):
    assert s.count(f"round: '{z}'")==1; s=s.replace(f"round: '{z}'",f"round: '{z}!'")
open('/home/user/liquid-glass/.work/trees/chat/src/components/liquid-glass/glass-voice-input.tsx','w').write(s)

ed('glass-trace.tsx',
(r"import { EASE, FOCUS, Glyph, LINE, SOFT, TONE, useValue } from './glass-parts'",r"""import { EASE, FOCUS, Glyph, LINE, PICKED, SOFT, TONE, softButton, useValue } from './glass-parts'
import { GlassSoftButton } from './glass-soft-button'"""),
(r"motion-safe:opacity-65",r"motion-safe:opacity-60"),
(r"""flex h-5 items-center opacity-70">""",r"""flex h-5 items-center opacity-60">"""),
(r"before:rounded-[10px] before:transition-[background-color] before:duration-150 hover:before:bg-current/5",r"before:rounded-[14px] before:transition-[background-color] before:duration-150 hover:before:bg-current/10"),
(r"<span className={`min-w-0 font-medium wrap-anywhere ${running ? '' : 'opacity-80'}`}>{running ? <Shimmer>{title}",r"""<span className="min-w-0 font-medium wrap-anywhere">{running ? <Shimmer>{title}"""),
(r"${TONE.red.text} group-data-[glass-tone=dark]/glass:text-red-400 group-data-[glass-tone=light]/glass:text-red-700`}>{labels",r"${TONE.red.text}`}>{labels"),
(r"${failed ? `${TONE.red.text} group-data-[glass-tone=dark]/glass:text-red-400 group-data-[glass-tone=light]/glass:text-red-700` : running",r"${failed ? TONE.red.text : running"),
(r"""                  <button type="button" className={PRESSED}>""",r"""                  {/* kit-ok: a line of text that is pressed, as wide as its words and on as many lines as they take */}
                  <button type="button" data-glass-pick="" className={PRESSED}>"""),
(r"""<GlassCollapsibleContent className="pt-1.5 pb-0.5 opacity-80" {...panel}>""",r"""{/* (Words step back. What is not words, a table or code, has quiet parts of its own, and would be dimmed twice.) */}
                <GlassCollapsibleContent className={`pt-1.5 pb-0.5 ${typeof detail === 'string' ? 'opacity-70' : ''}`} {...panel}>"""),
(r"""          <button type="button" className={`${PRESSED} w-fit`}>""",r"""          {/* kit-ok: a line of text that is pressed, as the lines of its steps are */}
          <button type="button" data-glass-pick="" className={`${PRESSED} w-fit`}>"""),
(r"const chip = `relative inline-flex h-7 max-w-full items-center gap-1.5 rounded-full px-2.5 text-[13px] font-medium whitespace-nowrap transition-[background-color] duration-150 ${SOFT} ${FOCUS}`",r"const chip = `${softButton('sm')} max-w-full min-w-0 shrink! gap-1.5! [&_svg]:size-4!`"),
(r"flex flex-wrap gap-1.5 ${className}",r"flex flex-wrap gap-1.5 pointer-coarse:gap-y-4 ${className}"),
(r"""title={own ? source.title : undefined} className={chip}>""",r"""title={own ? source.title : undefined} data-glass-pick="" className={chip}>"""),
(r"""          <button type="button" onClick={() => setAll(true)} className={`cursor-pointer ${chip}`}>
            {moreLabel(sources.length - max)}
          </button>""",r"""          <GlassSoftButton size="sm" onClick={() => setAll(true)}>
            {moreLabel(sources.length - max)}
          </GlassSoftButton>"""),
(r"block rounded-sm font-semibold",r"block rounded-[4px] font-semibold"),
(r"align-middle text-[11px] leading-none",r"align-middle text-xs leading-none"),
(r"""        aria-label={`${label} ${n}: ${source.title}`}
""",r"""        aria-label={`${label} ${n}: ${source.title}`}
        data-glass-pick=""
"""),
(r"after:-inset-0.5 data-[open]:bg-[#1e6ef4] data-[open]:text-white ${SOFT}",r"after:-inset-0.5 data-[open]:bg-[#1e6ef4]! data-[open]:text-white! ${SOFT}"),
)
ed('glass-questionnaire.tsx',
(r"""import { paneButton } from './glass-dialog'
""",""),
(r"import { FOCUS_INSIDE, Glyph, PICKED } from './glass-parts'",r"import { FOCUS_INSIDE, Glyph, PICKED, TONE } from './glass-parts'"),
(r"import { GlassSpinner } from './glass-spinner'",r"""import { GlassSoftButton } from './glass-soft-button'
import { GlassSpinner } from './glass-spinner'"""),
(r"rounded-[22px] bg-current/5 py-[11px] ps-[11px]",r"rounded-[22px] bg-current/10 py-[11px] ps-[11px]"),
(r"hover:bg-current/10 has-[[data-checked]]:bg-[#0088ff]/14 dark:has-[[data-checked]]:bg-[#0091ff]/25 has-",r"hover:bg-current/15 has-[[data-checked]]:bg-[#0088ff]/15 dark:has-[[data-checked]]:bg-[#0091ff]/25 group-data-[glass-tone=light]/glass:has-[[data-checked]]:bg-[#0088ff]/15 group-data-[glass-tone=dark]/glass:has-[[data-checked]]:bg-[#0091ff]/25 has-"),
(r"has-[[role]:disabled]:bg-current/5 has-",r"has-[[role]:disabled]:bg-current/10 has-"),
(r"self-center opacity-70 pointer-coarse:hidden",r"self-center opacity-50 pointer-coarse:hidden"),
(r"focus:bg-current/8 sm:text",r"focus:bg-current/10 sm:text"),
(r"PICKED : 'bg-current/5 hover:bg-current/10'",r"PICKED : 'bg-current/10 hover:bg-current/15'"),
(r"""              <button type="button" data-glass-pick="" onClick={() => go(one.id, true)} className={`${look} cursor-pointer py-2 transition-[background-color] duration-150 hover:bg-current/5 ${FOCUS_INSIDE}`}>""",r"""              // kit-ok: a row of two lines that is pressed, as a menu's
              <button type="button" data-glass-item="" onClick={() => go(one.id, true)} className={`${look} cursor-pointer py-2 transition-[background-color] duration-150 hover:bg-current/10 ${FOCUS_INSIDE}`}>"""),
(r"text-pretty text-red-700 group-data-[glass-tone=dark]/glass:text-red-400 group-data-[glass-tone=light]/glass:text-red-700 dark:text-red-400",r"text-pretty ${TONE.red.text}"),
(r"""                <button type="button" data-glass-pick="" aria-disabled={busy || undefined} onClick={() => busy || go(at.edits ? null : (back as string))} className={`me-auto ${paneButton('quiet')} aria-disabled:opacity-40`}>
                  {labels.back}
                </button>""",r"""                <GlassSoftButton size="xl" aria-disabled={busy || undefined} onClick={() => busy || go(at.edits ? null : (back as string))} className="me-auto">
                  {labels.back}
                </GlassSoftButton>"""),
(r"""                <button
                  type="button"
                  data-glass-pick=""
                  aria-disabled={busy || undefined}""",r"""                <GlassSoftButton
                  size="xl"
                  variant="bare"
                  aria-disabled={busy || undefined}"""),
(r"""                  className={`${paneButton('quiet')} bg-transparent! hover:bg-current/8! aria-disabled:opacity-40`}
                >
                  {labels.skip}
                </button>""",r"""                >
                  {labels.skip}
                </GlassSoftButton>"""),
(r"""              <button
                type="button"
                data-glass-pick=""
                aria-disabled={!answered""",r"""              <GlassSoftButton
                size="xl"
                variant="solid"
                aria-disabled={!answered"""),
(r"className={`${paneButton('solid')} min-w-24 aria-disabled:not-aria-busy:cursor-not-allowed aria-disabled:not-aria-busy:opacity-40`}",r"""className="min-w-24 aria-busy:cursor-default! aria-busy:opacity-100!" """.rstrip()),
(r"""                </span>
              </button>
            </div>""",r"""                </span>
              </GlassSoftButton>
            </div>"""),
)
p='/home/user/liquid-glass/.work/trees/chat/src/components/liquid-glass/glass-questionnaire.tsx'
s=open(p).read(); a='className="px-[22px] pt-4 text-sm leading-5 text-pretty ${TONE.red.text}"'; assert s.count(a)==1
s=s.replace(a,'className={`px-[22px] pt-4 text-sm leading-5 text-pretty ${TONE.red.text}`}'); open(p,'w').write(s)

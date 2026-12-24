from ed import ed
ed('glass-trace.tsx',(r"LINE, PICKED, SOFT",r"LINE, SOFT"))
ed('glass-audio-player.tsx',
(r"""// GlassAudioPlayer — a voice note or a song: a button of glass, and the sound itself drawn as a row of
// bars that is moved along by a drop.""",r"""// GlassAudioPlayer — a voice note or a song: a button, and the sound itself drawn as a row of bars that is
// moved along by a drop of glass."""),
(r"""// `tone="current"` is for a bubble with a colour of its own: the bars are in the colour of its text and the
// button is clear glass.
//""",r"""// `tone="current"` is for a bubble with a colour of its own: the bars are in the colour of its text and the
// button is a soft fill of it.
// A voice note lies on a thin white plate, as a message does: there may be a hundred, and none has glass but
// its drop. A song lies on a GlassPanel. The buttons on both are GlassSoftButtons.
//"""),
(r"Without WebGL2 it is a plain dot.",r"Without WebGL2 the drop is a plain dot, and the panel a frosted one."),
(r"import { BUTTON_SQUARE, GlassButton } from './glass-button'",r"import { GlassSwap } from './glass-layer'"),
(r"""import { FOCUS, Glyph, INK, PRESS as PRESSED, QUIET_ON_GLASS, SOFT, TONE, type GlassTone } from './glass-parts'
import""",r"""import { GlassPanel } from './glass-panel'
import { Glyph, INK, PLATE, QUIET_ON_GLASS, TONE, type GlassTone } from './glass-parts'
import { GlassSoftButton } from './glass-soft-button'
import"""),
(r"`current`: that of the text, with clear glass, on a ground of your own colour.",r"`current`: that of the text, on a ground of your own colour."),
(r"const AHEAD = 0.3",r"const AHEAD = 0.4"),
(r"  const { canvasRef, failed } = useGlassCanvas({",r"  const { canvasRef, invalidate, failed } = useGlassCanvas({"),
(r"""  // What the lens stands on: the ground of the player, or the page's.""",r"""  // The glass around it finds out only once it draws whether it is light or dark, and may change its mind: so do the bars, which take the colour of the words.
  useEffect(() => {
    const host = box.current?.closest('[data-glass-host]')
    if (!host) return
    const watch = new MutationObserver(invalidate)
    watch.observe(host, { attributeFilter: ['data-glass-tone'] })
    return () => watch.disconnect()
  }, [box, invalidate])

  // What the lens stands on: the ground of the player, or the page's."""),
(r"bg-current opacity-30'",r"bg-current opacity-40'"),
(r"""    <button type="button" dir="ltr" aria-label={`${label}, ${say(rate)}`} onClick={() => onRate(next)} className={`relative h-6 min-w-9 shrink-0 cursor-pointer rounded-full px-1.5 text-xs font-semibold tabular-nums select-none after:absolute after:-inset-2 ${dark ? 'bg-black/12 hover:bg-black/20' : SOFT} ${PRESSED} ${FOCUS}`}>
      {say(rate)}
    </button>""",r"""    // kit-ok: black at 12% on a blue bubble: white at 10% would leave its white words at 3.8:1
    <GlassSoftButton size="sm" dir="ltr" aria-label={`${label}, ${say(rate)}`} onClick={() => onRate(next)} className={`min-w-10 tabular-nums ${dark ? 'bg-black/12! hover:bg-black/20!' : ''}`}>
      {say(rate)}
    </GlassSoftButton>"""),
(r"""    <GlassButton
      size={card ? 'xl' : 'md'}
      material={tone === 'current' ? 'clear' : 'tinted'}
      aria-label""",r"""    // (`bare` brings no colour of its own to argue with the tone's.)
    <GlassSoftButton
      size={card ? 'xl' : 'lg'}
      variant={tone === 'current' ? 'quiet' : 'bare'}
      iconOnly
      aria-label"""),
(r"""      className={`${BUTTON_SQUARE[card ? 'xl' : 'md']} ${tone === 'current' ? '' : TONE[tone].solid} ${card ? '[&_svg]:size-8' : '[&_svg]:size-5'}`}
    >
      {media.waiting ? <GlassSpinner size={card ? 'md' : 'sm'} label="" /> : <Glyph name={media.playing ? 'pause' : 'play'} className={media.playing ? '' : 'translate-x-[4%]'} />}
    </GlassButton>""",r"""      className={`${tone === 'current' ? '' : `opacity-100! hover:brightness-95 disabled:opacity-40! dark:hover:brightness-110 ${TONE[tone].solid}`} ${card ? '[&_svg]:size-6!' : '[&_svg]:size-5!'}`}
    >
      <GlassSwap>
        {media.waiting ? <GlassSpinner key="waits" size={card ? 'md' : 'sm'} label="" /> : media.playing ? <Glyph key="pause" name="pause" /> : <Glyph key="play" name="play" className="translate-x-[4%]" />}
      </GlassSwap>
    </GlassSoftButton>"""),
(r"touch-pan-y rounded-lg select-none",r"touch-pan-y rounded-[8px] select-none"),
(r"data-[disabled]:opacity-60 not-data",r"data-[disabled]:opacity-40 not-data"),
(r"""      <GlassButton size="lg" aria-label={words[way]} onClick={go} className={`${BUTTON_SQUARE.lg} [&_svg]:size-6`}>""",r"""      <GlassSoftButton size="lg" variant="bare" iconOnly aria-label={words[way]} onClick={go} className="[&_svg]:size-6!">"""),
(r"""        </svg>
      </GlassButton>""",r"""        </svg>
      </GlassSoftButton>"""),
(r"'bg-white dark:bg-[#26272b]'",r"PLATE"),
(r"""  return (
    <div
      role="group"
      aria-label={name}
      data-glass-audio=""
      onKeyDown={onKeyDown}
      className={`relative flex max-w-full flex-col gap-4 p-4 ${has('w') ? '' : 'w-80'} ${has('rounded') ? '' : 'rounded-[28px]'} ${has('bg') ? '' : 'border border-black/10 bg-white dark:border-white/12 dark:bg-[#1c1d20]'} ${has('text') ? '' : INK} ${className}`}
    >""",r"""  // (On a ground of yours there is no glass: it would cover it.)
  const Body = has('bg') ? 'div' : GlassPanel
  return (
    <Body
      role="group"
      aria-label={name}
      data-glass-audio=""
      onKeyDown={onKeyDown}
      className={`relative flex max-w-full flex-col gap-4 p-4 ${has('w') ? '' : 'w-80'} ${has('rounded') ? '' : 'rounded-[28px]'} ${has('bg') && !has('text') ? INK : ''} ${className}`}
    >"""),
(r"overflow-hidden rounded-xl *:size-full",r"overflow-hidden rounded-[12px] *:size-full"),
(r"""        {beside('next', onNext)}
      </div>
    </div>""",r"""        {beside('next', onNext)}
      </div>
    </Body>"""),
)
D='docs/demos/'
G='rounded-[24px] border border-black/10 bg-white dark:border-white/12 dark:bg-[#1c1d20]'
ed(D+'glass-message-scroller-answer.tsx',
(r"""      <GlassMessageScroller aria-label="Packing" className="h-96 w-full """+G+'"',r"""      {/* kit-ok: a page, with a button of glass over it: flat, and no panel */}
      <GlassMessageScroller aria-label="Packing" className="h-96 w-full rounded-[24px] border border-black/8 bg-neutral-100 dark:border-white/8 dark:bg-neutral-900" """.rstrip()))
ed(D+'glass-message-scroller-basic.tsx',
(r"""      <GlassMessageScroller aria-label="Trip to Svaneti" onReachStart={from ? load : undefined} className="h-96 """+G+'"',r"""      {/* kit-ok: a page, with a button of glass over it: flat, and no panel */}
      <GlassMessageScroller aria-label="Trip to Svaneti" onReachStart={from ? load : undefined} className="h-96 rounded-[24px] border border-black/8 bg-neutral-100 dark:border-white/8 dark:bg-neutral-900" """.rstrip()))
ed(D+'glass-marker-sticky.tsx',
(r"import { GlassScrollArea }",r"""import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassScrollArea }"""),
(r"""    <div className="w-full max-w-sm rounded-[20px] border border-black/10 bg-white text-[15px] leading-5 text-neutral-900 dark:border-white/12 dark:bg-[#1c1d20] dark:text-white">""",r"""    <GlassPanel className="w-full max-w-sm overflow-clip text-[15px] leading-5">"""),
(r"""className="h-72 rounded-[19px]" """,r"""className="h-72" """),
(r"border-t border-black/10 first:border-0 dark:border-white/12",r"border-t border-current/15 first:border-0"),
(r"""      </GlassScrollArea>
    </div>""",r"""      </GlassScrollArea>
    </GlassPanel>"""),
)
ed(D+'glass-attachment-basic.tsx',
(r"import { GlassAttachment,",r"""import { GlassButton } from '@/components/liquid-glass'
import { GlassAttachment,"""),
(r"""        <button type="button" onClick={() => setFiles(all)} className="cursor-pointer text-sm font-semibold underline-offset-4 hover:underline">
          Bring them back
        </button>""",r"""        <GlassButton size="sm" onClick={() => setFiles(all)}>
          Bring them back
        </GlassButton>"""),
)
ed(D+'glass-voice-input-basic.tsx',
(r"import { GlassVoiceInput }",r"""import { GlassMessage } from '@/components/liquid-glass/glass-message'
import { GlassVoiceInput }"""),
(r"""      <p className="max-w-[80%] self-start rounded-[20px] rounded-es-lg bg-white px-3.5 py-2 text-sm leading-5 dark:bg-[#26272b]">Which way is it from the station?</p>""",r"""      <GlassMessage>Which way is it from the station?</GlassMessage>"""),
(r"rounded-ee-lg",r"rounded-ee-[6px]"),
)
ed(D+'glass-audio-player-basic.tsx',(r"rounded-es-lg",r"rounded-es-[6px]"),(r"rounded-ee-lg",r"rounded-ee-[6px]"))
ed(D+'glass-trace-basic.tsx',
(r"import { GlassTrace, type",r"""import { GlassMessage } from '@/components/liquid-glass/glass-message'
import { GlassTrace, type"""),
(r"""      <p className="self-end rounded-[20px] bg-[#1e6ef4] px-4 py-2 text-white">Can we drive to Kazbek on Friday?</p>""",r"""      <GlassMessage from="me" className="w-full">
        Can we drive to Kazbek on Friday?
      </GlassMessage>"""),
(r"duration-300",r"duration-200"),
)
ed(D+'glass-questionnaire-single.tsx',
(r"import { GlassQuestionnaire,",r"""import { GlassMessage } from '@/components/liquid-glass/glass-message'
import { GlassQuestionnaire,"""),
(r"""      <p className="max-w-[85%] self-end rounded-[20px] bg-[#1e6ef4] px-4 py-2.5 text-white">Book the jeep for the weekend in April</p>""",r"""      <GlassMessage from="me">Book the jeep for the weekend in April</GlassMessage>"""),
)
ed(D+'glass-prompt-input-basic.tsx',
(r"import { GlassPromptInput,",r"""import { GlassMessage } from '@/components/liquid-glass/glass-message'
import { GlassPromptInput,"""),
(r"""      <div className="flex items-end justify-end">
        {asked && <p className="line-clamp-4 max-w-[80%] rounded-[20px] bg-[#1e6ef4] px-4 py-2 text-[15px] leading-6 wrap-anywhere whitespace-pre-line text-white">{asked}</p>}
      </div>""",r"""      <div className="flex flex-col justify-end">{asked && <GlassMessage from="me">{asked.length > 200 ? `${asked.slice(0, 200)}…` : asked}</GlassMessage>}</div>"""),
)

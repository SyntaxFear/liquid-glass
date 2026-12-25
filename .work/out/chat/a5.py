from ed import ed
ed('glass-message.tsx',
(r"import { Popover, PopoverContent, PopoverTrigger } from '@ui-sdk/react/popover'",r"""import { Popover, PopoverContent, PopoverTrigger } from '@ui-sdk/react/popover'
import { TooltipTrigger } from '@ui-sdk/react/tooltip'"""),
(r"import { useEffect, useId, useLayoutEffect, useRef, useState, type",r"import { createContext, createElement, useContext, useEffect, useId, useLayoutEffect, useRef, useState, type"),
(r"import { GlassProse } from './glass-typography'",r"""import { GlassTooltip, GlassTooltipContent, createTooltipController } from './glass-tooltip'
import { GlassProse } from './glass-typography'"""),
(r"nothing in a message is glass but the bar of reactions while it is open:",r"nothing in a message is glass but the bar of reactions and the names of its buttons (one GlassTooltip), while they are open:"),
(r"""  /** Who they are: read out, and shown when the pointer rests on it. */""",r"""  /** Who they are: read out, and shown in a GlassTooltip when the pointer rests on it. */"""),
(r"""  /** What it does, for a screen reader, and shown when the pointer rests on it. */""",r"""  /** What it does, for a screen reader, and shown in a GlassTooltip when the pointer rests on it. */"""),
(r"/** A small round button for `actions`:",r"""/** One tooltip for all that can be pressed in a message. */
const Tips = createContext<ReturnType<typeof createTooltipController> | undefined>(undefined)
/** Its words are those of what was reached last; its pane is in the page once somebody was near. */
function Tip({ controller, near }: { controller: ReturnType<typeof createTooltipController>; near: boolean }) {
  const [words, setWords] = useState<unknown>()
  return (
    <GlassTooltip controller={controller} type="description" onPayloadChange={setWords}>
      {near && <GlassTooltipContent>{words as string}</GlassTooltipContent>}
    </GlassTooltip>
  )
}

/** A small round button for `actions`:"""),
(r"""  return (
    <GlassSoftButton size="sm" iconOnly aria-label={label} title={label} className={className} {...rest}>
      {children}
    </GlassSoftButton>
  )""",r"""  return (
    <TooltipTrigger
      controller={useContext(Tips)}
      payload={label}
      aria-label={label}
      {...rest}
      // (The tooltip shows the name the button already has: a screen reader is not told it twice.)
      render={({ 'aria-describedby': _, ...props }) => <GlassSoftButton {...props} size="sm" iconOnly className={className} />}
    >
      {children}
    </TooltipTrigger>
  )"""),
(r"""  const pill = useRef<HTMLElement>(null)
""",r"""  const pill = useRef<HTMLElement>(null)
  const tips = useContext(Tips)
"""),
(r"""  if (!onReact)
    return (
      <span ref={pill} title={label} className={look}>
        {face}
      </span>
    )
  return (
    // kit-ok: a count of 24 px on the bubble's edge, opaque, which no soft button is
    <button ref={pill as RefObject<HTMLButtonElement>} type="button" data-glass-pick="" title={label} aria-pressed={mine} onClick={() => onReact(emoji)} className={`relative cursor-pointer before:absolute before:-inset-y-2 before:inset-x-0 ${look} ${PRESS} ${FOCUS}`}>
      {face}
    </button>
  )""",r"""  // (A count of 24 px on the bubble's edge, opaque, which no soft button is.)
  const own = onReact
    ? { type: 'button' as const, 'data-glass-pick': '', 'aria-pressed': mine, onClick: () => onReact(emoji), className: `relative cursor-pointer before:absolute before:-inset-y-2 before:inset-x-0 hover:brightness-95 dark:hover:brightness-110 ${look} ${PRESS} transition-[background-color,scale,filter]! ${FOCUS}` }
    : { className: look }
  const what = onReact ? 'button' : 'span'
  if (!label) return createElement(what, { ref: pill, ...own }, face)
  return (
    // (Who they are is read out with the emoji already.)
    <TooltipTrigger controller={tips} payload={label} ref={pill as RefObject<HTMLButtonElement>} {...own} render={({ 'aria-describedby': _, type, ...props }) => createElement(what, onReact ? { type, ...props } : props)}>
      {face}
    </TooltipTrigger>
  )"""),
(r"""  // One reaction that comes later lands; those that were there do not.""",r"""  // (There from the start where a name can be shown at once: one that came later would have React make the button anew, under the pointer.)
  const named = near || !!reactions?.length || (plain && does)
  const tips = useRef<ReturnType<typeof createTooltipController>>(undefined)
  if (named) tips.current ??= createTooltipController()
  // One reaction that comes later lands; those that were there do not."""),
(r"""  return (
    <div
      ref={root}
      role="article\"""".replace('\\"','"'),r"""  return (
    <Tips value={tips.current}>
    <div
      ref={root}
      role="article" """.rstrip()),
(r"""          </div>
        )}
      </div>
    </div>
  )
}

export default GlassMessage""",r"""          </div>
        )}
      </div>
      {named && tips.current && <Tip controller={tips.current} near={near} />}
    </div>
    </Tips>
  )
}

export default GlassMessage"""),
)
ed('glass-message-scroller.tsx',
(r"transition-[opacity,scale] duration-[600ms] ease-(--spring) motion-safe:starting:scale-75 starting:opacity-0 data-gone:scale-90 data-gone:opacity-0 data-gone:duration-150 data-gone:ease-out",r"[transition:opacity_.2s_ease-out,scale_.6s_var(--spring)] motion-safe:starting:scale-[0.92] starting:opacity-0 data-gone:scale-[0.97] data-gone:opacity-0 data-gone:[transition:opacity_.15s_cubic-bezier(0.23,1,0.32,1),scale_.15s_cubic-bezier(0.23,1,0.32,1)]"))
ed('glass-attachment.tsx',
(r"import { createContext, useContext,",r"""import { TooltipTrigger } from '@ui-sdk/react/tooltip'
import { createContext, createElement, useContext,"""),
(r"import { GlassSoftButton } from './glass-soft-button'",r"""import { GlassSoftButton } from './glass-soft-button'
import { GlassTooltip, GlassTooltipContent, createTooltipController } from './glass-tooltip'"""),
(r"It has no glass, so it may lie in glass, or stand in a conversation by the hundred.",r"It has no glass but the tooltip with a tile's name, so it may lie in glass, or stand in a conversation by the hundred."),
(r"/** A row on the page is a plate,",r"/** A row on the page, and a tile that has no picture, is a plate,"),
(r"lightbox: boolean } | null>(null)",r"""lightbox: boolean; tips: ReturnType<typeof createTooltipController> } | null>(null)

/** The name of a tile, which has no room for it: one tooltip for a group. Its pane is in the page once one of them was reached. */
function Tip({ controller }: { controller: ReturnType<typeof createTooltipController> }) {
  const [words, setWords] = useState<unknown>()
  return (
    <GlassTooltip controller={controller} type="description" onPayloadChange={setWords}>
      {words ? <GlassTooltipContent className="wrap-anywhere">{words as string}</GlassTooltipContent> : null}
    </GlassTooltip>
  )
}"""),
(r"""  const shelf = useContext(ShelfContext)
  const locale""",r"""  const shelf = useContext(ShelfContext)
  const [own_tips] = useState(createTooltipController)
  const tips = group?.tips ?? own_tips
  const locale"""),
(r"className={`${tile ? `size-full ${round} ${t.mark}` : s.thumb}",r"className={`${tile ? `size-full ${round} ${t.mark} ${picture ? '' : BARE_MARK}` : s.thumb}"),
(r"${round} ${tile ? '' : `${ON_PAGE} ${s.pad}`}`",r"${round} ${tile && picture ? '' : ON_PAGE} ${tile ? '' : s.pad}`"),
(r"${tile ? '' : ON_PAGE_PRESSED}",r"${tile && picture ? '' : ON_PAGE_PRESSED}"),
(r"""  const named = { 'aria-label': tile ? alt : undefined, title: tile ? file.name : undefined }""",r"""  const named = { 'aria-label': tile ? alt : undefined }"""),
(r"aria-label={alt} title={file.name} className",r"aria-label={alt} className"),
(r" title={failedLabel} onClick={() => onRetry()} className={t.reach}",r" onClick={() => onRetry()} className={t.reach}"),
(r"""  return (
    <div
      role={group ? 'listitem' : undefined}
      data-glass-attachment={status ?? ''}
      onKeyDown={(event: KeyboardEvent<HTMLDivElement>) => {
        onKeyDown?.(event)
        if (!onRemove || event.defaultPrevented || (event.key !== 'Delete' && event.key !== 'Backspace') || !(event.target instanceof HTMLButtonElement || event.target instanceof HTMLAnchorElement)) return
        event.preventDefault()
        onRemove()
      }}
      className={`relative shrink-0 ${box} ${className}`}
      {...rest}
    >
""",r"""  const frame = {
    role: group ? 'listitem' : undefined,
    'data-glass-attachment': status ?? '',
    onKeyDown: (event: KeyboardEvent<HTMLDivElement>) => {
      onKeyDown?.(event)
      if (!onRemove || event.defaultPrevented || (event.key !== 'Delete' && event.key !== 'Backspace') || !(event.target instanceof HTMLButtonElement || event.target instanceof HTMLAnchorElement)) return
      event.preventDefault()
      onRemove()
    },
    className: `relative shrink-0 ${box} ${className}`,
    ...rest,
  }
  const inside = (
    <>
"""),
(r"""          <Glyph name="close" strokeWidth={2.75} className="size-2.5!" />
        </button>
      )}
    </div>
  )
}""",r"""          <Glyph name="close" strokeWidth={2.75} className="size-2.5!" />
        </button>
      )}
      {tile && !group && <Tip controller={tips} />}
    </>
  )
  if (!tile) return <div {...frame}>{inside}</div>
  return (
    // (All of the tile, so that it is there over a picture that is only looked at, too. What it says is read out by the tile itself.)
    <TooltipTrigger {...(frame as object)} controller={tips} payload={failed ? `${file.name}: ${failedLabel}` : file.name} render={({ 'aria-describedby': _, type: __, ...props }) => createElement('div', props)}>
      {inside}
    </TooltipTrigger>
  )
}"""),
(r"  const strip = layout === 'strip'",r"""  const strip = layout === 'strip'
  const [tips] = useState(createTooltipController)"""),
(r"value={{ size, lightbox }}",r"value={{ size, lightbox, tips }}"),
(r"""  return around || !lightbox ? laid : <GlassLightbox>{laid}</GlassLightbox>""",r"""  // (Beside the list and not in it: it is no item, and what comes and goes there is counted.)
  const all = (
    <>
      {laid}
      <Tip controller={tips} />
    </>
  )
  return around || !lightbox ? all : <GlassLightbox>{all}</GlassLightbox>"""),
(r"const ON_PAGE_PRESSED",r"""/** The mark in a tile lies on that plate, and brings no ground and no line of its own. */
const BARE_MARK = 'bg-transparent! [&>span:last-child]:inset-ring-0!'
const ON_PAGE_PRESSED"""),
)
ed('glass-prompt-input.tsx',
(r"${turns && on ? `transition-[background-color,color,scale,opacity]! ${TONE.blue.wash} ${TONE.blue.text} hover:bg-[#0088ff]/20 dark:hover:bg-[#0091ff]/25` : BARE}",r"${turns && on ? ON : BARE}"),
(r"/** The draft under a name;",r"""/** One that is on is PICKED, as a Toggle is, over the soft fill the group's button brings. */
const ON = 'bg-[#1e6ef4]! text-white transition-[background-color,color,scale,opacity,filter]! hover:brightness-95 dark:hover:brightness-110'

/** The draft under a name;"""),
)
ed('glass-voice-input.tsx',
(r"import { GlassSpinner } from './glass-spinner'",r"""import { GlassSpinner } from './glass-spinner'
import { GlassStatusDot } from './glass-status-dot'"""),
(r"""<span aria-hidden className={`size-2 rounded-full ${over ? 'bg-current opacity-40' : `motion-safe:animate-pulse ${TONE.red.solid}`}`} />""",r"<GlassStatusDot tone={over ? 'neutral' : 'red'} pulse={!over} />"),
(r"""    spent.current = false
    if (mode""",r"""    spent.current = false
    // (What is held by hand gets the focus from the script as it opens: the ring is for the keys.)
    event.currentTarget.dataset.byHand = ''
    if (mode"""),
(r"""    // (No further than it has to: the words it goes towards are to be read.)
    setSlid(Math.min(host.current.offsetWidth - tall, AWAY + 8, Math.max(0, back)))""",r"""    // (No further than it has to, and 8 px short of the words it goes towards: they are to be read.)
    const free = Math.max(tall, host.current.offsetWidth - tall - (wayOut.current?.offsetWidth ?? 0) - 8)
    far.current = Math.min(AWAY, free)
    setSlid(Math.min(free, AWAY + 8, Math.max(0, back)))"""),
(r"slid >= AWAY",r"slid >= far.current"),
(r"""  const [slid, setSlid] = useState(0)""",r"""  const [slid, setSlid] = useState(0)
  /** The words it is slid towards, and from where on letting go throws it away: AWAY, or as far as they leave room. */
  const wayOut = useRef<HTMLSpanElement>(null)
  const far = useRef(AWAY)"""),
(r"""              <span className={`flex shrink-0 items-center gap-1 ps-1.5""",r"""              <span ref={wayOut} className={`flex shrink-0 items-center gap-1 ps-1.5"""),
(r"""                {armed ? words.letGo : words.slide}""",r"""                {/* (Both keep their room, so that it does not change with the word.) */}
                <span className="grid *:col-start-1 *:row-start-1">
                  <span className={armed ? 'invisible' : ''}>{words.slide}</span>
                  <span className={armed ? '' : 'invisible'}>{words.letGo}</span>
                </span>"""),
(r"transition-[background-color,opacity] duration-150 ${open ? 'bg-current/10' : 'opacity-70 hover",r"transition-[background-color,opacity,scale] duration-150 ${open ? 'bg-current/10' : 'opacity-70 active:scale-[0.97] motion-reduce:active:scale-100 hover"),
(r"        onContextMenu={(event) => mode",r"""        onKeyDown={(event) => delete event.currentTarget.dataset.byHand}
        onBlur={(event) => delete event.currentTarget.dataset.byHand}
        onContextMenu={(event) => mode"""),
(r"[-webkit-touch-callout:none]' : ''} ${FOCUS_INSIDE}",r"[-webkit-touch-callout:none]' : ''} ${FOCUS_INSIDE} data-by-hand:outline-none!"),
)
ed('glass-trace.tsx',(r"motion-safe:opacity-60",r"motion-safe:opacity-70"),
(r"transition-[background-color,color] duration-150 after",r"transition-[background-color,color,scale] duration-150 active:scale-[0.97] motion-reduce:active:scale-100 after"))
ed('glass-questionnaire.tsx',
(r"transition-[background-color] duration-[250ms] ${i",r"transition-[background-color] duration-150 ${i"),
(r"""                  {questions.map((one, i) => (
                    <span""",r"""                  {questions.map((one, i) => (
                    // kit-ok: one segment for each question, which Progress has not: it is one tube
                    <span"""),
(r"tabular-nums opacity-70\">{labels.progress(Math.min(index + 1, count), count)}</span>".replace('\\"','"'),r"""tabular-nums opacity-70">
                  <GlassSwap>{labels.progress(Math.min(index + 1, count), count)}</GlassSwap>
                </span>"""),
)
ed('docs/demos/glass-message-answer.tsx',
(r"block.startsWith('- ') ?",r"block.startsWith('-') ?"),
(r"""        {block.split('\n').map((line, n) => (
          <li key={n}>{line.replace(/^- ?/, '')}</li>
        ))}""",r"""        {block
          .split('\n')
          .map((line) => line.replace(/^- ?/, ''))
          .map((line, n) => line && <li key={n}>{line}</li>)}"""),
)

B='/home/user/liquid-glass/.work/trees/over2/src/components/liquid-glass/'
def ed(f,rs):
    s=open(B+f).read()
    for a,b in rs:
        if s.count(a)!=1: print('!!',f,s.count(a),a[:90])
        s=s.replace(a,b)
    open(B+f,'w').write(s)
ed('glass-sheet.tsx',[
("    const follow = () => followGlass(host)\n","""    const follow = () => {
      // (Where it stands, for `HELD`: as it closes, UI SDK writes the edge at once.)
      const { translate } = host.style
      if (translate && host.hasAttribute('data-open') && host.style.getPropertyValue('--glass-sheet-held') !== translate) host.style.setProperty('--glass-sheet-held', translate)
      followGlass(host)
    }
"""),
("            // (Under reduced motion it fades where it stands: UI SDK has it at the edge again at once, and it is seen until it is gone. No `!` on the opacity, or it would not fade.)\n",""),
("relative motion-reduce:data-[closed]:translate-none! motion-reduce:data-[closed]:opacity-0 ${PLACE","relative ${HELD} ${PLACE"),
("const isVertical = ","""/**
 * Under reduced motion it fades where it stands, on whatever step that is: UI SDK has it at the edge again
 * at once, and it is seen until it is gone. (No `!` on the opacity, or it would not fade.)
 */
const HELD = 'motion-reduce:data-[closed]:[translate:var(--glass-sheet-held,none)]! motion-reduce:data-[closed]:opacity-0'

const isVertical = """),
])
ed('glass-popconfirm.tsx',[
("""    <div data-glass-list="" className="flex flex-col gap-3">""","""    // (The light of a press passes over the words of a popover and brightens them. A blue answer would turn cyan, so here only the blur of the way in is left.)
    <div data-glass-list="" className="flex flex-col gap-3 [filter:var(--glass-soft,)]!">""")])
ed('glass-command.tsx',[("""<Glyph name="chevron-right" className="opacity-50" />""","""<Glyph name="chevron-right" className="opacity-60" />""")])
ed('glass-tour.tsx',[("transition-opacity duration-[250ms] ${i === at","transition-opacity duration-150 ${i === at")])
ed('glass-menubar.tsx',[
("  /** A menu has just been left for another one: until that one has its glass, this one keeps its own. */\n  let left = false\n  let leaving: GlassPopup | null = null\n","  /** A menu has just been left for another one. */\n  let left = false\n  /** Those that were left: each keeps its glass until the next one has its own. (More than one where the pointer runs along the bar faster than a menu gets there.) */\n  const leaving = new Set<GlassPopup>()\n"),
("      leaving = popup\n","      leaving.add(popup)\n"),
("      if (leaving === popup) leaving = null\n","      leaving.delete(popup)\n"),
("      leaving?.atOnce()\n      leaving = null\n","      for (const popup of leaving) popup.atOnce()\n      leaving.clear()\n"),
("the one before it goes, on the same frame","those before it go, on the same frame"),
])
ed('glass-lightbox.tsx',[
("    tell()\n    does().rest()\n  }","    tell()\n    does().rest()\n    if (leaving) does().home()\n  }"),
("      up: () => setUp(true),","      up: () => setUp(true),\n      home: () => hold.current?.getAnimations().forEach((wait) => wait.finish()),"),
("  const shade = useRef<HTMLDivElement>(null)\n","  const shade = useRef<HTMLDivElement>(null)\n  /** What the dialog waits for as it closes: it is over when the picture is home. */\n  const wait = useRef<HTMLSpanElement>(null)\n"),
("      {/* (One element for the dark","      {/* (Nothing to be seen. UI SDK takes the dialog away once whatever moves in it is done, and does not know of the flight, which is the engine's: this goes on until that is at rest, and is then ended.) kit-ok: two seconds are the most a slow machine is given. */}\n      <span ref={wait} aria-hidden className=\"pointer-events-none absolute size-0 transition-opacity duration-2000 group-data-[ending-style]/lightbox:opacity-0 motion-reduce:transition-none\" />\n      {/* (One element for the dark"),
])
s=open(B+'glass-lightbox.tsx').read()
s=s.replace("hold.current?.getAnimations().forEach((wait) => wait.finish())","wait.current?.getAnimations().forEach((move) => move.finish())")
open(B+'glass-lightbox.tsx','w').write(s)
ed('glass-event-calendar.tsx',[
("@max-[20px]/words:text-clip","@max-[36px]/words:text-clip"),
("""    <EventPress event={event} id={id} span={span}""","""    <EventPress data-glass-pick={lines ? undefined : ''} event={event} id={id} span={span}"""),
])
ed('glass-editable-text.tsx',[
("""className="inline-block rounded-[16px]! whitespace-normal!\"""","""className="inline-block rounded-[16px]! bg-[#f9e6e8]/95! whitespace-normal! dark:bg-[#40272c]/95!\""""),
("        {wrong && (\n","        {/* (Its ground is Input's as it looks on the page, and all but closed: in a list it lies over the next row.) */}\n        {wrong && (\n"),
])
ed('glass-chart.tsx',[("""absolute inset-0 touch-pan-y rounded-[14px]""","""absolute inset-x-0 inset-y-0 touch-pan-y rounded-[14px]""")])
ed('glass-file-upload.tsx',[
("""                <span data-glass-in="" dir="auto" className={`truncate ${TONE.red.text}`} title={job?.message}>
                  {job?.message ?? words.failedLabel}
                </span>""","""                // (Whole in a tooltip, where the row has no room for it. The words are on the page: a screen reader hears them there.)
                <GlassTooltip toggleable delay={200} onOpenChange={(open, details) => open && fits.current && fits.current.scrollWidth <= fits.current.clientWidth && details.cancel()}>
                  <GlassTooltipTrigger asChild>
                    <span ref={fits} data-glass-in="" dir="auto" className={`truncate ${TONE.red.text}`}>
                      {job?.message ?? words.failedLabel}
                    </span>
                  </GlassTooltipTrigger>
                  <GlassTooltipContent aria-hidden>{job?.message ?? words.failedLabel}</GlassTooltipContent>
                </GlassTooltip>"""),
("  if (!there) return null\n  const size = formatFileSize","  /** The words of a failure, cut or not. */\n  const fits = useRef<HTMLSpanElement>(null)\n  if (!there) return null\n  const size = formatFileSize"),
("import { GlassSoftButton } from './glass-soft-button'\n","import { GlassSoftButton } from './glass-soft-button'\nimport { GlassTooltip, GlassTooltipContent, GlassTooltipTrigger } from './glass-tooltip'\n"),
])

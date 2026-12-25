B='/home/user/liquid-glass/.work/trees/over3/src/components/liquid-glass/'
def ed(f,rs):
    s=open(B+f).read()
    for a,b in rs:
        if s.count(a)!=1: print('!!',f,s.count(a),a[:90])
        s=s.replace(a,b)
    open(B+f,'w').write(s)
ed('glass-popup.tsx',[
("  const isOpen = () => !!content && content.hasAttribute('data-open') && !content.hasAttribute('data-ending-style')\n",
"  const isOpen = () => !!content && (kept || (content.hasAttribute('data-open') && !content.hasAttribute('data-ending-style')))\n"),
("  let panelDrawn = false\n  let ready = false\n","  let panelDrawn = false\n  /** Who waits for the surface's glass (`whenDrawn`). */\n  let waits: (() => void) | null = null\n  /** Shut, but it stays as it is until it is told to go (`keep`). */\n  let kept = false\n  let ready = false\n"),
("""        panelDrawn = true
        if (triggerView) triggerView.dirty = true
      },
      lost: () => {
        el.dataset.glassOff = ''
      },""","""        panelDrawn = true
        if (triggerView) triggerView.dirty = true
        const wait = waits
        waits = null
        wait?.()
      },
      lost: () => {
        el.dataset.glassOff = ''
        const wait = waits
        waits = null
        wait?.()
      },"""),
("      panelDrawn = false\n      content = null\n","      panelDrawn = false\n      waits = null\n      kept = false\n      content = null\n"),
("  const atOnce = () => {\n","  const atOnce = () => {\n    kept = false\n"),
("  /** Where its glass is while it comes from","""  /** Shut, it stands still with its glass as it is, until `atOnce`, or until this says no more and it goes as it always does: another surface takes its place, and is not there yet. */
  const keep = (next: boolean) => {
    if (kept === next) return
    kept = next
    dirty()
  }
  /** Calls once the surface has its glass: now, or on the frame it is first drawn. (A first opening has to picture the page, which may take several frames.) */
  const whenDrawn = (call: () => void) => {
    if (panelDrawn) call()
    else waits = call
  }
  /** Where its glass is while it comes from"""),
("again, atOnce, setTrip }","again, atOnce, keep, whenDrawn, setTrip }"),
])
ed('glass-menubar.tsx',[
("""  /** A menu has just been left for another one. */
  let left = false
  /** Those that were left: each keeps its glass until the next one has its own. (More than one where the pointer runs along the bar faster than a menu gets there.) */""","""  /** A menu has just been left for another one. */
  let left = false
  /** Those that were left: each stands as it is until the next one has its own glass. (More than one where the pointer runs along the bar faster than a menu gets there.) */"""),
("""  return {
    /** The pointer has left this menu""","""  const clear = () => {
    for (const popup of leaving) popup.atOnce()
    leaving.clear()
  }
  return {
    /** The pointer has left this menu"""),
("""      leaving.add(popup)
      // (The other one opens in the same breath, or, refused, not at all.)
      queueMicrotask(() => (left = false))""","""      leaving.add(popup)
      popup.keep(true)
      // (The other one opens in the same breath, or, refused, not at all: then this one goes as it always does.)
      queueMicrotask(() => {
        if (left) for (const popup of leaving) popup.keep(false)
        if (left) leaving.clear()
        left = false
      })"""),
("""      if (left) popup.atOnce()
      leaving.delete(popup)
      return left
""","""      const takes = left
      left = false
      leaving.delete(popup)
      if (takes) popup.atOnce()
      return takes
"""),
("""    /** Its glass is there: those before it go, on the same frame. */
    ready: () => {
      for (const popup of leaving) popup.atOnce()
      leaving.clear()
    },""","""    /** Once its glass is there, those before it go. (Not sooner: a menu that opens for the first time may take several frames to be drawn.) */
    ready: (popup: GlassPopup) => popup.whenDrawn(clear),
    /** The menus are shut, and nothing comes after them. */
    clear,"""),
("    else if (goes && details.reason === 'submenu-switch') journey.leave(popup)\n","    else if (goes && details.reason === 'submenu-switch') journey.leave(popup)\n    else if (!details.canceled) journey.clear()\n"),
("  // (The surface beside this one takes its glass in an effect of its own, just before.)\n  useEffect(() => journey.ready(), [journey])","  useEffect(() => journey.ready(popup), [journey, popup])"),
])
ed('glass-navigation-menu.tsx',[
("  // (The surface beside this one takes its glass in an effect of its own, just before.)\n  useEffect(() => panels?.journey.ready(), [panels])","  useEffect(() => panels?.journey.ready(popup), [panels, popup])"),
("    if (goes) panels.journey.leave(from)\n","    if (goes) panels.journey.leave(from)\n    else panels.journey.clear()\n"),
])
ed('glass-breadcrumb.tsx',[
("      {/* The glass layer must be the host's first child. */}\n      <GlassLayer surface={glass} />","      {/* The glass layer must be the host's first child. It is a surface that holds choices: a press lights the glass around what is pressed, and not the whole trail. */}\n      <GlassLayer surface={glass} swell={false} />")])
ed('glass-editable-text.tsx',[
("a list it lies over the next row.) */","a list it lies over the next row, whose words begin where its own do.) */"),
("absolute start-0 top-full mt-3","absolute -start-3.5 top-full mt-3")])
ed('glass-file-upload.tsx',[("<GlassTooltipContent aria-hidden>","<GlassTooltipContent side=\"bottom\" aria-hidden>")])
ed('glass-lightbox.tsx',[
("    track.style.transition = transition\n","    // (Under reduced motion the row fades by its classes, which `none` here would beat.)\n    track.style.transition = transition === 'none' && still() ? '' : transition\n"),
("transition-opacity duration-300 ease-out group-data-[ending-style]/lightbox:opacity-0 group-data-[starting-style]/lightbox:opacity-0\"","transition-opacity duration-300 ease-out group-data-[ending-style]/lightbox:opacity-0 group-data-[starting-style]/lightbox:opacity-0 motion-reduce:duration-200 motion-reduce:group-data-[ending-style]/lightbox:duration-150\""),
("motion-reduce:transition-opacity motion-reduce:duration-200 motion","motion-reduce:transition-opacity motion-reduce:duration-200 motion-reduce:ease-out motion-reduce:group-data-[ending-style]/lightbox:duration-150 motion"),
("would leave the picture flying home over a bright page. */","would leave the picture flying home over a bright page. (Under reduced motion there is no flight: 200 and 150, with the picture.) */"),
])

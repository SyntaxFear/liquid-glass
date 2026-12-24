exec(open('/home/user/liquid-glass/.work/out/over/e.py').read().split("ed('glass-command")[0])
L='@/components/liquid-glass/'
ed('../../components/liquid-glass/glass-lightbox.tsx',[("overflow-hidden rounded-[10px] opacity-60 transition-[opacity,scale] duration-150 hover:opacity-100 active:scale-[0.97] motion-reduce:active:scale-100","overflow-hidden rounded-[10px] opacity-60 hover:opacity-100 ${PRESS} transition-[opacity,scale]!")])
ed('../../components/liquid-glass/glass-popconfirm.tsx',[("grown by that. */","grown by that. (kit-ok: 30 and not a popover's 26, so that the two curves run together, as Dialog's do.) */")])
ed('glass-context-menu-rows.tsx',[
("import { Glyph, PANEL, QUIET } from '"+L+"glass-parts'","import { GlassItem, GlassItemGroup } from '"+L+"glass-item'"),
("import { GlassMenuCheckboxItem,","import { GlassMenuCheckboxItem,"),
("// Every row has its own menu, on the same button that opens the row: `asChild` puts the trigger on it.\n// Mark","// Every row has its own menu: `asChild` puts the trigger on the row, and a press marks the day done.\n// Mark"),
("""    <ul className={`w-full max-w-md p-1.5 ${PANEL}`}>
      {days.map(({ id, name, note }) => (
        <li key={id}>
          <GlassContextMenu>
            <GlassContextMenuTrigger asChild>
              <button type="button" className="flex h-14 w-full cursor-pointer items-center gap-3 rounded-[14px] px-3.5 text-start text-neutral-900 dark:text-white">
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[15px] leading-5 font-medium">{name}</span>
                  <span className={`block truncate text-[13px] leading-[18px] ${QUIET}`}>
                    {note}, {by[id].toLowerCase()}
                  </span>
                </span>
                {done.includes(id) && <Glyph name="check" />}
              </button>
            </GlassContextMenuTrigger>
""","""    <GlassPanel className="w-full max-w-md overflow-clip">
      <GlassItemGroup variant="bare" aria-label="Days">
        {days.map(({ id, name, note }) => (
          <GlassContextMenu key={id}>
            <GlassContextMenuTrigger asChild>
              <GlassItem title={name} description={`${note}, ${by[id].toLowerCase()}`} meta={done.includes(id) && <Glyph name="check" />} onClick={() => mark(id, !done.includes(id))} />
            </GlassContextMenuTrigger>
"""),
("onCheckedChange={(on) => setDone((last) => (on ? [...last, id] : last.filter((one) => one !== id)))}","onCheckedChange={(on) => mark(id, on)}"),
("""          </GlassContextMenu>
        </li>
      ))}
    </ul>""","""          </GlassContextMenu>
        ))}
      </GlassItemGroup>
    </GlassPanel>"""),
("day.by])))\n","day.by])))\n  const mark = (id: string, on: boolean) => setDone((last) => (on ? [...last, id] : last.filter((one) => one !== id)))\n"),
("} from '"+L+"glass-menu'\n","} from '"+L+"glass-menu'\nimport { GlassPanel } from '"+L+"glass-panel'\nimport { Glyph } from '"+L+"glass-parts'\n"),
])
ed('glass-hover-card-list.tsx',[
("glass-hover-card'\n","glass-hover-card'\nimport { GlassPanel } from '"+L+"glass-panel'\nimport { FOCUS_INSIDE, LIST_ROWS, ROW_CORNERS } from '"+L+"glass-parts'\n"),
("""        <ul className="w-60 rounded-[20px] border border-black/10 bg-white p-1.5 text-neutral-900 dark:border-white/12 dark:bg-[#1c1d20] dark:text-white">
          {guests""","""        <GlassPanel className="w-60 p-1.5">
          <ul>
            {guests"""),
("""            <li key={guest.id}>
              <GlassHoverCardTrigger asChild payload={guest}>
                <a href={`#${guest.id}`} className="flex items-center gap-3 rounded-[14px] p-2 outline-none hover:bg-black/5 focus-visible:outline-2 focus-visible:outline-[#3291FF] dark:hover:bg-white/8">
                  <GlassAvatar aria-hidden name={guest.name} />
                  <span className="text-sm font-medium">{guest.name}</span>
                </a>
              </GlassHoverCardTrigger>
            </li>
          ))}
        </ul>
""","""              <li key={guest.id}>
                <GlassHoverCardTrigger asChild payload={guest}>
                  <a href={`#${guest.id}`} data-glass-item="" className={`flex items-center font-medium hover:bg-current/10 data-open:bg-current/10 ${LIST_ROWS.md.row} ${LIST_ROWS.md.two} ps-2! ${ROW_CORNERS} ${FOCUS_INSIDE}`}>
                    <GlassAvatar aria-hidden name={guest.name} />
                    {guest.name}
                  </a>
                </GlassHoverCardTrigger>
              </li>
            ))}
          </ul>
        </GlassPanel>
"""),
])
ed('glass-menubar-fold.tsx',[("      <div className=\"flex-1 self-start","      {/* kit-ok: a page: the bar is glass over it. */}\n      <div className=\"flex-1 self-start")])
ed('glass-popconfirm-rows.tsx',[
("import { GlassPopconfirm }","import { GlassButton } from '"+L+"glass-button'\nimport { GlassEmptyState } from '"+L+"glass-empty-state'\nimport { GlassItem, GlassItemGroup } from '"+L+"glass-item'\nimport { GlassPanel } from '"+L+"glass-panel'\nimport { GlassPopconfirm }"),
("glass-popconfirm'\n","glass-popconfirm'\nimport { GlassSoftButton } from '"+L+"glass-soft-button'\n"),
])
s=open('glass-popconfirm-rows.tsx').read()
i=s.index('      <ul className'); 
s=s[:i]+"""      <GlassPanel className="w-full overflow-clip">
        {bookings.length > 0 ? (
          <GlassItemGroup variant="bare" aria-label="Bookings">
            {bookings.map(({ id, name, note }) => (
              <GlassItem
                key={id}
                title={name}
                description={note}
                actions={
                  <GlassPopconfirm
                    asChild
                    align="end"
                    tone="red"
                    title={`Remove “${name}”?`}
                    description="The place goes back on sale."
                    confirmLabel="Remove"
                    cancelLabel="Keep"
                    pendingLabel="Removing"
                    onConfirm={async () => {
                      await cancel(id)
                      setBookings((rows) => rows.filter((row) => row.id !== id))
                    }}
                  >
                    <GlassSoftButton variant="bare" iconOnly aria-label={`Remove ${name}`} className="data-open:opacity-100">
                      <HugeiconsIcon icon={Delete02Icon} />
                    </GlassSoftButton>
                  </GlassPopconfirm>
                }
              />
            ))}
          </GlassItemGroup>
        ) : (
          <GlassEmptyState size="sm" title="Nothing is booked" />
        )}
      </GlassPanel>
      {bookings.length < all.length && (
        <GlassButton size="sm" onClick={() => setBookings(all)}>
          Put them back
        </GlassButton>
      )}
    </div>
  )
}
"""
open('glass-popconfirm-rows.tsx','w').write(s)
ed('glass-tour-basic.tsx',[
("glass-chip'\n","glass-chip'\nimport { GlassItem, GlassItemGroup } from '"+L+"glass-item'\nimport { GlassPanel } from '"+L+"glass-panel'\nimport { GlassScrollArea } from '"+L+"glass-scroll-area'\nimport { GlassSoftButton } from '"+L+"glass-soft-button'\n"),
("""      <section className="w-full rounded-[24px] border border-black/10 bg-white p-4 text-neutral-900 dark:border-white/12 dark:bg-[#1c1d20] dark:text-white">""","""      <GlassPanel className="w-full p-4">"""),
("      </section>","      </GlassPanel>"),
("""<GlassButton id="tour-new" size="sm" icon={<HugeiconsIcon icon={PlusSignIcon} />} iconPosition="start">
            New trip
          </GlassButton>""","""<GlassSoftButton id="tour-new">
            <HugeiconsIcon icon={PlusSignIcon} />
            New trip
          </GlassSoftButton>"""),
("""        <ul className="mt-3 h-44 overflow-y-auto">
          {trips.map(({ id, name, guide, when }) => (
            <li key={id} id={`tour-${id}`} className="flex items-center gap-3 rounded-xl p-2">
              <GlassAvatar aria-hidden name={guide} />
              <span className="min-w-0 flex-1 text-sm leading-5">
                <span className="block truncate font-medium">{name}</span>
                <span className="block truncate text-neutral-600 dark:text-neutral-400">{guide}</span>
              </span>
              <span className="text-[13px] text-neutral-600 tabular-nums dark:text-neutral-400">{when}</span>
            </li>
          ))}
        </ul>""","""        <GlassScrollArea aria-label="Trips" className="-mx-3 mt-3 h-44">
          <GlassItemGroup variant="bare" aria-label="Trips">
            {trips.map(({ id, name, guide, when }) => (
              <GlassItem key={id} id={`tour-${id}`} size="sm" className="rounded-[14px]" media={<GlassAvatar aria-hidden name={guide} />} title={name} description={guide} meta={when} />
            ))}
          </GlassItemGroup>
        </GlassScrollArea>"""),
])
ed('glass-tour-interactive.tsx',[
("import { GlassTour, type","import { GlassPanel } from '"+L+"glass-panel'\nimport { QUIET } from '"+L+"glass-parts'\nimport { GlassToggleGroup, GlassToggleGroupItem } from '"+L+"glass-toggle-group'\nimport { GlassTour, type"),
("""<section className="flex h-44 w-full flex-col gap-3 rounded-[24px] border border-black/10 bg-white p-4 text-neutral-900 dark:border-white/12 dark:bg-[#1c1d20] dark:text-white">""","""<GlassPanel className="flex h-44 w-full flex-col items-start gap-4 p-4">"""),
("</section>","</GlassPanel>"),
("""        <div id="tour-day" role="group" aria-label="Day" className="flex gap-2 rounded-2xl">
          {days.map(({ id, name, date }) => (
            <button
              key={id}
              type="button"
              aria-pressed={day === id}
              onClick={() => {
                setDay(id)
                if (touring && step === 0) setStep(1)
              }}
              className="flex h-12 flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-2xl bg-black/5 text-sm outline-none hover:bg-black/8 focus-visible:outline-2 focus-visible:outline-[#3291FF] aria-pressed:bg-[#1e6ef4] aria-pressed:text-white dark:bg-white/8 dark:hover:bg-white/12 dark:aria-pressed:bg-[#1e6ef4]"
            >
              {name} <b className="tabular-nums">{date}</b>
            </button>
          ))}
        </div>""","""        <GlassToggleGroup
          id="tour-day"
          aria-label="Day"
          deselectable={false}
          value={day}
          onValueChange={(next) => {
            setDay(next)
            if (touring && step === 0) setStep(1)
          }}
        >
          {days.map(({ id, name, date }) => (
            <GlassToggleGroupItem key={id} value={id}>
              {`${name} ${date}`}
            </GlassToggleGroupItem>
          ))}
        </GlassToggleGroup>"""),
("""className="w-fit rounded-lg px-1 text-sm text-neutral-600 dark:text-neutral-400\"""","""className={`rounded-full px-1 text-sm ${QUIET}`}"""),
])
ed('glass-floating-window-basic.tsx',[
("glass-floating-window'\n","glass-floating-window'\nimport { FOCUS, Glyph, PRESS } from '"+L+"glass-parts'\n"),
("const colours = ['#0a84ff', '#30d158', '#ffd60a', '#ff9f0a', '#ff375f', '#bf5af2']","""const colours = [
  { name: 'Blue', value: '#0a84ff' },
  { name: 'Green', value: '#30d158' },
  { name: 'Yellow', value: '#ffd60a' },
  { name: 'Orange', value: '#ff9f0a' },
  { name: 'Red', value: '#ff375f' },
  { name: 'Purple', value: '#bf5af2' },
]"""),
("useState(colours[0])","useState(colours[0].value)"),
("  return (\n    <div className=\"relative isolate","  return (\n    // kit-ok: a page: the canvas the window floats over.\n    <div className=\"relative isolate"),
(" p-5 opacity-90"," p-5"),("className=\"shadow-lg transition","className=\"transition"),
("""            {colours.map((one) => (
              <button
                key={one}
                type="button"
                aria-label={one}
                aria-pressed={one === colour}
                onClick={() => setColour(one)}
                className="size-7 cursor-pointer rounded-full outline-2 outline-offset-2 outline-transparent outline-solid focus-visible:outline-[#3291FF] aria-pressed:outline-current"
                style={{ background: one }}
              />
            ))}""","""            {/* kit-ok: a swatch is its own colour, with a check on the one that is taken, as Color Picker's. */}
            {colours.map(({ name, value }) => (
              <button key={value} type="button" aria-label={name} aria-pressed={value === colour} onClick={() => setColour(value)} className={`grid size-7 cursor-pointer place-items-center rounded-full text-black ${PRESS} ${FOCUS}`} style={{ background: value }}>
                {value === colour && <Glyph name="check" />}
              </button>
            ))}"""),
])
ed('glass-floating-window-call.tsx',[
("glass-floating-window'\n","glass-floating-window'\nimport { GlassSoftButton } from '"+L+"glass-soft-button'\n"),
("""<button
            type="button"
            aria-label="Microphone"
            aria-pressed={!muted}
            onClick={() => setMuted(!muted)}
            className="grid size-11 cursor-pointer place-items-center rounded-full bg-current/10 hover:bg-current/15 [&_svg]:size-5"
          >
            <HugeiconsIcon icon={muted ? MicOff01Icon : Mic01Icon} />
          </button>
          <button type="button" aria-label="End call" onClick={() => setOpen(false)} className="grid size-11 cursor-pointer place-items-center rounded-full bg-[#e0202a] text-white hover:brightness-95 [&_svg]:size-5">
            <HugeiconsIcon icon={CallEnd01Icon} />
          </button>""","""<GlassSoftButton size="xl" iconOnly aria-label="Microphone" aria-pressed={!muted} onClick={() => setMuted(!muted)}>
            <GlassSwap>
              <HugeiconsIcon key={String(muted)} icon={muted ? MicOff01Icon : Mic01Icon} />
            </GlassSwap>
          </GlassSoftButton>
          <GlassSoftButton size="xl" variant="danger" iconOnly aria-label="End call" onClick={() => setOpen(false)}>
            <HugeiconsIcon icon={CallEnd01Icon} />
          </GlassSoftButton>"""),
("glass-floating-window'\nimport { GlassSoft","glass-floating-window'\nimport { GlassSwap } from '"+L+"glass-layer'\nimport { GlassSoft"),
])
ed('glass-lightbox-actions.tsx',[("bg-black/55 text-lg","bg-black/55 text-lg backdrop-blur-md")])
ed('glass-lightbox-video.tsx',[
("import { GlassLightbox, GlassLightboxImage }","import { GlassLightbox, GlassLightboxAction, GlassLightboxImage }"),
("""<button type="button" aria-label={plays ? 'Pause' : 'Play'} onClick={() => setPlays(!plays)} className="absolute bottom-3 left-3 grid size-11 cursor-pointer place-items-center rounded-full bg-black/55 text-white">
        <Glyph name={plays ? 'pause' : 'play'} className="size-5" />
      </button>""","""<GlassLightboxAction label={plays ? 'Pause' : 'Play'} onClick={() => setPlays(!plays)} className="absolute! bottom-3 left-3">
        <Glyph key={String(plays)} name={plays ? 'pause' : 'play'} />
      </GlassLightboxAction>"""),
])
ed('glass-sheet-sides.tsx',[("border-current/10","border-current/15")])

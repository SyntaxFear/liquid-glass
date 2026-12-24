def ed(f, *pairs):
    s=open(f).read()
    for a,b in pairs:
        n=s.count(a)
        if n!=1: print('!!',f,n,a[:90]); continue
        s=s.replace(a,b)
    open(f,'w').write(s)
ed('glass-field-list.tsx',
("  /** Rows of yours before the options, inside","  /** The value that is chosen, where there is one: the list opens on its row, and the rows in sight then arrive from the first of them on. */\n  chosen?: string | null\n  /** Rows of yours before the options, inside"),
("  query: typed,\n  first,","  query: typed,\n  chosen,\n  first,"),
("""/** A row's place in the queue the rows arrive in. */""","""/** As many rows as stand in sight before the one that is chosen, which the list opens on as its last. */
const BEFORE = 6
/** A row's place in the queue the rows arrive in. */"""),
("""    const text = typed ?? query
    let i = first ? 1 : 0
""","""    const text = typed ?? query
    let i = first ? 1 : 0
    // Far down a long list the queue begins at the first row in sight, or the pane would stand empty until every place in it had come.
    const at = chosen == null ? -1 : items.flatMap((entry) => ('type' in entry ? entry.items : entry)).findIndex((o) => o.value === chosen) + i
    const turn = (place: number) => Math.max(0, place - Math.max(0, at - BEFORE))
"""),
("return option(entry, i++, text)","return option(entry, turn(i++), text)"),
("{ ...placed(i), '--glass-base'","{ ...placed(turn(i)), '--glass-base'"),
("option(o, i++, text))}","option(o, turn(i++), text))}"),
)
ed('glass-combobox.tsx',
("        query={list.query}\n","        query={list.query}\n        chosen={current}\n"),
("<ComboboxTrigger aria-hidden className","<ComboboxTrigger aria-hidden data-glass-pick=\"\" className"),
)
ed('glass-phone-input.tsx',("        query={query}\n","        query={query}\n        chosen={abroad ? null : code}\n"))
ed('glass-field.tsx',("transition-opacity inert:opacity-60 [&_[data-slot=select-label]]:sr-only ${EASE} ","transition-opacity duration-150 inert:opacity-60 [&_[data-slot=select-label]]:sr-only "))
ed('glass-number-input.tsx',("aria-disabled:cursor-not-allowed aria-disabled:opacity-40'\nconst halves","aria-disabled:cursor-not-allowed aria-disabled:opacity-40 group-has-[input:disabled]/glass:opacity-100!'\nconst halves"))
ed('glass-input-group.tsx',
("  sm: `${softButton('sm')} h-6! min-w-6`,","  // kit-ok: 24 px, which the kit's own four sizes do not have: 4 px in on every side, its round end runs along the field's of 32\n  sm: `${softButton('sm')} h-6! min-w-6`,"),
("className={`h-full flex-1 ${INPUT_TEXT} ${className}`}","className={`h-full flex-1 text-ellipsis ${INPUT_TEXT} ${className}`}"),
)
ed('glass-tags-input.tsx',
("    chip.animate({ backgroundColor: ['#1e6ef4'","    // kit-ok: a sign that must be seen, not a change of state\n    chip.animate({ backgroundColor: ['#1e6ef4'"),
("    // (Its own words: the colour of the chip follows the glass by an `!important`, which no animation passes.)\n","    // (On its words themselves: the colour of the chip follows the glass by an `!important`, which no animation passes.)\n    // kit-ok: a sign that must be seen, not a change of state\n"),
)
ed('glass-native-select.tsx',
("has-[[data-placeholder]:checked]:text-current/60","has-[[data-placeholder]:checked]:font-normal has-[[data-placeholder]:checked]:text-current/50"),
("      style={{ height: s.h }}\n      className={`group/glass","      style={{ height: s.h }}\n      // kit-ok: no shrink under a press: the system's list takes the press, and a shrink would wait for its end\n      className={`group/glass"),
)
ed('glass-password-input.tsx',
("          <div role=\"meter\"","          {/* kit-ok: four steps and a word, not a share of a task (Progress) */}\n          <div role=\"meter\""),
("gap-2 transition-colors ${EASE} ${met","gap-2 transition-colors duration-150 ${met"),
("`transition-opacity ${EASE} ${met ? 'opacity-0' : 'opacity-60'}`","`transition-opacity duration-150 ${met ? 'opacity-0' : 'opacity-60'}`"),
("`transition-[stroke-dashoffset,opacity] ${EASE} ${TONE.green.text}","`[transition:stroke-dashoffset_.25s_cubic-bezier(0.2,0.8,0.2,1),opacity_.15s_ease-out] motion-reduce:[transition:opacity_.15s_ease-out] ${TONE.green.text}"),
)
ed('glass-otp-input.tsx',
("import { EASE, INK, SPRING } from './glass-parts'","import { PAST, PEAK, STEPS } from './glass-listbox'\nimport { INK, SPRING } from './glass-parts'"),
("which travels from cell to cell. (Where several are selected each lights its own.) */\nfunction Rim({ root, state }: { root: RefObject<HTMLElement | null>; state: OTPInputState }) {","which travels from cell to cell as Listbox's highlight does. (Where several are selected each lights its own; once the code is right, `done`, none is next.) */\nfunction Rim({ root, state, done }: { root: RefObject<HTMLElement | null>; state: OTPInputState; done: boolean }) {"),
("  const on = state.focused","  const on = !done && state.focused"),
("  const was = useRef(false)\n  useLayoutEffect(() => {\n    const el = ring","  /** Where it was last lit; null while it is out. */\n  const was = useRef<{ x: number; y: number } | null>(null)\n  useLayoutEffect(() => {\n    const el = ring"),
("return void (was.current = false)","return void (was.current = null)"),
("""    if (!was.current) el.style.transition = 'none'
    place()
    if (!was.current) el.getBoundingClientRect()
    el.style.transition = ''
    was.current = true
""","""    const next = { x: cell.offsetLeft, y: cell.offsetTop }
    if (was.current) {
      // (Sent on while it is on its way, as somebody types, it hurries after the caret. Over a long way the spring goes past its place by px, not by a share of it.)
      const late = el.getAnimations().some((move) => (move as CSSTransition).transitionProperty === 'translate')
      const most = Math.min(1, PAST / Math.max(Math.hypot(next.x - was.current.x, next.y - was.current.y) * PEAK, 1e-3))
      el.style.transition = `translate ${late ? '.15s cubic-bezier(0.23,1,0.32,1)' : `.6s linear(${STEPS.map((s) => (s > 1 ? 1 + (s - 1) * most : s).toFixed(3)).join()})`}, opacity .15s ease-out`
      place()
    } else {
      el.style.transition = 'none'
      place()
      el.getBoundingClientRect()
      el.style.transition = 'opacity .15s ease-out'
    }
    was.current = next
"""),
("absolute top-0 left-0 transition-[translate,opacity] ${EASE} ${on","absolute top-0 left-0 motion-reduce:[transition:opacity_.15s_ease-out]! ${on"),
("border-[#3291FF] transition-colors ${EASE} ${TONES}`} />\n    </span>","border-[#3291FF] transition-colors duration-150 ${TONES}`} />\n    </span>"),
("border-[1.5px] transition-colors ${EASE}","border-[1.5px] transition-colors duration-150"),
("place-items-center transition-colors ${EASE} ${INKS}","place-items-center transition-colors duration-150 ${INKS}"),
("<Rim root={root} state={state} />","<Rim root={root} state={state} done={success} />"),
)

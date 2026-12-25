R=[
("import { DateSegments,","import { DateSegments,"),
("import { GlassInputGroup, GlassInputGroupButton } from './glass-input-group'\nimport { FOCUS_INSIDE, Glyph, LIST_SURFACE, useValue }","import { GlassInputGroup, GlassInputGroupButton } from './glass-input-group'\nimport { PAST, PEAK, STEPS } from './glass-listbox'\nimport { FOCUS_INSIDE, Glyph, LIST_SURFACE, PICKED, useValue }"),
("type Row = { value: string; text: string; disabled: boolean }\n","""type Row = { value: string; text: string; disabled: boolean }

/** A row of a column (px). */
const TALL = 40

/** The blue under the chosen row of a column travels to the next one as Listbox's highlight does, and hurries where it is sent on before it has come. (The rows are all as tall, so its place is a sum.) */
function useMark(at: number) {
  const mark = useRef<HTMLSpanElement>(null)
  const was = useRef(-1)
  useLayoutEffect(() => {
    const el = mark.current
    if (!el) return
    const goes = was.current >= 0 && at >= 0 && at !== was.current
    if (goes) {
      const most = Math.min(1, PAST / (Math.abs(at - was.current) * TALL * PEAK))
      el.style.transition = el.getAnimations().length ? 'translate .15s cubic-bezier(0.23,1,0.32,1)' : `translate .6s linear(${STEPS.map((s) => (s > 1 ? 1 + (s - 1) * most : s).toFixed(3)).join()})`
    } else if (was.current !== at) el.style.transition = 'none'
    if (at >= 0) el.style.translate = `0 ${at * TALL}px`
    el.style.visibility = at < 0 ? 'hidden' : ''
    was.current = at
  }, [at])
  return mark
}
"""),
("  const none = value === null || here < 0\n","  const none = value === null || here < 0\n  const mark = useMark(none ? -1 : here)\n"),
("""    >
      {rows.map(({ value, text, disabled }, i) => (""","""    >
      {/* (It comes in with its row, on an element of its own: the way in moves that.) */}
      <span aria-hidden data-glass-part="" style={placed(Math.max(0, here - start + 3) + order)} className="pointer-events-none absolute inset-x-0 top-0">
        <span ref={mark} data-time-mark="" className={`block h-10 rounded-full motion-reduce:transition-none! ${PICKED}`} />
      </span>
      {rows.map(({ value, text, disabled }, i) => ("""),
(" data-[selected]:bg-[#1e6ef4] data-[selected]:font-semibold data-[selected]:text-white ${"," data-[selected]:font-semibold data-[selected]:text-white data-[selected]:[transition:color_.1s_.1s] motion-reduce:transition-none! ${"),
]

module.exports = [
  // A: another `mode` is another DateInput (its key): what was chosen goes over to it
  ['glass-date-reel.tsx', "  const segmentsRef = useRef<DateInputSegmentData[]>([])\n", "  // Another mode is another field (its `key`), which would begin at `start` again: what was chosen goes over to it.\n  const [was, setWas] = useState<{ mode: GlassDateReelMode; ctl: typeof ctl; left?: string | null }>({ mode, ctl })\n  if (was.mode !== mode || was.ctl !== ctl) setWas({ mode, ctl, left: value === undefined && was.mode !== mode && was.mode !== 'time' && mode !== 'time' ? was.ctl.getValue() : undefined })\n  const segmentsRef = useRef<DateInputSegmentData[]>([])\n"],
  ['glass-date-reel.tsx', "  // (UI SDK keeps what was typed in the hours of the old clock", "  useLayoutEffect(() => void (was.left !== undefined && was.ctl.setValue(was.left)), [was])\n  // (UI SDK keeps what was typed in the hours of the old clock"],
  // B: a lone action that goes down to a line of its own stands at the end, as the two answers do
  ['glass-toast.tsx', "                ) : (\n                  <GlassToastAction />", "                ) : (\n                  <GlassToastAction className=\"ms-auto\" />"],
  ['glass-toast.tsx', "          </div>\n          <GlassToastAction />\n        </>", "          </div>\n          <GlassToastAction className=\"ms-auto\" />\n        </>"],
  // B: right to left, the dots of a cut name stand at its other end under the lens
  ['glass-lens.tsx', "          const rtl = st.direction === 'rtl'\n", "          const rtl = st.direction === 'rtl'\n          ctx.direction = rtl ? 'rtl' : 'ltr'\n"],
  // B: a link whose words take two lines is centred as a button's are
  ['glass-dialog.tsx', "className={`-mx-2 mt-2.5 flex gap-2.5 ", "className={`-mx-2 mt-2.5 flex gap-2.5 [&>a]:text-center "],
]

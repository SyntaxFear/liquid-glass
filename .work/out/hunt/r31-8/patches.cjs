module.exports = [
  ['glass-back-to-top.tsx', "[...pane.querySelectorAll('*')].some((box) => under(el, box))", "[pane, ...pane.querySelectorAll('*')].some((box) => under(el, box))"],
  ['glass-cookie-consent.tsx', "  const kept = useMemo(() => answerIn(raw, version), [raw, version])", "  // (Held as it goes, or it would leave at once and not fade.)\n  const [asked, setAsked] = useState(again)\n  if (again && again !== asked) setAsked(again)\n  const kept = useMemo(() => answerIn(raw, version), [raw, version])"],
  ['glass-cookie-consent.tsx', "        key={again}", "        key={asked}"],
  ['glass-combobox.tsx', "if (fresh.current) event.currentTarget.setSelectionRange(0, 0)", "if (fresh.current && !event.button) event.currentTarget.setSelectionRange(0, 0)"],
  ['engine.ts', '[role="alertdialog"], [inert]\'', '[role="alertdialog"], [inert]:not([role="menu"])\''],
]

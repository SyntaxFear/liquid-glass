const F = 'glass-onboarding-checklist.tsx'
module.exports = [
  [F, "  const was = useRef({ known, at })\n", "  const was = useRef({ known, at })\n  const [, look] = useState({})\n"],
  [F, "    const next = [...steps.slice(from + 1)", "    // (A dialog or a popover opened in the step still says something: the step waits until it has closed, see onFocus.)\n    if (root.current!.querySelectorAll('[data-onboarding-step]')[from].querySelector('[data-onboarding-more] [role=dialog]:not([data-closed])')) {\n      was.current = before\n      return\n    }\n    const next = [...steps.slice(from + 1)"],
  [F, "        <ul>\n", "        <ul onFocus={() => keyOf(was.current.known) !== keyOf(known) && look({})}>\n"],
  ['glass-tree-table.tsx', "const isYours = (event: MouseEvent) => event.defaultPrevented || !!(event.target as Element).closest('[data-glass-tree-name] :is(a, ", "const isYours = (event: MouseEvent) => event.defaultPrevented || !event.currentTarget.contains(event.target as Node) || !!(event.target as Element).closest('[data-glass-tree-name] :is([popover], a, "],
]

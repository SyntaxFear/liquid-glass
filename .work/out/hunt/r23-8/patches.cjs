module.exports = [
  // seat-picker: round 22's letting go is taken back (its docs line then: see the report)
  ['glass-seat-picker.tsx', "const lost = at.filter((id) => (gone.has(id) && !was.has(id)) || (now.size > 0 && on.has(id) && !now.has(id)))", "const lost = at.filter((id) => gone.has(id) && !was.has(id))"],
  ['glass-seat-picker.tsx', "    const [on, now] = [stood.current, new Set(names.current.keys())]\n    if (now.size) stood.current = now\n", ""],
  ['glass-seat-picker.tsx', "  const stood = useRef(new Set<string>())\n", ""],
  ['glass-seat-picker.tsx', "[gone, goneLabel, rows])", "[gone, goneLabel])"],
  ['glass-sign-in-buttons.tsx', "?.then !== 'function') return end()", "?.then !== 'function') {\n      // (You tell of it in `pending` and `error`: what you say there stands.)\n      setSaid(null)\n      return end()\n    }"],
  ['glass-marquee.tsx', "const CARDS = '[&>.w-full]:w-80'", "const CARDS = \"[&>.w-full:not([class*=max-w-],[class*=':w-'])]:w-80 [&>.w-full[class*=':w-']]:max-w-[85vw]\""],
  ['glass-chart-scale.ts', "(T\\d{2}:\\d{2})?$/", "(T\\d{2}:\\d{2}(:\\d{2}(\\.\\d+)?)?)?$/"],
  ['glass-chart-scale.ts', "`${x}:00Z`", "`${x}Z`"],
  ['glass-language-switcher.tsx', "if (defaultValue === undefined) setOwn(undefined)", "if (defaultValue === undefined && !own?.startsWith(`${lang}-`)) setOwn(undefined)"],
]

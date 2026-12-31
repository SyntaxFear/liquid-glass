// seat-picker (glass-asked.ts): a seat that somebody else got is let go without telling the form that the visitor changed something
module.exports = [
  ['glass-asked.ts', "const state = useRef({ open: false, from: null as string | null, ends: false })", "const state = useRef({ open: false, from: null as string | null, ends: false, told: true })"],
  ['glass-asked.ts', "tell('input', open)", "tell('input', open && s.told)"],
  ['glass-asked.ts', "tell('change', changed)", "tell('change', changed && s.told)"],
  ['glass-asked.ts', 'const ask = (next: T) => {', 'const ask = (next: T, told = true) => {'],
  ['glass-asked.ts', 'state.current.open = true\n', 'Object.assign(state.current, { open: true, told })\n'],
  ['glass-seat-picker.tsx', 'latest.current.ask(at.filter((id) => !lost.includes(id)))', 'latest.current.ask(at.filter((id) => !lost.includes(id)), false)'],
]

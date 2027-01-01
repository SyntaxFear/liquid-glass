module.exports = [
  // A1: a dialog opened out of the pad's corner lies in the pad (UI SDK leaves it where it is written): its keys are not the pad's.
  ['glass-keys.tsx', `const keyAt = (el: EventTarget | null) => (el`, `const keyOf = (el: EventTarget | null) => (el`],
  ['glass-keys.tsx', `  const [down, setDown] = useState<string | null>(null)\n  const latest`, `  /** (Of this pad: one in a dialog out of its corner lies in it too.) */\n  const keyAt = (el: EventTarget | null) => {\n    const key = keyOf(el)\n    return key?.closest('[data-glass-pad]') === ref.current ? key : null\n  }\n  const [down, setDown] = useState<string | null>(null)\n  const latest`],
  ['glass-keys.tsx', `useRoving(ref, '[data-glass-key]:not(:disabled)')`, `useRoving(ref, '[data-glass-key]:not(:disabled):not(:scope [data-glass-pad] *)')`],
  ['glass-keys.tsx', `  const handlers = {\n`, `  const handlers = {\n    'data-glass-pad': '',\n`],
  // B1
  ['glass-browser-tabs.tsx', `if (!row || !tab || getComputedStyle(row).direction !== 'rtl') return`, `if (!row || !tab) return`],
]

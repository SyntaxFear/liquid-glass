const CLASS = "${PARTS}${beside(children)}"
module.exports = [
  // A: a name and a quiet word side by side in a label: no word is cut into letters, and a long word alone still breaks
  ['glass-accordion.tsx', "const LABEL =\n", "/** Two things side by side in a label: each keeps its longest word whole, or the shorter one would be cut into letters. (A long word alone breaks.) */\nconst PARTS = 'has-[>:not(svg)~:not(svg)]:wrap-break-word'\nconst beside = (children: ReactNode) => (Array.isArray(children) && children.some((child) => typeof child === 'string' && child.trim()) ? ' has-[>:not(svg)]:wrap-break-word' : '')\nconst LABEL =\n"],
  ['glass-accordion.tsx', "cursor-pointer select-none wrap-anywhere -mx-2.5", `cursor-pointer select-none wrap-anywhere ${CLASS} -mx-2.5`],
  ['glass-accordion.tsx', "`${glass?.quick ? LABEL_QUICK : LABEL} ${className}`", `\`\${glass?.quick ? LABEL_QUICK : LABEL} ${CLASS} \${className}\``],
  // B: a padding of yours on a tile's answer is what it was: the room for a focus ring is the panel's
  ['glass-accordion.tsx', "group/panel -mx-3 overflow-hidden", "group/panel -mx-3 px-3 overflow-hidden"],
  ['glass-accordion.tsx', "`px-3 pb-2.5 text-base leading-relaxed", "`pb-2.5 text-base leading-relaxed"],
  // B, FROM ROUND 12: what your code takes away (another record, without a date) is gone; what was chosen or cleared by hand stays
  ['glass-parts.tsx', "onChange?: (value: T) => void) {\n  const [own, setOwn] = useState(initial)", "onChange?: (value: T) => void, keep = false) {\n  const [own, setOwn] = useState(initial)\n  const [was, setWas] = useState(value)"],
  ['glass-parts.tsx', "  // (Yours until it is `undefined`: what is shown then stays, as UI SDK keeps it for the form.)\n  if (controlled && !Object.is(own, value)) setOwn(value)", "  // (Yours until it is `undefined`: what was chosen or cleared here stays, and what only your code said goes with it. `keep`: UI SDK keeps that too, for the form.)\n  if (!Object.is(was, value)) setWas(() => value)\n  if (controlled && !Object.is(own, value)) setOwn(value)\n  else if (!controlled && was !== undefined && !keep && Object.is(own, was)) setOwn(initial)"],
  ['glass-color-picker.tsx', "useValue(given, hexOf(defaultValue, alpha), onValueChange)", "useValue(given, hexOf(defaultValue, alpha), onValueChange, true)"],
  ['glass-multi-select.tsx', "defaultValue ?? NONE, onValueChange)", "defaultValue ?? NONE, onValueChange, true)"],
  ['glass-tags-input.tsx', "defaultValue ?? NONE, onValueChange)", "defaultValue ?? NONE, onValueChange, true)"],
]

module.exports = [
  ['glass-shortcut-recorder.tsx', `  useEffect(
    () => () => {
      ends.current?.()
      ends.current = null
      swallows.current?.()
    },
    [],
  )`, `  const leave = useRef(stop)
  leave.current = stop
  useEffect(
    () => () => {
      leave.current()
      swallows.current?.()
    },
    [],
  )`],
  // A: a figure with words right to left, once it has changed
  ['glass-counter.tsx', `function buildColumns(el: HTMLElement, str: string) {
  el.replaceChildren()
  const cols: Column[] = []
  for (const ch of str) {
    if (!isDigit(ch)) {`, `/** Whether a text is read from the right: by its first letter, as \`dir="auto"\` has it. */
const isRtl = (text: string) => /[\\u0590-\\u08ff\\u200f\\ufb1d-\\ufefc]/.test(/[\\p{L}\\u061c\\u200e\\u200f]/u.exec(text)?.[0] ?? '')

function buildColumns(root: HTMLElement, text: string): Column[] {
  root.replaceChildren()
  const right = isRtl(text)
  root.dir = right ? 'rtl' : 'ltr'
  if (!right) return signs(root, text)
  // Its words stand whole (sign by sign their letters would come apart, and backwards), and its figures from the left.
  return text.split(/(\\p{Nd}+(?:[.,:/٫٬’']\\p{Nd}+)*)/u).flatMap((part, i) => {
    if (!part) return []
    const el = root.appendChild(document.createElement('span'))
    el.className = i % 2 ? 't-reel' : 't-reel-sep'
    if (i % 2) el.dir = 'ltr'
    else el.textContent = part
    return i % 2 ? signs(el, part) : []
  })
}
/** Each sign in a box of its own, a digit on its drum. */
function signs(el: HTMLElement, str: string) {
  const cols: Column[] = []
  for (const ch of str) {
    if (!isDigit(ch)) {`],
  ['glass-counter.tsx', 'aria-hidden dir="ltr" className="t-reel"', `aria-hidden dir={isRtl(first) ? 'rtl' : 'ltr'} className="t-reel"`],
  // B: Gantt's names, measured as the page writes them
  ['glass-gantt-chart.tsx', `    const narrow = width < NARROW
`, `    const narrow = width < NARROW
    // (Capitals and letters set apart, by the page around it, take more room.)
    const { textTransform, letterSpacing } = getComputedStyle(room.current!)
    const nameOf = (text: string) => widthOf(textTransform === 'uppercase' ? text.toLocaleUpperCase(locale) : text, font, false) * 1.05 + [...text].length * (parseFloat(letterSpacing) || 0)
`],
  ['glass-gantt-chart.tsx', 'Math.ceil(widthOf(text, font, false) * 1.05) + 2)))', 'Math.ceil(nameOf(text)) + 2)))'],
  ['glass-gantt-chart.tsx', 'return { width, rtl, font, narrow, wide,', 'return { width, rtl, font, nameOf, narrow, wide,'],
  ['glass-gantt-chart.tsx', 'Math.min(scale.inner, widthOf(texts[i], scale.font, false) * 1.05) + 6', 'Math.min(scale.inner, scale.nameOf(texts[i])) + 6'],
]

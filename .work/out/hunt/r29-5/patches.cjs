module.exports = [
  // 1 (A) number-keypad: what is pressed is in the form at once, so that `onComplete` and `onValueChange` may send it.
  ['glass-number-keypad.tsx', "    latest.current = next\n    setText(next)\n    tell(next)", "    latest.current = next\n    // (Before the next render, too: `onComplete` may send the form.)\n    if (sent.current) sent.current.value = next.replace(/\\.$|^\\+$/, '')\n    setText(next)\n    tell(next)"],
  // 2 (B) code-editor: a problem that is pressed in the list brings its line into the window, also where the editor is taller than that.
  ['glass-code-editor.tsx', "    root.current?.scrollIntoView({ block: 'nearest' })", "    root.current?.scrollIntoView({ block: 'nearest' })\n    code.current?.children[n]?.scrollIntoView({ block: 'nearest' })"],
]

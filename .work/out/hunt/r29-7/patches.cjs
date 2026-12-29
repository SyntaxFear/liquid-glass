module.exports = [
  // 1. A: a chart that is read makes the box it scrolls in go sideways: as far as the window has room, but no further than what cuts it.
  ['glass-chart.tsx', `    const reach = clamp(Math.min(box.left, document.documentElement.clientWidth - box.right), 0, 64)`,
`    // (Nor past a box that scrolls or cuts: a sheet's body, a table.)
    let [left, right] = [0, document.documentElement.clientWidth]
    for (let at = el.parentElement; at && at !== document.body; at = at.parentElement) {
      if (getComputedStyle(at).overflowX === 'visible') continue
      const from = at.getBoundingClientRect().left + at.clientLeft
      ;[left, right] = [Math.max(left, from), Math.min(right, from + at.clientWidth)]
    }
    const reach = clamp(Math.min(box.left - left, right - box.right), 0, 64)`],
  // 2. B: in a fieldset that is off the panel's bar, angle, kind and presets look as if they were on.
  ['glass-gradient-picker.tsx', "className={`flex flex-col gap-3 ${off ? 'opacity-40' : ''}`}", "className={`flex flex-col gap-3 ${off ? 'opacity-40' : 'in-[fieldset:disabled]:opacity-40'}`}"],
  ['glass-gradient-picker.tsx', `            className={off ? 'disabled:opacity-100!' : ''}
          >
            <Glyph name="trash" />`, `            className={off ? 'disabled:opacity-100!' : 'in-[fieldset:disabled]:opacity-100!'}
          >
            <Glyph name="trash" />`],
  ['glass-gradient-picker.tsx', `            className={off ? 'disabled:opacity-100!' : ''}
          >
            <Glyph name="plus" />`, `            className={off ? 'disabled:opacity-100!' : 'in-[fieldset:disabled]:opacity-100!'}
          >
            <Glyph name="plus" />`],
  ['glass-gradient-picker.tsx', "gap-y-2 ${off ? 'opacity-40' : ''}`}", "gap-y-2 ${off ? 'opacity-40' : 'in-[fieldset:disabled]:opacity-40'}`}"],
  // 3. B: a form's reset asks for defaultValue again when there is a value too, as Gradient Picker, XY Pad and Equalizer do.
  ['glass-seat-picker.tsx', "  defaultValue = NONE,", "  defaultValue,"],
  ['glass-seat-picker.tsx', "initial: defaultValue, keyOf", "initial: defaultValue ?? NONE, resets: defaultValue !== undefined, keyOf"],
]

module.exports = [
  // Footer: a long word in a narrow column breaks with a hyphen
  ['glass-footer.tsx', "py-1 wrap-anywhere transition-[color]", "py-1 wrap-anywhere hyphens-auto transition-[color]"],
  // Map: moved by a finger, it has the focus and no ring
  ['glass-map.tsx', "as HTMLElement | null)?.focus({ preventScroll: true })\n      return letGo()", "as HTMLElement | null)?.focus({ preventScroll: true, focusVisible: false } as FocusOptions)\n      return letGo()"],
]

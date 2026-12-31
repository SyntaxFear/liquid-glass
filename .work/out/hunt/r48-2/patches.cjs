module.exports = [
  // 1. Asked by a dialog, the pointer is no longer on the bar as the tab closes, and nothing would let the others go.
  ['glass-browser-tabs.tsx', 'held.current = byMouse && next.length > 0', "held.current = byMouse && next.length > 0 && !!bar.current?.matches(':hover')"],
]

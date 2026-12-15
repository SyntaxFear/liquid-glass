module.exports = [
  ['glass-sortable.ts', "const touch = event.pointerType === 'touch'", "const touch = event.pointerType !== 'mouse'"],
  ['glass-event-calendar.tsx', "const touch = event.pointerType === 'touch'", "const touch = event.pointerType !== 'mouse'"],
  ['glass-tree-view.tsx', "const touch = event.pointerType === 'touch'", "const touch = event.pointerType !== 'mouse'"],
  ['glass-item.tsx', "if (event.pointerType !== 'touch' || !event.isPrimary || leaving) return", "if (event.pointerType === 'mouse' || !event.isPrimary || leaving) return"],
]

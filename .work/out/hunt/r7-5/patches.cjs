module.exports = [
  ['controls/Switch.tsx', 'cursor-pointer touch-none rounded-full', 'cursor-pointer touch-pan-y rounded-full'],
  ['glass-emoji-picker.tsx', 'className={`touch-none ${className}`}', 'className={`touch-pan-y ${className}`}'],
  ['glass-parts.tsx', '    if (!stays) return\n', '    if (!stays && !event.defaultPrevented) return\n'],
]

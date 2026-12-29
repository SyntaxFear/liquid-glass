module.exports = [
  ['glass-booking-slots.tsx', 'onBlur={({ relatedTarget }) => (relatedTarget ? (within.current = !!list.current?.contains(relatedTarget)) : setTimeout(() => (within.current = !!list.current?.contains(document.activeElement))))}', 'onBlurCapture={({ relatedTarget }) => void (within.current = !!list.current?.contains(relatedTarget))}'],
  ['glass-booking-slots.tsx', 'const all = useMemo(() => inOrder(slots), [slots])', 'const all = useMemo(() => inOrder(slots).filter(({ day }) => (!min || day >= min) && (!max || day <= max)), [slots, min, max])'],
  ['glass-asked.ts', '  initial: T\n', '  initial: T\n  /** With a value of yours too, a form’s reset asks for `initial` again: you gave a `defaultValue` beside it. */\n  resets?: boolean\n'],
  ['glass-asked.ts', '({ given, initial, keyOf,', '({ given, initial, resets, keyOf,'],
  ['glass-asked.ts', 'if (latest.current.yours) return\n', 'if (latest.current.yours) return void (resets && keyOf(first.current) !== keyOf(latest.current.value) && latest.current.onChange?.(first.current))\n'],
  ['glass-xy-pad.tsx', 'initial: first,', 'initial: first,\n    resets: defaultValue !== undefined,'],
  ['glass-equalizer.tsx', 'initial: first,', 'initial: first,\n    resets: defaultValue !== undefined,'],
  ['glass-gradient-picker.tsx', 'initial: read(defaultValue),', 'initial: read(defaultValue),\n    resets: defaultValue !== undefined,'],
]

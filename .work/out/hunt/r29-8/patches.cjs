module.exports = [
  ['glass-booking-slots.tsx', 'if (within.current && document.activeElement === document.body) optionOf(stop)?.focus()', "if (within.current && document.activeElement?.matches('body, :disabled')) optionOf(stop)?.focus()"],
  ['glass-booking-slots.tsx', 'void (within.current = !!list.current?.contains(relatedTarget))', 'void (within.current = !!list.current?.contains(relatedTarget) || !document.hasFocus())'],
  ['glass-otp-input.tsx', '  useInputShake(root, shake)\n', "  useInputShake(root, shake)\n  // (The browser empties the input as its form resets. A value of yours stands, and is what is sent.)\n  useReset(root, value === undefined ? null : () => {\n    const input = root.current?.querySelector('input')\n    if (input && input.value !== value) input.value = value\n  })\n"],
  ['glass-otp-input.tsx', "import { INPUT_GLASS, INPUT_SIZES", "import { useReset } from './controls/shared'\nimport { INPUT_GLASS, INPUT_SIZES"],
  ['glass-knob.tsx', '      name={name}\n', '      name={name ?? around?.name}\n'],
  ['glass-seat-picker.tsx', 'initial: defaultValue, keyOf', 'initial: defaultValue, resets: defaultValue !== NONE, keyOf'],
]

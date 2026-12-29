module.exports = [
  // Number Keypad: the focus that comes back after the pad was off shows its ring only to the one who uses the keys.
  ['glass-keys.tsx', 'key.focus({ preventScroll: true })\n  }, [off])', 'key.focus({ preventScroll: true, focusVisible: answered.current === -Infinity } as FocusOptions)\n  }, [off])'],
  // (…and the keys used after a finger show it again.)
  ['glass-keys.tsx', 'const from = keyAt(event.target)\n', 'answered.current = -Infinity\n      const from = keyAt(event.target)\n'],
]

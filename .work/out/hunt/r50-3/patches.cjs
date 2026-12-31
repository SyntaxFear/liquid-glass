module.exports = [
  // B calculator: Enter after a paste is "=", as after a digit
  ['glass-calculator.tsx', "        event.preventDefault()\n        const { parts, result } = latest.current", "        event.preventDefault()\n        // (Who pastes writes: Enter is `=` from here on.)\n        walks.current = false\n        const { parts, result } = latest.current"],
]

module.exports = [
  // Card Input: the next part is marked as the caret comes to it, as Tab does: what is typed takes the place of the old card's.
  ['glass-card-input.tsx', "keyOf(now) !== keyOf(had)) go(next(part), true)", "keyOf(now) !== keyOf(had)) (go(next(part), true), inputs.current[next(part)]?.select())"],
  // Calculator: a press on it takes the focus out of a field elsewhere (it writes in none): what is typed next is for the sum.
  ['glass-keys.tsx', "leavesFocus = false,", "leavesFocus,"],
  ['glass-keys.tsx', "if (!leavesFocus && !isField(document.activeElement) &&", "if (!leavesFocus && (leavesFocus === false || !isField(document.activeElement)) &&"],
  ['glass-keys.tsx', "(leavesFocus || isField(document.activeElement))", "(leavesFocus ?? isField(document.activeElement))"],
  ['glass-calculator.tsx', "runs: ['delete'], off: disabled", "runs: ['delete'], leavesFocus: false, off: disabled"],
]

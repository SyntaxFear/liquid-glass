module.exports = [
  ['glass-layer.tsx', 'const isText = (node: ReactNode) =>', "/** The same words with other figures in them (a level, a count under a hand). */\nconst sameWords = (a: ReactNode, b: ReactNode) => isText(a) && isText(b) && String(a).replace(/\\p{N}+/gu, '0') === String(b).replace(/\\p{N}+/gu, '0')\n\nconst isText = (node: ReactNode) =>"],
  ['glass-layer.tsx', 'useState({ look: children, turn: 0 })', 'useState({ look: children, turn: 0, at: 0 })'],
  // A figure that runs (a slider is pulled) would come in anew at every step and not be seen at all meanwhile: from the second quick step on it is simply there.
  ['glass-layer.tsx', 'if (!many && !same(shown.look, children)) setShown({ look: children, turn: shown.turn + 1 })', 'if (!many && !same(shown.look, children)) setShown({ look: children, turn: performance.now() - shown.at < 300 && sameWords(shown.look, children) ? 0 : shown.turn + 1, at: performance.now() })'],
]

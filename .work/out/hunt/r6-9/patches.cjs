const F = 'glass-message-scroller.tsx'
const LET = `if (isMoved && easing && at < was) letGo()`
exports.nolet = [[F, LET, '']]
exports.log = [[F, LET, `if (isMoved && easing && at < was) { ((window as any).LG ??= []).push('letGo ' + JSON.stringify({ t: Math.round(performance.now()), at, was, gap: gap(), tall: box.scrollHeight })); letGo() }`],
  [F, `const at = box.scrollTop\n`, `const at = box.scrollTop; ((window as any).LG ??= []).push('hold ' + JSON.stringify({ t: Math.round(performance.now()), at, was, gap: gap(), easing, stick: control.isSticking() }))\n`]]
exports.fix = [
  [F, `    const far = gap()\n    if (far < 2) easing = false`, `    if (easing && !control.isSticking()) control.scrollToEnd()\n    const far = gap()\n    if (far < 2) easing = false`],
  [F, `        moving = easing = false\n`, `        if (easing && !control.isSticking()) control.scrollToEnd()\n        moving = easing = false\n`]]
exports.hid = [...exports.fix,
  [F, `  const hold = () => {\n`, `  const hold = () => {\n    if (!box.clientHeight) return\n`],
  [F, `  const look = () => {\n`, `  const look = () => {\n    if (!box.clientHeight) return\n`]]
// A smooth scroll of the page's own code is left alone: nothing is put back before it has arrived.
exports.all = [...exports.hid,
  [F, `  let fingers = false\n`, `  let fingers = false\n  let byHand = false\n`],
  [F, `    const isMoved = at !== was && !isCutShort\n`, `    const isMoved = at !== was && !isCutShort\n    if (moving && !byHand && !easing && !going && !fingers && !control.isSticking()) return note()\n`],
  [F, `        moving = easing = false\n`, `        moving = easing = byHand = false\n`],
  [F, `  on(box, 'keydown', (event) => {\n`, `  on(box, 'keydown', (event) => {\n    byHand = true\n`],
  [F, `  on(box, 'pointerdown', (event) => {\n`, `  on(box, 'pointerdown', (event) => {\n    byHand = true\n`],
  [F, `  on(box, 'wheel', () => {\n`, `  on(box, 'wheel', () => {\n    byHand = true\n`],
  [F, `      fingers = event.touches.length > 0\n`, `      fingers = event.touches.length > 0\n      byHand = true\n`]]

// Let alone only while it is really moving (a scroll in the last 60 ms).
exports.all2 = exports.all.map(([f, a, b]) => b.includes('if (moving && !byHand') ? [f, a, `    const isMoved = at !== was && !isCutShort\n    if (isMoved) lastMove = performance.now()\n    if (performance.now() - lastMove < 60 && moving && !byHand && !easing && !going && !fingers && !control.isSticking()) return note()\n`] : b.includes('let byHand') ? [f, a, b + '  let lastMove = 0\n'] : [f, a, b])
exports.words = [['glass-message.tsx', `const first = Math.max(now, (fresh.at(-1)?.born ?? 0) + apart)`, `const first = Math.min(now + FADE.most, Math.max(now, (fresh.at(-1)?.born ?? 0) + apart))`]]

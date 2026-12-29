module.exports = [
  ['glass-footer.tsx', "rounded-[14px] px-1.5 py-1 wrap-anywhere", "rounded-[14px] px-1.5 py-1 text-start wrap-anywhere"],
  ['glass-ask-button.tsx', "(answer) => say(answer === false ? 'failed' : 'done')", "(answer) => say(answer === false ? 'failed' : answer === null ? 'idle' : 'done')"],
  ['glass-radar-chart.tsx', "if (most < 24) return []", "if (most < Math.min(24, wide[i]) - 0.5) return []"],
  ['glass-radar-chart.tsx', "return { width, rtl, cx, cy, radius, rings, labels, goal, born }", "// (Nor on a name.)\n    const clear = rings.map((ring) => (boxes.some((box) => box.right > cx - BESIDE - widthOf(ring.text, font) && box.left < cx - BESIDE && box.top < cy - ring.radius + 5 && box.bottom > cy - ring.radius - 5) ? { ...ring, text: '' } : ring))\n    return { width, rtl, cx, cy, radius, rings: clear, labels, goal, born }"],
]

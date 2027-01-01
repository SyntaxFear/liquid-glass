module.exports = [
  ['glass-pdf-viewer.tsx', "    going.current = !!el.clientHeight\n    sent.current = Math.min", "    const soft = smooth && !moves && !still() && Math.abs(top - el.scrollTop) < el.clientHeight * 2.5\n    // (A jump in the middle of a smooth way: the browser may add what it went on meanwhile.)\n    if (going.current && !soft) landing.current = true\n    going.current = !!el.clientHeight\n    sent.current = Math.min"],
  ['glass-pdf-viewer.tsx', "behavior: smooth && !moves && !still() && Math.abs(top - el.scrollTop) < el.clientHeight * 2.5 ? 'smooth' : 'instant' })", "behavior: soft ? 'smooth' : 'instant' })"],
]

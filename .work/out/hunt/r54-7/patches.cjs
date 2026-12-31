module.exports = [['glass-input.tsx', 'disabled:cursor-not-allowed ${AUTOFILL} ${inputClassName}`}', "disabled:cursor-not-allowed ${AUTOFILL} ${clearable ? '[&::-webkit-search-cancel-button]:hidden' : ''} ${inputClassName}`}"],

  ['glass-virtual-list.tsx', 'busy: false })', 'busy: false, failed: false })'],
  ['glass-virtual-list.tsx', "if (now !== null && rows.left() > NEAR) return", "// (After a failure half of a short list is far enough: all of it may be nearer than NEAR.)\n      if (now !== null && rows.left() > (s.failed ? Math.min(NEAR, (viewport.scrollHeight - viewport.clientHeight) / 2) : NEAR)) return"],
  ['glass-virtual-list.tsx', "s.asked = now\n", "s.asked = now\n      s.failed = false\n"],
  ['glass-virtual-list.tsx', "work.then(done, (error) => {\n", "work.then(done, (error) => {\n        s.failed = true\n"],
]

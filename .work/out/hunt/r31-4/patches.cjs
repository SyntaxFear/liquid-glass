module.exports = [
  // A 1 confetti: an element that is still on its way in (a sheet) lies outside of the window: thrown from its nearest edge
  ['glass-confetti.tsx', "const x = box ? box.left + box.width * between(0.2, 0.8) : right ? window.innerWidth : 0", "const x = box ? Math.min(window.innerWidth, Math.max(0, box.left + box.width * between(0.2, 0.8))) : right ? window.innerWidth : 0"],
  ['glass-confetti.tsx', "const y = box ? box.top + box.height / 2 : window.innerHeight", "const y = box ? Math.min(window.innerHeight, box.top + box.height / 2) : window.innerHeight"],
]

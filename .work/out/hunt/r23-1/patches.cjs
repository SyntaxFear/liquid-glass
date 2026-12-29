module.exports = [
  // A1 Theme Switcher: without `system` among the options the one that is seen is marked.
  ['glass-theme-switcher.tsx', 'options={shown} value={value}', "options={shown} value={value === 'system' && !options.includes(value) ? seen : value}"],
  // B1 Scroll Progress: what is added to a box that scrolls is measured at once.
  ['glass-scroll-progress.tsx', '    const find = () => {\n', '    const more = new MutationObserver(() => {\n      box = null\n      find()\n    })\n    const find = () => {\n'],
  ['glass-scroll-progress.tsx', '        sizes.disconnect()\n        for', '        sizes.disconnect()\n        more.disconnect()\n        if (box && box !== page()) more.observe(box, { childList: true })\n        for'],
  ['glass-scroll-progress.tsx', '      sizes.disconnect()\n      window', '      sizes.disconnect()\n      more.disconnect()\n      window'],
  // B2 charts: a number that came as a text (numeric columns of a database do) is that number.
  ['glass-chart.tsx', "(typeof v === 'number' && Number.isFinite(v) ? v : NaN)", "{\n  const n = typeof v === 'string' && v.trim() ? Number(v) : v\n  return typeof n === 'number' && Number.isFinite(n) ? n : NaN\n}"],
  // B3 Flip Card: a word longer than the card wraps and does not run out of it.
  ['glass-flip-card.tsx', 'className="col-start-1 row-start-1 min-h-0 min-w-0"', 'className="col-start-1 row-start-1 min-h-0 min-w-0 wrap-break-word"'],
  // B4 Virtual Keyboard: with the text at 200 % on a phone the letters lay on one another.
  ['glass-keys.tsx', "text: 'text-xl!'", "text: 'text-[min(1.25rem,7cqw)]!'"],
]

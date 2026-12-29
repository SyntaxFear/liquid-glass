module.exports = [
  ['glass-ticket.tsx', 'minmax(4rem,1fr)', 'minmax(5.25rem,1fr)'],
]
module.exports.push(['glass-joystick.tsx', "import { INK, keepsTap,", "import { givesWay, INK, keepsTap,"], ['glass-joystick.tsx', 'shrink-0 flex-col items-center gap-1.5 ${className}`', 'shrink-0 ${givesWay(className)} flex-col items-center gap-1.5 ${className}`'])
module.exports.push(['glass-call-controls.tsx', 'className={`max-w-full px-1.5 py-0.5 text-center', "className={`max-w-24 ${/\\S{12}/.test(label) ? 'px-0.5' : 'px-1.5'} py-0.5 text-center"])
module.exports.push(
  ['glass-side-fade.ts', "    el.addEventListener('scroll', draw, { passive: true })", "    el.addEventListener('scroll', draw, { passive: true })\n    el.addEventListener('glass-measure', measure)"],
  ['glass-side-fade.ts', "      el.removeEventListener('scroll', draw)", "      el.removeEventListener('scroll', draw)\n      el.removeEventListener('glass-measure', measure)"],
  ['glass-sortable.ts', "      else slides.delete(row)\n      changed = true", "      else {\n        slides.delete(row)\n        // (On its way it made its row wider: who fades the sides of that looks again.)\n        row.parentElement?.dispatchEvent(new Event('glass-measure'))\n      }\n      changed = true"],
)
module.exports.push(['glass-button.tsx', "import { giveWay, onlyChild }", "import { givesWay, giveWay, onlyChild }"], ['glass-button.tsx', '`inline-flex shrink-0 cursor-pointer', '`inline-flex shrink-0 ${givesWay(own)} cursor-pointer'])
module.exports.push(['glass-heatmap.tsx', "(span ? weekdayNames(locale, 'short', first) : [])", "(span ? weekdayNames(locale, weekdayNames(locale, 'short', first).some((name) => name.length > 4) ? 'narrow' : 'short', first) : [])"])

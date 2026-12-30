const F = 'supports-[width:-webkit-fill-available]'
module.exports = [
  // 1. `absolute` and `fixed` on a soft button (Like Button, Follow Button with variant="soft"…)
  ['glass-parts.tsx', "    one.startsWith('rounded-') ? own('rounded') :", "    one === 'relative' ? /(^|\\s)!?(absolute|fixed)!?(\\s|$)/.test(className) : one.startsWith('rounded-') ? own('rounded') :"],
  // 2. `mx-4` and `fixed inset-x-4` on what fills its place, or is as wide as it may be
  ['glass-parts.tsx', "export const noWider = (className: string, most = 'max-w-full') => (/(^|\\s)!?max-w-/.test(className) ? '' : most)", `export const noWider = (className: string, most = 'max-w-full') => (/(^|\\s)!?max-w-/.test(className) ? '' : most === 'max-w-full' && aside(className) ? 'max-w-full ${F}:max-w-[-webkit-fill-available]' : most)
/** Whether you keep it away from the sides of its place (\`mx-4\`, \`inset-x-4\`): all of its place is then what that leaves. (A share of 100% takes no notice of either.) */
const aside = (className: string) => /(^|\\s)!?(m[xselr]?|inset(-x)?|start|end|left|right)-(?!auto)/.test(className)
export const acrossPlace = (className: string) => (aside(className) ? 'w-full ${F}:w-[-webkit-fill-available]' : 'w-full')`],
  ['glass-parts.tsx', "export const fills = (className: string) => `${ownWidth(className) ? '' : 'w-full'} ", "export const fills = (className: string) => `${ownWidth(className) ? '' : acrossPlace(className)} "],
  ['glass-parts.tsx', "export const placed = (className: string) => `${ownWidth(className) ? '' : 'w-full'} ", "export const placed = (className: string) => `${ownWidth(className) ? '' : acrossPlace(className)} "],
  ['glass-lyrics.tsx', "${ownWidth(className) ? '' : 'w-full'}", "${ownWidth(className) ? '' : acrossPlace(className)}"],
  ['glass-lyrics.tsx', 'ownWidth, still }', 'ownWidth, still, acrossPlace }'],
  ['glass-storage-meter.tsx', "${ownWidth(className) ? '' : 'w-full'}", "${ownWidth(className) ? '' : acrossPlace(className)}"],
  ['glass-storage-meter.tsx', 'QUIET, TRACED }', 'QUIET, TRACED, acrossPlace }'],
  ['glass-parts.tsx', "onlyMost(className) ? 'w-full' :", "onlyMost(className) ? acrossPlace(className) :"],
  // 3. `absolute` and `fixed` on fields, Booking Slots, the two charts and Transfer List: the same as 1, a helper for classes that are written out
  ['glass-parts.tsx', "export const ownWidth = ", "export const stands = (className: string) => (/(^|\\s)!?(absolute|fixed)!?(\\s|$)/.test(className) ? '' : 'relative')\nexport const ownWidth = "],
  ['glass-input.tsx', 'group/glass relative inline-flex', "group/glass ${stands(className)} ${/(^|\\s)!?mx-auto/.test(className) ? 'flex' : 'inline-flex'}"],
  ['glass-input.tsx', 'ownHeight, startNow,', 'ownHeight, startNow, stands,'],
  ['glass-input-group.tsx', 'group/glass group/input relative inline-flex', "group/glass group/input ${stands(className)} ${/(^|\\s)!?mx-auto/.test(className) ? 'flex' : 'inline-flex'}"],
  ['glass-input-group.tsx', 'LINE, ownHeight,', 'LINE, ownHeight, stands,'],
  ['glass-booking-slots.tsx', 'group/glass relative ${ownWidth', 'group/glass ${stands(className)} ${ownWidth'],
  ['glass-booking-slots.tsx', 'ownHeight, ownWidth,', 'ownHeight, ownWidth, stands,'],
  ['glass-scatter-plot.tsx', 'not-prose relative min-w-0', 'not-prose ${stands(className)} min-w-0'],
  ['glass-scatter-plot.tsx', 'fills, FOCUS,', 'fills, FOCUS, stands,'],
  ['glass-candlestick-chart.tsx', 'not-prose relative min-w-0', 'not-prose ${stands(className)} min-w-0'],
  ['glass-candlestick-chart.tsx', 'fills, FOCUS,', 'fills, FOCUS, stands,'],
  ['glass-transfer-list.tsx', '@container/transfer relative flex', '@container/transfer ${stands(className)} flex'],
  ['glass-transfer-list.tsx', 'fills, Glyph,', 'fills, Glyph, stands,'],
]

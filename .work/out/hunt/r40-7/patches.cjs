module.exports = [
  // A1 a room of yours (`p-0` … `p-4`) takes the place of ours; the same helper: `absolute`/`fixed`/`sticky` that of `relative`, `hidden` that of `inline-flex`
  ['glass-parts.tsx', `one.startsWith('rounded-') ? own('rounded') : one`, `one.startsWith('rounded-') ? own('rounded') : one.startsWith('p-') ? own('p') : one === 'relative' ? /(^|\\s)!?(absolute|fixed|sticky)(\\s|$)/.test(className) : one === 'inline-flex' ? /(^|\\s)!?hidden(\\s|$)/.test(className) : one`],
  // A2 stands where it is put
  ['glass-icon-picker.tsx', 'import { FOCUS, Glyph, noWider,', 'import { FOCUS, giveWay, Glyph, noWider,'],
  ['glass-icon-picker.tsx', "<span className={`relative inline-flex shrink-0 ${/", "<span className={`${giveWay(className, 'relative inline-flex')} shrink-0 ${/"],
  ['glass-month-picker.tsx', 'import { FOCUS, Glyph, upTo,', 'import { FOCUS, giveWay, Glyph, upTo,'],
  ['glass-month-picker.tsx', "className={`relative flex ${upTo(", "className={`${giveWay(className, 'relative')} flex ${upTo("],
  ['glass-input-group.tsx', 'group/input relative inline-flex ${ownHeight', "group/input ${giveWay(className, 'relative inline-flex')} ${ownHeight"],
  // A3 hidden on a phone
  ['glass-button.tsx', 'const classes = `inline-flex shrink-0', "const classes = `${giveWay(own, 'inline-flex')} shrink-0"],
  // A4 between two edges of yours it is as wide as they are apart
  ['glass-parts.tsx', "export const placed = (className: string) => `${ownWidth(className) ? '' : 'w-full'}", "const pinned = (className: string) => /(^|\\s)!?(absolute|fixed)(\\s|$)/.test(className) && /(^|\\s)!?inset-(x-)?[\\d[]/.test(className)\nexport const placed = (className: string) => `${ownWidth(className) || pinned(className) ? '' : 'w-full'}"],
  ['glass-parts.tsx', "export const fills = (className: string) => `${ownWidth(className) ? '' : 'w-full'}", "export const fills = (className: string) => `${ownWidth(className) || pinned(className) ? '' : 'w-full'}"],
  ['glass-card-stack.tsx', "${/(^|\\s)!?(w-|size-)/.test(className) ? '' : 'w-full'} ${noWider(className)}", '${placed(className)} ${noWider(className)}'],
  ['glass-card-stack.tsx', 'import { FOCUS, giveWay,', 'import { placed, FOCUS, giveWay,'],
  ['glass-input-group.tsx', 'import { AUTOFILL, LINE,', 'import { AUTOFILL, giveWay, LINE,'],
  // B1 the room of the icon panel, which is ours whatever you say
  ['glass-icon-picker.tsx', "min-w-0 flex-col p-[11px] ${off", "min-w-0 flex-col ${giveWay(className, 'p-[11px]')} ${off"],
  // A3 for Joystick and Gauge
  ['glass-joystick.tsx', '`inline-flex ${noWider(className)}', "`${giveWay(className, 'inline-flex')} ${noWider(className)}"],
  ['glass-joystick.tsx', 'import { givesWay,', 'import { giveWay, givesWay,'],
  ['glass-gauge.tsx', 'className={`inline-flex ${noWider(className)}', "className={`${giveWay(className, 'inline-flex')} ${noWider(className)}"],
  ['glass-gauge.tsx', 'import { givesWay,', 'import { giveWay, givesWay,'],
]

module.exports = [
  ['glass-item.tsx', '`pointer-events-none relative z-1 flex shrink-0 items-center ${s.media} ${dim}`', '`pointer-events-none relative z-1 flex shrink-0 items-center [&_:is(a,button,input,label,select)]:pointer-events-auto ${s.media} ${dim}`'],
]
// (A press outside is for what lies on top alone: a list, a menu or a calendar that this press has just shut, or that still stands in a dialog.)
module.exports.push(
  ['glass-parts.tsx', "(details.reason === 'outside-press' && details.event && isSecondHalf(details.event))", "(details.reason === 'outside-press' && (listOver() || (details.event && isSecondHalf(details.event))))"],
  ['glass-parts.tsx', 'export const heedless =', `const LISTS = ':is([data-slot$=-content],[data-slot$=-popup]):popover-open:not([data-slot=tooltip-content],[data-slot=hover-card-content],[data-slot$=dialog-content],[data-slot=drawer-content])'
const listOver = () => [...document.querySelectorAll(LISTS)].some((el) => !el.hasAttribute('data-open') || el.parentElement?.closest('[data-slot$=dialog-content],[data-slot=drawer-content]') || !!((document.querySelector('[data-slot=drawer-viewport][data-open]')?.compareDocumentPosition(el) ?? 0) & 4))
export const heedless =`])
module.exports.push(['glass-dialog.tsx', '`-mx-2 mt-2.5 flex gap-2.5 ${layout} ${className}`', '`-mx-2 mt-2.5 flex gap-2.5 *:min-h-12 ${layout} ${className}`'])

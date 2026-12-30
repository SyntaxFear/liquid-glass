module.exports = [
  // A1. a margin (or both sides) behind a breakpoint: `md:mx-8`, `max-md:mx-4`, `md:ml-64`, `md:absolute md:inset-x-4`
  ['glass-parts.tsx', "const aside = (className: string) => /(^|\\s)!?m[xselr]?-(?!auto|0(\\s|$))/.test(className)", "const aside = (className: string) => /(^|[\\s:])!?m[xselr]?-(?!auto|0(\\s|$))|:!?inset-(?!y-|(x-)?auto)/.test(className)"],
  // A2. Flip Clock laid over by its sides on a phone and in its place further up: `fixed inset-x-4 bottom-4 md:static`
  ['glass-flip-clock.tsx', "${noContent(className, '')} shrink-0", "${noContent(className, '')} ${ownWidth(className) && hugs(className) ? '[contain-intrinsic-inline-size:var(--glass-own)]' : ''} shrink-0"],
  ['glass-flip-clock.tsx', 'givesWay, ', 'givesWay, hugs, '],
]

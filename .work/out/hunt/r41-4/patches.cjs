// Tried repairs: [file, from, to]
module.exports = [
  // A1: a margin (also one that pulls out, -mx-4) or both sides behind a breakpoint
  ['glass-parts.tsx', "const aside = (className: string) => /(^|\\s)!?m[xselr]?-(?!auto|0(\\s|$))/.test(className)", "const aside = (className: string) => /(^|[\\s:])!?-?m[xselr]?-(?!auto|0(\\s|$))|:!?inset-(?!y-|(x-)?auto)/.test(className)"],
  // … and `fixed inset-x-4 md:static`: as wide as its place there too, not as its content (which a keyboard or a chart has none of)
  ['glass-parts.tsx', "  ownWidth(className) || bySides(className) ? '' : aside(className) ?", "  /(^|\\s)!?(w-|size-)/.test(className) ? '' : bySides(className) ? 'supports-[width:-webkit-fill-available]:w-[-webkit-fill-available]' : aside(className) ?"],
  ['glass-parts.tsx', "${ownWidth(className) ? '' : onlyMost(className) ? across(className) : fitWidth(className) ? bare", "${ownWidth(className) || onlyMost(className) ? across(className) : fitWidth(className) ? bare : width === 'w-full' ? across(className)"],
  // B1: a bell (any icon-only popover trigger) with `hidden sm:block`: its icon stood 3 px too high
  ['glass-popover.tsx', '<span className="inline-flex items-center gap-[inherit]">{spellLabel(children)}</span>', '<span className="inline-flex items-center gap-[inherit] align-middle">{spellLabel(children)}</span>'],
  // A2: `fixed inset-x-4 bottom-4 md:static`: a root that is no longer positioned still holds what lies over it (`contain: layout`; `:where` and the layer, so that a class of yours goes over it)
  ['glass-layer.tsx', '@layer components{:where([data-glass-host]){position:relative;isolation:isolate}', '@layer components{:where([data-glass-host]){position:relative;isolation:isolate}:where([data-glass-host],[class*="[:where(&)]:relative"]):where([class~=static],[class*=":static"]){contain:layout}'],
]

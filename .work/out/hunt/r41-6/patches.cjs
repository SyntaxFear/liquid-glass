module.exports = [
  // margins behind a breakpoint (lg:ml-64), margins that pull it out (-mx-4), and a place behind a breakpoint (md:absolute md:inset-x-4)
  ['glass-parts.tsx', "const aside = (className: string) => /(^|\\s)!?m[xselr]?-(?!auto|0(\\s|$))/.test(className)", "const aside = (className: string) => /(^|[\\s:])!?(-?m[xselr]?-(?!auto|0(\\s|$))|(inset|left|right|start|end)-(?!y-))/.test(className)"],
  // Language Switcher's max-w-*
  ["glass-language-switcher.tsx", "import { giveWay, Glyph, QUIET_ON_GLASS } from './glass-parts'", "import { noWider, giveWay, Glyph, QUIET_ON_GLASS } from './glass-parts'"],
  ["glass-language-switcher.tsx", "className={`max-w-full *:min-w-0 *:max-w-full ${giveWay", "className={`${noWider(className)} *:min-w-0 *:max-w-full ${giveWay"],
  ["glass-language-switcher.tsx", "className={`max-w-full data-[open]", "className={`${noWider(className)} data-[open]"],
]

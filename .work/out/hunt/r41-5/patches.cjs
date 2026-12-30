module.exports = [
  // A1 Onboarding Checklist: `mx-4`
  ['glass-onboarding-checklist.tsx', "import { Glyph, INK, PICKED, QUIET_ON_GLASS, SHAPED, onlyMost,", "import { Glyph, INK, PICKED, QUIET_ON_GLASS, SHAPED, noWider, onlyMost,"],
  ['glass-wheel-picker.tsx', "import { INK, OFF_AROUND, SHAPED, givesWay, hugs, noWider,", "import { INK, OFF_AROUND, SHAPED, givesWay, hugs, inline, noWider,"],
  ['glass-onboarding-checklist.tsx', "onlyMost(className) ? 'w-[min(22rem,100%)]' : 'w-88'} max-w-full min-w-0", "onlyMost(className) ? 'w-[min(22rem,100%)]' : 'w-88'} ${noWider(className)} min-w-0"],
  // A2 Card Input: `max-w-full` alone, and `fixed inset-x-4 md:static`
  ['glass-card-input.tsx', "const own = ownWidth(className) || /(^|\\s)!?max-w-/.test(className) ? '' : wide.box", "const own = ownWidth(className) || /(^|\\s)!?max-w-(?!full)/.test(className) ? '' : !className.includes('max-w-full') ? wide.box : size === 'lg' ? 'w-[min(32rem,100%)]' : 'w-[min(28rem,100%)]'"],
  // B1 Wheel Picker, and Duration Picker on it: `mx-auto`
  ['glass-wheel-picker.tsx', "[:where(&)]:relative isolate [:where(&)]:inline-flex min-w-0 shrink-0", "[:where(&)]:relative isolate ${inline(className)} min-w-0 shrink-0"],
  // B2 JSON Viewer: `w-fit`
  ['glass-json-viewer.tsx', "INK, ownHeight, placed, QUIET,", "INK, noContent, ownHeight, placed, QUIET,"],
  ['glass-json-viewer.tsx', "${INK} ${placed(className)} ${height}", "${INK} ${placed(className)} ${noContent(className, '[--glass-own:24rem]')} ${height}"],
]

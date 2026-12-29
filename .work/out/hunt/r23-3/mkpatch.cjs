const fs = require('fs'), D = '/home/user/liquid-glass/src/components/liquid-glass/'
const hold = fs.readFileSync(D + 'glass-hold-button.tsx', 'utf8')
const a = hold.indexOf('/** The key that has held it to the end'), b = hold.indexOf('export function GlassHoldButton({')
const fn = hold.slice(a, b)
module.exports = [
  // A1: the slide's held key, as Hold Button's (the function goes to glass-parts.tsx, both take it from there)
  ['glass-parts.tsx', '/**\n * For a control that has answered by the time the finger is lifted,', fn.replace('function spend(', 'export function spendKey(').trimEnd() + '\n\n/**\n * For a control that has answered by the time the finger is lifted,'],
  ['glass-hold-button.tsx', fn, ''],
  ['glass-hold-button.tsx', "import { Glyph, ownWidth, still, type GlassTone } from './glass-parts'", "import { Glyph, ownWidth, spendKey, still, type GlassTone } from './glass-parts'"],
  ['glass-hold-button.tsx', "if ('code' in event) spend(el, event.code)", "if ('code' in event) spendKey(el, event.code)"],
  ['glass-slide-to-confirm.tsx', "import { fills, SHAPED, ownsTap } from './glass-parts'", "import { fills, SHAPED, ownsTap, spendKey } from './glass-parts'"],
  ['glass-slide-to-confirm.tsx', "      nudged = true\n      input = 'hold'\n", "      nudged = true\n      spendKey(e.target as HTMLElement, e.code)\n      input = 'hold'\n"],
  // B: Enter after the last digit
  ['glass-lock-screen.tsx', "    if (right !== true) return empty()\n    open()\n    setTimeout(empty, 600)\n", "    if (right !== true) return empty()\n    // (Who ends a code with Enter finds it open by then: that key is not for what has the focus again, the button that locks it.)\n    const late = (event: KeyboardEvent) => {\n      if (event.key !== 'Enter') return\n      event.preventDefault()\n      event.stopImmediatePropagation()\n    }\n    addEventListener('keydown', late, true)\n    open()\n    setTimeout(() => {\n      removeEventListener('keydown', late, true)\n      empty()\n    }, 600)\n"],
  // B activity-feed: the same id twice
  ['glass-activity-feed.tsx', "?? all.map((item) => item.id).find((one) => !taken.has(one)) ?? all[0].id\n", "?? all.map((item) => item.id).find((one) => !taken.has(one))\n    // (The same one twice, from two pages that overlap: it has a key of its own, which nobody else gets.)\n    if (key === undefined) return `${all[0].id} again ${taken.add(`${all[0].id} again ${taken.size}`).size - 1}`\n"],
  // B map: the first view again in another size, until somebody has moved it
  ['glass-map.tsx', "  let sized: (() => void) | null = null\n", "  let sized: (() => void) | null = null\n  /** The view it began with, for as long as nobody has looked elsewhere: a box that is still opening has a first size that says nothing. */\n  let home: (() => GlassMapView) | null = null\n"],
  ['glass-map.tsx', "      flyTo(to, false, true)\n      sized?.()\n", "      flyTo(to(), false, true)\n      home = to\n      sized?.()\n"],
  ['glass-map.tsx', "      const to = first()\n", "      const to = first\n"],
  ['glass-map.tsx', "    if (motion) land()\n    z = inZoom(z)\n", "    if (motion) land()\n    if (home) {\n      const to = home\n      flyTo(to(), false, true)\n      return void (home = to)\n    }\n    z = inZoom(z)\n"],
  ['glass-map.tsx', "    motion = next\n    mine = byHand\n", "    motion = next\n    home = null\n    mine = byHand\n"],
  ['glass-map.tsx', "    if (at || !size.w) {\n      stop()\n", "    if (at || !size.w) {\n      home = null\n      stop()\n"],
  ['glass-map.tsx', "    if (!from) return\n    const { at, apart } = hold()\n", "    if (!from) return\n    home = null\n    const { at, apart } = hold()\n"],
]
if (require.main === module) fs.writeFileSync(__dirname + '/patches.cjs', '// A: the first six. B: lock-screen the 7th, activity-feed the 8th, map the rest.\nmodule.exports = ' + JSON.stringify(module.exports, null, 2) + '\n')

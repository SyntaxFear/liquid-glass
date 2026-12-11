// BARS=1 node pics.cjs <main|s6> [name…]   The same scenes in both trees, dark: <name>-before.png (main), <name>-after.png
process.env.BARS = '1'
const lib = require('../../tools/lib.cjs'), fs = require('fs'), path = require('path'), cp = require('child_process'), [tree, ...only] = process.argv.slice(2)
const run = cp.execSync
cp.execSync = (c, o) => { const lab = /\.lab\/\d+/.exec(c)?.[0]; if (lab) { const d = path.join(o.cwd, lab), m = d + '/main.tsx'; fs.copyFileSync('../../tools/sizes-scenes.tsx', d + '/mx.tsx'); fs.writeFileSync(m, fs.readFileSync(m, 'utf8').replace('Promise.all(ids.map((d) =>', "Promise.all(ids.map((d) => d === 'mx' ? import('./mx') as any :")) } return run(c, o) }
const row = (at, ids, k = '') => ({ n: `${ids} ${at} ${k}`, at, ids, k, as: 'flex items-center gap-3' }), col = (ids, k = '') => ({ n: `${ids} ${k}`, at: 560, ids, k, as: 'flex flex-col gap-3' })
const S = {
  'R6-1.1': [row(326, ['DatePicker', 'TimePicker']), row(326, ['Select', 'Select']), row(326, ['DatePicker', 'Input'], 'flex-1'), row(326, ['Input', 'Input']), row(326, ['Input', 'Send']), row(560, ['DatePicker', 'DatePicker', 'DatePicker']), row(560, ['Search', 'Combobox'], 'flex-1'), row(560, ['Text', 'DateRangePicker'])],
  'R6-1.2': ['BreadcrumbLong', 'BreadcrumbGlass', 'MenubarLong', 'ListboxLong', 'SortableLong'].map((id) => ({ n: id, at: 260, ids: [id], k: 'w-fit', as: '' })),
  'R6-1.6': [['Stepper', 'w-fit sm:w-80'], ['PasswordInput', 'w-fit sm:w-80'], ['StatGroup', 'w-full sm:w-auto'], ['Table', 'w-full sm:w-auto'], ['Search', 'w-full sm:w-auto']].map(([id, k]) => ({ n: id + k, at: 560, ids: [id, 'Send'], k, as: 'flex items-center gap-3' })),
  'R6-3.6': [col(['Tabs']), col(['ToggleGroup']), col(['ButtonGroup']), col(['ReactionBar']), col(['Chip']), col(['ChipRemove']), col(['ColorPicker']), col(['Tabs'], 'w-full'), col(['ToggleGroup'], 'w-full')],
  stretch: ['SplitButton', 'CopyButton', 'OtpInput', 'EditableText', 'Knob', 'DateReel', 'ProgressCircle', 'Spinner', 'StatusDot', 'NumberTicker', 'AvatarGroup', 'Kbd'].map((id) => col([id])),
}
lib.run(tree, async ({ open }) => { for (const n of only.length ? only : Object.keys(S)) { const p = await open('mx', { theme: process.env.THEME ?? 'dark', reduced: true, width: 700, height: 900 }); await p.evaluate((s) => window.show(s), { cells: S[n], key: n }); await p.waitForTimeout(3500); await p.locator('[data-stage]').first().screenshot({ path: `${n}-${tree === 'main' ? 'before' : 'after'}${process.env.THEME ? '-light' : ''}.png` }); await p.context().close() } })

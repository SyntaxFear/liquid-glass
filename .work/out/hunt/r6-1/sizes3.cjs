// node sizes.cjs <main|tree> [Component,Component…]   ALL=1 prints every width too.
// Measures every component (sizes-scenes.tsx: add a new one there) against THE RULE over the size helpers in glass-parts.tsx:
// each class in block, a narrow box, a row with a button, a row with words, a column (items-start), a grid cell. No WebGL, about 100 s.
const lib = require('/home/user/liquid-glass/.work/tools/lib.cjs'), fs = require('fs'), path = require('path'), cp = require('child_process')
const [tree = 'main', only] = process.argv.slice(2)
const run = cp.execSync
cp.execSync = (c, o) => {
  const lab = /\.lab\/\d+/.exec(c)?.[0]
  if (lab) {
    const d = path.join(o.cwd, lab), m = d + '/main.tsx'
    fs.copyFileSync('/home/user/liquid-glass/.work/tools/sizes-scenes.tsx', d + '/mx.tsx')
    fs.writeFileSync(m, fs.readFileSync(m, 'utf8').replace('Promise.all(ids.map((d) =>', "Promise.all(ids.map((d) => d === 'mx' ? import('./mx') as any :"))
  }
  return run(c, o)
}
const CONTEXTS = ['block', 'narrow', 'row', 'rowText', 'colTop', 'grid2']
const CLASSES = (process.env.CLS ?? '').split('|')
const T0 = lib.tree; lib.tree = (t) => t === 'fx' ? path.join(__dirname, t) : T0(t)
/** Containers: `w-fit` and its like are their place. */
const FILLS = new Set('SlideToConfirm Stepper StepperV StatGroup Accordion PromptInput Kanban EventCalendar EventMonth Timeline Table DataTable VideoPlayer AspectRatio ResizablePanels BarChart AreaChart LineChart CompareSlider CompareV Pagination'.split(' '))
/** Not held to the rule, and why. `*`: in every case. */
const KNOWN = {
  // As wide as what is in them, which cannot give way: a button's words, wheels, a code's squares, a switch.
  whole: 'Button SoftButton ActionButton ButtonGroup Toggle ToggleGroup SplitButton CopyButton CopyText Switch Checkbox RadioGroup DateReel Rating Knob Fab VoiceInput VoiceSoft Tabs FileUploadButton DropdownMenu Menu Popover Popconfirm DialogTrigger SheetTrigger ReactionBar EmojiPicker Avatar AvatarGroup AvatarPic Kbd StatusDot Spinner QrCode ProgressCircle Badge Marker NumberTicker TocPill ActionBar Lightbox Stat Sparkline'.split(' '),
  // Thin or empty on purpose.
  thin: 'Separator'.split(' '),
  // Its size is its own: a month is seven days wide, a banner as wide as the page, a rail 40 px, an image as its frame. Nothing in it to be as wide as: a skeleton, a picture. A navbar and a sidebar are parts of a page and stand in no row with a button.
  own: 'Calendar Banner ToolbarV Image Skeleton Avatar AvatarPic Navbar Sidebar EditableText RangeSlider Progress Switch Checkbox RadioGroup'.split(' '),
}
/** Fields and panes with a width of ours: beside words they hold it, and the words wrap. */
const HOLDS = new Set('Input InputGroup InputGroupArea Textarea TextareaRows NumberInput PasswordInput PhoneInput TagsInput Combobox MultiSelect NativeSelect Select Search DatePicker DateRangePicker DateTime TimePicker TimeSec SignaturePad ColorPanel EmojiPanel AudioPlayer AudioCard'.split(' '))
const rest = {}
const check = (id, c, k, m) => {
  const [w, h, x, , box, , , past] = m
  const whole = KNOWN.whole.includes(id) || KNOWN.own.includes(id), fills = FILLS.has(id), bad = []
  if (KNOWN.own.includes(id)) return bad
  if ((w < 8 && !KNOWN.thin.includes(id)) || (h < 8 && !KNOWN.thin.includes(id) && id !== 'Progress' && id !== 'RangeSlider')) bad.push('gone')
  if (whole) return bad
  if (!k && c === 'block') rest[id] = w
  if (!k && c === 'rowText' && HOLDS.has(id) && w < Math.min(rest[id], 480 - 160) - 1) bad.push(`gives way before the words wrap (${rest[id]})`)
  const place = c === 'grid2' ? 294 : box
  const most = k === 'max-w-40' ? Math.min(160, place) : k === 'max-w-xs' ? Math.min(320, place) : place
  // (In a row that is too full a width of yours gives way, as any box does.)
  if (k === 'w-60' && c === 'rowText') { if (w > 241) bad.push('is not 240') }
  else if (k === 'w-60' || (k === 'sm:w-60' && c !== 'narrow' && !c.startsWith('row'))) { if (Math.abs(w - 240) > 1 && !(c === 'narrow' && Math.abs(w - 220) <= 1)) bad.push('is not 240') }
  else if (k === 'w-full') { if (!c.startsWith('row') && Math.abs(w - place) > 1) bad.push(`is not its place (${place})`) }
  else if (fills && ['w-fit', 'w-auto', 'w-max'].includes(k) && !c.startsWith('row') && Math.abs(w - place) > 1) bad.push(`a container is its place (${place})`)
  // (A row of one's own words, `w-max`, may be wider than its place: it was asked for.)
  if (!['w-60', 'w-max', 'max-w-none', 'sm:w-60', 'w-auto', 'w-fit'].includes(k) && (w > most + 1 || past > 1)) bad.push(`wider than ${most}`)
  return bad
}
lib.run(tree, async ({ open }) => {
  const p = await open('mx', { nogl: true, reduced: true }), ids = only ? only.split(',') : await p.evaluate(() => window.ids)
  const odd = {}, all = {}
  for (const c of CONTEXTS) for (const k of CLASSES) {
    await p.evaluate((s) => window.show(s), { c, k, ids }); await p.waitForTimeout(450)
    const res = await p.evaluate(() => Object.fromEntries([...document.querySelectorAll('[data-xcell]')].map((cell) => { const e = cell.querySelector('.zz'), b = cell.querySelector('[data-xbox]').getBoundingClientRect(), s = cell.querySelector('[data-sib]')?.getBoundingClientRect(); if (!e) return [cell.dataset.xcell, null]; const r = e.getBoundingClientRect(), n = Math.round; return [cell.dataset.xcell, [n(r.width), n(r.height), n(r.x - b.x), 0, n(b.width), 0, n(s?.width ?? 0), n(Math.max(r.right, s?.right ?? 0) - b.right)]] })))
    for (const [id, m] of Object.entries(res)) {
      if (!m) { if (!KNOWN.own.includes(id)) odd[id] ??= ['not drawn']; continue }
      ;(all[id] ??= []).push(`${c}|${k || '-'}:${m[0]}`)
      for (const b of check(id, c, k, m)) (odd[id] ??= []).push(`${c} \`${k}\` ${m[0]}x${m[1]} ${b}`)
    }
  }
  fs.writeFileSync(path.join(__dirname, `s3-${tree}.json`), JSON.stringify(all))
  if (process.env.ALL) for (const id in all) console.log(id, all[id].join(' '))
  for (const [id, list] of Object.entries(odd)) console.log(id + ": " + [...new Set(list)].slice(0, 4).join(" · "))
  console.log(`${Object.keys(all).length} measured, ${Object.keys(odd).length} odd`)
})

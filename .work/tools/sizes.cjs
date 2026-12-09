// node sizes.cjs <main|tree> [Component,Component…]   ALL=1 prints every width too. PART=1, 2, 3, 4 or 5 alone (each with its own browser run; a run is all of them).
// Measures every component (sizes-scenes.tsx: add a new one there) against THE RULE over the size helpers in glass-parts.tsx:
// each class in block, a narrow box, a row with a button, a row with words, a column (items-start), a grid cell. No WebGL, about 100 s.
// (`main` has many odd ones, and that is right, until the repairs of round 6 (tree s6) are merged: 62 of 177. What is NEW is what is not among them. A count from before 25 December, 55 of 168, is of a shorter list.)
const lib = require('./lib.cjs'), fs = require('fs'), path = require('path'), cp = require('child_process')
const [tree = 'main', only] = process.argv.slice(2)
const run = cp.execSync
cp.execSync = (c, o) => {
  const lab = /\.lab\/\d+/.exec(c)?.[0]
  if (lab) {
    const d = path.join(o.cwd, lab), m = d + '/main.tsx'
    fs.copyFileSync(__dirname + '/sizes-scenes.tsx', d + '/mx.tsx')
    fs.writeFileSync(m, fs.readFileSync(m, 'utf8').replace('Promise.all(ids.map((d) =>', "Promise.all(ids.map((d) => d === 'mx' ? import('./mx') as any :"))
  }
  return run(c, o)
}
const CONTEXTS = ['block', 'narrow', 'row', 'rowText', 'colTop', 'grid2']
const CLASSES = ['', 'w-60', 'w-full', 'w-fit', 'w-auto', 'w-max', 'max-w-40', 'max-w-xs', 'max-w-full', 'max-w-none', 'sm:w-60']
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
const check = (id, c, k, m) => {
  const [w, h, x, , box, , , past] = m
  const whole = KNOWN.whole.includes(id) || KNOWN.own.includes(id), fills = FILLS.has(id), bad = []
  if (KNOWN.own.includes(id)) return bad
  if ((w < 8 && !KNOWN.thin.includes(id)) || (h < 8 && !KNOWN.thin.includes(id) && id !== 'Progress' && id !== 'RangeSlider')) bad.push('gone')
  if (whole) return bad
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
const N = Math.round, odd = {}, all = {}
const say = (id, text) => (odd[id] ??= new Set()).add(text)
/** What stands in every cell on the page: its box, what it is about (`.zz`) and how far anything goes past its box. */
const read = (p) => p.evaluate(() => Object.fromEntries([...document.querySelectorAll('[data-xcell]')].map((cell) => {
  const box = cell.querySelector('[data-xbox]')?.getBoundingClientRect()
  if (!box) return [cell.dataset.xcell, { err: cell.textContent.slice(0, 120) }]
  const of = (e) => { const r = e.getBoundingClientRect(); return { w: r.width, h: r.height, x: r.x - box.x, end: r.right - box.x } }
  const seen = [...cell.querySelectorAll('.zz')], next = [...cell.querySelectorAll('[data-xbox]>*')].filter((e) => !seen.includes(e))
  // (The levels of a breadcrumb that are cut, though there is room.)
  const cut = [...cell.querySelectorAll('nav li *')].filter((e) => e.scrollWidth > e.clientWidth + 1 && getComputedStyle(e).textOverflow === 'ellipsis').length
  return [cell.dataset.xcell, { box: box.width, of: seen.map(of), past: Math.max(0, ...seen.concat(next).map((e) => e.getBoundingClientRect().right - box.right)), cut }]
})))
const show = async (p, cells, key) => { await p.evaluate((s) => window.show(s), { cells, key }); await p.waitForTimeout(700); return read(p) }

/** 1. Every component, each class in six places. */
const everywhere = async (open) => {
  const p = await open('mx', { nogl: true, reduced: true }), ids = only ? only.split(',') : await p.evaluate(() => window.ids)
  for (const c of CONTEXTS) for (const k of CLASSES) {
    await p.evaluate((s) => window.show(s), { c, k, ids }); await p.waitForTimeout(450)
    const res = await p.evaluate(() => Object.fromEntries([...document.querySelectorAll('[data-xcell]')].map((cell) => { const e = cell.querySelector('.zz'), b = cell.querySelector('[data-xbox]')?.getBoundingClientRect(), s = cell.querySelector('[data-sib]')?.getBoundingClientRect(); if (!e || !b) return [cell.dataset.xcell, null]; const r = e.getBoundingClientRect(), n = Math.round; return [cell.dataset.xcell, [n(r.width), n(r.height), n(r.x - b.x), 0, n(b.width), 0, n(s?.width ?? 0), n(Math.max(r.right, s?.right ?? 0) - b.right)]] })))
    for (const [id, m] of Object.entries(res)) {
      if (!m) { if (!KNOWN.own.includes(id)) say(id, 'not drawn'); continue }
      ;(all[id] ??= []).push(`${c}|${k || '-'}:${m[0]}`)
      for (const b of check(id, c, k, m)) say(id, `${c} \`${k}\` ${m[0]}x${m[1]} ${b}`)
    }
  }
  await p.context().close()
}

/** In a plain column, which stretches what is in it: what is as wide as its content elsewhere is so here too, or its track goes on empty after its last item. */
const column = async (open) => {
  const p = await open('mx', { nogl: true, reduced: true }), ids = only ? only.split(',') : await p.evaluate(() => window.ids)
  const cells = (as, k) => ids.map((id) => ({ n: id, at: 600, as, ids: [id], k }))
  for (const k of ['', 'w-full', 'w-60', 'max-w-40', 'w-fit']) {
    const free = await show(p, cells('', k), 'free' + k), col = await show(p, cells('flex flex-col', k), 'col' + k)
    for (const [id, m] of Object.entries(col)) {
      const w = N(m.of?.[0]?.w ?? 0), was = N(free[id].of?.[0]?.w ?? 0)
      ;(all[id] ??= []).push(`col|${k || '-'}:${w}`)
      // (A few px are a player's time, which is there a moment later.)
      if (Math.abs(w - was) > 8 && !STRETCH.has(id)) say(id, `col \`${k}\` ${w}, elsewhere ${was}`)
    }
  }
  await p.context().close()
}

/** 2. Fields side by side: they share the row, and nothing runs out of it. */
const FIELDS = 'Input InputGroup InputGroupArea Textarea NumberInput PasswordInput PhoneInput TagsInput Combobox MultiSelect NativeSelect Select Search DatePicker DateRangePicker DateTime TimePicker TimeSec'.split(' ')
const together = async (open) => {
  const p = await open('mx', { nogl: true, reduced: true }), mine = FIELDS.filter((id) => !only || only.split(',').includes(id))
  for (const as of ['flex', 'grid']) for (const k of ['', 'flex-1', 'grow', 'w-full', 'w-1/2', 'max-w-xs']) {
    if (as === 'grid' && ['flex-1', 'grow', 'w-1/2'].includes(k)) continue
    const cells = []
    for (const id of mine) for (const at of [326, 560]) for (const [what, ids] of Object.entries({ two: [id, id], three: [id, id, id], input: [id, 'Input'], time: ['DatePicker', id], button: [id, 'Send'] }))
      if (!(what === 'three' && at === 326 && k === 'w-1/2')) cells.push({ n: `${id}|${what} at ${at}`, at, ids, k, as: as === 'flex' ? 'flex items-center gap-3' : `grid items-center gap-3 ${ids.length === 3 ? 'grid-cols-3' : 'grid-cols-2'}` })
    for (const [n, m] of Object.entries(await show(p, cells, as + k))) {
      const [id, what] = n.split('|'), bad = [], w = m.of?.map((x) => N(x.w)), twins = /^t(wo|hree)/.test(what)
      if (!w) { say(id, `${as} ${what} \`${k}\` ${m.err}`); continue }
      ;(all[id] ??= []).push(`${as} ${what}|${k || '-'}:${w}`)
      if (m.past > 1) bad.push(`runs ${N(m.past)} out of the row`)
      if (w.some((x) => x < 40)) bad.push('gone')
      if (twins && Math.max(...w) - Math.min(...w) > 1) bad.push('are not alike')
      const goal = as === 'grid' ? (m.box - 12 * (/three/.test(what) ? 2 : 1)) / (/three/.test(what) ? 3 : 2) : 0
      if (goal && k === 'w-full' && w.some((x) => Math.abs(x - goal) > 1)) bad.push(`are not their cells (${N(goal)})`)
      if (goal && w.some((x) => x > goal + 1)) bad.push(`are wider than their cells (${N(goal)})`)
      if (as === 'flex' && twins && ['flex-1', 'grow', 'w-full'].includes(k) && m.box - Math.max(...m.of.map((x) => x.end)) > 1) bad.push('do not fill the row')
      for (const b of bad) say(id, `${as} ${what} \`${k}\` ${w} ${b}`)
    }
  }
  await p.context().close()
}

/** 3. Classes behind a breakpoint, on a phone and on a computer: each is what the plain class is there. */
const BREAKS = { 'w-fit sm:w-80': ['w-fit', 'w-80'], 'w-full sm:w-80': ['w-full', 'w-80'], 'w-full sm:w-auto': ['w-full', 'w-auto'], 'w-full sm:w-fit': ['w-full', 'w-fit'], 'sm:max-w-xs': ['', 'max-w-xs'], 'max-sm:w-full': ['w-full', ''] }
const windows = async (open, phone) => {
  const p = await open('mx', { nogl: true, reduced: true, phone }), ids = only ? only.split(',') : await p.evaluate(() => window.ids), at = phone ? 326 : 600
  for (const [c, as, ...more] of [['block', ''], ['row', 'flex', 'Sib']]) {
    const plain = {}
    const get = async (k) => Object.fromEntries(Object.entries(await show(p, ids.map((id) => ({ n: id, at, as, ids: [id, ...more], k })), c + k)).map(([id, m]) => [id, [N(m.of?.[0]?.w ?? -1), N(m.past ?? 0)]]))
    for (const k of new Set(Object.values(BREAKS).map((x) => x[phone ? 0 : 1]))) plain[k] = await get(k)
    for (const [k, two] of Object.entries(BREAKS)) for (const [id, [w, past]] of Object.entries(await get(k))) {
      const [goal, out] = plain[two[phone ? 0 : 1]][id]
      ;(all[id] ??= []).push(`${phone ? 'phone' : 'desk'} ${c}|${k}:${w}`)
      if (KNOWN.own.includes(id) && w > 0) continue
      // (Its most alone, from there on: our width under it is as right as its place up to it.)
      if (k === 'sm:max-w-xs' ? w > goal + 1 : Math.abs(w - goal) > 1) say(id, `${phone ? 'phone' : 'desk'} ${c} \`${k}\` ${w} is not \`${two[phone ? 0 : 1]}\` (${goal})`)
      if (past > 1 && past > out + 1) say(id, `${phone ? 'phone' : 'desk'} ${c} \`${k}\` ${w} runs ${past} out`)
    }
  }
  await p.context().close()
}

/** 4. A lot in what is as wide as its content, and what has opened. */
const LONG = 'BreadcrumbLong BreadcrumbGlass PaginationLong ToolbarLong MenubarLong ChipGroupLong ListboxLong SortableLong TreeLong ItemLong CodeLong DescriptionLong ChoiceLong AlertLong TagsLong SelectLong NativeLong NativeSoftLong'.split(' ')
const POPS = { Dialog: 1, Alert: 1, SheetRight: 1, CommandDialog: 1, Popover: 1, Menu: 1, DropdownMenu: 1, HoverCard: 1, Tooltip: 1 }
const full = async (open) => {
  const p = await open('mx', { nogl: true, reduced: true })
  if (!only) for (const [c, as, ...more] of [['block', ''], ['row', 'flex gap-3', 'Sib'], ['colTop', 'flex flex-col items-start']]) for (const k of ['', 'w-fit', 'w-auto', 'max-w-full', 'max-w-xs', 'mx-auto w-fit', 'sm:w-fit', 'w-full']) {
    if (k === 'mx-auto w-fit' && c === 'row') continue
    for (const [id, m] of Object.entries(await show(p, LONG.map((id) => ({ n: id, at: 260, as, ids: [id, ...more], k })), c + k))) {
      const w = N(m.of?.[0]?.w ?? 0)
      ;(all[id] ??= []).push(`${c}|${k || '-'}:${w}`)
      if (!w || w < 40) say(id, `${c} \`${k}\` ${w} gone`)
      // (The words of a soft select hold their width in a row, as a button's do.)
      if (m.past > 1 && !(id === 'NativeSoftLong' && c === 'row')) say(id, `${c} \`${k}\` ${w} runs ${N(m.past)} out of ${m.box}`)
    }
  }
  if (!only) for (const [n, id, k, test] of [
    ['two levels', 'BreadcrumbTwo', 'w-fit', (m) => !m.cut], ['two levels', 'BreadcrumbTwo', '', (m) => !m.cut],
    ['size-24', 'ImageAlone', 'size-24', (m) => N(m.of[0].w) === 96 && N(m.of[0].h) === 96], ['alone', 'ImageAlone', '', (m) => m.of[0].w > 100], ['w-60', 'CollapsibleTrigger', 'w-60', (m) => N(m.of[0].w) === 240],
  ]) { const m = Object.values(await show(p, [{ n, at: 600, as: '', ids: [id], k }], n + k))[0]; if (!m.of?.length || !test(m)) say(id, `\`${k}\` ${JSON.stringify(m.of ?? m)} ${m.cut} cut`) }
  // (In a column with too little room nothing gets lower than it is, with a height of yours or without.)
  if (!only) for (const k of ['', 'w-full', 'h-24', 'w-full h-24']) {
    // (Those whose height a class of yours sets. The others' boxes have one height of their own.)
    const cells = (as, n) => [...FIELDS.filter((id) => !/^(Select|Search|Date|Time)/.test(id)), 'TextareaRows'].map((id) => ({ n: id, at: 300, as: `flex flex-col gap-2 ${as}`, ids: Array(n).fill(id), k }))
    const alone = await show(p, cells('', 1), 'one' + k)
    for (const [id, m] of Object.entries(await show(p, cells('h-24', 3), 'low' + k))) { const h = N(alone[id].of[0].h), low = N(Math.min(...m.of.map((x) => x.h))); if (low < h - 1) say(id, `low column \`${k}\` ${low} high, was ${h}`) }
  }
  // (What has folded comes back with the room, as wide as its content or not.)
  if (!only) for (const k of ['', 'w-fit', 'sm:w-fit']) {
    const cells = (at) => ['BreadcrumbLong', 'BreadcrumbGlass', 'MenubarLong', 'ToolbarLong', 'PaginationLong'].map((id) => ({ n: id, at, as: '', ids: [id], k }))
    const words = () => p.evaluate(() => Object.fromEntries([...document.querySelectorAll('[data-xcell]')].map((e) => [e.dataset.xcell, [...e.querySelectorAll('a,button')].filter((b) => b.checkVisibility({ visibilityProperty: true })).length])))
    await show(p, cells(900), 'wide' + k); const goal = await words()
    await show(p, cells(260), 'grows' + k); await show(p, cells(900), 'grows' + k)
    for (const [id, n] of Object.entries(await words())) if (n !== goal[id]) say(id, `\`${k}\` stays folded with room: ${n} of ${goal[id]}`)
  }
  await p.context().close()
  const f = await open('mx', { nogl: true, reduced: true, phone: true })
  for (const id of Object.keys(POPS)) if (!only || only.split(',').includes(id)) for (const k of ['', 'w-60', 'w-160', 'w-full sm:w-96', 'h-60', 'p-0']) {
    await f.evaluate((s) => window.show(s), { pop: id, k }); await f.waitForTimeout(500)
    const m = await f.evaluate(() => { const e = document.querySelector('.zz'); if (!e) return null; const r = e.getBoundingClientRect(); return [r.width, r.height, r.x, r.right, parseFloat(getComputedStyle(e).paddingTop)] })
    if (!m) { say(id, `\`${k}\` not drawn`); continue }
    ;(all[id] ??= []).push(`open|${k || '-'}:${N(m[0])}x${N(m[1])}`)
    if (m[2] < -1 || m[3] > 391) say(id, `open \`${k}\` ${N(m[0])} runs off the phone`)
    if (k === 'w-60' && N(m[0]) !== 240) say(id, `open \`${k}\` ${N(m[0])} is not 240`)
    // (A card, and the palette, are as high as what is in them.)
    if (k === 'h-60' && !['HoverCard', 'CommandDialog'].includes(id) && N(m[1]) !== 240) say(id, `open \`${k}\` ${N(m[1])} high is not 240`)
    if (k === 'p-0' && m[4] !== 0) say(id, `open \`${k}\` has ${m[4]} at its edge`)
  }
  await f.context().close()
}

/** What a column may stretch: its words stand in the middle of it (a button), its end at the end (Color Picker), or it has no ground of its own, so that nobody sees it. */
const STRETCH = new Set('Button SoftButton ActionButton Toggle SplitButton CopyButton DropdownMenu Menu Popover Popconfirm DialogTrigger SheetTrigger Knob ProgressCircle Spinner ColorPicker OtpInput EditableText DateReel StatusDot AvatarGroup Kbd NumberTicker Toc'.split(' '))
const PARTS = { 5: column, 1: everywhere, 2: together, 3: async (open) => { await Promise.all([windows(open, true), windows(open, false)]) }, 4: full }
const chosen = process.env.PART ? process.env.PART.split(',') : Object.keys(PARTS)
lib.run(tree, async ({ open, ok }) => {
  const from = Date.now()
  await Promise.all([1, 2].map(async () => { for (let n; (n = chosen.shift()); ) { const t = Date.now(); try { await PARTS[n](open) } catch (e) { ok(`part ${n} ran to the end`, false, e.message.slice(0, 400)) } console.log(`part ${n}: ${N((Date.now() - t) / 1000)} s`) } }))
  fs.writeFileSync(path.join(lib.WORK, 'out', `sizes-${tree}${process.env.PART ? '-' + process.env.PART : ''}.json`), JSON.stringify(all))
  if (process.env.ALL) for (const id in all) console.log(id, all[id].join(' '))
  for (const [id, list] of Object.entries(odd)) console.log(`${id}: ${[...list].join(' · ')}`)
  console.log(`${Object.keys(all).length} measured, ${Object.keys(odd).length} odd, ${Object.values(odd).reduce((n, x) => n + x.size, 0)} cases, ${N((Date.now() - from) / 1000)} s`)
})

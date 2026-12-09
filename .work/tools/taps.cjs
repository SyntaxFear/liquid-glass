// node taps.cjs <main|tree> [name …]   MOUSE=1 the same with a mouse, GL=1 with the glass drawn, MODE=prod, ALL=1 prints what each step gave.
// What closes, removes or moves as a finger is lifted (`pointerup`, `pointerdown`, `touchend`): a browser sends a click after that, and it must not reach what lies
// under the finger by then. Each scene of taps-scenes.tsx (add a new one there and its steps here) stands over a page that is one big button. PASS: it did what it does,
// the page heard nothing of it, and a tap that is meant for the page, right after it, does reach it. React's development build under StrictMode.
const lib = require('./lib.cjs'), fs = require('fs'), path = require('path'), cp = require('child_process')
const [tree = 'main', ...asked] = process.argv.slice(2)
const mouse = !!process.env.MOUSE, gl = !!process.env.GL, dev = process.env.MODE !== 'prod'
const run = cp.execSync
cp.execSync = (c, o) => {
  const lab = /\.lab\/\d+/.exec(c)?.[0]
  if (!lab) return run(c, o)
  const d = path.join(o.cwd, lab)
  fs.copyFileSync(__dirname + '/taps-scenes.tsx', d + '/mx.tsx')
  fs.writeFileSync(d + '/main.tsx', `import { createRoot } from 'react-dom/client'\nimport { StrictMode } from 'react'\nimport './lab.css'\nimport D from './mx'\ncreateRoot(document.getElementById('root')!).render(<StrictMode><section data-stage="mx"><D /></section></StrictMode>)\n`)
  return run(c + (dev ? ' --mode development' : ''), { ...o, env: { ...process.env, NODE_ENV: dev ? 'development' : 'production' } })
}
const wait = (ms) => new Promise((r) => setTimeout(r, ms))
const OPEN = (h) => h.tap(h.btn('Open'))
const press = (sel) => (h) => h.tap(typeof sel === 'string' ? h.p.locator(sel).last() : sel(h))
const opened = (how, sel, ms = 700) => async (h) => { await how(h); await wait(gl ? 1600 : ms); await h.clear(); await press(sel)(h) }
const SCENE = (sel) => `[data-scene] ${sel}`
const DIM = () => ({ x: 195, y: 60 })
const FAR = () => ({ x: 30, y: 700 })
const lightbox = async (h) => { await h.tap(h.p.locator(SCENE('button')).first()); await wait(gl ? 3000 : 900); await h.clear() }
const toast = async (h) => { await OPEN(h); await wait(gl ? 2500 : 1200); await h.clear() }
const row = async (h) => h.mid(h.p.locator('[data-slot=toast]').first())
const title = (h) => h.mid(h.p.locator('[aria-describedby$="-hint"]').first())
/** name: [scene, what is done, { did: what must have been said (`DID`), page: how often the page is meant to hear it (0), then: whether it can be tapped afterwards (true) }] */
const CASES = {
  'Lightbox, tap beside the picture': ['lightbox', async (h) => { await lightbox(h); await h.tap({ x: 195, y: 700 }) }],
  'Lightbox, pulled down': ['lightbox', async (h) => { await lightbox(h); await h.flick({ x: 195, y: 420 }, 0, 130) }, { kept: true }],
  'Lightbox, tap where its cross waits unseen': ['lightbox', async (h) => { await lightbox(h); const at = await h.mid(h.p.getByRole('button', { name: 'Close' }).last()); await wait(3600); await h.clear(); await h.tap(at) }, { did: null, not: 'DID', touch: true, then: false }],
  'Lightbox, cross': ['lightbox', async (h) => { await lightbox(h); await h.tap(h.btn('Close')) }],
  'Toast, swipe': ['toast', async (h) => { await toast(h); await h.flick(await row(h), 90, 0) }, { kept: true, did: null, gone: '[data-slot=toast]' }],
  'Toast, action': ['toast', async (h) => { await toast(h); await h.tap(h.btn('Undo')) }],
  'Toast, cross': ['toast', async (h) => { await toast(h); if (mouse) await h.p.mouse.move(...Object.values(await row(h))); await h.tap(h.btn('Close')) }, { did: null, gone: '[data-slot=toast]' }],
  'Sheet, pulled down': ['sheet', async (h) => { await OPEN(h); await wait(900); await h.clear(); const b = await h.p.locator('[role=dialog]').last().boundingBox(); await h.flick({ x: 195, y: b.y + 14 }, 0, 130) }],
  'Sheet, dim': ['sheet', opened(OPEN, DIM)],
  'Sheet, button': ['sheet', opened(OPEN, (h) => h.btn('Shut'))],
  'Floating Window, pulled down': ['window', async (h) => { await h.flick(await title(h), 0, 120) }, { kept: true, touch: true }],
  'Floating Window, minus': ['window', press((h) => h.btn('Minimize'))],
  'Floating Window, cross': ['window', press((h) => h.btn('Close'))],
  'Floating Window, pill opens it': ['window', async (h) => { await h.tap(h.btn('Minimize')); await wait(700); await h.clear(); await h.tap(h.p.locator('[aria-expanded=false]').last()) }, { did: 'OUT', then: false }],
  'Floating Window, short drag to its corner': ['window', async (h) => { await h.flick(await title(h), -13, -4, 3, 60) }, { kept: true, did: null, wide: true }],
  'Voice Input, held and let go': ['voice', async (h) => { await h.hold(h.p.locator(SCENE('button')).last(), 900) }, { kept: true }],
  'Voice Input, sent with a press': ['voicePress', async (h) => { const b = h.p.locator(SCENE('[data-glass-voice] button')).last(); await h.tap(b); await wait(900); await h.clear(); await h.tap(b) }],
  'Slide to Confirm': ['slide', async (h) => { const b = await h.p.locator(SCENE('input[type=range]')).first().boundingBox(); await h.flick({ x: b.x + 26, y: b.y + b.height / 2 }, 230, 0, 12, 16) }, { kept: true }],
  'Slide to Confirm, a short way': ['slideShort', async (h) => { const b = await h.p.locator(SCENE('input[type=range]')).first().boundingBox(); await h.flick({ x: b.x + 26, y: b.y + b.height / 2 }, 13, 0, 3, 30) }, { kept: true }],
  'Item, drawn all the way': ['item', async (h) => { const at = await h.mid(h.p.getByText('Ana')); await h.flick({ x: 300, y: at.y }, -270, 0, 10, 20) }, { kept: true, touch: true }],
  'Item, its action': ['item', async (h) => { const at = await h.mid(h.p.getByText('Ana')); await h.flick({ x: 300, y: at.y }, -90, 0, 8, 20); await wait(700); await h.clear(); await h.tap({ x: 290, y: at.y }) }, { touch: true }],
  'Tour, done': ['tour', opened(OPEN, (h) => h.p.locator('[role=dialog] button').last())],
  'Navbar, link in its sheet': ['navbar', opened((h) => h.tap(h.p.locator('nav button, header button').last()), (h) => h.p.locator('[role=dialog]').getByText('Places').last()), { phone: true }],
  'Chip, cross': ['chip', press(SCENE('button'))],
  'Floating Action Button, action': ['fab', opened((h) => h.tap(h.btn('Add')), (h) => h.p.locator('[role=menuitem]').last())],
  'Floating Action Button, tap on the page is the page\'s': ['fab', opened((h) => h.tap(h.btn('Add')), FAR), { did: null, page: 1 }],
  'Reaction Bar, tap': ['reactions', press(SCENE('button >> nth=2'))],
  'Reaction Bar, finger slid to the next': ['reactions', async (h) => { const a = await h.p.locator(SCENE('button')).nth(2).boundingBox(); await h.flick({ x: a.x + a.width - 5, y: a.y + a.height / 2 }, 11, 0, 3, 40) }, { kept: true, touch: true }],
  'Reaction Bar, the one it was lifted from': ['reactionsStay', async (h) => { const a = await h.p.locator(SCENE('button')).nth(2).boundingBox(); await h.flick({ x: a.x + a.width - 5, y: a.y + a.height / 2 }, 11, 0, 3, 40) }, { did: 'PICK', once: true, touch: true }],
  'Tab Bar, tap': ['tabbar', press((h) => h.p.locator('[role=tab]').nth(1))],
  'Switch': ['switch', press((h) => h.p.locator('[role=switch]'))],
  'Switch, short drag': ['switch', async (h) => h.flick(await h.mid(h.p.locator('[role=switch]')), 13, 0, 3, 30)],
  'Checkbox': ['checkbox', press((h) => h.p.locator('[role=checkbox]'))],
  'Radio Group': ['radio', press((h) => h.p.locator('[role=radio]').last())],
  'Choice Card': ['choice', press((h) => h.p.locator('[role=radio]').last())],
  'Range Slider, tap': ['range', async (h) => { const b = await h.p.locator(SCENE('[data-slot=slider-track]')).boundingBox(); await h.tap({ x: b.x + b.width * 0.8, y: b.y + b.height / 2 }) }],
  'Number Input, plus': ['number', press(SCENE('button'))],
  'Rating': ['rating', async (h) => { const b = await h.p.locator(SCENE('[role=radiogroup], [role=slider]')).first().boundingBox(); await h.tap({ x: b.x + b.width * 0.7, y: b.y + b.height / 2 }) }],
  'Date Reel, tap on a day': ['reel', async (h) => { const b = await h.p.locator(SCENE('*')).first().boundingBox(); await h.tap({ x: b.x + b.width / 2 - 70, y: b.y + b.height / 2 + 30 }); await wait(1200) }],
  'Popover, tap beside': ['popover', opened(OPEN, FAR), mouse ? { page: 1 } : { any: true }],
  'Popover, button': ['popover', opened(OPEN, (h) => h.btn('Shut'))],
  'Dialog, dim': ['dialog', opened(OPEN, DIM)],
  'Dialog, button': ['dialog', opened(OPEN, (h) => h.btn('Shut'))],
  'Menu, item': ['menu', opened(OPEN, (h) => h.p.locator('[role=menuitem]').last())],
  'Dropdown Menu, item': ['dropdown', opened(OPEN, (h) => h.p.locator('[role=menuitem]').last())],
  'Context Menu, held': ['context', async (h) => { await h.hold(h.p.getByText('Hold'), 900); await wait(700); await h.clear(); await h.tap(h.p.locator('[role=menuitem]').last()) }, { touch: true }],
  'Select, option': ['select', opened(press('[role=combobox]'), (h) => h.p.locator('[role=option]').last())],
  'Combobox, option': ['combobox', opened(press('[role=combobox]'), (h) => h.p.locator('[role=option]').last())],
  'Command, dim': ['command', opened(OPEN, () => ({ x: 195, y: 760 }))],
  'Date Picker, day': ['date', opened((h) => h.tap(h.p.locator(SCENE('button')).last()), (h) => h.p.locator('[role=dialog] [role=gridcell] button, [role=gridcell]').filter({ hasText: /^20$/ }).last())],
  'Time Picker, time': ['time', opened((h) => h.tap(h.p.locator(SCENE('button')).last()), (h) => h.p.locator('[role=option]').nth(3)), { did: null }],
  'Emoji Picker, emoji': ['emoji', opened(press(SCENE('button')), (h) => h.p.locator('[role=gridcell]').nth(10))],
  'Popconfirm, answer': ['popconfirm', opened(OPEN, (h) => h.btn('Confirm'))],
  'Prompt Input, a model and then Send': ['prompt', async (h) => { await h.p.locator(SCENE('textarea')).first().fill('Hello'); await h.tap(h.p.getByRole('button', { name: /^Model/ }).last()); await wait(700); await h.tap(h.p.getByRole('menuitemradio', { name: 'Fast' }).last()); await wait(100); await h.clear(); await h.tap(h.btn('Send')) }],
  'Questionnaire, option': ['questions', press((h) => h.p.locator('[role=radio]').last()), { did: 'PICK' }],
  'Sortable List, let go': ['sortable', async (h) => { const a = await h.mid(h.p.locator(SCENE('li button, [data-sortable-row] button')).first()); await h.flick(a, 0, 60, 6, 30, 400) }],
  'Event Calendar, event let go': ['calendar', async (h) => { const a = await h.mid(h.p.getByText('Dentist').first()); await h.flick(a, 0, 60, 6, 30, 700) }, { then: false }],
  'Banner, cross': ['banner', press(SCENE('button'))],
  'Alert, cross': ['alert', press(SCENE('button'))],
  'Attachment, cross': ['attachment', press(SCENE('button'))],
}
/**
 * Whether what closed asked for no click after the last touch. (Chromium itself sends none once a finger has gone 15 px, and hands the page a `touchend` that cannot be
 * cancelled: Safari lets it go further. So the page is told here that it can be, and only the asking is looked at.)
 */
const watch = () => addEventListener('touchstart', (down) => { window.kept = false; down.target.addEventListener('touchend', (up) => { const real = up.cancelable ? up.preventDefault.bind(up) : () => {}; Object.defineProperty(up, 'cancelable', { value: true }); up.preventDefault = () => { window.kept = true; real() } }, { once: true }) }, { capture: true, passive: true })
const media = () => {
  // (No real microphone: a tone nobody hears.)
  const stream = async () => { const c = new AudioContext(), o = c.createOscillator(), d = c.createMediaStreamDestination(); o.connect(d); o.start(); return d.stream }
  Object.defineProperty(navigator, 'mediaDevices', { value: { getUserMedia: stream, enumerateDevices: async () => [] } })
}
lib.run(tree, async ({ open, ok }) => {
  const names = Object.keys(CASES).filter((n) => !asked.length || asked.some((a) => n.toLowerCase().includes(a.toLowerCase())))
  const jobs = [], bad = {}
  for (const reduced of gl ? [false] : [false, true]) for (const n of names) if (!(mouse && CASES[n][2]?.touch)) jobs.push([n, reduced])
  const worker = async () => {
    let p, cdp, last
    while (jobs.length) {
      const at = jobs.findIndex((j) => j[1] === last), [name, reduced] = jobs.splice(Math.max(0, at), 1)[0]
      const [id, act, o = {}] = CASES[name]
      if (last !== reduced || !p) { await p?.context().close(); p = await open('mx', { nogl: !gl, reduced, width: 390, height: 844, ...(mouse ? {} : { phone: true }) }); cdp = await p.context().newCDPSession(p); await p.evaluate(media); await p.evaluate(watch); p.setDefaultTimeout(gl ? 30000 : 2500); last = reduced }
      const h = { p, clear: () => p.evaluate(() => { window.log = [] }), btn: (n) => p.getByRole('button', { name: n, exact: true }).last() }
      h.mid = async (l) => { if (!l.boundingBox) return l; const b = await l.boundingBox(); if (!b) throw new Error('nothing there'); return { x: b.x + b.width / 2, y: b.y + b.height / 2 } }
      const down = (q) => mouse ? p.mouse.move(q.x, q.y).then(() => p.mouse.down()) : cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [q] })
      const move = (q) => mouse ? p.mouse.move(q.x, q.y) : cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [q] })
      const up = () => mouse ? p.mouse.up() : cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] })
      h.hold = async (l, ms) => { const q = await h.mid(l); await down(q); await wait(ms); await up() }
      h.tap = (l) => h.hold(l, 40)
      h.flick = async (from, dx, dy, steps = 6, dt = 12, first = 0) => { await down(from); await wait(first); for (let i = 1; i <= steps; i++) { await move({ x: from.x + (dx * i) / steps, y: from.y + (dy * i) / steps }); await wait(dt) } await up() }
      let why = '', log = []
      try {
        await p.setViewportSize({ width: o.wide ? 900 : 390, height: 844 })
        await p.evaluate((s) => window.show(s), id); await wait(gl ? 1500 : 450)
        await act(h); await wait(450)
        log = await p.evaluate(() => window.log)
        const page = log.filter((l) => l === 'UNDER').length, did = o.did === undefined ? 'DID' : o.did
        if (page !== (o.page ?? 0) && !(o.any && page < 2)) why = `the page was pressed ${page} times`
        else if (did && !log.some((l) => l.startsWith(did))) why = 'NOT TESTED: it did nothing'
        else if (o.not && log.includes(o.not)) why = 'it did what was not asked'
        else if (o.once && log.filter((l) => l.startsWith(did)).length !== 1) why = 'told more than once'
        else if (o.kept && !mouse && !(await p.evaluate(() => window.kept))) why = 'its touchend is not cancelled: Safari may send a click after it'
        else if (o.gone) { await wait(500); if (await p.locator(o.gone).count()) why = 'NOT TESTED: it is still there' }
        if (!why && o.then !== false) { await wait(gl ? 2500 : 700); await h.clear(); await h.tap({ x: 40, y: 800 }); await wait(250); const n = await p.evaluate(() => window.log.filter((l) => l === 'UNDER').length); if (n !== 1) { why = `a tap meant for the page reached it ${n} times` } }
      } catch (e) { why = 'NOT TESTED: ' + e.message.slice(0, 140).replace(/\n/g, ' ') }
      if (process.env.SHOT && why) await p.screenshot({ path: `${process.env.SHOT}/${name.replace(/\W+/g, '-')}-${reduced ? 'r' : 'm'}.png` })
      if (process.env.ALL) console.log(' ', name, reduced ? '(reduced)' : '', why || 'ok', JSON.stringify(log))
      if (why) (bad[name] ??= []).push(`${reduced ? 'reduced motion: ' : ''}${why}`)
      if (why || /Lightbox|Dialog|Command|Sheet|Tour|Voice/.test(name)) { await p.context().close(); p = null }
    }
    await p?.context().close()
  }
  // (Drawn in software, one page is all that a machine keeps up with.)
  await Promise.all(gl ? [worker()] : [worker(), worker(), worker()])
  for (const n of names) if (!(mouse && CASES[n][2]?.touch)) ok(n, !bad[n], bad[n]?.join('; ') ?? '')
})

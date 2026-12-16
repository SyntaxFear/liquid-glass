// node typing.cjs <main|tree> [text|fields|choices|types|errors|nulls …]   MODE=dev|prod (both without it), ONLY="Input,Knob", HOW=change,late, ALL=1 prints what each step gave.
// Every control that takes a value, wired in every way a developer wires React's own (typing-scenes.tsx: add a new one there), in React's development build under
// StrictMode and in production. A field of text is held, step for step (value, what the parent has, caret), against a native <input> wired in the same way.
const lib = require('./lib.cjs'), fs = require('fs'), path = require('path'), cp = require('child_process'), os = require('os')
const [tree = 'main', ...asked] = process.argv.slice(2)
const parts = asked.length ? asked : ['types', 'text', 'fields', 'choices', 'errors', 'nulls']
const modes = process.env.MODE ? [process.env.MODE] : ['dev', 'prod']
const only = process.env.ONLY?.split(','), hows = process.env.HOW?.split(',')
const wanted = (id) => !only || only.includes(id)

// react-hook-form lives in a temporary folder: the project knows nothing of it.
const forms = path.join(os.tmpdir(), 'liquid-glass-typing')
if (!fs.existsSync(forms + '/node_modules/react-hook-form')) { fs.mkdirSync(forms, { recursive: true }); fs.writeFileSync(forms + '/package.json', '{"private":true}'); cp.execSync('npm i react-hook-form@7 --no-audit --no-fund --legacy-peer-deps', { cwd: forms, stdio: 'ignore' }) }

let mode = modes[0]
const run = cp.execSync
cp.execSync = (c, o) => {
  const lab = /\.lab\/\d+/.exec(c)?.[0]
  if (!lab) return run(c, o)
  const d = path.join(o.cwd, lab), cfg = d + '/vite.config.ts'
  fs.copyFileSync(__dirname + '/typing-scenes.tsx', d + '/mx.tsx')
  fs.writeFileSync(d + '/main.tsx', `import { createRoot } from 'react-dom/client'\nimport { Fragment, StrictMode } from 'react'\nimport './lab.css'\nimport D from './mx'\nconst S = import.meta.env.DEV ? StrictMode : Fragment\ncreateRoot(document.getElementById('root')!).render(<S><section data-stage="mx" className="bg-stage p-6"><D /></section></S>)\n`)
  const root = o.cwd + '/node_modules/'
  fs.writeFileSync(cfg, fs.readFileSync(cfg, 'utf8').replace('alias: {', `dedupe: ['react', 'react-dom'], alias: { 'react-hook-form': ${JSON.stringify(forms + '/node_modules/react-hook-form')}, 'react/jsx-runtime': '${root}react/jsx-runtime', 'react/jsx-dev-runtime': '${root}react/jsx-dev-runtime', react: '${root}react',`))
  return run(c + (mode === 'dev' ? ' --mode development' : ''), { ...o, env: { ...process.env, NODE_ENV: mode === 'dev' ? 'development' : 'production' } })
}

const table = {}
const note = (id, m, how, bad, more = '') => { const row = ((table[id] ??= {})[m] ??= { n: 0, bad: [] }); row.n++; if (bad) row.bad.push(`${how}: ${more}`) }
const wait = (p, ms) => p.waitForTimeout(ms)
const q = (s) => JSON.stringify(s)

// ── Text, against React's own ──
const TEXT_WAYS = ['none', 'change', 'input', 'told', 'both', 'both2', 'both3', 'capture', 'own', 'ownBoth', 'transition', 'transitionTold', 'late', 'lateTold', 'store', 'storeTold', 'upper', 'upperTold', 'digits', 'digitsTold', 'mask', 'refuse', 'refuseTold', 'change&field', 'both&field', 'upper&field', 'register', 'Controller']
const AREAS = ['Textarea', 'Input Group, textarea', 'Prompt Input']
const snap = (p, id) => p.evaluate((id) => { const e = document.querySelector(`[data-c="${id}"] :is(input:not([type=hidden]),textarea)`); return [e.value, window.S[id] ?? null, e.selectionStart] }, id)
const typeAll = async (p, id, how, session) => {
  const box = p.locator(`[data-c="${id}"] :is(input:not([type=hidden]),textarea)`).first(), k = p.keyboard, steps = {}
  const take = async (name) => { await wait(p, id === 'Prompt Input' && /refuse|upper|digits|mask|none/.test(how) ? 420 : /late|transition/.test(how) ? 260 : 60); steps[name] = await snap(p, id) }
  const word = /digits|mask/.test(how) ? '4929a1' : 'hello'
  await box.click(); await k.press('End'); await k.type(word, { delay: /late|transition/.test(how) ? 120 : 45 }); await take('typed slowly')
  await k.press('ArrowLeft'); await k.press('ArrowLeft'); await k.type(word.slice(0, 2), { delay: /late|transition/.test(how) ? 120 : 20 }); await take('in the middle')
  await k.press('Backspace'); await take('deleted')
  await k.press('Control+v'); await take('pasted')
  await k.press('Control+z'); await take('undone')
  await k.press('Control+a'); await k.press('Backspace'); await take('emptied')
  await k.type(word + word, /late/.test(how) ? { delay: 120 } : {}); await take('typed fast')
  await k.press('Control+a'); await k.press('Backspace'); await take('emptied again')
  if (!/late|transition/.test(how)) {
  await session.send('Input.imeSetComposition', { text: 'に', selectionStart: 1, selectionEnd: 1 }); await wait(p, 30)
  await session.send('Input.imeSetComposition', { text: 'にほ', selectionStart: 2, selectionEnd: 2 }); await wait(p, 30)
  await session.send('Input.insertText', { text: '日本' }); await take('input method')
  }
  // (An answer in the middle of a composition breaks it in React's own as well.)
  const more = await p.evaluate((id) => { const f = document.querySelector(`[data-c="${id}"]`), e = f.querySelector(':is(input:not([type=hidden]),textarea)'); return { ref: window.R[id] ?? null, tag: e.tagName, sent: new FormData(f).get('n'), value: e.value } }, id)
  return { steps, more }
}
const text = async (open, how, m) => {
  const p = await open(`mx&part=text&how=${how.replace('&field', '&field=1')}`), session = await p.context().newCDPSession(p), got = {}
  const ids = (await p.evaluate(() => [...document.querySelectorAll('[data-c]')].map((e) => e.dataset.c))).filter((id) => id.startsWith('native') || wanted(id))
  for (const id of ids) {
    try { got[id] = await typeAll(p, id, how, session) } catch (e) { got[id] = { steps: { broke: [e.message.slice(0, 120)] }, more: {} } }
    if (process.env.ALL) console.log(m, how, id, q(got[id]))
  }
  for (const id of ids.filter((id) => !id.startsWith('native'))) {
    const like = got[AREAS.includes(id) ? 'native textarea' : 'native input'], bad = [], { steps, more } = got[id]
    // Prompt Input waits for a parent that answers late (its own rule), which is more than React does: only what is lost counts there.
    const patient = id === 'Prompt Input' && /late|transition|none|refuse|upper|digits|mask/.test(how)
    for (const [step, now] of Object.entries(steps)) {
      // (A letter that falls into a transition is lost by React's own as well, by chance: what is shown is what the parent has.)
      if (how.startsWith('transition') && step === 'typed fast' && now[0] === now[1]) continue
      if (patient) { if (now[0] !== now[1] && how !== 'none') bad.push(`${step} shows ${q(now[0])}, the parent has ${q(now[1])}`); continue }
      if (q(now) !== q(like.steps[step])) bad.push(`${step} ${q(now)}, native ${q(like.steps[step])}`)
    }
    if (how !== 'register' && more.ref !== more.tag) bad.push(`ref is ${more.ref}`)
    if (id !== 'Prompt Input' || how !== 'Controller') if (more.sent !== more.value) bad.push(`the form gets ${q(more.sent)}, shown ${q(more.value)}`)
    note(id, m, how, bad.length, bad.join('; '))
  }
  if (how === 'register' || how === 'Controller') for (const id of ids.filter((id) => !id.startsWith('native'))) {
    // The form's own writing: setValue, reset, and the focus on what is wrong.
    await p.evaluate((id) => window.forms[id].setValue('n', 'set'), id); await wait(p, 80); const set = await snap(p, id)
    await p.evaluate((id) => window.forms[id].reset({ n: 'first' }), id); await wait(p, 80); const back = await snap(p, id)
    // What the field draws of it: the clear button, the send button.
    const drawn = await p.evaluate((id) => { const b = document.querySelector(`[data-c="${id}"] :is([data-glass-drop],button[aria-label=Send])`); return !b || !(b.getAttribute('aria-hidden') || b.getAttribute('aria-disabled')) }, id)
    note(id, m, how + ' writes', set[0] !== 'set' || back[0] !== 'first' || !drawn, `${q(set)} ${q(back)}${drawn ? '' : ', its button is not there'}`)
  }
  await p.context().close()
}

// ── Fields that read what is typed in their own way ──
const FIELD_WAYS = ['told', 'change', 'input', 'both', 'both2', 'own', 'ownBoth', 'lateTold', 'transitionTold', 'storeTold', 'none', 'late', 'transition']
const F = (sel, keys, shown, has, { ways, slow } = {}) => ({ sel, keys, shown, has, ways, slow })
const INPUT = ':is(input:not([type=hidden]),textarea)'
const TYPED = {
  'Number Input': F(INPUT, '1250', '1,250|1250', 1250),
  'Phone Input': F('input[type=tel]', '555123456', '555 12 34 56|555 123 456|555-12-34-56', '+995555123456', { ways: (h) => !/^(change|input|both|late|transition)$/.test(h) }),
  'OTP Input': F('input', '123456', '123456', '123456', { ways: (h) => !/^(change|input|both|late|transition)$/.test(h) }),
  'Tags Input': F('input:not([type=hidden])', 'harbour', 'harbour', ['harbour'], { ways: (h) => !/^(change|input|both|late|transition)$/.test(h) }),
  Combobox: F('input:not([type=hidden])', 'Oslo', 'Oslo', 'b', { ways: (h) => !/^(change|input|both|late|transition)$/.test(h) }),
  'Multi Select': F('input:not([type=hidden])', 'Oslo', 'Oslo', ['b'], { ways: (h) => !/^(change|input|both|late|transition)$/.test(h) }),
  'Rich Text Editor': F('[contenteditable=true]', 'hello', 'hello', '<p>hello</p>', { ways: (h) => !/^(change|input|both|late|transition)$/.test(h) }),
  'Editable Text': F('textarea', 'hello', 'hello', 'hello', { ways: (h) => !/^(change|input|both|late|transition)$/.test(h) }),
  Filters: F('input[aria-label^=Customer]', 'hello', 'xhello', undefined, { ways: (h) => !/^(change|input|both|late|transition|ownBoth|none)$/.test(h) }),
  Search: F('input', 'hello', 'hello', 'hello', { ways: (h) => h === 'told' }),
}
const fields = async (open, how, m) => {
  const p = await open(`mx&part=fields&how=${how}`), k = p.keyboard
  for (const [id, t] of Object.entries(TYPED)) {
    if (!wanted(id) || (t.ways && !t.ways(how))) continue
    const at = `[data-c="${id}"]`, bad = []
    const read = () => p.evaluate(([at, sel, id]) => { const e = document.querySelector(`${at} ${sel}`) ?? document.querySelector(sel); return [e?.value ?? e?.innerText ?? document.querySelector(at).innerText, window.S[id], window.N[id]] }, [at, t.sel, id])
    try {
      if (id === 'Filters') { await p.locator(`${at} [data-glass-chip] button[aria-haspopup]`).last().click(); await wait(p, 300) }
      if (id === 'Editable Text') await p.locator(`${at} button`).first().click({ force: true })
      const el = id === 'Filters' ? p.locator(t.sel).first() : p.locator(`${at} ${t.sel}`).first(); await el.click({ force: true }); await el.focus()
      // (Those that keep the text themselves wait for a parent that is late: they are typed in at any speed.)
      const waits = ['Rich Text Editor', 'Phone Input'].includes(id)
      for (const c of t.keys) { await k.type(c); await wait(p, !waits && (how.startsWith('late') || how.startsWith('transition')) ? 130 : 45) }
      if (waits) await wait(p, 450)
      const slow = await read()
      if (process.env.ALL) console.log(id, how, q(slow))
      if (!t.shown.split('|').includes(slow[0].trim()) && how !== 'none') bad.push(`typed ${q(t.keys)}, shows ${q(slow[0])}`)
      if (id === 'Tags Input' || id === 'Editable Text') await k.press('Enter')
      if (id === 'Combobox' || id === 'Multi Select') { if (how === 'both2' && slow[2] !== 'Oslo') bad.push(`onChange said ${q(slow[2])}`); await k.press('Enter') }
      if (id === 'Number Input') await k.press('Tab')
      await wait(p, 300)
      const end = await read(), own = how === 'own' || how === 'ownBoth'
      if (how !== 'none' && t.has !== undefined && q(end[1]) !== q(t.has)) bad.push(`the parent has ${q(end[1])}, not ${q(t.has)}`)
      if (!['Filters', 'Search', 'Editable Text'].includes(id) && how !== 'none') {
        const sent = await p.evaluate((at) => new FormData(document.querySelector(at)).getAll('n'), at), want = [t.has].flat().map(String)
        if (q(sent) !== q(want)) bad.push(`the form gets ${q(sent)}, not ${q(want)}`)
      }
      if (id === 'Filters' && how !== 'none' && end[1][0].value !== 'xhello') bad.push(`the parent has ${q(end[1])}`)
      if (how === 'none' && ['Number Input', 'Phone Input', 'OTP Input', 'Rich Text Editor'].includes(id) && end[0].trim() !== '') bad.push(`nobody took it, and it shows ${q(end[0])}`)
      if (['Number Input', 'Rich Text Editor'].includes(id) && how !== 'none') {
        // All of it again in one breath, and something in the middle.
        await el.click({ force: true }); await k.press('Control+a'); await k.press('Backspace'); await k.type(t.keys, id === 'Number Input' && /late|transition/.test(how) ? { delay: 130 } : {}); await wait(p, 250); await k.press('Backspace'); await wait(p, 200)
        const fast = await read(), want = t.keys.slice(0, -1)
        if (fast[0].trim().replace(/\D/g, id === 'Number Input' ? '' : '$&') !== want) bad.push(`fast and one deleted: ${q(fast[0])}, not ${q(want)}`)
      }
      if (process.env.ALL) console.log(m, how, id, q([slow, end]))
    } catch (e) { bad.push('broke: ' + e.message.slice(0, 160)) }
    await k.press('Escape')
    note(id, m, how, bad.length, bad.join('; '))
  }
  await p.context().close()
}

// ── What is chosen ──
const CHOICE_WAYS = ['told', 'none', 'refuse', 'late', 'transition', 'own', 'change']
const press = (sel) => async (p, at) => p.locator(`${at} ${sel}`).first().click({ force: true })
const key = (sel, name) => async (p, at) => { await p.locator(`${at} ${sel}`).first().focus(); await p.keyboard.press(name) }
const TAB = ':is([role=tab],[role=radio])'
const list = async (p, at) => { await p.locator(`${at} :is([role=combobox],button)`).first().click(); await wait(p, 350); await p.locator('[data-glass-popup] [role=option]:visible', { hasText: 'Oslo' }).first().click() }
/** A menu is opened, what it says of a row is read, and it is shut again. */
const menu = async (p, at) => { if (!(await p.locator('[role=menu]:visible').count())) { await p.locator(`${at} button`).first().click(); await wait(p, 350) } }
const marked = async (p, at, sel) => { await menu(p, at); const is = await p.locator(`${sel}:visible`, { hasText: 'Oslo' }).getAttribute('aria-checked'); await p.keyboard.press('Escape'); await wait(p, 300); return is }
const attr = (sel, name) => (p, at) => p.locator(`${at} ${sel}`).first().getAttribute(name)
/** How it is pressed, how it says what it is, and what that is before and after. */
const ACTS = {
  Checkbox: [press('[role=checkbox]'), attr('[role=checkbox]', 'aria-checked'), 'false', 'true'],
  Switch: [press('[role=switch]'), attr('[role=switch]', 'aria-checked'), 'false', 'true'],
  'Checkbox, plain': [press('input'), (p, at) => p.locator(`${at} input`).isChecked().then(String), 'false', 'true'],
  'Radio Group': [press('[role=radio] >> nth=1'), attr('[role=radio] >> nth=1', 'aria-checked'), 'false', 'true'],
  'Range Slider': [key(':is([role=slider],input[type=range])', 'ArrowRight'), (p, at) => p.locator(`${at} :is([role=slider],input[type=range])`).first().evaluate((e) => e.getAttribute('aria-valuenow') ?? e.value), '40', '41'],
  Knob: [key(':is([role=slider],input[type=range])', 'ArrowRight'), (p, at) => p.locator(`${at} :is([role=slider],input[type=range])`).first().evaluate((e) => e.getAttribute('aria-valuenow') ?? e.value), '40', '41'],
  Rating: [async (p, at) => { const b = await p.locator(`${at} [aria-label=Rating]`).first().boundingBox(); await p.mouse.click(b.x + b.width * 0.72, b.y + b.height / 2) }, (p, at) => p.locator(at).evaluate((f) => { const r = f.querySelector('[role=slider]'); return r ? r.getAttribute('aria-valuenow') : String([...f.querySelectorAll('[role=radio],input[type=radio]')].filter((e) => e.checked || e.getAttribute('aria-checked') === 'true').map((e) => e.getAttribute('aria-label') ?? e.value)) }), null, null],
  Toggle: [press('button'), attr('button', 'aria-pressed'), 'false', 'true'],
  'Toggle Group': [press('button >> nth=1'), (p, at) => p.locator(`${at} button`).nth(1).evaluate((e) => e.getAttribute('aria-checked') ?? e.getAttribute('aria-pressed')), 'false', 'true'],
  Chip: [press('button'), attr('button', 'aria-pressed'), 'false', 'true'],
  Tabs: [press(':is([role=tab],[role=radio]) >> nth=1'), (p, at) => p.locator(`${at} :is([role=tab],[role=radio])`).nth(1).evaluate((e) => e.getAttribute('aria-selected') ?? e.getAttribute('aria-checked')), 'false', 'true'],
  'Tab Bar': [press('[role=tab] >> nth=1'), attr('[role=tab] >> nth=1', 'aria-selected'), 'false', 'true'],
  Accordion: [press('button[aria-expanded] >> nth=1'), attr('button[aria-expanded] >> nth=1', 'aria-expanded'), 'false', 'true'],
  Collapsible: [press('button[aria-expanded]'), attr('button[aria-expanded]', 'aria-expanded'), 'false', 'true'],
  'Choice Card': [press('[role=radio] >> nth=1'), attr('[role=radio] >> nth=1', 'aria-checked'), 'false', 'true'],
  Listbox: [press('[role=option] >> nth=1'), attr('[role=option] >> nth=1', 'aria-selected'), 'false', 'true'],
  Select: [list, (p, at) => p.locator(at).evaluate((f) => String(/Oslo/.test((f.querySelector('[role=combobox]') ?? f.querySelector('button')).innerText))), 'false', 'true'],
  'Native Select': [async (p, at) => p.locator(`${at} select`).selectOption('b'), (p, at) => p.locator(`${at} select`).inputValue(), 'a', 'b'],
  // (With nobody to tell there is nothing to press.)
  Stepper: [async (p, at) => (await p.locator(`${at} button`).count()) && press('button >> nth=0')(p, at), (p, at) => p.locator(at).evaluate((f) => (f.querySelector('[aria-current]')?.innerText ?? '').trim().split('\n').includes('Address') ? 'first' : 'second'), 'second', 'first'],
  'Tree View': [press('[role=treeitem] >> nth=1'), attr('[role=treeitem] >> nth=1', 'aria-selected'), 'false', 'true'],
  'Code Block': [press(TAB + ' >> nth=1'), (p, at) => p.locator(`${at} ${TAB}`).nth(1).evaluate((e) => e.getAttribute('aria-selected') ?? e.getAttribute('aria-checked')), 'false', 'true'],
  'Reaction Bar': [press('button >> nth=1'), (p, at) => p.locator(at).evaluate((f) => String(!!f.querySelector('[aria-pressed=true],[aria-checked=true]'))), 'false', 'true'],
  'Compare Slider': [key(':is([role=slider],input[type=range])', 'ArrowRight'), (p, at) => p.locator(`${at} :is([role=slider],input[type=range])`).first().evaluate((e) => e.getAttribute('aria-valuenow') ?? e.value), '40', '41'],
  'Color Panel': [async (p, at) => { const i = p.locator(`${at} input:not([type=hidden]):not([type=range])`).first(); await i.click(); await p.keyboard.press('Control+a'); await p.keyboard.type('112233', { delay: 25 }); await p.keyboard.press('Enter') }, (p, at) => p.locator(`${at} input:not([type=hidden]):not([type=range])`).first().inputValue().then((x) => x.replace('#', '').toLowerCase()), '1e6ef4', '112233'],
  'Date Picker': [key('[role=spinbutton]', 'ArrowUp'), attr('[role=spinbutton]', 'aria-valuenow'), '16', '17'],
  'Time Picker': [key('[role=spinbutton]', 'ArrowUp'), attr('[role=spinbutton]', 'aria-valuenow'), '9', '10'],
  'Date Reel': [key('[role=spinbutton]', 'ArrowUp'), (p, at) => p.locator(at).evaluate((f) => [...f.querySelectorAll('[aria-valuenow],[aria-valuetext]')].map((e) => e.getAttribute('aria-valuetext') ?? e.getAttribute('aria-valuenow')).join()), null, null],
  Calendar: [async (p, at) => p.locator(`${at} [role=gridcell] button, ${at} button[role=gridcell], ${at} [role=gridcell]`).filter({ hasText: /^17$/ }).first().click(), (p, at) => p.locator(at).evaluate((f) => (f.querySelector('[aria-selected=true]')?.innerText ?? '').trim()), '16', '17'],
  'Prompt Tool': [press('button[aria-pressed]'), attr('button[aria-pressed]', 'aria-pressed'), 'false', 'true'],
  'Color Picker': [async (p, at) => { await press('button')(p, at); await wait(p, 400); const i = p.locator('[data-glass-popup] input:not([type=hidden]):not([type=range]):visible').first(); await i.click(); await p.keyboard.press('Control+a'); await p.keyboard.type('112233', { delay: 25 }); await p.keyboard.press('Enter') }, attr('button', 'aria-label'), 'Label, #1E6EF4', 'Label, #112233'],
  'Date Range Picker': [key('[role=spinbutton]', 'ArrowUp'), attr('[role=spinbutton]', 'aria-valuenow'), '16', '17'],
  'Split Button': [async (p, at) => { await press('button >> nth=1')(p, at); await wait(p, 350); await p.locator('[data-glass-popup]:visible [role^=menuitem]', { hasText: 'Oslo' }).first().click() }, (p, at) => p.locator(`${at} button`).first().innerText().then((x) => x.trim().split('\n')[0]), 'Lisbon', 'Oslo'],
  'Signature Pad': [async (p, at) => { const c = p.locator(`${at} canvas[role=img]`); await c.scrollIntoViewIfNeeded(); const b = await c.boundingBox(); await p.mouse.move(b.x + 40, b.y + 40); await p.mouse.down(); await p.mouse.move(b.x + 90, b.y + 70, { steps: 6 }); await p.mouse.move(b.x + 130, b.y + 40, { steps: 6 }); await p.mouse.up() }, (p, at) => p.locator(`${at} canvas[role=img]`).evaluate((c) => String(c.getContext('2d').getImageData(0, 0, c.width, c.height).data.some((x) => x))), 'false', 'true'],
  'File Upload': [async (p, at) => p.locator(`${at} input[type=file]`).setInputFiles({ name: 'map.txt', mimeType: 'text/plain', buffer: Buffer.from('x') }), (p, at) => p.locator(at).evaluate((f) => String(/map/.test(f.innerText))), 'false', 'true'],
  'Menu, checkbox': [async (p, at) => { await menu(p, at); await p.locator('[role=menuitemcheckbox]:visible').click() }, (p, at) => marked(p, at, '[role=menuitemcheckbox]'), 'false', 'true'],
  'Menu, radio': [async (p, at) => { await menu(p, at); await p.locator('[role=menuitemradio]:visible', { hasText: 'Oslo' }).click() }, (p, at) => marked(p, at, '[role=menuitemradio]'), 'false', 'true'],
  'Toolbar Select': [async (p, at) => { await press('button')(p, at); await wait(p, 350); await p.locator('[data-glass-popup]:visible :is([role=option],[role^=menuitem])', { hasText: 'Oslo' }).first().click() }, (p, at) => p.locator(at).evaluate((f) => String(/Oslo/.test(f.querySelector('button').innerText + f.querySelector('button').getAttribute('aria-label')))), 'false', 'true'],
  'Toolbar Toggle Group': [press('button >> nth=1'), (p, at) => p.locator(`${at} button`).nth(1).evaluate((e) => e.getAttribute('aria-checked') ?? e.getAttribute('aria-pressed')), 'false', 'true'],
  'Toolbar Toggle': [press('button[aria-pressed]'), attr('button[aria-pressed]', 'aria-pressed'), 'false', 'true'],
}
/** What the original's four keep themselves where nobody listens: a mirror of the prop (`useSyncedState` in controls/shared.ts), so that they work on a page with no code. */
const MIRRORS = ['Checkbox', 'Switch', 'Radio Group', 'Range Slider']
const choices = async (open, how, m) => {
  const p = await open(`mx&part=choices&how=${how}`)
  for (const [id, [act, read, from, to]] of Object.entries(ACTS)) {
    if (!wanted(id) || (how === 'change' && !['Native Select', 'Checkbox, plain'].includes(id))) continue
    const at = `[data-c="${id}"]`, bad = []
    try {
      const before = await read(p, at)
      if (from !== null && before !== from) bad.push(`begins as ${q(before)}`)
      await act(p, at); await wait(p, 420)
      const after = await read(p, at), has = await p.evaluate((id) => window.S[id], id)
      const stays = (how === 'none' || how === 'refuse') && !MIRRORS.includes(id)
      const sent = await p.evaluate((id) => { if (!window.SENT.includes(id)) return null; const all = new FormData(document.querySelector(`[data-c="${id}"]`)).getAll('n'); return all.map((x) => (typeof x === 'string' ? x : x.name)) }, id)
      // (Of what the parent has: a box that is on sends its word, a list each of its values.)
      if (sent && how !== 'own' && !(MIRRORS.includes(id) && (how === 'none' || how === 'refuse'))) {
        const like = has === true ? sent.length === 1 : has === false || has === null || (Array.isArray(has) && !has.length) ? !sent.filter(Boolean).length : typeof has === 'object' ? sent.filter(Boolean).length > 0 : sent.length === 1 && String(sent[0]).toLowerCase() === String(has).toLowerCase()
        if (!like) bad.push(`the form gets ${q(sent)}, the parent has ${q(has)}`)
      }
      if (sent && how === 'own' && !sent.filter(Boolean).length) bad.push('the form gets nothing')
      if (stays ? after !== before : how === 'none' || how === 'refuse' ? false : to === null ? after === before : after !== to) bad.push(`${q(before)} became ${q(after)}`)
      if (process.env.ALL) console.log(m, how, id, q([before, after, has]))
    } catch (e) { bad.push('broke: ' + e.message.slice(0, 160)) }
    await p.keyboard.press('Escape')
    note(id, m, how, bad.length, bad.join('; '))
  }
  await p.context().close()
}

// (Accordion is left out: what stands in it may have changes of its own to tell of.)
// ── What the types take: `onChange` beside a value of another kind would never be heard ──
const TAKES = { GlassChip: 'pressed={true}', GlassCodeBlock: 'code="" value="a"', GlassColorPanel: 'value="#fff"', GlassColorPicker: 'value="#fff"', GlassEditableText: 'value="a"', GlassFilters: 'fields={[]} value={[]}', GlassListbox: 'options={[]} value="a"', GlassRating: 'value={2}', GlassReactionBar: 'value={null}', GlassSignaturePad: 'value={null}', GlassStepper: 'steps={[]} value="a"', GlassTreeView: 'items={[]} value="a"', GlassPromptTool: 'icon={null} children="a" pressed={true}', GlassToolbarToggle: 'label="B" icon={null} pressed={true}', GlassCalendar: 'value="a"', GlassChoiceCardGroup: 'value="a"', GlassKnob: 'value={2}', GlassToggle: 'pressed={true}', GlassToggleGroup: 'value="a"', GlassSplitButton: 'actions={[]} value="a"', GlassDatePicker: 'value="a"', GlassTimePicker: 'value="a"', GlassDateRangePicker: 'value={null}', GlassCompareSlider: 'before={null} after={null} value={2}', GlassFileUpload: 'value={[]}', GlassOtpInput: 'length={6} value="a"', GlassRichTextEditor: 'value="a"', GlassTabBar: 'items={[]} value="a"', GlassDateReel: 'value="a"', GlassSelect: 'options={[]} value="a"' }
const HOME = { GlassColorPanel: 'color-picker', GlassReactionBar: 'emoji-picker', GlassPromptTool: 'prompt-input', GlassToolbarToggle: 'toolbar', GlassChoiceCardGroup: 'choice-card' }
const types = () => {
  const root = lib.tree(tree), dir = path.join(root, '.lab', `types-${process.pid}`), file = dir + '/takes.tsx', names = Object.keys(TAKES)
  fs.mkdirSync(dir, { recursive: true }); process.on('exit', () => fs.rmSync(dir, { recursive: true, force: true }))
  fs.writeFileSync(dir + '/tsconfig.json', JSON.stringify({ extends: '../../tsconfig.json', include: ['takes.tsx', '../../src/**/*.d.ts'], exclude: [] }))
  const at = (n) => HOME[n] ?? n.replace('Glass', '').replace(/(?!^)([A-Z])/g, '-$1').toLowerCase()
  const lines = names.map((n) => `import { ${n} } from '@/components/liquid-glass/glass-${at(n)}'`)
  lines.push(...names.map((n) => `export const _${n} = <${n} aria-label="x" ${TAKES[n]} onChange={() => {}} />`))
  fs.writeFileSync(file, lines.join('\n') + '\n')
  let out = ''; try { run(`node_modules/.bin/tsc --noEmit -p .lab/types-${process.pid}/tsconfig.json`, { cwd: root, stdio: 'pipe' }) } catch (e) { out = String(e.stdout) }
  if (!/onChange/.test(out)) note('(types)', 'types', 'onChange', true, out.slice(0, 300) || 'nothing was refused')
  const says = out.replace(/\n +/g, ' ').split('\n').filter((l) => l.includes(path.basename(file)))
  names.forEach((n, i) => { const line = names.length + i + 1, mine = says.filter((l) => l.includes(`(${line},`) && /Property 'onChange' does not exist/.test(l)); if (process.env.ALL) console.log(n, says.filter((l) => l.includes(`(${line},`))); note({ GlassChoiceCardGroup: 'Choice Card', GlassOtpInput: 'OTP Input' }[n] ?? n.replace('Glass', '').replace(/(?!^)([A-Z])/g, ' $1'), 'types', 'onChange', !mine.length, 'the types take an `onChange` that says nothing of the value') })
}

// ── What a field says is wrong: a message that comes, becomes another, goes and comes back ──
const ERROR_WAYS = ['match', 'noMatch', 'mounted', 'matchIf', 'empty', 'nodes', 'stored', 'two']
const errors = async (open, how, m) => {
  const p = await open(`mx&part=errors&how=${how}`), bad = {}
  const say = (...all) => p.evaluate(async (all) => { for (const x of all) { window.say(x ?? undefined); await new Promise((r) => requestAnimationFrame(r)) } }, all)
  const look = () => p.evaluate(() => Object.fromEntries([...document.querySelectorAll('[data-c]')].map((c) => {
    const seen = [...c.querySelectorAll('[aria-hidden].pointer-events-none > span')].filter((e) => e.textContent && getComputedStyle(e).visibility === 'visible' && +getComputedStyle(e).opacity > 0.05).map((e) => e.textContent).join(' | ')
    const by = c.querySelector('[aria-describedby]')?.getAttribute('aria-describedby') ?? ''
    return [c.dataset.c, { seen, told: c.querySelector('[data-slot=field-error]')?.textContent ?? '', read: by.split(' ').some((id) => document.getElementById(id)?.dataset.slot === 'field-error'), tall: Math.round(c.offsetHeight) }]
  })))
  const rest = await look()
  for (const [what, steps, want] of [['comes', ['This is needed'], 'This is needed'], ['is another', ['Ten digits'], 'Ten digits'], ['counts', ['3 left', '2 left'], '2 left'], ['goes', [null], ''], ['comes back', ['Ten digits'], 'Ten digits'], ['goes and is back at once', [null, 'Ten digits'], 'Ten digits'], ['changes twice at once', ['This is needed', 'Taken'], 'Taken'], ['goes again', [null], '']]) {
    await say(...steps); await wait(p, 750)
    for (const [id, now] of Object.entries(await look())) if (now.seen !== want || now.told !== want || (want && !now.read) || now.tall - rest[id].tall !== (want ? 44 : 0)) (bad[id] ??= []).push(`${what}: ${q(now)}, ${rest[id].tall} px at rest`)
  }
  for (const id of Object.keys(rest)) if (wanted(id)) note(id, m, 'error ' + how, !!bad[id], bad[id]?.join('; '))
  await p.context().close()
}

// ── `null` where a value is a text or a list, as a server sends it: an empty one ──
const nulls = async (open, how, m) => {
  const p = await open('mx&part=nulls')
  const look = () => p.evaluate(() => Object.fromEntries([...document.querySelectorAll('[data-c]')].map((c) => [c.dataset.c, /CRASH.*/.exec(c.innerText)?.[0] ?? [...c.querySelectorAll('input:not([type=file]),textarea')].map((e) => e.value).join('') + [...c.querySelectorAll('[data-glass-chip],[contenteditable]')].filter((e) => !e.closest('[inert]')).map((e) => e.innerText.trim()).join('')])))
  const full = await look(); await p.evaluate(() => window.put(null)); await wait(p, 450)
  const none = await look(); await p.evaluate(() => window.put('12')); await wait(p, 450)
  const back = await look()
  for (const id of Object.keys(full)) if (wanted(id)) note(id, m, 'null', none[id].replace('US', '') !== '' || back[id] !== full[id], q([full[id], none[id], back[id]]))
  await p.context().close()
}

const WORK = { text: [TEXT_WAYS, text], fields: [FIELD_WAYS, fields], choices: [CHOICE_WAYS, choices], errors: [ERROR_WAYS, errors], nulls: [['null'], nulls] }
;(async () => {
  if (parts.includes('types')) types()
  for (mode of parts.some((x) => x !== 'types') ? modes : []) {
    const m = mode
    await lib.run(tree, async ({ open }) => {
      const jobs = parts.filter((x) => WORK[x]).flatMap((x) => WORK[x][0].filter((h) => !hows || hows.includes(h)).map((h) => () => WORK[x][1]((d) => open(d, { nogl: true, reduced: true, height: 1600, permissions: ['clipboard-read', 'clipboard-write'] }), h, m)))
      const first = await open('mx&part=text&how=none', { nogl: true, permissions: ['clipboard-read', 'clipboard-write'] }); await first.evaluate(() => navigator.clipboard.writeText('7p')); await first.context().close()
      await Promise.all(Array.from({ length: +process.env.PAGES || 4 }, async () => { for (let job; (job = jobs.shift()); ) await job().catch((e) => note('(a page did not come)', m, '', true, e.message.slice(0, 200))) }))
    })
  }
  const all = Object.entries(table); let failed = 0
  console.log(`\n${tree}\n${'control'.padEnd(24)} ${['types', ...modes].map((x) => x.padEnd(9)).join('')}`)
  for (const [id, by] of all) { const bad = Object.values(by).some((r) => r.bad.length); if (bad) failed++; console.log(`${bad ? 'FAIL' : 'PASS'} ${id.padEnd(22)}${['types', ...modes].map((x) => (by[x] ? `${by[x].n - by[x].bad.length}/${by[x].n}` : '-').padEnd(9)).join('')}`); if (bad) for (const [m, r] of Object.entries(by)) for (const b of r.bad) console.log(`       ${m} ${b.slice(0, +process.env.WIDE || 260)}`) }
  console.log(failed ? `${failed} of ${all.length} controls FAIL` : `ALL ${all.length} PASS`); process.exitCode = failed ? 1 : 0
})()

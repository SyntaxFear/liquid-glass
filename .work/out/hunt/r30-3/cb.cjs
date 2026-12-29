const focus = (p) => p.evaluate(() => { const a = document.activeElement; return a.tagName + ' ' + (a.getAttribute('aria-label') ?? a.textContent.slice(0, 20)) })
const log = (p) => p.evaluate(() => log.splice(0)), J = JSON.stringify
const drag = async (p, l, a, b, up = true) => { const r = await l.boundingBox(), at = ([x, y]) => [r.x + r.width * x, r.y + r.height * y]; await p.mouse.move(...at(a)); await p.mouse.down(); await p.mouse.move(...at(b), { steps: 5 }); if (up) await p.mouse.up() }
const G = { nogl: true, timeout: 4000, wait: 500 }
const T = {
  async form({ open, ok, settle }) {
    for (const k of ['xy', 'eq', 'grad', 'panel']) for (const m of ['own', 'given', 'flush', 'late']) {
      const p = await open(`cb/Form&k=${k}&m=${m}`, G), pad = p.locator('[data-drawer-no-drag]').first()
      const same = async (what) => { await settle(p, 250); const l = await log(p), last = await p.evaluate(() => last), c = l.filter((x) => x.startsWith('commit')), s = l.filter((x) => x.startsWith('sent')); const want = k === 'xy' ? J([String(last.x), String(last.y)]) : k === 'eq' ? J(last.map(String)) : J([last]); ok(`${k} ${m} ${what}: one commit, and the form sent from it has the value`, c.length === 1 && s.length === 1 && s[0] === 'sent ' + J(want) || s[0] === 'sent ' + want, J(l) + ' want ' + want) }
      if (k === 'grad') { await p.locator('main button').first().click(); await settle(p, 600) }
      if (k === 'xy') { await drag(p, pad, [.5, .5], [.8, .2]); await same('drag'); await p.keyboard.press('ArrowLeft'); await same('key') }
      if (k === 'eq') { await drag(p, pad, [.17, .5], [.17, .2]); await same('drag'); await p.keyboard.press('ArrowDown'); await same('key') }
      if (/grad|panel/.test(k)) { await drag(p, pad, [.05, .5], [.3, .5]); await same('drag'); await p.keyboard.press('ArrowRight'); await same('key'); await p.getByRole('button', { name: /^Type/ }).click(); await same('type'); await p.getByRole('button', { name: 'Add a color' }).click(); await same('add'); await p.getByRole('button', { name: 'Remove this color' }).click(); await same('remove'); await p.getByRole('group', { name: 'Presets' }).getByRole('button').first().click(); await same('preset'); await p.getByRole('spinbutton', { name: 'Angle' }).fill('45'); await p.keyboard.press('Enter'); await same('angle') }
      await p.done()
    }
  },
  async leaves({ open, ok, settle }) {
    for (const k of ['xy', 'eq', 'grad', 'panel']) for (const m of ['self', 'pop']) { const p = await open(`cb/Leaves&k=${k}&m=${m}`, G); if (m === 'pop') { await p.getByRole('button', { name: 'Open' }).click(); await settle(p, 600) } if (k === 'grad') { await p.locator('[data-slot=color-picker] button').first().click(); await settle(p, 600) }
      await drag(p, p.locator('[data-drawer-no-drag]').first(), [.17, .5], [.3, .3]); await settle(p, 900); const l = await log(p); ok(`leaves ${k} ${m}: one commit, nothing left open`, l.length === 1 && (await p.getByRole('dialog').count()) === 0, J(l) + ' dialogs ' + (await p.getByRole('dialog').count())); console.log('  focus', await focus(p)); await p.mouse.click(700, 600); await p.done() }
  },
  async coupon({ open, ok, settle }) {
    for (const m of ['submit', 'gone', 'shut', 'sign', 'given']) { const p = await open(`cb/Coupon&m=${m}`, G); if (m === 'shut') { await p.getByRole('button', { name: 'Open' }).click(); await settle(p, 500) } await p.getByRole('button', { name: /^Apply/ }).click(); await settle(p, 1100); console.log('coupon', m, J(await log(p)), 'focus', await focus(p), 'dialogs', await p.getByRole('dialog').count())
      if (m === 'sign') { await p.keyboard.press('Escape'); await settle(p, 500); console.log('  then', await focus(p)) } await p.done() }
  },
  async songs({ open, ok, settle }) {
    for (const m of ['own', 'given', 'flush', 'gone']) { const p = await open(`cb/Songs&m=${m}`, G); await p.locator('[data-glass-item-row]').nth(1).click(); await settle(p, 600); const plays = await p.evaluate(() => { const a = document.querySelector('audio'); return a && !a.paused }); console.log('songs', m, J(await log(p)), 'plays', plays); if (m !== 'gone') { ok(`songs ${m}: plays`, plays); await p.getByRole('button', { name: 'Next', exact: false }).first().click(); await settle(p, 500); console.log('  next', J(await log(p)), await p.evaluate(() => !document.querySelector('audio').paused)) } await p.done() }
  },
  async island({ open, ok, settle }) {
    for (const what of ['Rate', 'Hang up']) for (const key of [false, true]) { const p = await open('cb/Island', G); await p.locator('[role=group] button').first().click(); await settle(p, 700); const b = p.getByRole('button', { name: what }); if (key) { await b.focus(); await p.keyboard.press('Enter') } else await b.click(); await settle(p, 900); const n = await p.getByRole('dialog').count(); ok(`island ${what} ${key ? 'keys' : 'mouse'}: the dialog alone, the focus in it`, n === 1 && /Fine/.test(await focus(p)), n + ' ' + (await focus(p))); await p.keyboard.press('Escape'); await settle(p, 600); console.log('  after', await focus(p), J(await log(p))); if (what === 'Hang up') { await p.getByRole('button', { name: 'Call again' }).click(); await settle(p, 700); await p.locator('[role=group] button').first().click(); await settle(p, 700); ok('  comes again and opens', (await p.getByRole('dialog').count()) === 1) } await p.done() }
  },
  async charts({ open, ok, settle }) {
    for (const k of ['funnel', 'treemap']) for (const m of ['two', 'gone']) { const p = await open(`cb/Charts&k=${k}&m=${m}`, G); const s = await p.locator('svg').first().boundingBox(); await p.mouse.move(s.x + 200, s.y + 40); await p.mouse.move(s.x + 210, s.y + 60, { steps: 2 }); await settle(p, 400); console.log('charts', k, m, J(await log(p)), await p.locator('[data-i]').textContent()); if (m === 'two') { await p.mouse.move(2, 2); await settle(p, 300); await p.keyboard.press('Tab'); await p.keyboard.press('ArrowDown'); await p.keyboard.press('Escape'); await settle(p, 200); console.log('  keys', J(await log(p)), await p.locator('[data-i]').textContent()) } await p.done() }
  },
  async top({ open, ok, settle }) {
    for (const q of ['m=page', 'm=page&no=1', 'm=sheet']) { const p = await open('cb/Top&' + q, G); if (q === 'm=sheet') { await p.getByRole('button', { name: 'Open' }).click(); await settle(p, 700); await p.evaluate(() => [...document.querySelectorAll('[role=dialog] *')].find((e) => e.scrollHeight > e.clientHeight + 300 && /auto|scroll/.test(getComputedStyle(e).overflowY)).scrollTo(0, 900)) } else await p.evaluate(() => scrollTo(0, 900)); await settle(p, 500); await p.getByRole('button', { name: 'Back to top' }).click(); await settle(p, 1200); console.log('top', q, J(await log(p)), await p.evaluate(() => scrollY), await focus(p), await p.getByRole('dialog').count()); await p.done() }
  },
}
module.exports = async (x) => { for (const k of (process.env.K ?? Object.keys(T).join()).split(',')) try { await T[k](x) } catch (e) { x.ok(k + ' ran to the end', false, e.message.slice(0, 400)) } }

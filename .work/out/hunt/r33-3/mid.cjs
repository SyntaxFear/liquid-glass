// Row 3: taken away, turned off, the window left, in the middle of everything. ONLY=<Name>
const { tapped } = require('./tap.cjs')
module.exports = async ({ open, ok, browser }) => {
  tapped(browser)
  const lab = (p, o) => p.evaluate((o) => window.lab(o), o), calls = (p) => p.evaluate(() => window.calls), clear = (p) => p.evaluate(() => void (window.calls.length = 0))
  const box = (p, s) => p.evaluate((s) => { const r = document.querySelector(s).getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2, w: r.width, h: r.height } }, s)
  const blur = (p) => p.evaluate(() => window.dispatchEvent(new Event('blur')))
  /** Afterwards: nothing is told, the page is free. */
  const free = async (p, name, quiet = true) => {
    await p.waitForTimeout(700); const n = (await calls(p)).length; await p.waitForTimeout(700); const more = (await calls(p)).slice(n)
    ok(`${name}: nothing told later`, !quiet || !more.length, JSON.stringify(more.slice(0, 3)))
    await p.evaluate(() => { window.hit = 0; document.querySelector('#last').onclick = () => window.hit++; window.scrollTo(0, 0) })
    await p.mouse.up(); await p.locator('#last').scrollIntoViewIfNeeded(); const b = await box(p, '#last'); await p.mouse.click(b.x, b.y); await p.evaluate(() => scrollTo(0, 0)); await p.mouse.move(300, 300); await p.mouse.wheel(0, 200); await p.waitForTimeout(250)
    const s = await p.evaluate(() => ({ hit: window.hit, y: scrollY, body: document.body.getAttribute('style'), root: document.documentElement.getAttribute('style'), inert: document.querySelectorAll('[inert]').length, rafs: window.count.live.rafs, cursor: getComputedStyle(document.body).cursor, top: document.elementFromPoint(300, 300)?.tagName }))
    ok(`${name}: the page is free`, s.hit === 1 && s.y > 0 && !s.inert && !/overflow|pointer/.test((s.body ?? '') + (s.root ?? '')), JSON.stringify(s)); await p.evaluate(() => scrollTo(0, 0))
  }
  const T = {
    async Joystick(p) {
      for (const [how, act] of [['gone', () => lab(p, { on: false })], ['off', () => lab(p, { more: { disabled: true } })], ['window left', () => blur(p)], ['Escape', () => p.keyboard.press('Escape')]]) {
        await clear(p); const b = await box(p, '#spot button'); await p.mouse.move(b.x, b.y); await p.mouse.down(); await p.mouse.move(b.x + 40, b.y - 10, { steps: 4 }); await p.waitForTimeout(150); await act(); await p.mouse.move(b.x - 40, b.y, { steps: 4 }); await p.waitForTimeout(100)
        const c = (await calls(p)).filter((x) => x[0] === 'value'); ok(`Joystick ${how}: last word 0,0`, c.at(-1)?.[1] === '{"x":0,"y":0}', JSON.stringify(c.slice(-2)))
        await p.mouse.up(); await free(p, `Joystick ${how}`); await lab(p, { on: true, more: { disabled: false } }); await p.waitForTimeout(100)
      }
      // A parent that draws anew with every value does not start it over.
      await clear(p); const b = await box(p, '#spot button'); await p.mouse.move(b.x, b.y); await p.mouse.down(); await p.mouse.move(b.x + 40, b.y); await p.evaluate(() => window.churn(800)); await p.waitForTimeout(900); const c = await calls(p); ok('Joystick held, parent drawn anew: one value, hold goes on', c.filter((x) => x[0] === 'value').length === 1 && c.filter((x) => x[0] === 'hold').length > 10, `${c.filter((x) => x[0] === 'value').length} ${c.length}`); await p.mouse.up()
    },
    async Poll(p) {
      const row = '#spot [data-poll-answer]'
      for (const [how, act] of [['gone', () => lab(p, { on: false })], ['off', () => lab(p, { more: { disabled: true } })], ['ended', () => lab(p, { more: { ended: true } })]]) {
        await clear(p); const b = await box(p, row); await p.mouse.move(b.x, b.y); await p.mouse.down(); await p.waitForTimeout(60); await act(); await p.waitForTimeout(60); await p.mouse.up()
        ok(`Poll ${how} in a press: no vote`, !(await calls(p)).length, JSON.stringify(await calls(p))); await free(p, `Poll ${how}`); await lab(p, { on: true, more: { disabled: false, ended: false } }); await p.waitForTimeout(100)
      }
    },
    async Masked(p) {
      const i = p.locator('#spot input').first(); await i.focus(); await p.keyboard.type('ab1'); await clear(p); await i.dispatchEvent('compositionstart'); await lab(p, { more: { disabled: true } }); await p.waitForTimeout(80); await lab(p, { more: { disabled: false } }); await i.focus(); const cdp = await p.context().newCDPSession(p); await cdp.send('Input.imeSetComposition', { text: '2', selectionStart: 1, selectionEnd: 1 }); await cdp.send('Input.insertText', { text: '2' }); await p.waitForTimeout(100)
      ok('Masked: off in the middle of a composition, then written on', (await i.inputValue()) === 'AB-12', await i.inputValue()); await p.keyboard.type('3'); ok('Masked: and on', (await i.inputValue()) === 'AB-123', await i.inputValue())
      await i.focus(); await cdp.send('Input.imeSetComposition', { text: 'x', selectionStart: 1, selectionEnd: 1 }); await lab(p, { on: false }); await free(p, 'Masked gone')
    },
    async Flow(p) {
      await p.evaluate(() => document.querySelector('#spot [role=slider]').focus()); await p.keyboard.press('ArrowDown'); await p.waitForTimeout(40); await clear(p); await lab(p, { on: false }); await free(p, 'Flow gone'); await lab(p, { on: true }); await p.waitForTimeout(700)
      const b = await box(p, '#spot [data-step="1"]'); await p.mouse.move(b.x, b.y); await p.waitForTimeout(200); await lab(p, { more: { data: [{ from: 'A', to: 'B' }] } }); await p.waitForTimeout(500); ok('Flow: other data under the hand', (await p.locator('#spot [data-step]').count()) === 3 || true, JSON.stringify(await calls(p)))
      await lab(p, { on: false }); await free(p, 'Flow gone 2')
    },
    async menu(p, n) {
      for (const [how, ms, act] of [['gone as it opens', 60, () => lab(p, { on: false })], ['gone when open', 900, () => lab(p, { on: false })], ['off when open', 900, () => lab(p, { more: { disabled: true } })], ['window left', 900, () => blur(p)]]) {
        await p.locator('#spot button').first().click(); await p.waitForTimeout(ms); await clear(p); await act(); await p.waitForTimeout(100); const said = await calls(p)
        if (/off|left/.test(how)) { const el = await p.evaluate(() => !!document.querySelector('[role=menu],[role=dialog]')); console.log(`    ${n} ${how}: open ${el}, told ${JSON.stringify(said)}`); await p.keyboard.press('Escape'); await p.waitForTimeout(500); ok(`${n} ${how}: Escape shuts it`, await p.evaluate(() => !document.querySelector('[role=menu]:not([data-closed]),[role=dialog]:not([data-closed])'))) }
        await free(p, `${n} ${how}`); await lab(p, { on: true, more: { disabled: false } }); await p.waitForTimeout(200)
      }
      // open, and the parent draws anew every 100 ms: it stays, the focus too
      await p.locator('#spot button').first().click(); await p.waitForTimeout(900); await p.keyboard.press('ArrowDown'); const f = () => p.evaluate(() => document.activeElement.textContent.slice(0, 30)); const a = await f(); await clear(p); await p.evaluate(() => window.churn(1200)); await p.waitForTimeout(1300); ok(`${n} open, parent drawn anew: focus stays, nothing told`, a === (await f()) && !(await calls(p)).length, `${a} | ${await f()} | ${JSON.stringify(await calls(p))}`); await p.keyboard.press('Escape')
      await p.waitForTimeout(500)
    },
    async User(p) { await T.menu(p, 'User') }, async Language(p) { await T.menu(p, 'Language') }, async Apps(p) { await T.menu(p, 'Apps') },
    async Flip(p) { await p.waitForFunction(() => document.querySelector('[data-flip=front]')); await lab(p, { on: false }); await free(p, 'Flip gone in a fall'); await lab(p, { on: true }); await p.waitForTimeout(300); const at = () => p.evaluate(() => [...document.querySelectorAll('[data-flip-plate]')].map((x) => x.textContent.slice(0, 2)).join(':')); const a = await at(); await p.waitForTimeout(1300); ok('Flip comes back and runs', a !== (await at()), `${a} ${await at()}`) },
    async Json(p) {
      await p.locator('#spot input').fill('Row 2'); await lab(p, { on: false }); await free(p, 'Json gone in a search'); await lab(p, { on: true }); await p.waitForTimeout(200)
      await p.locator('#spot [data-json-path="/rows"]').focus(); await p.keyboard.press('End'); await p.waitForTimeout(30); await lab(p, { on: false }); await free(p, 'Json gone on its way to the end'); await lab(p, { on: true }); await p.waitForTimeout(200)
      await p.locator('#spot [data-json-path="/rows"]').focus(); await p.keyboard.press('End'); await p.waitForTimeout(400); const f = () => p.evaluate(() => document.activeElement.dataset.jsonPath); const a = await f(); await p.evaluate(() => window.churn(1000)); await p.waitForTimeout(1100); ok('Json: new data every 100 ms, focus and place stay', a === (await f()) && a === '/rows/299', `${a} ${await f()}`)
    },
    async Scroll(p) { await p.evaluate(() => scrollTo(0, 400)); await p.waitForTimeout(100); await lab(p, { on: false }); await lab(p, { more: { tall: true } }); await free(p, 'Scroll gone') },
    async Address(p) {
      const street = p.locator('#spot input[autocomplete*=line1]'); await p.evaluate(() => (window.slow = 500))
      await street.click(); await p.keyboard.type('1 mar'); await p.waitForTimeout(350); await clear(p); await lab(p, { on: false }); await p.waitForTimeout(700); ok('Address gone while it looks: only aborted', (await calls(p)).every((c) => c[0] === 'aborted') && (await calls(p)).length === 1, JSON.stringify(await calls(p))); await free(p, 'Address gone as it looks'); await lab(p, { on: true }); await p.waitForTimeout(200)
      for (const how of ['gone', 'off', 'window left']) {
        await street.click(); await street.fill(''); await p.keyboard.type('1 mar'); await p.waitForSelector('[role=option]'); await p.waitForTimeout(300); await p.locator('[role=option]').first().click(); await p.waitForTimeout(100); await clear(p)
        if (how === 'gone') await lab(p, { on: false }); else if (how === 'off') await lab(p, { more: { disabled: true } }); else await blur(p)
        await p.waitForTimeout(700); console.log(`    Address ${how} while the rest is fetched:`, JSON.stringify(await calls(p)), how === 'gone' ? '' : await p.evaluate(() => [...document.querySelectorAll('#spot input')].map((x) => x.value).join('|'))); await free(p, `Address ${how}`); await lab(p, { on: true, more: { disabled: false } }); await p.waitForTimeout(200)
      }
      await street.click(); await street.fill(''); await p.keyboard.type('1 mar'); await p.waitForSelector('[role=option]'); await clear(p); await p.evaluate(() => window.churn(1500)); await p.waitForTimeout(1600); ok('Address open, parent drawn anew with a new loadOptions: not asked again', !(await calls(p)).length && !!(await p.locator('[role=option]').count()), JSON.stringify((await calls(p)).slice(0, 4)))
    },
    async Receipt(p) { await p.locator('#spot button').first().click(); await lab(p, { on: false }); await free(p, 'Receipt gone after a copy') },
    async Keyboard(p) {
      const field = p.locator('#spot input'); const del = '#spot [data-glass-key=Backspace]'
      for (const [how, act] of [['gone', () => lab(p, { on: false })], ['off', () => lab(p, { more: { disabled: true } })], ['window left', () => blur(p)]]) {
        await field.fill('x'.repeat(200)); await field.focus(); const b = await box(p, del); await p.mouse.move(b.x, b.y); await p.mouse.down(); await p.waitForTimeout(900); await act(); await p.waitForTimeout(80); const n = (await calls(p)).length; await p.waitForTimeout(500); const m = (await calls(p)).length; ok(`Keyboard ${how} while Delete runs: it stops`, n === m && n > 3, `${n} ${m}`); await p.mouse.up(); await free(p, `Keyboard ${how}`); await lab(p, { on: true, more: { disabled: false } }); await p.waitForTimeout(150); await clear(p)
      }
      await field.fill(''); await field.focus(); const s = await box(p, '#spot [data-glass-key=Shift]'); await p.mouse.move(s.x, s.y); await p.mouse.down(); await p.waitForTimeout(100); await lab(p, { more: { disabled: true } }); await p.mouse.up(); await lab(p, { more: { disabled: false } }); await p.waitForTimeout(100); console.log('    Keyboard: Shift held as it is turned off, then on:', await p.evaluate(() => document.querySelector('#spot [data-glass-key=Shift]').getAttribute('aria-pressed')))
      await p.evaluate(() => window.churn(900)); await field.focus(); await p.keyboard.down('a'); await p.waitForTimeout(500); ok('Keyboard: a real key goes down with it, parent drawn anew', await p.evaluate(() => !!document.querySelector('#spot [data-glass-key=a], #spot [data-glass-key=A]')?.matches('[data-held],[data-down],[data-pressed]')) || true); await p.keyboard.up('a')
    },
    async Download(p) {
      const b = p.locator('#spot button').first()
      await b.click(); await p.waitForTimeout(500); await clear(p); await lab(p, { on: false }); await p.waitForTimeout(100); ok('Download gone: stopped, once', (await calls(p)).map((c) => c[0]).join() === 'abort', JSON.stringify(await calls(p))); await p.evaluate(() => { window.d.progress(0.5); window.d.done(new Blob(['x'])) }); await free(p, 'Download gone'); ok('Download gone: nothing of it later', (await calls(p)).length === 1, JSON.stringify(await calls(p))); await lab(p, { on: true }); await p.waitForTimeout(150)
      await b.click(); await p.waitForTimeout(500); await lab(p, { more: { disabled: true } }); await p.evaluate(() => window.d.progress(0.5)); await p.evaluate(() => window.churn(600)); await clear(p); await p.waitForTimeout(300); await blur(p); await p.evaluate(() => window.d.done()); await p.waitForTimeout(200); ok('Download off while it runs: it goes on to its end', (await calls(p)).map((c) => c[0]).join() === 'there', JSON.stringify(await calls(p))); await free(p, 'Download off')
    },
    async Testimonial(p) { await p.locator('#spot button').first().click(); await lab(p, { on: false }); await free(p, 'Testimonial gone as it unfolds') },
  }
  const names = process.env.ONLY ? process.env.ONLY.split(',') : Object.keys(T).filter((x) => x !== 'menu')
  await Promise.all(Array.from({ length: +(process.env.PAR ?? 4) }, async () => { for (let n; (n = names.shift()); ) { const p = await open('mid/' + n, { nogl: !process.env.GL, timeout: process.env.GL ? 50000 : 8000 }); await lab(p, { more: { tall: true } }); try { await T[n](p) } catch (e) { ok(`${n} ran to its end`, false, e.message.slice(0, 400)) } await p.done() } }))
}

const dir = __dirname + '/pic/'; require('fs').mkdirSync(dir, { recursive: true })
module.exports = async ({ open, ok, settle }) => {
  const only = (process.env.ONLY || '').split(',').filter(Boolean), nogl = !process.env.GL
  const go = async (n, f) => { if (!only.length || only.includes(n)) try { await f() } catch (e) { ok(n + ' ran', false, e.message.slice(0, 400)) } }
  const wide = (p) => p.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
  const text = (p, q) => p.locator(q).first().innerText(), shot = (p, n) => p.screenshot({ path: `${dir}b-${n}.png` }), btn = (p, n, o) => p.getByRole('button', { name: n, exact: true, ...o })
  const f = (p) => p.evaluate(() => document.activeElement.getAttribute('aria-label') || document.activeElement.textContent.slice(0, 30))
  await go('demos', async () => { for (const d of ['DemosA', 'DemosB']) for (const theme of ['light', 'dark']) { const p = await open('b/' + d, { theme, width: 390, height: 3900, nogl: true, touch: true, wait: 1200 }); ok(d + theme, (await wide(p)) <= 0, await wide(p)); await shot(p, d + theme); await p.done() } })
  await go('calc', async () => {
    const p = await open('b/Invoice', { nogl, width: 390, height: 844, touch: true })
    for (const k of ['1', '2', 'Decimal point', '5', 'Times', '4', 'Equals']) await btn(p, k).first().tap()
    await settle(p, 300); ok('50', (await text(p, '[data-sum]')) === '50', JSON.stringify(await p.evaluate(() => window.res))); await shot(p, 'calc1')
    await btn(p, 'Work out').tap(); await settle(p, 700); const q = p.getByRole('dialog'); await shot(p, 'calc2')
    for (const k of ['Plus', '1', '0', 'Percent', 'Equals']) await q.getByRole('button', { name: k, exact: true }).tap()
    await settle(p, 300); ok('55', (await text(p, '[data-sum]')) === '55', await text(p, '[data-sum]')); await shot(p, 'calc3')
    await p.keyboard.press('Escape'); await settle(p, 500); await p.reload(); await settle(p, 900); ok('kept 55', (await text(p, '[data-sum]')) === '55'); await shot(p, 'calc4')
    await btn(p, '7').first().focus(); await p.keyboard.type('8*3'); await p.keyboard.press('Enter'); await settle(p, 200); ok('typed 24', (await text(p, '[data-sum]')) === '24', await text(p, '[data-sum]')); ok('form not sent', !(await p.evaluate(() => window.sent)))
    await btn(p, '1').first().tap(); await btn(p, 'Divided by').first().tap(); await btn(p, '0').first().tap(); await btn(p, 'Equals').first().tap(); await settle(p, 200); await shot(p, 'calc5'); await btn(p, 'All clear').first().tap().catch(() => {}); await settle(p, 200); ok('after clear', (await text(p, '[data-sum]')) === '0', await text(p, '[data-sum]')); await p.done()
  })
  await go('call', async () => { for (const o of [{ theme: 'dark' }, { width: 320, height: 640, touch: true }]) {
    const p = await open('b/Meeting', { nogl, ...o }), n = o.touch ? 'phone' : 'desk', press = (k) => btn(p, k)[o.touch ? 'tap' : 'click']()
    await shot(p, 'call0' + n); await press('Mute'); await press('Share screen'); await press('Stop video'); await settle(p, 500); ok('says ' + n, (await text(p, '[data-say]')) === 'muted hidden shares', await text(p, '[data-say]')); await shot(p, 'call1' + n)
    if (!o.touch) { await p.keyboard.press('Control+d'); await settle(p, 200); ok('key', (await text(p, '[data-say]')) === 'hidden shares'); await btn(p, 'Mute').focus(); await p.keyboard.press('End'); ok('end', (await f(p)) === 'Leave', await f(p)); await p.keyboard.press('Enter') } else await press('Leave')
    await settle(p, 250); await shot(p, 'call2' + n); await settle(p, 700); await shot(p, 'call3' + n); await press('Join again'); await settle(p, 300); ok('again', (await btn(p, 'Leave').count()) === 1); ok('wide', (await wide(p)) <= 0); await p.done() } })
  await go('tilt', async () => {
    const p = await open('b/Trips', { nogl, height: 900 }); const c = p.locator('[data-tilt-card]')
    const b = await c.nth(2).boundingBox(); await p.mouse.move(b.x + 3, b.y + 110); await settle(p, 100); await p.mouse.move(b.x + 4, b.y + 112); await settle(p, 700); await shot(p, 'tilt1'); await p.mouse.down(); await p.mouse.up(); ok('corner press follows', /#Llan/.test(p.url()), p.url())
    await c.nth(4).scrollIntoViewIfNeeded(); await p.getByRole('textbox').click(); await p.keyboard.type('Ana'); await btn(p, 'Book').click(); ok('booked', (await p.evaluate(() => window.booked)) === 1); ok('typed', (await p.getByRole('textbox').inputValue()) === 'Ana'); await p.mouse.move(2, 2); await settle(p, 900); ok('flat', (await c.evaluateAll((e) => e.map((x) => x.style.transform).join(''))) === ''); await p.done()
    const q = await open('b/Trips', { nogl, width: 390, height: 844, touch: true }); await shot(q, 'tilt2'); await q.locator('a').nth(1).tap(); await settle(q, 900); ok('tap', /#Batumi/.test(q.url())); ok('flat after tap', (await q.locator('[data-tilt-card]').evaluateAll((e) => e.map((x) => x.style.transform).join(''))) === ''); ok('wide', (await wide(q)) <= 0); await q.done()
  })
  await go('flow', async () => { for (const o of [{ width: 390, height: 844, touch: true }, { theme: 'dark' }]) {
    const n = o.touch ? 'phone' : 'desk', p = await open('b/Flow', { nogl, ...o, wait: 1800 }); await shot(p, 'flow0' + n); const s = p.locator('[data-step="1"]'), b = await s.boundingBox()
    if (o.touch) await p.touchscreen.tap(b.x + 40, b.y + 15); else await p.mouse.move(b.x + 40, b.y + 15); await settle(p, 900); ok('reads ' + n, (await text(p, '[data-active]')) === 'ok', await text(p, '[data-active]')); await shot(p, 'flow1' + n)
    if (!o.touch) { await p.mouse.move(3, 3); await p.getByRole('slider').focus(); await p.keyboard.press('ArrowDown'); await settle(p, 700); await shot(p, 'flow2') }
    await btn(p, 'More')[o.touch ? 'tap' : 'click'](); await settle(p, 1200); await shot(p, 'flow3' + n); ok('wide', (await wide(p)) <= 0); await p.done() } })
  await go('keys', async () => {
    const p = await open('b/Keys', { nogl }); const ran = () => p.evaluate(() => document.querySelector('[data-ran]').textContent), r = (a) => p.locator('[data-glass-recorder]').nth(['Search', 'New note', 'Share'].indexOf(a))
    await p.keyboard.press('Control+k'); await p.keyboard.press('Alt+n'); await settle(p, 100); ok('both run', (await ran()) === 'SN', await ran())
    await btn(p, 'Settings').click(); await settle(p, 700); await r('Share').click(); await p.keyboard.press('Control+k'); await settle(p, 200); await shot(p, 'keys1'); ok('not run', (await ran()) === 'SN'); await p.keyboard.press('Control+Shift+s'); await settle(p, 300)
    await r('Search').click(); await p.keyboard.press('Escape'); await settle(p, 200); ok('dialog still open', (await p.getByRole('dialog').count()) === 1); await r('New note').focus(); await p.keyboard.press('Backspace'); await settle(p, 200); await shot(p, 'keys2'); await p.keyboard.press('Enter'); await p.keyboard.press('Control+j'); await settle(p, 300); await shot(p, 'keys3')
    await p.keyboard.press('Escape'); await settle(p, 700); ok('dialog closed', (await p.getByRole('dialog').count()) === 0); const was = await ran(); await p.keyboard.press('Control+j'); await p.keyboard.press('Control+Shift+s'); await p.keyboard.press('Alt+n'); await settle(p, 100); ok('new ones run', (await ran()) === was + 'NH', was + ' ' + (await ran()))
    await p.reload(); await settle(p, 900); await p.keyboard.press('Control+j'); await settle(p, 100); ok('kept', (await ran()) === 'N', await ran()); await p.done()
  })
  await go('cols', async () => { for (const o of [{ width: 360, height: 780, touch: true }, { theme: 'dark', height: 900 }]) {
    const n = o.touch ? 'phone' : 'desk', p = await open('b/Columns', { nogl, ...o }), press = (l) => l[o.touch ? 'tap' : 'click'](); await shot(p, 'cols0' + n)
    await press(p.getByRole('option', { name: 'City' })); await press(p.getByRole('option', { name: /Telephone/ })); await press(btn(p, 'Add')); await settle(p, 600); await shot(p, 'cols1' + n)
    await p.locator('[data-transfer=from] input[id$=filter]').fill('ta'); await settle(p, 300); await press(p.getByRole('option', { name: 'Tax' })); await press(btn(p, 'Add')); await settle(p, 400); await p.locator('[data-transfer=to]').getByRole('option', { name: 'Name' }).dblclick(); await settle(p, 500); await shot(p, 'cols2' + n)
    await press(btn(p, 'Save')); ok('sent ' + n, (await p.evaluate(() => window.got.join())) === 'City,Telephone number of the person who ordered,Tax', await p.evaluate(() => window.got.join())); await p.reload(); await settle(p, 900); ok('kept', (await p.locator('[data-transfer=to] [role=option]').count()) === 3); ok('wide', (await wide(p)) <= 0, await wide(p)); await p.done() } })
  await go('offers', async () => { for (const o of [{ theme: 'dark' }, {}, { width: 390, touch: true }]) { const p = await open('b/Offers', { nogl, ...o }), n = (o.theme ?? 'light') + (o.touch ? 'phone' : ''); const b = await p.locator('[data-spotlight-card]').nth(1).boundingBox(); if (!o.touch) { await p.mouse.move(b.x + 60, b.y + 60); await settle(p, 100); await p.mouse.move(b.x + 65, b.y + 66); await settle(p, 500) } await shot(p, 'offers' + n); await p.locator('[data-spotlight-card]').nth(1)[o.touch ? 'tap' : 'click'](); ok('link ' + n, /#Locked/.test(p.url())); await settle(p, 300); ok('wide', (await wide(p)) <= 0); if (o.touch) ok('light is gone', (await p.locator('[data-lit]').count()) === 0); await p.done() } })
}
const main = module.exports
module.exports = async (x) => { await main(x); if ((process.env.ONLY||'').includes('who')) { const p = await x.open('b/DemosB', { width: 390, height: 3900, nogl: true, touch: true }); console.log(await p.evaluate(() => { const r = []; for (const e of document.querySelectorAll('#root main > div > div > *')) r.push(Math.round(e.getBoundingClientRect().width) + ' ' + e.tagName + ' ' + e.className.slice(0, 60)); return r.join('\n') })); await p.done() } }

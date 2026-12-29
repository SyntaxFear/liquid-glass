const dir = __dirname + '/pic/'; require('fs').mkdirSync(dir, { recursive: true })
module.exports = async ({ open, ok, settle }) => {
  const only = (process.env.ONLY || '').split(',').filter(Boolean), go = async (n, f) => { if (!only.length || only.includes(n)) try { await f() } catch (e) { ok(n + ' ran', false, e.message.slice(0, 300)) } }
  const wide = (p) => p.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
  const cam = (p) => p.evaluate(() => { const make = () => { const c = Object.assign(document.createElement('canvas'), { width: 640, height: 480 }), x = c.getContext('2d'); let n = 0; const t = setInterval(() => { x.fillStyle = `hsl(210 20% ${60 + n++ % 5}%)`; x.fillRect(0, 0, 640, 480); for (const [, a, b] of window.codes ?? []) { x.fillStyle = '#111'; x.fillRect(a, b, 120, 120) } }, 50); return c.captureStream(20) }; window.asks = 0; Object.defineProperty(navigator, 'mediaDevices', { configurable: true, value: { getUserMedia: async () => { window.asks++; if (window.deny) throw new DOMException('no', 'NotAllowedError'); return make() }, enumerateDevices: async () => [] } }) })
  const text = (p, q) => p.locator(q).innerText()
  await go('demos', async () => { for (const theme of ['light', 'dark']) { const p = await open('a/Demos', { theme, width: 390, height: 3600, nogl: true, touch: true, wait: 1200 }); ok('demos not wider ' + theme, (await wide(p)) <= 0, await wide(p)); await p.screenshot({ path: `${dir}demos-${theme}.png` }); await p.done() } })
  await go('door', async () => {
    const p = await open('a/Door', { width: 390, height: 844, touch: true, nogl: !process.env.GL }); await cam(p)
    await p.getByRole('button', { name: 'Start the camera' }).tap(); await settle(p, 120); await p.screenshot({ path: dir + 'door0.png' }); await settle(p, 900)
    for (const [c, x] of [['T-1', 260], ['T-2', 300], ['XX', 200], ['T-3', 250]]) { await p.evaluate(([c, x]) => (window.codes = [[c, x, 120]]), [c, x]); await settle(p, 500); if (c !== 'T-2') await p.screenshot({ path: `${dir}door-${c}.png` }); await p.evaluate(() => (window.codes = [])); await settle(p, 300) }
    ok('three are in', (await p.locator('[data-in] li').count()) === 3, await text(p, '[data-in]'))
    await p.getByRole('textbox').fill('t-1'); await p.keyboard.press('Enter'); await settle(p, 300)
    ok('field empty after', (await p.getByRole('textbox').inputValue()) === ''); await p.screenshot({ path: dir + 'door-typed.png' })
    await p.getByRole('button', { name: 'Stop the camera' }).tap(); await settle(p, 400); await p.screenshot({ path: dir + 'door-off.png' })
    await p.reload(); await settle(p, 1200); ok('kept', (await p.locator('[data-in] li').count()) === 3); await p.done()
  })
  await go('parcel', async () => {
    const p = await open('a/Parcel', { nogl: !process.env.GL, theme: 'dark' }); await cam(p)
    await p.evaluate(() => (window.deny = 1)); await p.getByRole('button', { name: 'Start the camera' }).focus(); await p.keyboard.press('Enter'); await settle(p, 500); await p.screenshot({ path: dir + 'parcel-deny.png' })
    const f = () => p.evaluate(() => document.activeElement.getAttribute('aria-label') || document.activeElement.textContent)
    ok('focus at retry', /Try again/.test(await f()), await f())
    await p.evaluate(() => (window.deny = 0)); await p.keyboard.press('Enter'); await settle(p, 600); ok('focus at stop', /Stop/.test(await f()), await f())
    await p.evaluate(() => (window.codes = [['PK 77', 300, 100]])); await settle(p, 600); ok('code', (await text(p, '[data-code]')) === 'PK 77'); ok('focus at again', /again/.test(await f()), await f()); await p.screenshot({ path: dir + 'parcel-done.png' })
    await p.keyboard.press('Enter'); await settle(p, 600); await p.evaluate(() => (window.codes = [])); await p.keyboard.press('Enter'); await settle(p, 500)
    await p.getByText('Help').click(); await settle(p, 500); await p.getByText('Scan', { exact: true }).click(); await settle(p, 500); await p.screenshot({ path: dir + 'parcel-back.png' })
    ok('form not sent', !(await p.evaluate(() => window.sent)), await p.evaluate(() => [window.sent, window.asks, JSON.stringify(window.act)].join(' '))); await p.done()
  })
  await go('usage', async () => { const p = await open('a/Usage', { nogl: true }); await p.getByRole('button', { name: 'Start the camera' }).click(); await settle(p, 400); await p.screenshot({ path: dir + 'usage.png' }); await p.getByRole('textbox').fill('4006381333931'); await p.getByRole('button', { name: 'Use this code' }).click(); await settle(p, 400); ok('typed', (await p.evaluate(() => window.got?.join())) === '4006381333931,unknown'); await p.screenshot({ path: dir + 'usage2.png' }); await p.done() })
  await go('cards', async () => {
    const p = await open('a/Cards', { nogl: !process.env.GL }); await p.locator('[data-flip-card]').click({ position: { x: 60, y: 150 } }); await settle(p, 900); await p.screenshot({ path: dir + 'cards1.png' })
    await p.evaluate(() => { window.seen = []; const b = document.querySelector('[data-flip-side=back]'); const f = () => { window.seen.push((getComputedStyle(b).visibility === 'visible' ? b.firstChild.firstChild.textContent : '-')); if (window.seen.length < 40) requestAnimationFrame(f) }; requestAnimationFrame(f) })
    await p.getByRole('button', { name: 'Next word' }).click(); await settle(p, 1200)
    const s = await p.evaluate(() => window.seen); ok('the next answer is not shown on the way', !s.includes('The sea'), s.join('|')); await p.done()
  })
  await go('pay', async () => { const p = await open('a/Pay', { nogl: true, width: 390, touch: true }); await p.locator('[name=number]').fill('4242'); await p.getByRole('button', { name: 'Pay' }).tap(); await settle(p, 1200); await p.screenshot({ path: dir + 'pay.png' }); ok('back is up and focused', (await p.evaluate(() => document.activeElement.name)) === 'code', await p.evaluate(() => document.activeElement.outerHTML.slice(0, 80))); await p.keyboard.type('123'); await p.keyboard.press('Enter'); await settle(p, 300); ok('sent', JSON.stringify(await p.evaluate(() => window.form)) === '{"number":"4242","code":"123"}', JSON.stringify(await p.evaluate(() => window.form))); await p.done() })
  await go('dock', async () => {
    for (const [n, o] of [['desk', { theme: 'dark' }], ['phone', { width: 320, height: 640, touch: true }]]) {
      const p = await open('a/Apps', { nogl: !process.env.GL, ...o }); const t = (l) => p.locator(`[data-glass-dock-tile][aria-label^="${l}"]`)
      await t('Notes')[o.touch ? 'tap' : 'click'](); await settle(p, 300); await p.screenshot({ path: `${dir}dock-${n}1.png` }); await settle(p, 1300); await t('Song')[o.touch ? 'tap' : 'click'](); await settle(p, 500)
      ok(n + ' opened', /mail, notes, song/.test(await text(p, 'main')), ''); await p.screenshot({ path: `${dir}dock-${n}2.png` }); ok(n + ' wide', (await wide(p)) <= 0)
      if (!o.touch) { await p.mouse.move(400, 100); await t('Mail').focus(); await p.keyboard.press('End'); await p.keyboard.press('Enter'); await settle(p, 300); ok('link', /#help/.test(p.url()), p.url()); await p.screenshot({ path: dir + 'dock-keys.png' }) }
      await p.reload(); await settle(p, 900); ok(n + ' kept', /mail, notes, song/.test(await text(p, 'main'))); await p.done()
    }
  })
}

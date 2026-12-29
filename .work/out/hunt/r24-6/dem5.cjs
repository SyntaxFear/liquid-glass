const D = __dirname, W = process.env.ONLY
module.exports = async ({ open, ok }) => {
  const foc = (p) => p.evaluate(() => { const a = document.activeElement; return a.tagName + ' ' + (a.getAttribute('aria-label') || a.innerText || a.value || '').slice(0, 40) })
  if (W === 'font') {
    let p = await open('glass-font-picker-basic', { theme: 'dark' }), f = p.getByRole('combobox')
    for (const q of ['mono', 'geor']) { await f.click(); await f.fill(q); await p.waitForTimeout(900); console.log(q, await p.getByRole('option').allInnerTexts()); if (q === 'mono') await p.screenshot({ path: D + '/q1.png' }); await p.keyboard.press('ArrowDown'); await p.keyboard.press('Enter'); await p.waitForTimeout(900); console.log(await f.inputValue(), await p.getByText('Hello, glass').getAttribute('style')) }
    await p.getByRole('button', { name: 'Clear font' }).click(); await p.waitForTimeout(500); console.log('cleared', JSON.stringify(await f.inputValue())); await p.context().close()
    p = await open('glass-font-picker-fetched', { phone: true, nogl: true }); let n = 0
    await p.context().route(/googleapis|gstatic/, (r) => { n++; return r.fulfill({ status: 200, contentType: 'text/css', body: '' }) })
    f = p.getByRole('combobox'); for (const name of ['Lora', 'Space Mono']) { await f.tap(); await p.waitForTimeout(700); console.log('asked', n); const o = p.getByRole('option', { name }).last(); await o.scrollIntoViewIfNeeded(); await p.waitForTimeout(500); if (name[0] === 'S') await p.screenshot({ path: D + '/q2.png' }); await o.tap(); await p.waitForTimeout(600); console.log(await f.inputValue(), 'asked', n) } await p.context().close()
  }
  if (W === 'icon') for (const d of ['basic', 'panel']) for (const o of [{ theme: d === 'basic' ? 'dark' : 'light' }, { phone: true, nogl: true }]) {
    const p = await open('glass-icon-picker-' + d, o), b = p.locator('button[aria-haspopup]').first(); console.log(d, o.phone ? 'phone' : 'desk', await p.locator('button[aria-haspopup]').count(), await b.getAttribute('aria-label'))
    for (const q of ['sea', 'zzz', 'lo']) { o.phone ? await b.tap() : await b.click(); await p.waitForTimeout(900); const s = p.getByRole('dialog').locator('input').first(); await s.fill(q); await p.waitForTimeout(500); if (q === 'sea') await p.screenshot({ path: `${D}/q-${d}${o.phone ? 1 : 0}.png` }); await p.keyboard.press('Enter'); await p.waitForTimeout(500); if (await p.getByRole('dialog').count()) await p.keyboard.press('Escape'); await p.waitForTimeout(600); console.log(q, await b.getAttribute('aria-label'), await b.innerText(), '|', await foc(p), '| open', await p.getByRole('dialog').count()) } await p.context().close()
  }
  if (W === 'hold') {
    const st = (p) => p.locator('button[data-state]').evaluateAll((a) => a.map((b) => b.dataset.state + ':' + b.innerText.replace(/\s+/g, ' ')).join(' | '))
    let p = await open('glass-hold-button-basic', { theme: 'dark' }), h = p.locator('button[data-state]'), r = await h.boundingBox(); await p.mouse.move(r.x + 50, r.y + 20)
    for (let k = 0; k < 2; k++) { await p.mouse.down(); await p.waitForTimeout(400); await p.mouse.up(); await p.waitForTimeout(500); console.log('short', await st(p)); await p.mouse.down(); await p.waitForTimeout(700); if (!k) await p.screenshot({ path: D + '/q-h.png' }); await p.waitForTimeout(1300); await p.mouse.up(); for (let i = 0; i < 6; i++) { console.log(await st(p)); await p.waitForTimeout(700) } } await p.context().close()
    for (const d of ['panel', 'tones']) { p = await open('glass-hold-button-' + d, { phone: true, nogl: true }); const c = await p.context().newCDPSession(p); h = p.locator('button[data-state]')
      for (let i = 0; i < await h.count(); i++) { const r = await h.nth(i).boundingBox(), t = [{ x: r.x + r.width / 2, y: r.y + r.height / 2 }]; await c.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: t }); await p.waitForTimeout(2300); await c.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); await p.waitForTimeout(1000); console.log(d, i, await st(p)) } await p.screenshot({ path: `${D}/q-h${d}.png` }); await p.waitForTimeout(1500)
      for (const key of ['Space', 'Enter']) { await h.nth(1).focus(); await p.keyboard.down(key); await p.waitForTimeout(1900); await p.keyboard.up(key); await p.waitForTimeout(500); console.log(d, key, await st(p)); await p.waitForTimeout(2500) } await p.context().close() }
  }
}

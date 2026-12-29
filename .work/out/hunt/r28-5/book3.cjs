module.exports = async ({ open, ok, settle }) => {
  const shot = (p, n, full) => p.screenshot({ path: `${__dirname}/${n}.png`, fullPage: !!full })
  const F = (p) => p.evaluate(() => { const e = document.activeElement; return (e.getAttribute('aria-label') || e.innerText || e.tagName).slice(0, 60).replace(/\n/g, '|') })
  const p = await open('book3/Book', { nogl: true, width: 390, height: 844, touch: true, theme: 'dark', wait: 1500 })
  await p.getByRole('button', { name: 'Accept all' }).tap(); await settle(p, 300)
  // clear the pier, then send
  await p.getByRole('button', { name: 'Clear' }).tap(); await settle(p, 300); await p.getByRole('button', { name: 'Book the boat' }).tap(); await settle(p, 700); console.log('no pier', await F(p), await p.evaluate(() => scrollY)); await shot(p, 'u1', true)
  const f = p.getByRole('button', { name: /^From/ }); await f.tap(); await settle(p, 700); await p.getByRole('option', { name: 'Georgia' }).tap(); await settle(p, 700); await p.getByRole('option', { name: 'Poti' }).tap(); await settle(p, 700); await p.getByRole('option', { name: 'Lighthouse' }).tap(); await settle(p, 1200)
  await p.getByRole('textbox').first().tap(); await p.keyboard.type('Ana')
  // turn the hours by finger drag
  const w = await p.locator('[data-wheels] [role=listbox]').first().boundingBox(); const c = await p.context().newCDPSession(p); const T = (type, y) => c.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x: w.x + 30, y }] }); const y0 = await p.evaluate(() => scrollY); await T('touchStart', w.y + 120); for (let i = 1; i <= 8; i++) { await T('touchMove', w.y + 120 - i * 10); await settle(p, 30) } await settle(p, 100); await T('touchEnd'); await settle(p, 1500); console.log('h1', await p.locator('h1').innerText(), 'scrolled', (await p.evaluate(() => scrollY)) - y0)
  await p.locator('[data-slot-time]:not(:disabled)').first().tap(); await settle(p, 300)
  // half way: back to the hotspot, take three hours
  await p.getByRole('button', { name: 'Sail', exact: true }).tap(); await settle(p, 700); await shot(p, 'u2'); await p.getByRole('button', { name: 'Take three hours' }).tap(); await settle(p, 1500); await p.keyboard.press('Escape'); await settle(p, 500); console.log('h1', await p.locator('h1').innerText(), 'slot sent', await p.evaluate(() => document.querySelector('input[name=slot]').value))
  if (!(await p.evaluate(() => document.querySelector('input[name=slot]').value))) await p.locator('[data-slot-time]:not(:disabled)').first().tap()
  await p.getByRole('button', { name: 'Book the boat' }).tap(); await settle(p, 700); await shot(p, 'u3'); await p.getByRole('button', { name: /email/ }).tap(); await settle(p, 1500); await p.getByRole('button', { name: 'Book the boat' }).tap(); await settle(p, 1600); await shot(p, 'u4'); await p.getByRole('button', { name: 'Done' }).tap(); await settle(p, 600)
  const press = async (ms) => { const b = await p.getByRole('button', { name: 'Hold to cancel' }).boundingBox(); await c.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: b.x + 20, y: b.y + 14 }] }); await settle(p, ms); await c.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }) }
  await p.evaluate(() => { window.fail = true; document.querySelector('#trips').scrollIntoView({ block: 'center', behavior: 'instant' }) }); await settle(p, 300); await press(1400); await settle(p, 800); console.log(await p.locator('[data-trip]').innerText()); await shot(p, 'u5'); await press(300); await settle(p, 500); console.log('short:', await p.locator('[data-trip]').count()); await p.evaluate(() => { window.fail = false }); await press(1400); await settle(p, 1000); console.log('gone:', await p.locator('[data-trip]').count())
  await p.done()
}

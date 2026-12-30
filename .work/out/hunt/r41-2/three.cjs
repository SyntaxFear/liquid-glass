module.exports = async (x) => {
  const { open, ok, settle } = x, S = (process.env.S ?? 'pic').split(','), N = { width: 1000, height: 900, nogl: true }
  if (S.includes('pic')) return require('./shots.cjs')(x, 'three', process.env.P.split(','), process.env.Z ? JSON.parse(process.env.Z) : undefined)
  const wide = (p) => p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), out = (p) => p.textContent('[data-out]')
  if (S.includes('draw')) {
    const p = await open('three/Report', N); await p.getByRole('button', { name: 'Send' }).click(); await settle(p, 300); console.log('asked', await out(p), await p.evaluate(() => document.activeElement.outerHTML.slice(0, 160)))
    const sheet = p.getByRole('application').or(p.locator('canvas')).first(), b = await p.evaluate(() => { const e = document.querySelector('.bg-\\[\\#e4ebf2\\]').getBoundingClientRect(); return { x: e.x, y: e.y, width: e.width, height: e.height } })
    const line = async (y, dx = 0) => { await p.mouse.move(b.x + 40 + dx, b.y + y); await p.mouse.down(); await p.mouse.move(b.x + 200 + dx, b.y + y + 20, { steps: 6 }); await p.mouse.up() }
    for (let i = 0; i < 50; i++) await line(10 + (i * 4) % 200, (i * 9) % 260); await settle(p, 300); console.log('50', (await out(p)).slice(0, 40), await p.textContent('[data-png]'))
    await p.getByRole('button', { name: 'Undo' }).first().click(); console.log('undo', await out(p)); await p.keyboard.press('Control+z'); await p.getByRole('button', { name: 'Redo' }).first().click(); console.log('redo', await out(p))
    await p.getByRole('button', { name: 'Clear' }).first().click(); console.log('clear', await out(p)); await p.getByRole('button', { name: 'Undo' }).first().click(); console.log('undo', await out(p))
    await p.setViewportSize({ width: 390, height: 844 }); await settle(p, 500); ok('fits', await wide(p)); await p.setViewportSize({ width: 1000, height: 900 }); await settle(p, 400); console.log('after sizes', await out(p))
    await p.getByRole('button', { name: 'Send' }).click(); await settle(p, 300); console.log('sent', await out(p)); await p.getByRole('button', { name: 'Reset' }).click(); await settle(p, 200); console.log('reset', await out(p)); console.log((await p.locator('form').ariaSnapshot()).slice(0, 1700)); await p.done()
  }
  if (S.includes('board')) {
    const p = await open('three/Scores', N), L = p.getByRole('region', { name: 'Ranking' }); console.log((await L.ariaSnapshot()).slice(0, 1500))
    for (let i = 0; i < 9; i++) { await p.getByRole('button', { name: 'Give Emre' }).click(); await settle(p, 150) } await settle(p, 1500); console.log((await L.innerText()).replace(/\n+/g, ' | ')); await L.getByRole('button', { name: /Emre/ }).click(); ok('opens', (await out(p)) === 'Emre Demir', await out(p))
    for (let i = 0; i < 20; i++) await p.getByRole('radio', { name: i % 2 ? 'Week' : 'All time' }).or(p.getByRole('tab', { name: i % 2 ? 'Week' : 'All time' })).first().click(); await settle(p, 1600); console.log((await L.innerText()).replace(/\n+/g, ' | ')); await p.setViewportSize({ width: 390, height: 844 }); await settle(p, 400); ok('fits', await wide(p)); await p.done()
  }
  if (S.includes('order')) {
    const p = await open('three/Order', N); await p.getByRole('button', { name: 'Pay' }).click(); await settle(p, 500); console.log('focus', await p.evaluate(() => document.activeElement.tagName + document.activeElement.textContent)); console.log(await p.locator('main main').ariaSnapshot())
    for (const k of ['done', 'error', 'warning', 'done', 'pending', 'done']) { await p.getByRole('button', { name: k, exact: true }).click(); await settle(p, 700); console.log(k, await p.getByRole('heading').innerText(), await p.locator('[aria-live],[role=alert],[role=status]').allInnerTexts()) }
    await p.getByRole('link', { name: 'To my orders' }).click(); ok('goes', p.url().endsWith('#orders')); await p.getByRole('button', { name: 'Back' }).click(); await settle(p, 200); await p.done()
  }
  if (S.includes('cloud')) {
    const p = await open('three/Cloud', N), s = p.getByRole('slider', { name: /guests/ }).or(p.getByRole('listbox', { name: /guests/ })).first(); await s.focus(); for (const k of ['ArrowRight', 'ArrowRight', 'End', 'Home', 'Escape']) { await p.keyboard.press(k); await settle(p, 120); console.log(k, await out(p), await s.getAttribute('aria-valuetext')) }
    const b = await s.boundingBox(); for (let i = 0; i < 50; i++) await p.mouse.move(b.x + 60 + (i * 53) % (b.width - 120), b.y + 40 + (i * 31) % (b.height - 80)); await settle(p, 200); console.log('mouse', await out(p)); await p.mouse.move(3, 3); await settle(p, 300); console.log('left', await out(p))
    for (let i = 0; i < 11; i++) { await p.getByRole('radio', { name: i % 2 ? 'All' : 'Three' }).or(p.getByRole('tab', { name: i % 2 ? 'All' : 'Three' })).first().click(); await settle(p, 120) } await settle(p, 700); console.log((await p.locator('main main > :nth-child(2)').innerText()).slice(0, 200)); await p.setViewportSize({ width: 390, height: 844 }); await settle(p, 500); ok('fits', await wide(p)); await p.done()
  }
}

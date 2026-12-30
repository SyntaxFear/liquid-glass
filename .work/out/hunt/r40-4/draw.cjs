module.exports = async ({ open, ok, settle }) => {
  const p = await open('draw/Ends', { width: 390, height: 900, nogl: true })
  const box = async (id) => p.locator(`#${id} [role=application], [data-glass-drawing][id="${id}"] [role=application]`).first().boundingBox()
  const n = () => p.textContent('#out'), line = async (b, x0, y0, x1, y1) => { await p.mouse.move(b.x + x0, b.y + y0); await p.mouse.down(); await p.mouse.move(b.x + x1, b.y + y1, { steps: 5 }); await p.mouse.up(); await settle(p, 60) }
  const btn = (name, k = 0) => p.getByRole('button', { name }).nth(k)
  let b = await p.locator('[role=application]').first().boundingBox()
  await line(b, 20, 20, 100, 60); ok('one', await n() === '1', await n())
  await line(b, 1, 100, -40, 60); ok('off the edge', await n() === '2', await n())
  await line(b, b.width - 40, b.height - 2, b.width + 60, b.height + 60); ok('off the last corner', await n() === '3', await n())
  await p.mouse.click(b.x + 50, b.y + 150); ok('a dot', await n() === '4', await n())
  for (let i = 0; i < 6; i++) { await p.keyboard.press('Control+z'); await settle(p, 50) } ; ok('all undone', await n() === 'null', await n())
  for (let i = 0; i < 6; i++) { await p.keyboard.press('Control+Shift+z'); await settle(p, 50) } ; ok('all redone', await n() === '4', await n())
  await p.getByRole('button', { name: 'Eraser' }).first().click().catch(async () => console.log('names', await p.locator('button').evaluateAll((b) => b.map((x) => x.getAttribute('aria-label') ?? x.textContent))))
  await line(b, 0, 20, b.width, 60); await line(b, b.width, b.height, 0, 150); console.log('rubbed', await n())
  await line(b, 40, 2, b.width, b.height); for (let y = 0; y < b.height; y += 14) await line(b, 30, y, b.width, y), await line(b, 40, y, 0, y); ok('rubbed to nothing', await n() === 'null', await n())
  await p.keyboard.press('Control+z'); await settle(p, 60); ok('last one back', await n() !== 'null', await n())
  await p.mouse.move(b.x + 30, b.y + 30); await p.mouse.down(); await p.mouse.move(b.x + 90, b.y + 90, { steps: 3 }); await p.keyboard.press('Escape'); await p.mouse.up(); await settle(p, 60)
  await p.mouse.move(b.x + 30, b.y + 30); await p.mouse.down(); await p.mouse.move(b.x + 90, b.y + 90, { steps: 3 }); await p.evaluate(() => [...document.querySelectorAll('button')].find((x) => x.textContent === 'toggle').click()); await p.mouse.up(); await settle(p, 200); await p.click('text=toggle'); await settle(p, 300)
  const s = p.locator('[role=application]').first(); await p.getByRole('button', { name: 'Pen' }).first().click(); await s.focus(); const a = await n(); await p.keyboard.press('Space'); for (let i = 0; i < 12; i++) await p.keyboard.press('Shift+ArrowRight'); for (let i = 0; i < 12; i++) await p.keyboard.press('Shift+ArrowDown'); await p.keyboard.press('Space'); await settle(p, 80); console.log('keys', a, await n())
  await p.done()
  const g = await open('draw/Ends', { width: 390, height: 900, theme: 'dark', touch: true }); const c = await g.context().newCDPSession(g); const at = async (k) => { const q = await g.locator('[role=application]').nth(k).boundingBox(); const t = (type, x, y) => c.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x: q.x + x, y: q.y + y }] }); await t('touchStart', 20, 30); for (let i = 1; i < 12; i++) await t('touchMove', 20 + i * 24, 30 + i * 12); await t('touchEnd') }
  await at(0); await at(1); await at(1); await settle(g, 400); ok('touch', await g.textContent('#out') === '1'); await g.screenshot({ path: __dirname + '/draw.png' }); await g.done()
}

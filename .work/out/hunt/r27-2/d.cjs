const D = __dirname
module.exports = async ({ open, ok, settle }) => {
  const now = (p) => p.textContent('[data-now]')
  let p = await open('d/Plan', { nogl: true }); await settle(p, 1200)
  const bar = (p, i) => p.evaluate((i) => { const b = document.querySelectorAll('[data-mark=bar],[data-mark=day]')[i].getBoundingClientRect(); return { x: b.x, y: b.y, w: b.width, h: b.height } }, i)
  const drag = async (p, i, dx, end) => { const b = await bar(p, i), x = end ? b.x + b.w - 3 : b.x + b.w / 2, y = b.y + b.h / 2; await p.mouse.move(x, y); await settle(p, 100); await p.mouse.down(); await p.mouse.move(x + dx / 2, y, { steps: 4 }); await p.mouse.move(x + dx, y, { steps: 4 }); await settle(p, 60); await p.mouse.up(); await settle(p, 900) }
  await p.screenshot({ path: D + '/g1.png' })
  await drag(p, 1, 60); console.log('moved', await now(p)); await p.screenshot({ path: D + '/g2.png' })
  await p.click('[data-undo]'); await settle(p, 900); console.log('undo', await now(p))
  await drag(p, 2, 40, true); console.log('longer', await now(p))
  await drag(p, 1, -100); console.log('back', await now(p))
  await p.click('[data-add]'); await settle(p, 700); await drag(p, 3, 30); console.log('new', await now(p))
  await p.click('[data-del]'); await settle(p, 700); await p.click('[data-done]'); await settle(p, 500); await p.screenshot({ path: D + '/g3.png' })
  // keyboard
  await p.getByLabel('House').first().focus(); await p.keyboard.press('ArrowDown'); await p.keyboard.press('ArrowDown'); await p.keyboard.press('Space'); await p.keyboard.press('ArrowRight'); await p.keyboard.press('ArrowRight'); await p.keyboard.press('Shift+ArrowRight'); await p.keyboard.press('Space'); await settle(p, 600); console.log('keys', await now(p)); console.log('log', await p.textContent('[data-log]')); await p.done()
  p = await open('d/Own', { nogl: true }); await settle(p, 1000); await p.screenshot({ path: D + '/g4.png' }); await drag(p, 0, 150); await settle(p, 500); await p.screenshot({ path: D + '/g5.png' }); await p.done()
  p = await open('d/Plan', { nogl: true, touch: true, width: 390, height: 700, theme: 'dark' }); await settle(p, 1000); const b = await bar(p, 1); await p.touchscreen.tap(b.x + b.w / 2, b.y + 9); await settle(p, 900); await p.screenshot({ path: D + '/g6.png' }); await p.done()
  p = await open('d/Org', { nogl: true }); await settle(p, 1200); await p.getByText('Ines Duarte').click(); await settle(p, 600); await p.screenshot({ path: D + '/o1.png' })
  await p.click('[data-hire]'); await settle(p, 900); await p.screenshot({ path: D + '/o2.png' }); await p.click('[data-hire]'); await settle(p, 900)
  await p.evaluate(() => document.querySelector('[data-card=mateo] [data-slot=tree-item-indicator], [data-card=mateo] > :last-child').click()); await settle(p, 900); await p.screenshot({ path: D + '/o3.png' })
  await p.click('[data-fire]'); await settle(p, 900); await p.screenshot({ path: D + '/o4.png' }); console.log(await p.textContent('[data-v]')); await p.done()
  p = await open('d/Org', { nogl: true, touch: true, width: 390, height: 1000, theme: 'dark' }); await settle(p, 1000); await p.click('[data-pick]'); await settle(p, 700); await p.screenshot({ path: D + '/o5.png' }); await p.done()
}

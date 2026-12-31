module.exports = async (x) => { const { open, ok, settle } = x, { act, heard } = require('./lib.cjs')(x)
  const p = await open('c/Floor', { nogl: true, width: 900, height: 800 }), card = p.locator('[data-glass-hotspot-card]'), img = p.locator('img[alt=Plan]')
  for (let i = 0; i < 2; i++) { await p.locator('[data-row=sink]').click(); await settle(p, 600); ok('row 1', await card.count() === 1); await p.locator('[data-row=lamp]').click(); await settle(p, 700); ok('row 2 while the first is open', await card.count() === 1 && /Lamp/.test(await card.innerText()), await heard(p) + await act(p)); await p.keyboard.press('Escape'); await settle(p, 500); await heard(p) }
  const b = await img.boundingBox(); let s = .3
  for (const [gap, hold] of [[600, 0], [600, 0], [600, 90], [1500, 90], [1500, 0]]) { s += .08; await p.mouse.move(b.x + b.width * s, b.y + b.height * .75); await p.mouse.down(); await settle(p, hold); await p.mouse.up(); await settle(p, gap); console.log(gap, hold, 'cards', await card.count(), await heard(p), await act(p)) }
  await p.done() }

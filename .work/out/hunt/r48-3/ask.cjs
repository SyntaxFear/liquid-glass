module.exports = async (x) => { const { open, ok, settle } = x, { heard } = require('./lib.cjs')(x)
  const p = await open('c/Ask', { nogl: true, width: 1000, height: 800 }); const l = (n) => p.locator(`[data-b=${n}]`)
  const at = async (n) => { const b = await l(n).boundingBox(); return [b.x + b.width / 2, b.y + b.height / 2] }
  for (const ms of [60, 200, 400, 700]) { await p.mouse.click(...await at('ask')); await settle(p, ms); await p.mouse.click(...await at('ask')); await settle(p, 100); console.log('ask again after', ms, await heard(p)); await settle(p, 2600) }
  for (const n of ['sheet', 'dialog', 'plain']) for (const ms of [60, 200, 400, 600]) { await p.mouse.click(...await at(n)); await settle(p, 800); await p.keyboard.press('Escape'); await settle(p, ms); await heard(p); await p.mouse.click(...await at(n)); await settle(p, 700); console.log(n, 'again after', ms, await heard(p), await p.locator('[role=dialog]').count()); await p.keyboard.press('Escape'); await settle(p, 1000) }
  await p.done() }

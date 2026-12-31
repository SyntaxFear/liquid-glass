const { kit } = require('./lib.cjs')
module.exports = async (x) => { const { ok } = x
 for (const how of ['Page', 'Sheet', 'Dialog', 'Popover']) { const p = await kit(x, 'glass-month-picker-range', how); const T = p.inn.locator('button[aria-haspopup]'); const P = p.locator('[role=dialog]:not(:has([data-inside])):has([role=gridcell])')
  const vals = () => T.allInnerTexts()
  for (const ms of [60, 600]) { const [X, Y] = await p.mid(T.first()); await p.hold(X, Y, ms, 700); const n = await P.count(); ok(`${how} ${ms}: opens`, n === 1, n); if (!n) continue
   const b = await P.boundingBox(); ok(`${how}: in the window`, b.x >= 0 && b.y >= 0 && b.x + b.width <= 390 && b.y + b.height <= 760, b); if (ms === 60) await p.pic('month-' + how)
   const yr = P.locator('button[aria-expanded]'); await yr.tap(); await p.w(400); const y = P.getByRole('gridcell', { name: '2025' }); await p.hold(...(await p.mid(y)).slice(0, 2), 400, 500); const prev = P.getByRole('button', { name: 'Previous' }); const [a, c] = await p.mid(prev); for (let i = 0; i < 3; i++) await p.hold(a, c, 50, 60); await p.w(400)
   const nx = P.getByRole('button', { name: 'Next' }); await nx.tap(); await p.w(400)
   const cell = P.locator('[role=gridcell]:not([aria-disabled=true]):not(:disabled)').nth(ms === 60 ? 4 : 6); const [d, e] = await p.mid(cell); await p.hold(d, e, ms, 700); ok(`${how} ${ms}: chosen, shut`, (await P.count()) === 0, [await P.count(), await vals()]); ok(`${how}: the layer stays`, !(await p.shut())) }
  const [X, Y] = await p.mid(T.nth(1)); await p.hold(X, Y, 60, 700); if (await P.count()) { const s0 = await p.scrollers(), b = await P.boundingBox(); await p.drag(b.x + 100, b.y + 150, 0, -100); await p.drag(b.x + 200, b.y + 150, -100, 0); console.log(how, 'after drags in the pane', await P.count(), await vals(), s0, '->', await p.scrollers(), await p.shut())
   await p.setViewportSize({ width: 760, height: 390 }); await p.w(700); const q = await P.count() ? await P.boundingBox() : null; await p.pic('monthL-' + how); ok(how + ': turned, in the window', q && q.y >= 0 && q.y + q.height <= 390, q); await p.setViewportSize({ width: 390, height: 760 }); await p.w(500); console.log(how, 'back', await P.count(), await p.shut()) 
   if (await P.count()) { await p.touchscreen.tap(200, 8); await p.w(600); ok(how + ': a tap beside shuts the pane alone', (await P.count()) === 0 && !(await p.shut())) } }
  await p.done() } }

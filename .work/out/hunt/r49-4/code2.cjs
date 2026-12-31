const { kit } = require('./lib.cjs')
module.exports = async (x) => { const { ok } = x
 for (const how of ['Dialog', 'Sheet', 'Page']) { const p = await kit(x, how === 'Dialog' ? 'glass-code-editor-form' : 'glass-code-editor-json', how); const t = p.inn.locator('textarea').first(), b = await t.boundingBox(); await p.hold(b.x + 120, b.y + 30, 60)
  await p.setViewportSize({ width: 390, height: 400 }); await p.w(400); for (let i = 0; i < 9; i++) { await p.keyboard.press('Enter'); await p.keyboard.type('x' + i) } await p.w(300)
  const c = await p.evaluate(() => { const n = document.querySelector('[data-now]')?.getBoundingClientRect(); return n && [Math.round(n.top), Math.round(n.bottom), innerHeight] }); ok(how + ': caret line in sight', c && c[0] > 0 && c[1] <= 400, c)
  const pr = p.inn.locator('ul button').first(); if (await pr.count()) { await pr.scrollIntoViewIfNeeded(); await pr.tap(); await p.w(500); const c = await p.evaluate(() => { const n = document.querySelector('[data-now]')?.getBoundingClientRect(); return n && [Math.round(n.top), Math.round(n.bottom)] }); ok(how + ': the row of a problem goes to its line', c && c[0] >= 0 && c[1] <= 400, c) }
  await p.setViewportSize({ width: 760, height: 390 }); await p.w(400); await p.setViewportSize({ width: 390, height: 760 }); await p.w(400)
  const cp = p.inn.getByRole('button', { name: /copy/i }).first(); await cp.scrollIntoViewIfNeeded(); const [X, Y] = await p.mid(cp); await p.hold(X, Y, 500); await p.hold(X, Y, 60); await p.hold(X, Y, 60); ok(how + ' stays', !(await p.shut())); await p.done() } }

const { drags, press, kit } = require('./lib.cjs')
module.exports = async (x) => { const { ok } = x
 for (const how of ['Page', 'Sheet']) await drags(x, 'glass-code-editor-basic', how, { at: [[0.5, 0.5]], pic: 'code-' + how })
 for (const how of ['Page', 'Sheet', 'Dialog']) { const p = await kit(x, 'glass-code-editor-form', how); const t = p.inn.locator('textarea'), [X, Y, b] = await p.mid(t); await p.hold(X, b.y + 30, 60); 
  await p.setViewportSize({ width: 390, height: 400 }); await p.w(500); for (let i = 0; i < 9; i++) { await p.keyboard.press('Enter'); await p.keyboard.type('x = ' + i) } await p.w(400)
  const c = await p.evaluate(() => { const n = document.querySelector('[data-now]')?.getBoundingClientRect(); return n && [Math.round(n.top), Math.round(n.bottom), innerHeight] }); ok(how + ': caret line in sight, keyboard up', c && c[0] > 0 && c[1] <= 400, c); await p.pic('codek-' + how)
  const run = p.inn.getByRole('button', { name: 'Run' }); await run.scrollIntoViewIfNeeded(); await run.tap(); await p.w(400); ok(how + ': runs', /Sent: \d+/.test(await p.inn.innerText()), await p.inn.getByRole('status').first().innerText()); await p.setViewportSize({ width: 390, height: 760 }); await p.w(500); ok(how + ' still', !(await p.shut()), 0); await p.done() } }

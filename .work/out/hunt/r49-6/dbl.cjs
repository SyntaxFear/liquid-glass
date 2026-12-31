const L = require('./lib.cjs')
module.exports = async ({ open, ok, settle }) => { const p = await open('g/All', { nogl: true, touch: true, width: 390, height: 760 }), f = await L.finger(p), wait = (ms) => settle(p, ms); const I = p.locator('[data-inside]')
 await p.evaluate(() => { show('glass-tree-table-basic', 'App'); window.E = []; for (const t of ['pointerdown', 'pointerup', 'pointercancel', 'mousedown', 'click', 'dblclick']) addEventListener(t, (e) => E.push(t + (t === 'click' ? e.detail : '') + '>' + (e.target.closest?.('tr')?.innerText || e.target.tagName).slice(0, 6).replace(/\s/g, '/') + '@' + Math.round(performance.now())), true) }); await wait(1500)
 const T = I.locator('[data-glass-tree-name]').first(), m = await f.mid(T), row = I.locator('tbody tr').first()
 for (const gap of [90, 90, 150, 250, 400, 700]) { await p.evaluate(() => { E.length = 0 }); const a = await row.getAttribute('aria-expanded'); await f.tap(m[0], m[1]); await wait(gap); await f.tap(m[0], m[1]); await wait(700); console.log(gap, a, await row.getAttribute('aria-expanded'), JSON.stringify(await p.evaluate(() => E))) }
 await p.done() }

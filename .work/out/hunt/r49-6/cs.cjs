const L = require('./lib.cjs')
module.exports = async ({ open, ok, settle }) => { for (const how of ['App', 'Sheet']) for (const id of ['glass-country-picker-several', 'glass-country-picker-basic']) { const p = await open('g/All', { nogl: true, touch: true, width: 390, height: 760 }), f = await L.finger(p); await p.evaluate(([i, h]) => { show('', h); show(i, h) }, [id, how]); await settle(p, 1500); const c = p.locator('[data-inside] [role=combobox]').first()
 const st = () => c.evaluate((e) => e.tagName + ' ' + e.getAttribute('aria-expanded') + ' focus ' + (e === document.activeElement))
 for (const ms of [60, 300, 60, 700]) { const m = await f.mid(c); await f.tap(m[0], m[1], ms); await settle(p, 700); console.log(how, id, ms, await st()); await p.keyboard.press('Escape'); await settle(p, 400); if (await L.shut(p)) { console.log('shut', await L.shut(p)); break } await p.evaluate(() => document.activeElement.blur()); await settle(p, 300) }
 await p.done() } }

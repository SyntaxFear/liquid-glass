// the pay button's word in real glass, second by second after the press
module.exports = async ({ open, settle }) => { const p = await open('claim/App', { width: 1280, height: 900, theme: process.env.THEME ?? 'dark', wait: 2000 }); const B = (n) => p.getByRole('button', { name: n }).first()
 await B(/email/).click(); await settle(p, 2500); await B('Front door').click(); await settle(p, 900); await B('It is broken').click(); await settle(p, 900)
 await p.getByRole('button', { name: 'Parts' }).or(p.getByRole('tab', { name: 'Parts' })).or(p.getByRole('link', { name: 'Parts' })).first().click(); await settle(p, 1500)
 await B('Check out').click(); await p.waitForTimeout(6000)
 const b = B('Check out'), box = await b.boundingBox(); const t0 = Date.now(); const h = await b.elementHandle(); await b.click()
 for (let i = 0; i < 9; i++) { await p.waitForTimeout(i < 4 ? 250 : 700); const T = Date.now() - t0; const s = await h.evaluate((e) => [e.isConnected, e.innerText.replace(/\s+/g, ' '), [...e.querySelectorAll('span')].map((s) => getComputedStyle(s)).map((c) => c.opacity + (c.filter === 'none' ? '' : c.filter)).join(' ').slice(0, 160)]).catch(() => 0); await p.screenshot({ path: `${__dirname}/sw-${i}.png`, clip: { x: box.x - 10, y: box.y - 40, width: box.width + 20, height: box.height + 50 } }); console.log(i, T, Date.now() - t0, JSON.stringify(s)) }
 await p.done() }

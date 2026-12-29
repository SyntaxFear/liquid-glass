// The droplets on their way back into the button: do they melt with it? Frame by frame on a clock of its own
module.exports = async ({ open }) => { const T = process.env.T, th = process.env.TH ?? 'light'
  for (const d of (process.env.D ?? 'glass-floating-action-button-basic,glass-radial-menu-basic').split(',')) { const p = await open(d, { width: 900, height: 620, theme: th }), b = p.locator('[data-stage] button[aria-haspopup], [data-stage] button[aria-expanded]').first()
    await p.waitForTimeout(1500); await b.click(); await p.mouse.move(2, 2); await p.waitForTimeout(6000)
    await p.clock.install(); await p.clock.pauseAt(Date.now() + 5000); await p.clock.runFor(400)
    await b.evaluate((e) => e.click()); const r = await b.boundingBox(), clip = { x: Math.max(0, r.x - 150), y: Math.max(0, r.y - 230), width: 350, height: 400 }
    for (let i = 1; i <= 6; i++) { await p.clock.runFor(16); await p.waitForTimeout(150); await p.screenshot({ path: `${__dirname}/pic/bud-${T}-${d}-${th}-${i}.png`, clip, timeout: 60000 }); console.log(i, await p.evaluate(() => [...document.querySelectorAll('[role=menu]')].map((m) => (m.inert ? 'inert ' : 'open ') + [...m.querySelectorAll('[data-glass-host]')].slice(0, 2).map((x) => { const q = x.getBoundingClientRect(); return Math.round(q.x) + ',' + Math.round(q.y) + ' ' + Math.round(q.width) }).join(' | ')).join())) }
    await p.context().close() } }

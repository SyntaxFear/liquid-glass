process.env.BARS = '1'
const { go } = require('./lab.cjs'); const [t, ids] = process.argv.slice(2)
go(t, async ({ fresh }) => { const p = await fresh('none', { height: 600 }); let base
  for (const id of ids.split(',')) { try { await p.evaluate(async (id) => { document.getElementById('root').innerHTML = ''; await mount([id]) }, id); await p.waitForTimeout(1500)
    const c = () => p.evaluate(() => __counts()); const a = await c(); const el = p.locator('[data-stage] input:visible, [data-stage] button:visible').first(); await el.click({ button: id.includes('context') ? 'right' : 'left', force: true, timeout: 3000 }); await p.mouse.move(5, 5); await p.waitForTimeout(3000); const b = await c(); await p.waitForTimeout(1000); const d = await c()
    const f = (x, y) => ['raf', 'gl', 'drawDom', 'drawAround', 'timers', 'moCb', 'roCb'].map((k) => `${k} ${y[k] - x[k]}`).join(' ')
    const arr = await p.evaluate(() => document.querySelectorAll('[data-glass-arriving]').length)
    await p.evaluate(() => unmount()); await p.waitForTimeout(900); const e = await c(); base ??= e
    console.log(id.padEnd(30), 'opening:', f(a, b), '| open at rest:', f(b, d), arr ? 'ARRIVING' : '', '| left:', ['RO', 'MO', 'IO', 'L', 'T', 'dom'].map((k) => `${k} ${e[k]}`).join(' '), await p.evaluate(() => document.documentElement.getAttributeNames().filter((n) => !/lang|theme|dir/.test(n)).map((n) => n + '=' + document.documentElement.getAttribute(n)).join() + document.body.getAttribute('style'))) } catch (e) { console.log(id, 'ERR', e.message.slice(0, 150)); await p.evaluate(() => unmount()).catch(() => {}) } }
  if (process.env.WHERE) console.log((await p.evaluate(() => __where())).join('\n')) })

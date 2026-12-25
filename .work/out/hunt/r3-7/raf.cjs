process.env.BARS = '1'
const { go } = require('./lab.cjs'); const [t, ids] = process.argv.slice(2)
go(t, async ({ fresh }) => { for (const id of ids.split(',')) { const p = await fresh('none', { height: 600 }); await p.evaluate((id) => mount([id]), id); await p.waitForTimeout(3000); await p.locator('[data-stage] input:visible, [data-stage] button:visible').first().click({ force: true }); await p.mouse.move(5, 5); await p.waitForTimeout(3000)
 const out = []; for (let i = 0; i < 6; i++) out.push(await p.evaluate(async () => { const a = __counts(); await new Promise((r) => setTimeout(r, 2000)); const b = __counts(); return ['raf', 'gl', 'drawDom'].map((k) => b[k] - a[k]).join('/') + (document.querySelector('[data-glass-arriving]') ? 'A' : '') }))
 const who = await p.evaluate(async () => { const m = {}; const r = window.requestAnimationFrame; window.requestAnimationFrame = (f) => { const s = new Error().stack.split('\n').slice(2, 4).map((x) => x.trim().replace(/\(.*/, '')).join('<'); m[s] = (m[s] ?? 0) + 1; return r(f) }; await new Promise((r) => setTimeout(r, 1500)); return m })
 console.log(id, out.join('  '), JSON.stringify(who)); await p.context().close() } })

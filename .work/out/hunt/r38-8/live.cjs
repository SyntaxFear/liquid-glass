// What it is after a change of the page around it, beside the same state freshly loaded (real glass).
const fs = require('fs')
module.exports = async ({ open, ok, settle }) => {
  const names = process.env.S.split(' '), gl = process.env.GL !== '0'
  for (const s of names) {
    const p = await open('live/Any', { nogl: !gl, width: 900, height: 560, wait: 300, quiet: true })
    const rest = gl ? 2200 : 700
    const shot = async (name) => { await p.mouse.move(2, 550); await settle(p, rest); const b = await p.screenshot(); return b }
    const anew = async () => { await p.evaluate(() => window.show(null)); await settle(p, 150); await p.evaluate((s) => window.show(s), s) }
    const apart = (a, b) => p.evaluate(async ([a, b]) => { const of = async (x) => { const i = new Image(); i.src = 'data:image/png;base64,' + x; await i.decode(); const c = document.createElement('canvas'); c.width = i.width; c.height = i.height; const g = c.getContext('2d'); g.drawImage(i, 0, 0); return g.getImageData(0, 0, c.width, c.height).data }; const [x, y] = [await of(a), await of(b)]; let n = 0; if (x.length !== y.length) return -1; for (let i = 0; i < x.length; i += 4) if (Math.abs(x[i] - y[i]) + Math.abs(x[i + 1] - y[i + 1]) + Math.abs(x[i + 2] - y[i + 2]) > 45) n++; return n }, [a.toString('base64'), b.toString('base64')])
    try {
      await anew(); await shot(); await anew(); const base = await shot(); const noise = (await anew(), await apart(base, await shot())); const res = [], T = 60 + noise * 1.5
      const step = async (what, go, back) => { await go(); const live = await shot(); await anew(); const fresh = await shot(); const n = await apart(live, fresh); await back(); const again = await shot(); const m = await apart(base, again); if (n > T || m > T) { res.push(`${what}: ${n}/${m}`); for (const [k, b] of [['live', live], ['fresh', fresh], ['base', base], ['back', again]]) fs.writeFileSync(`${__dirname}/pic-${s}-${what}-${k}.png`, b) } }
      const dir = (d) => p.evaluate((d) => { document.documentElement.dir = d }, d), theme = (d) => p.evaluate((d) => { document.documentElement.dataset.theme = d }, d)
      await step('rtl', () => dir('rtl'), () => dir('ltr')); await step('dark', () => theme('dark'), () => theme('light')); await step('narrow', () => p.setViewportSize({ width: 420, height: 560 }), () => p.setViewportSize({ width: 900, height: 560 }))
      await step('hidden', async () => { await p.evaluate(() => { stage.style.display = 'none' }); await settle(p, 400); await p.evaluate(() => { stage.style.display = '' }) }, async () => {})
      ok(s, !res.length, `noise ${noise} ` + res.join('  '))
    } catch (e) { ok(s + ' ran', false, e.message.slice(0, 200)) }
    await p.done()
  }
}

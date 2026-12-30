const fs = require('fs')
module.exports = async ({ open, ok, settle }) => {
  for (const k of (process.env.S ?? 'Bars Line Donut Gantt').split(' ')) for (const x of (process.env.X ?? '{}').split(';')) {
    const p = await open('moves/Any', { width: 760, height: 520, wait: 300, quiet: true }); let on = 2
    const put = (n) => p.evaluate((n) => window.put(n), n), dir = (d) => p.evaluate((d) => { document.documentElement.dir = d }, d)
    const shot = async () => { await p.mouse.move(1, 1); await settle(p, 2600); return p.screenshot() }
    const anew = async (n = {}) => { await put({ on: 0 }); await settle(p, 80); await put({ on: on++, ...n }) }
    const apart = (a, b) => p.evaluate(async ([a, b]) => { const of = async (x) => { const i = new Image(); i.src = 'data:image/png;base64,' + x; await i.decode(); const c = document.createElement('canvas'); c.width = i.width; c.height = i.height; const g = c.getContext('2d'); g.drawImage(i, 0, 0); return g.getImageData(0, 0, c.width, c.height).data }; const [x, y] = [await of(a), await of(b)]; let n = 0; for (let i = 0; i < x.length; i += 4) if (Math.abs(x[i] - y[i]) + Math.abs(x[i + 1] - y[i + 1]) + Math.abs(x[i + 2] - y[i + 2]) > 60) n++; return n }, [a.toString('base64'), b.toString('base64')])
    const cmp = async (what) => { const live = await shot(); await anew(); const fresh = await shot(); const n = await apart(live, fresh); ok(`${k} ${x} ${what}`, n < 60, `${n} px`); if (n >= 60) { fs.writeFileSync(`${__dirname}/pic-${k}-${what.split(' ')[0]}-live.png`, live); fs.writeFileSync(`${__dirname}/pic-${k}-${what.split(' ')[0]}-fresh.png`, fresh) } }
    await anew({ k, v: 'a', x: JSON.parse(x) }); await settle(p, 1500)
    await put({ v: 'b' }); await settle(p, 150); await put({ v: '' }); await settle(p, 200); await dir('rtl'); await settle(p, 100); await put({ v: 'b' }); await cmp('emptied-turned-filled')
    await put({ v: 'a' }); await settle(p, 120); await dir('ltr'); await settle(p, 120); await put({ v: 'c' }); await settle(p, 120); await put({ v: 'b' }); await cmp('turned-midway')
    await put({ v: '' }); await settle(p, 600); await p.setViewportSize({ width: 420, height: 520 }); await settle(p, 200); await put({ v: 'c' }); await cmp('emptied-narrower-filled')
    await p.done()
  }
}

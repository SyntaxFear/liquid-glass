// A visitor goes over from English to Arabic (and back) while it is there: it must look as on a page that began so.
const { PNG } = (() => { try { return require('pngjs') } catch { return {} } })()
module.exports = async ({ open, ok, settle }) => {
  for (const s of (process.env.S ?? 'Funnel Chart Candles Gantt Heatmap Sankey Scatter Treemap Org Flow Choice Compare').split(' ')) {
    const p = await open(`turn/${s}`, { nogl: true, reduced: true, width: 800, height: 560, wait: 500 }), shot = async () => { await p.mouse.move(1, 1); await settle(p, 600); return p.screenshot() }
    const go = (d) => p.evaluate((d) => { document.documentElement.dir = d }, d), anew = async () => { await p.evaluate(() => window.mount(false)); await settle(p, 100); await p.evaluate(() => window.mount(true)); await settle(p, 400) }
    const apart = (a, b) => p.evaluate(async ([a, b]) => { const of = async (x) => { const i = new Image(); i.src = 'data:image/png;base64,' + x; await i.decode(); const c = document.createElement('canvas'); c.width = i.width; c.height = i.height; const g = c.getContext('2d'); g.drawImage(i, 0, 0); return g.getImageData(0, 0, c.width, c.height).data }; const [x, y] = [await of(a), await of(b)]; let n = 0; for (let i = 0; i < x.length; i += 4) if (Math.abs(x[i] - y[i]) + Math.abs(x[i + 1] - y[i + 1]) + Math.abs(x[i + 2] - y[i + 2]) > 60) n++; return n }, [a.toString('base64'), b.toString('base64')])
    const first = await shot(); await go('rtl'); const live = await shot(); await anew(); const fresh = await shot(); await go('ltr'); const back = await shot()
    const n = await apart(live, fresh), m = await apart(first, back); ok(`${s}: turned round while it is there`, n < 40 && m < 40, `${n} px stand elsewhere, ${m} after the way back`); await p.done()
  }
}

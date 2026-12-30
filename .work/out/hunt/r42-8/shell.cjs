// the colour of the glass at the foot of its box, where nothing is written: tinted by what lies behind it, or as white as over nothing
module.exports = async ({ open, ok, settle }) => { for (const s of process.env.S.split(' ')) { const p = await open('shell/' + s, { width: 400, height: 500, theme: process.env.TH ?? 'light', wait: 1800, quiet: true })
  if (process.env.AGAIN) { await p.evaluate(() => dispatchEvent(new Event('resize'))); await settle(p, 1200) }
  const b = await p.locator('.g').boundingBox(), shot = await p.screenshot(process.env.PIC ? { path: `${__dirname}/pic-${s}.png` } : {})
  const c = await p.evaluate(async ([s, x, y]) => { const i = new Image(); i.src = 'data:image/png;base64,' + s; await i.decode(); const c = document.createElement('canvas'); c.width = i.width; c.height = i.height; const g = c.getContext('2d'); g.drawImage(i, 0, 0); return [...g.getImageData(x, y, 1, 1).data].slice(0, 3) }, [shot.toString('base64'), Math.round(b.x + b.width - 30), Math.round(b.y + b.height / 2)])
  ok(s, Math.max(...c) - Math.min(...c) > 25, `glass is ${c}, ready ${await p.evaluate(() => document.querySelectorAll('[data-glass-ready]').length)}`); await p.done() } }

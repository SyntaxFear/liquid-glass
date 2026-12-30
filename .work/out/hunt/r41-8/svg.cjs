module.exports = async ({ open, ok, settle }) => { const p = await open('svg/Chart', { width: 520, height: 400, theme: process.env.TH ?? 'light', wait: 1300 })
  await p.evaluate(() => window.act()); await settle(p, 600)
  const tell = () => p.evaluate(() => [...document.querySelectorAll('[data-glass-host], #card')].forEach((e) => e.dispatchEvent(new Event('glass-measure')))); await tell(); await settle(p, 1500); await tell(); await settle(p, 1500)
  const png = await p.screenshot({ path: __dirname + '/pic-svg.png', clip: { x: 160, y: 95, width: 4, height: 4 } })
  const c = await p.evaluate(async (d) => { const i = new Image(); i.src = 'data:image/png;base64,' + d; await i.decode(); const c = document.createElement('canvas').getContext('2d'); c.drawImage(i, 0, 0); return [...c.getImageData(1, 1, 1, 1).data].slice(0, 3) }, png.toString('base64'))
  ok('Chart: once told, the glass shows the new drawing', c[0] - c[1] > 40, String(c)); await p.done() }

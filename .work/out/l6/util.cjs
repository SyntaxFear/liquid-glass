exports.page = async (browser, url, d, { gl, strict = 1, ...o } = {}) => {
  const c = await browser.newContext({ viewport: { width: 900, height: 760 }, ...o })
  if (!gl) await c.addInitScript(() => { const g = HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext = function (t, ...a) { return /webgl/.test(t) ? null : g.call(this, t, ...a) } })
  const p = await c.newPage(); p.errs = []
  p.on('console', (m) => m.type() === 'error' && !/404|Failed to load/.test(m.text()) && p.errs.push(m.text().replace(/\s+/g, ' ').slice(0, 90))); p.on('pageerror', (e) => p.errs.push('PAGE ' + e.message.slice(0, 200)))
  await p.goto(`${url}index.html?strict=${strict}&d=${d}`); await p.waitForSelector('[data-stage]', { state: 'attached', timeout: 90000 }); await p.waitForTimeout(350); p.setDefaultTimeout(3000)
  p.log = () => p.evaluate(() => { const l = window.log ?? []; window.log = []; return l.join(' ') })
  return p
}

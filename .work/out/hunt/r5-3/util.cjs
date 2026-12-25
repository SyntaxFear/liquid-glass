exports.L = (...a) => console.log(...a)
exports.pg = async (browser, url, d, { gl, strict = 1, theme = 'light', dir = 'ltr', phone, reduced, ...o } = {}) => {
  const c = await browser.newContext({ viewport: { width: 900, height: 900 }, colorScheme: theme, reducedMotion: reduced ? 'reduce' : 'no-preference', ...(phone ? { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, deviceScaleFactor: 2 } : {}), ...o })
  if (!gl) await c.addInitScript(() => { const g = HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext = function (t, ...a) { return /webgl/.test(t) ? null : g.call(this, t, ...a) } })
  const p = await c.newPage(); p.errs = []
  p.on('console', (m) => m.type() === 'error' && !/404|Failed to load/.test(m.text()) && p.errs.push(m.text().replace(/\s+/g, ' ').slice(0, 260))); p.on('pageerror', (e) => p.errs.push('PAGE ' + e.message.slice(0, 200)))
  await p.goto(`${url}index.html?strict=${strict}&theme=${theme}&dir=${dir}&d=${d}`); await p.waitForSelector('[data-stage]', { state: 'attached', timeout: 60000 }); await p.waitForTimeout(gl ? 1500 : 400); p.setDefaultTimeout(gl ? 20000 : 5000)
  p.log = () => p.evaluate(() => { const l = window.log ?? []; window.log = []; return l.join(' ') })
  p.act = () => p.evaluate(() => { const a = document.activeElement; return a.tagName + '[' + (a.closest('[data-h]')?.dataset.h ?? '') + ']' + (a.dataset.type ?? a.getAttribute('aria-label') ?? a.textContent.slice(0, 20)) })
  p.seg = () => p.evaluate(() => [...document.querySelectorAll('input[data-type]')].map((i) => i.value || '_').join('|') + ' foc=' + document.activeElement?.dataset?.type)
  p.go = async (d, wait = gl ? 1200 : 250) => { p.errs.splice(0); await p.evaluate((d) => window.go(d), d); await p.waitForTimeout(wait) }
  p.done = async () => { if (p.errs.length) console.log('ERRORS', d, [...new Set(p.errs)]); await c.close() }
  return p
}
exports.type = async (p, s, d = 40) => { for (const ch of s) { await p.keyboard.type(ch); await p.waitForTimeout(d) } }

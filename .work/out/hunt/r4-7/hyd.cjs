const fs=require('fs')
module.exports = async ({ browser, url }) => {
  const html = await (await fetch(url + 'html.json')).json(); const ids = Object.keys(html)
  const err = ids.filter((i) => html[i].startsWith('ERR')); console.log('ids', ids.length, 'server errors', err.map((i) => i + html[i].slice(0, 200)))
  for (let k = 0; k < ids.length; k += 55) {
    const c = await browser.newContext({ viewport: { width: 900, height: 760 } })
    await c.addInitScript(() => { const g = HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext = function (t, ...a) { return /webgl/.test(t) ? null : g.call(this, t, ...a) }
      window.errs = []; const e = console.error; console.error = (...a) => { window.errs.push([window.now, a.map(String).join(' ').slice(0, 900)]); }; window.addEventListener('error', (x) => window.errs.push([window.now, 'PAGE ' + x.message])) })
    const p = await c.newPage(); await p.route(/\.(mp4|mp3|wav)$/, (r) => r.abort())
    const part = ids.slice(k, k + 55)
    await p.goto(`${url}index.html?ssr=1&d=${part.join(',')}`); await p.waitForFunction((n) => document.querySelectorAll('[data-stage]').length === n, part.length, { timeout: 60000 }); await p.waitForTimeout(1500)
    for (const [id, m] of await p.evaluate(() => [...window.errs, ...window.bad])) console.log('##', id, m)
    await c.close()
  }
}

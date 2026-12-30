// The Magnifier's round window (no WebGL2, or a picture of another address that may not be read) builds its copy anew without end.
module.exports = async ({ open, ok, settle }) => {
  for (const [name, nogl, cors, src] of [['no WebGL2, cdn', true, true], ['no WebGL2, the docs\' demo picture kind (data:)', true, true, 'data'], ['WebGL2, cdn without CORS', false, false], ['WebGL2, cdn with CORS', false, true]]) {
    const p = await open(src ? 'pl/Any&c=lens&p=page' : 'beh/None', { nogl, wait: 100, quiet: true }); let n = 0
    if (!src) {
      await p.context().route('https://cdn.test/**', async (r) => { n++; if (!cors && (await r.request().allHeaders()).origin) return r.abort(); await r.fulfill({ contentType: 'image/svg+xml', headers: { 'cache-control': 'max-age=600' }, body: '<svg xmlns="http://www.w3.org/2000/svg" width="900" height="600"><rect width="900" height="600" fill="#f97316"/><text x="300" y="320" font-size="90">A</text></svg>' }) })
      await p.goto(p.url().replace('beh/None', 'beh/Gallery'))
    }
    await settle(p, 1500)
    const cdp = await p.context().newCDPSession(p); await cdp.send('Performance.enable'); const task = async () => (await cdp.send('Performance.getMetrics')).metrics.find((m) => m.name === 'TaskDuration').value
    const a = await task(), r = await p.evaluate(() => new Promise((done) => { let c = 0; const el = document.querySelector('[data-glass-fallback]'); const m = new MutationObserver((x) => (c += x.length)); m.observe(el, { childList: true }); setTimeout(() => { m.disconnect(); done({ c, has: !!el.children.length }) }, 3000) })), b = await task()
    ok(`${name}: nobody touches it, and it rests`, r.c < 5, `built anew ${r.c} times in 3 s, ${Math.round(((b - a) / 3) * 100)} % of the page's thread`); await p.done()
  }
}

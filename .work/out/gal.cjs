const { chromium } = require('playwright'); const http = require('http'), fs = require('fs')
const D = '/home/user/liquid-glass/.work/gallery/dist'
;(async () => {
  const s = http.createServer((q, r) => { const f = D + (q.url.split('?')[0] === '/' ? '/index.html' : q.url.split('?')[0]); if (!fs.existsSync(f)) { r.statusCode = 404; return r.end() } r.setHeader('content-type', f.endsWith('.js') ? 'text/javascript' : f.endsWith('.css') ? 'text/css' : 'text/html'); fs.createReadStream(f).pipe(r) }).listen(0)
  const b = await chromium.launch({ args: ['--mute-audio'] })
  for (const [n, o] of [['wide', { viewport: { width: 1280, height: 900 } }], ['phone', { viewport: { width: 390, height: 844 }, colorScheme: 'dark' }]]) {
    const p = await b.newPage(o); const err = []; p.on('pageerror', (e) => err.push(e.message.slice(0, 150))); p.on('console', (m) => m.type() === 'error' && err.push(m.text().slice(0, 150)))
    await p.goto(`http://localhost:${s.address().port}/`); await p.waitForTimeout(6000)
    console.log(n, 'errors', err.length, err.slice(0, 3), await p.evaluate(() => [document.documentElement.scrollWidth, innerWidth, document.body.scrollHeight, document.querySelectorAll('h2,h3').length]))
    await p.screenshot({ path: `/home/user/liquid-glass/.work/out/gal-${n}.png` })
  }
  await b.close(); s.close()
})()

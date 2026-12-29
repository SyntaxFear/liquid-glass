const L = require('/home/user/liquid-glass/.work/tools/lib.cjs'), fs = require('fs')
const pages = JSON.parse(fs.readFileSync('/home/user/liquid-glass/.output/public/pages.json')).pages.map((p) => p.path)
const [from, to, set] = [+process.argv[2], +process.argv[3], process.argv[4]]
;(async () => {
  const b = await L.launch(); const t0 = Date.now()
  const c = await b.newContext(set === 'b' ? { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, timezoneId: 'Pacific/Auckland', locale: 'de-DE', colorScheme: 'dark' } : { viewport: { width: 1300, height: 900 }, timezoneId: 'America/Los_Angeles', locale: 'en-US' })
  await c.addInitScript(() => { const g = HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext = function (k, ...a) { return /webgl/.test(k) ? null : g.call(this, k, ...a) } })
  const one = async (path) => { const p = await c.newPage(); const e = []; p.on('pageerror', (x) => e.push('PE ' + x.message.slice(0, 250))); p.on('console', (m) => ['error', 'warning'].includes(m.type()) && !/ERR_FAILED|WebGL|renderer|favicon/.test(m.text()) && e.push(m.type() + ' ' + m.text().slice(0, 250)))
    try { await p.goto('http://127.0.0.1:4700' + path, { waitUntil: 'load', timeout: 40000 }); await p.waitForTimeout(500); const h = await p.evaluate(async () => { for (let y = 0; y < document.documentElement.scrollHeight; y += innerHeight * 1.5) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 60)) } return [document.documentElement.scrollWidth - innerWidth, !!Object.keys(document.querySelector('button') ?? {}).find((k) => k.startsWith('__react'))] }); await p.waitForTimeout(400); if (h[0] > 0) e.push('WIDER ' + h[0]); if (!h[1]) e.push('NOT HYDRATED') } catch (x) { e.push('LOAD ' + x.message.slice(0, 120)) }
    if (e.length) console.log(path, [...new Set(e)].join(' || ')); await p.close() }
  let i = from, n = 0; await Promise.all([1, 2, 3].map(async () => { while (i < Math.min(to, pages.length) && Date.now() - t0 < 95000) { n++; await one(pages[i++]) } }))
  console.log('next', i, 'of', pages.length); await b.close()
})()

// every demo in the development build with StrictMode: which console warnings a developer sees
const lib = require('../r4-7/lab.cjs')
lib.run('main', async ({ browser, url }) => {
  const fs = require('fs'), ids = fs.readdirSync('/home/user/liquid-glass/src/docs/demos').filter((f) => f.endsWith('.tsx')).map((f) => f.slice(0, -4))
  const c = await browser.newContext({ viewport: { width: 1000, height: 900 } }); await c.addInitScript(() => { const g = HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext = function (t, ...a) { return /webgl/.test(t) ? null : g.call(this, t, ...a) } })
  const seen = {}; let i = 0
  await Promise.all([0, 1, 2].map(async () => { while (i < ids.length) { const id = ids[i++], p = await c.newPage(); p.on('console', (m) => { if (['warning', 'error'].includes(m.type()) && !/404|WebGL2|renderer/.test(m.text())) { const k = m.text().replace(/_r_\w+_/g, '_').slice(0, 260); (seen[k] ??= {})[id] = (seen[k][id] || 0) + 1 } }); try { await p.goto(`${url}index.html?d=${id}`); await p.waitForTimeout(700) } catch (e) { console.log(id, e.message.slice(0, 80)) } await p.close() } }))
  for (const [k, v] of Object.entries(seen)) console.log(k, '\n   ', JSON.stringify(v))
  console.log(ids.length, 'demos')
})

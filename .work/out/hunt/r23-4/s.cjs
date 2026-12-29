// every demo of the list with real glass: light, then dark switched while it is open; two pictures each in /tmp/ssr4
const L = require('../../../tools/lib.cjs'), fs = require('fs')
const names = [...fs.readFileSync(__dirname + '/s.tsx', 'utf8').matchAll(/export const (\w+)/g)].map((m) => m[1]).filter((n) => !process.env.ONLY || process.env.ONLY.split(',').some((o) => n.startsWith(o)))
module.exports = async ({ open, ok, browser, settle }) => {
  const pics = []
  for (const n of names) try {
    const p = await open('s/' + n, { width: 760, height: 620, wait: 900, quiet: true })
    const btn = /icon_picker|scatter|app_switcher/.test(n) ? p.locator('#root button').first() : null; if (btn && await btn.count()) { await btn.click(); await p.waitForTimeout(900) }
    for (const t of ['light', 'dark']) { if (t === 'dark') { await p.evaluate(() => { document.documentElement.dataset.theme = 'dark' }); await p.waitForTimeout(900) } const f = `/tmp/ssr4/${n}-${t}.png`; await p.screenshot({ path: f }); pics.push([`${n} ${t}`, f]) }
    ok(n, true); await p.done()
  } catch (e) { ok(n, false, e.message.slice(0, 200)) }
  for (let i = 0; i < pics.length; i += 8) await L.montage(browser, `/tmp/ssr4/sheet-${process.env.TAG ?? ''}${i / 8}.png`, 4, 480, pics.slice(i, i + 8))
}

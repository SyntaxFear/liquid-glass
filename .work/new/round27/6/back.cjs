// The multi-page site: links, no `value`. Deutsch, then the browser's Back out of its back/forward cache (Chromium with it on, which Playwright turns off).
process.env.DIR = __dirname
const S = require('../../../tools/scenes.cjs'), lib = require('../../../tools/lib.cjs')
const pw = (() => { for (const n of ['playwright', 'playwright-core', process.env.PLAYWRIGHT].filter(Boolean)) try { return require(n) } catch {} })()
;(async () => {
  const out = S.build('main', ['b']), s = await lib.serve(out)
  console.log("built"); const b = await pw.chromium.launch({ channel: 'chromium', headless: true, args: ['--mute-audio', '--disable-gpu'], ignoreDefaultArgs: ['--disable-back-forward-cache'] })
  console.log("up"); for (let i = 0; i < 2; i++) { const p = await (await b.newContext()).newPage(); const cdp = await p.context().newCDPSession(p); await cdp.send('Page.enable'); cdp.on('Page.backForwardCacheNotUsed', (e) => console.log('NOT USED', JSON.stringify(e.notRestoredExplanations))); await p.addInitScript(() => addEventListener('pageshow', (e) => (window.kept = e.persisted)))
    await p.goto(`${s.url}index.html?d=b/Links&lang=en`); const t = p.getByRole('button', { name: /^Language/ }); await t.waitFor(); await p.waitForTimeout(700)
    const look = async (w) => console.log(w, '| page', await p.locator('p').first().textContent(), '| lang', await p.evaluate(() => document.documentElement.lang), '| button', await t.getAttribute('aria-label'), '| kept', await p.evaluate(() => window.kept))
    await look('first'); await t.click(); await p.waitForTimeout(500); await p.getByRole('menuitem', { name: /Deutsch/ }).click(); await p.waitForTimeout(1500); await look('Deutsch'); await p.goBack({ waitUntil: 'commit' }); await p.waitForTimeout(1200); await look('Back'); console.log(JSON.stringify(await p.evaluate(() => performance.getEntriesByType('navigation')[0].notRestoredReasons))); await t.click(); await p.waitForTimeout(500); console.log(await p.getByRole('menu').ariaSnapshot()) }
  await b.close(); s.close(); process.exit(0)
})().catch((e) => { console.log(e.message.slice(0, 800)); process.exit(1) })

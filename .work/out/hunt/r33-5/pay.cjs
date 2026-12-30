// The checkout on a payment service's own page, then the browser's Back, out of its real cache. PATCH=patches.cjs node pay.cjs
process.env.DIR = __dirname
const S = require('../../../tools/scenes.cjs'), lib = require('../../../tools/lib.cjs')
const pw = require(process.env.PLAYWRIGHT || 'playwright')
;(async () => {
  const out = S.build('main', ['c']), s = await lib.serve(out)
  const b = await pw.chromium.launch({ channel: 'chromium', headless: true, args: ['--mute-audio', '--disable-gpu'], ignoreDefaultArgs: ['--disable-back-forward-cache'] })
  for (const q of ['', '&hang=1', '&hang=1']) { const p = await (await b.newContext()).newPage(); await p.addInitScript(() => addEventListener('pageshow', (e) => (window.kept = e.persisted)))
    await p.goto(`${s.url}index.html?d=c/Pay${q}`); await p.getByRole('button', { name: /Choose Team/ }).click(); await p.getByText('Payment page').waitFor(); await p.waitForTimeout(400); await p.goBack({ waitUntil: 'commit' }); await p.waitForTimeout(2500)
    console.log(q || 'resolves', JSON.stringify(await p.evaluate(() => ({ kept: window.kept, plans: [...document.querySelectorAll('button[data-state]')].map((x) => x.dataset.state + (x.getAttribute('aria-disabled') ? ' OFF' : '')), periodOff: !!document.querySelector('[inert]') })))) }
  await b.close(); s.close(); process.exit(0)
})().catch((e) => { console.log(e.message.slice(0, 800)); process.exit(1) })

// The checkout on a payment service's own page, then the browser's Back (out of its cache).
process.env.DIR = __dirname
const S = require('../../../tools/scenes.cjs'), lib = require('../../../tools/lib.cjs')
const pw = require('playwright')
;(async () => {
  const out = S.build('main', ['c']), s = await lib.serve(out)
  const b = await pw.chromium.launch({ channel: 'chromium', headless: true, args: ['--mute-audio', '--disable-gpu'], ignoreDefaultArgs: ['--disable-back-forward-cache'] })
  for (const q of ['', '&hang=1', '&hang=1']) { const p = await (await b.newContext()).newPage(); await p.addInitScript(() => addEventListener('pageshow', (e) => (window.kept = e.persisted)))
    await p.goto(`${s.url}index.html?d=c/Pay${q}`); const t = p.locator('button[data-state]'); await t.waitFor(); await p.waitForTimeout(700); const plus = p.getByRole('button', { name: /increase|increment|plus|more/i }).first(); await plus.click(); await p.waitForTimeout(500); console.log('before', await p.locator('input').first().inputValue(), await plus.getAttribute('aria-label')); await t.click(); await p.waitForTimeout(500); const on = await t.getAttribute('data-state').catch(() => 'gone'); await p.getByText('Payment page').waitFor(); await p.waitForTimeout(500); await p.goBack({ waitUntil: 'commit' }); await p.waitForTimeout(3500)
    const look = await p.evaluate(() => ({ kept: window.kept, state: document.querySelector('button[data-state]').dataset.state, list: !!document.querySelector('[inert] [role=listitem], [role=list][inert], [inert] li') })); const at = await p.evaluate(() => { const b = document.querySelector('[aria-label=Increase]').getBoundingClientRect(); return [b.x + b.width / 2, b.y + b.height / 2] }); await p.mouse.click(...at); await p.waitForTimeout(400)
    console.log(q || 'resolves', on, JSON.stringify(look), 'after plus:', await p.locator('input').first().inputValue()) }
  await b.close(); s.close(); process.exit(0)
})().catch((e) => { console.log(e.message.slice(0, 800)); process.exit(1) })

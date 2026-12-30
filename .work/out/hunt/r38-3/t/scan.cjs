const { same, put, page, html, calm } = require('./same.cjs')
module.exports = async ({ open, ok, settle }) => {
  const S = same(ok); const p = await open('s/Scan', { nogl: false, height: 520 }); const view = () => p.evaluate(() => document.querySelector('[data-scanner-stage]').dataset.view)
  await S(p, 'scan idle', { keep: true }); await put(p, { active: true }); await S(p, 'scan on', { keep: true })
  await html(p, { theme: 'dark', dir: 'rtl' }); await put(p, { manual: false }); await S(p, 'scan dark, no field')
  await page(p, { hide: true }); await settle(p, 400); await page(p, { hide: false, width: 300, above: 40 }); await S(p, 'scan shown again, narrower')
  await put(p, { continuous: true }); await p.evaluate(() => (window.codes = ['4006381333931'])); await settle(p, 700); await p.evaluate(() => (window.codes = [])); console.log(JSON.stringify(await p.evaluate(() => window.told)), await view())
  await put(p, { disabled: true }); await calm(p, 600); console.log(await view()); await put(p, { disabled: false, continuous: false }); await calm(p, 900); await p.evaluate(() => (window.codes = ['X1'])); await settle(p, 900); console.log(JSON.stringify(await p.evaluate(() => window.told)), await view()); await put(p, { active: false }); await calm(p, 700); console.log(await view()); await p.screenshot({ path: __dirname + '/../scan-done.png' })
  await p.done()
}

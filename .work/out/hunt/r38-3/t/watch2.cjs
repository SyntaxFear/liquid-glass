const { same, put, page, html, calm } = require('./same.cjs')
module.exports = async ({ open, ok, settle }) => {
  const p = await open('s/Watch', { nogl: false }); const btn = (n) => p.getByRole('button', { name: n, exact: true })
  const t = () => p.evaluate(() => document.querySelector('[role=timer]').innerText.replace(/\n/g, ''))
  await btn('Start').click(); await settle(p, 1500); await page(p, { hide: true }); await settle(p, 1500); await page(p, { hide: false }); await settle(p, 700); const a = await t()
  ok('runs on while hidden', /^01:2[6-8]/.test(a), a)
  await btn('Lap').click(); await put(p, { precision: 0 }); await settle(p, 1200); const b = await p.evaluate(() => document.querySelector('[role=timer]').innerText); console.log(JSON.stringify(b).slice(-60))
  await put(p, { precision: 2, variant: 'plain' }); await settle(p, 800); const c = await t(); await html(p, { theme: 'dark', lang: 'ka' }); await settle(p, 900); const d = await t(); ok('still running after variant, theme, language', c !== d && c > a, c + ' ' + d)
  await btn('Stop').click(); const e = await t(); await settle(p, 500); ok('stands', e === await t(), e)
  await btn('Reset').click(); await settle(p, 500); ok('zero, no laps', await t() === '00:00,00' && await p.locator('[data-rig] li').count() === 0, await t())
  await p.screenshot({ path: __dirname + '/../w.png' }); await p.done()
}

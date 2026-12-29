const K = require('./kit.cjs')
module.exports = async ({ open, ok, browser }) => {
  for (const [lang, dir, width] of [['en', 'ltr', 1280], ['de', 'ltr', 1280], ['de', 'ltr', 390], ['ka', 'ltr', 1280], ['ka', 'ltr', 390], ['ar', 'rtl', 390]]) { const p = await open(`tk/Places`, { nogl: true, lang, dir, width, height: 900 }); console.log(lang, width, JSON.stringify(await K.audit(p))); if (lang !== 'en') { await p.setViewportSize({ width, height: width > 400 ? 2600 : 4400 }); await K.shot(p, `${lang} ${width}`) } await p.done() }
  for (const inn of ['Dialog', 'Sheet']) for (const lang of ['de', 'ka']) { const p = await open('tk/Single', { nogl: true, in: inn, width: 390, height: 800, touch: true, lang }); console.log(inn, lang, await K.audit(p)); await K.shot(p, inn + lang); await p.done() }
  { const p = await open('tk/Later', { nogl: true, width: 390 }); await p.getByText('Second').click(); await p.waitForTimeout(700); await K.shot(p, 'later'); await p.done() }
  { const p = await open('tk/Wallet', { nogl: true, height: 900 }); await p.getByRole('button', { name: 'Load' }).click(); await p.waitForTimeout(700); await p.getByRole('button', { name: 'Read a' }).click(); await p.waitForTimeout(400); console.log('focus', await K.focus(p)); await p.getByRole('button', { name: 'Renew b' }).click(); await p.waitForTimeout(400); console.log('focus', await K.focus(p)); await p.getByRole('button', { name: 'Renew c' }).click(); await p.waitForTimeout(600); await K.shot(p, 'wallet'); await p.done() }
  await K.sheet(browser, 'tk.png', 6, 330)
}

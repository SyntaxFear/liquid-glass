const K = require('./kit.cjs')
module.exports = async ({ open, ok, browser }) => {
  for (const [lang, width, theme] of [['de', 390, 'dark'], ['ka', 390, 'light']]) { const p = await open('rp2/Full', { lang, width, theme, height: 844 }); console.log('full', JSON.stringify(await K.audit(p))); await K.shot(p, 'full' + lang); await p.done() }
  for (const inn of ['Dialog', 'Sheet']) { const p = await open('rp2/Places'.replace('Places', 'Later'), { nogl: true, in: inn, width: 390, height: 800, touch: true, lang: 'de', theme: 'dark' }); await p.getByText('Second').tap(); await p.waitForTimeout(600); console.log(inn, await K.audit(p)); await K.shot(p, inn); await p.done() }
  { const p = await open('rp2/Send', { nogl: true }); await p.keyboard.press('Tab'); await p.keyboard.press('Enter'); await p.waitForTimeout(200); console.log(await K.focus(p)); await p.waitForTimeout(700); console.log(await K.focus(p)); await p.keyboard.press('Tab'); console.log(await K.focus(p)); await p.keyboard.press('Enter'); await p.waitForTimeout(250); console.log(await K.focus(p)); await p.waitForTimeout(700); console.log(await K.focus(p), await p.locator('section').ariaSnapshot()); await p.done() }
  await K.sheet(browser, 'rp2.png', 7, 280)
}

const K = require('./kit.cjs')
module.exports = async ({ open, ok, browser }) => {
  { const p = await open('hm/Row', { nogl: true, width: 390 }); console.log('row', await p.locator('[data-a],[data-b]').evaluateAll((l) => l.map((e) => e.scrollWidth + '/' + e.clientWidth))); await p.done() }
  for (const S of ['Grids', 'Days']) for (const [lang, dir, width] of [['de', 'ltr', 1280], ['de', 'ltr', 390], ['ka', 'ltr', 390], ['ar', 'rtl', 390]]) { const p = await open(`hm/${S}`, { nogl: true, lang, dir, width, height: 2600 }); console.log(S, lang, width, JSON.stringify(await K.audit(p)).slice(0, 500)); if (width === 1280 || lang !== 'ka') await K.shot(p, `${S} ${lang} ${width}`); await p.done() }
  for (const [lang, inn] of [['de', 'Dialog'], ['ka', 'Sheet']]) { const p = await open('hm/All', { nogl: true, in: inn, width: 390, height: 800, touch: true, lang }); await K.shot(p, inn); await p.done() }
  { const p = await open('hm/Later', { nogl: true, width: 390, height: 800 }); await p.getByText('Second').click(); await p.waitForTimeout(600); await K.shot(p, 'hidden'); await p.done() }
  { const p = await open('hm/Shop', { nogl: true, height: 600 }); await p.keyboard.press('Tab'); await p.keyboard.press('ArrowRight'); await p.keyboard.press('ArrowDown'); await p.waitForTimeout(500); console.log(await K.focus(p), await p.locator('[aria-live],[role=status]').allTextContents()); await K.shot(p, 'keys'); for (const n of [1, 2, 0]) { await p.getByRole('button', { name: 'Week ' + n }).click(); await p.waitForTimeout(700); await K.shot(p, 'week ' + n) } await p.done() }
  await K.sheet(browser, 'hm.png', 6, 300)
}

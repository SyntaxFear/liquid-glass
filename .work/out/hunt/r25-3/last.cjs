const K = require('./kit.cjs')
module.exports = async ({ open, ok, browser }) => {
  { const p = await open('last/Row', { nogl: true, width: 390 }); const r = await p.locator('[data-a],[data-b]').evaluateAll((l) => l.map((e) => e.scrollWidth + '/' + e.clientWidth)); ok('w-full beside a word stays in its row', r.every((x) => x.split('/')[0] === x.split('/')[1]), r); await p.done() }
  for (const lang of ['en', 'de', 'ka', 'ar', 'fa', 'vi', 'th', 'hi', 'he']) { const p = await open('last/All', { nogl: true, width: 800, height: 700, lang, dir: /ar|fa/.test(lang) ? 'rtl' : 'ltr' }); const cut = await p.locator('span.truncate').evaluateAll((l) => l.filter((e) => e.scrollWidth > e.clientWidth + 1).map((e) => e.textContent)); ok(lang + ': the names of the days are whole', !cut.length, cut); if (lang === 'ar') await K.shot(p, 'ar'); await p.done() }
  await K.sheet(browser, 'last.png', 1, 800)
}

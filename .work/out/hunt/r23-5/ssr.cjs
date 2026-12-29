process.env.DIR = __dirname
const sc = require('../../../tools/scenes.cjs'), names = require('./c-names.json')
sc.run('main', ['c'], async ({ open, ok, html }) => {
  for (const n of names) { const h = html['c/' + n]; if (!h || h.startsWith('ERROR')) { ok(n + ' renders on a server', false, String(h).slice(0, 400)); continue }
    for (const [lang, dir] of [['en', 'ltr'], ['de', 'rtl']]) { const p = await open('c/' + n, { nogl: true, ssr: true, wait: 250, lang, dir, locale: lang === 'de' ? 'de-DE' : 'en-US' }); const e = await p.evaluate(() => window.errs); ok(`${n} ${lang} hydrates`, !e.length && !p.errs.length, JSON.stringify([e, p.errs]).slice(0, 700)); await p.done() } }
}, { ssr: true })

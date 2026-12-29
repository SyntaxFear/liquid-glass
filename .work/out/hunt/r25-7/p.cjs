const audit = require('./audit.cjs'), cp = require('child_process'), fs = require('fs')
const c = process.env.C, OPENS = /switcher|country/.test(c), SHOW = []
const set = process.env.SET ?? 'places', PL = process.env.PL?.split(',')
module.exports = async ({ open, ok }) => {
  const runs = []
  if (set === 'places') { for (const pl of ['page', 'header', 'end', 'grid2', 'grid3', 'sidebar', 'dialog', 'sheet', 'tab', 'corner', 'photo']) { runs.push([pl, 'en', '', 1280]); runs.push([pl, 'en', pl === 'end' || pl === 'header' ? '' : 'w', 390]) } }
  else for (const l of ['de', 'ka', 'ar']) for (const wide of [1280, 390]) for (const f of ['', 'words']) for (const pl of f ? ['page'] : wide > 400 ? ['grid3', 'sidebar'] : ['page', 'sheet']) runs.push([pl, l, f, wide])
  for (const [pl, l, f, wide] of runs) { if (PL && !PL.includes(pl)) continue
    const n = `${pl}-${l}-${f || 'own'}-${wide}`
    try {
      const p = await open(`p/Place/${c}/${pl}/${l}${f ? '/' + f : ''}`, { nogl: true, width: wide, height: wide > 400 ? 720 : 780, touch: wide < 400, lang: l, dir: l === 'ar' ? 'rtl' : 'ltr', theme: runs.length && SHOW.length % 2 ? 'dark' : 'light', wait: 700 })
      if (pl === 'dialog' || pl === 'sheet') { await p.getByText('open', { exact: true }).click(); await p.waitForTimeout(900) }
      if (pl === 'tab') { await p.getByText('Two').click(); await p.waitForTimeout(700) }
      if (pl === 'corner') { await p.evaluate(() => scrollTo(0, 9999)); await p.waitForTimeout(300) }
      if (OPENS) { const b = p.locator(c === 'country-picker' ? (pl === 'dialog' || pl === 'sheet' ? '[role=dialog] ' : '') + 'input[role=combobox]' : (pl === 'dialog' || pl === 'sheet' ? '[role=dialog] ' : '#root ') + 'button[aria-haspopup]').first(); await b.click(); await p.waitForTimeout(800) }
      if (c === 'cookie-consent') { await p.waitForTimeout(500); if (l !== 'en' || pl === 'photo' || pl === 'corner') { await p.locator('[data-testid=x], button').filter({ hasText: { en: 'Choose', de: 'anpassen', ka: 'არჩევა', ar: 'اختيار' }[l] }).first().click(); await p.waitForTimeout(700) } }
      const bad = await p.evaluate(audit); if (bad.length) console.log('  !', n, bad.slice(0, 7).join(' | '))
      const f1 = `${__dirname}/s-${String(SHOW.length).padStart(2, '0')}.png`; await p.screenshot({ path: f1 }); SHOW.push(f1); await p.done()
    } catch (e) { console.log('  ERR', n, e.message.slice(0, 200)) }
  }
  cp.execFileSync('python3', [`${__dirname}/sheet.py`, `${__dirname}/x-${c}-${set}${PL ? '-more' : ''}.png`, ...SHOW]); SHOW.forEach((f) => fs.unlinkSync(f)); console.log(runs.map((r, i) => i + ':' + r.join('-')).join(' '))
}

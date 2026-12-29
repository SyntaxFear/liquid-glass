const { look } = require('./h.cjs')
module.exports = async ({ open, ok }) => {
  const p = await open('rec/Orders', { nogl: true, lang: 'de', theme: 'dark', wait: 1800 }); const t = () => p.evaluate(() => [...document.querySelectorAll('article')].map((a) => a.innerText.replace(/\s+/g, ' ')).join(' ## ')); console.log(await t())
  ok('no word torn at the width of its own', !(await look(p)).length, (await look(p)).join('|'))
  await p.getByRole('button', { name: 'Give back' }).click(); await p.waitForTimeout(900); console.log(await t()); await p.getByRole('button', { name: 'Yen' }).click(); await p.getByRole('button', { name: 'Open' }).click(); await p.waitForTimeout(900); console.log(await t()); await p.screenshot({ path: `${__dirname}/s-rec.png` }); await p.done()
  for (const width of [1000, 390]) { const q = await open('rec/Lists', { nogl: true, lang: 'de', width, height: 1100 }); console.log(width, (await look(q)).join('|')); await q.screenshot({ path: `${__dirname}/s-lists${width}.png` }); await q.done() }
}

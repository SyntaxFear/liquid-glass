const { jobs } = require('./jobs.cjs')
module.exports = async ({ open, ok }) => {
  const p = await open('frames/Form/iconpanel', { nogl: true })
  await p.evaluate(() => off(true)); await p.waitForTimeout(300)
  console.log(await p.evaluate(() => JSON.stringify({ fs: document.querySelector('fieldset').disabled, dis: [...document.querySelectorAll('[data-part] input')].map((i) => [i.type, i.name, i.matches(':disabled')]), op: getComputedStyle(document.querySelector('[data-part] [role=group]')).opacity, cell: document.querySelector('[data-part] [role=gridcell]').outerHTML.slice(0, 200) })))
  await p.locator('[data-part] [role=gridcell]').nth(1).click({ force: true }); await p.waitForTimeout(300)
  const n = await p.evaluate(() => JSON.stringify(calls)); ok('turned off by its fieldset, a press on an icon chooses nothing', n === '[]', n)
  ok('and it looks it', await p.evaluate(() => getComputedStyle(document.querySelector('[data-part] [role=group]')).opacity === '0.4'), 'full')
  await p.done()
}

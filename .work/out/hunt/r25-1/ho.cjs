const { look } = require('./h.cjs')
module.exports = async ({ open, ok }) => {
  const p = await open('ho/Fleet', { nogl: true, theme: 'dark', wait: 300 }); const t = () => p.evaluate(() => [...document.querySelectorAll('[role=meter]')].map((m) => [m.getAttribute('aria-valuetext'), m.getAttribute('aria-valuenow'), m.getAttribute('aria-label') ?? ''].join('~')).join(' | ')); console.log(await t()); await p.waitForTimeout(1500); console.log(await t()); await p.waitForTimeout(3000); console.log(await t()); await p.getByRole('button').click(); await p.waitForTimeout(1200); console.log(await t()); await p.screenshot({ path: `${__dirname}/s-fleet.png` }); await p.done()
  const q = await open('ho/Head', { nogl: true }); ok('no wider page', !(await look(q)).length, (await look(q)).join()); await q.done()
}

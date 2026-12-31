const { slow } = require('./u.cjs')
module.exports = async ({ open, ok, settle }) => {
  for (const [rate, gap] of [[1, 80], [1, 200], [4, 80], [4, 200], [4, 400]]) { const p = await open('f4/Checks', { nogl: true }); await slow(p, rate); const plain = p.locator('#plain'), t = plain.locator('button[aria-expanded]').first(), h = async () => Math.round((await plain.boundingBox()).height) + ' ' + (await t.getAttribute('aria-expanded'))
    const out = [await h()]; for (let i = 0; i < 3; i++) { await t.click({ force: true, noWaitAfter: true }); await settle(p, gap); out.push(await h()) } await settle(p, 1200); out.push(await h()); console.log(rate, gap, out.join(' | '), await plain.evaluate((e) => { const c = e.querySelector('[data-slot=collapsible-panel]'); return c.outerHTML.slice(0, 260) + getComputedStyle(c).height })); await p.done() }
}

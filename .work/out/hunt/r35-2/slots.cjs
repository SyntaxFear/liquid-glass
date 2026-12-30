// Row 3: every slot filled. PIC=1
module.exports = async ({ open, ok, settle }) => {
  const want = (process.env.S || 'Coupon,Code,Draw,Heat,Cart,Map1,Spot,Lead,Icon,Play').split(',')
  for (const s of want) {
    const p = await open('slots/' + s, { nogl: true, width: 390, height: 1700, wait: 1500 })
    ok(s + ': no wider than the page', await p.evaluate(() => document.documentElement.scrollWidth <= 390), await p.evaluate(() => document.documentElement.scrollWidth)); if (process.env.PIC) await p.screenshot({ path: `${__dirname}/slot-${s}.png`, fullPage: true })
    const press = async (loc, name) => { await p.evaluate(() => { window.hits = []; location.hash = '' }); try { await loc.click({ timeout: 3000 }) } catch (e) { return ok(`${s}: ${name} can be pressed`, false, e.message.slice(0, 700)) } await settle(p, 250); const h = await p.evaluate(() => window.hits.join() + ' ' + location.hash); ok(`${s}: ${name} alone`, h.split(' ')[0] === name || h.startsWith(name + ' '), h) }
    for (const n of await p.evaluate(() => [...document.querySelectorAll('main a[href^="#"]')].filter((a) => a.onclick !== 0 && /^[a-z]+$/.test(a.textContent)).map((a) => a.textContent))) await press(p.locator(`main a[href="#${n}"]`).first(), n)
    for (const n of ['terms', 'apply', 'run', 'load', 'edit', 'book', 'me', 'go', 'b', 'follow', 'save', 'shop']) { const b = p.locator('main').getByRole('button', { name: n === 'apply' ? /^Apply/ : n, exact: true }).first(); if (await b.count()) await press(b, n) }
    for (const b of await p.locator('main').getByRole('switch').all()) await press(b, 'switch')
    console.log(await p.locator('main main').ariaSnapshot().then((t) => t.slice(0, 1700)))
    await p.done()
  }
}

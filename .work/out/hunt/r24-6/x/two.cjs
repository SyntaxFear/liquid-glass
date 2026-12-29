const D = __dirname + '/..'
module.exports = async ({ open, ok, settle }) => {
  for (const how of ['mouse', 'el.click', 'playwright', 'far']) {
    const p = await open('two/TopList', { width: 390, height: 760, nogl: true })
    await p.evaluate(() => { scrollTo(0, 1500); window.log = []; addEventListener('scroll', () => log.push(Math.round(scrollY))) }); await settle(p, 900)
    const b = p.getByRole('button', { name: 'Dialog' }), r = await b.boundingBox(), h = await p.evaluate(() => document.documentElement.scrollHeight)
    if (how === 'mouse') await p.mouse.click(r.x + 20, r.y + 10); if (how === 'el.click') await b.evaluate((e) => e.click()); if (how === 'playwright') await b.click(); if (how === 'far') { await p.getByRole('button', { name: 'Few' }).hover() }
    await settle(p, 900); console.log(how, r.y, h, await p.evaluate(() => [scrollY, document.documentElement.scrollHeight, log.slice(-6), document.activeElement.outerHTML.slice(0, 80), getComputedStyle(document.body).overflow, getComputedStyle(document.documentElement).overflow])); await p.done()
  }
  let p = await open('two/TopList', { theme: 'dark', nogl: true }); const y = () => p.evaluate(() => scrollY); let up = p.getByRole('button', { name: 'Back to top' }); await p.evaluate(() => scrollTo(0, 900)); await settle(p, 700); await up.focus(); await p.keyboard.press('Enter'); await settle(p, 1500); console.log(await y()); await p.keyboard.press('Tab'); console.log(await p.evaluate(() => document.activeElement.textContent)); await p.done()
  p = await open('two/TopDialog', { nogl: true }); await p.getByRole('button', { name: 'Terms' }).click(); await settle(p, 800); await p.locator('[data-box]').evaluate((e) => e.scrollTo(0, 500)); await settle(p, 700); await p.screenshot({ path: D + '/t4.png' }); await p.getByRole('button', { name: 'Nach oben' }).click(); await settle(p, 1500); ok('dialog', await p.locator('[data-box]').evaluate((e) => e.scrollTop) === 0); await p.done()
}

const D = __dirname
module.exports = async ({ open, ok, settle }) => {
  const said = (p) => p.evaluate(() => JSON.stringify(window.said ?? [])), only = process.env.ONLY
  if (only === 'top') {
    let p = await open('two/TopList', { width: 390, height: 760, touch: true, nogl: true })
    const up = p.getByRole('button', { name: 'Back to top' }), y = () => p.evaluate(() => Math.round(scrollY))
    ok('not there at the top', !await up.count()); await p.evaluate(() => scrollTo(0, 1e6)); await settle(p, 600); await p.evaluate(() => scrollTo(0, 1e6)); await settle(p, 600); ok('there', await up.count() === 1); await p.screenshot({ path: D + '/t1.png' })
    await up.tap(); await settle(p, 1500); ok('at the top', await y() === 0, await y()); ok('gone', !await up.count())
    await p.evaluate(() => scrollTo(0, 2000)); await settle(p, 300); await p.getByRole('button', { name: 'Few' }).tap(); await settle(p, 500); ok('filtered short: gone', !await up.count(), await y()); await p.getByRole('button', { name: 'Few' }).tap(); await settle(p, 300)
    await p.evaluate(() => scrollTo(0, 2000)); await settle(p, 300); await p.getByRole('button', { name: 'Page' }).tap(); await settle(p, 500); ok('another page: gone', !await up.count()); await p.getByRole('button', { name: 'Page' }).tap(); await p.evaluate(() => scrollTo(0, 2000)); await settle(p, 400); ok('and back', await up.count() === 1)
    const was = await y(); await p.getByRole('button', { name: 'Dialog' }).tap(); await settle(p, 800); await p.screenshot({ path: D + '/t2.png' }); await p.keyboard.press('Escape'); await settle(p, 700); ok('still', await up.count() === 1 && await y() === was, await y()); await p.done()
    p = await open('two/TopList', { theme: 'dark', nogl: true }); await p.evaluate(() => scrollTo(0, 900)); await settle(p, 1200); await p.screenshot({ path: D + '/t3.png' }); await up.focus(); await p.keyboard.press('Enter'); await settle(p, 200); await p.mouse.wheel(0, 300); await settle(p, 1500); console.log(await p.evaluate(() => scrollY)); await p.keyboard.press('Tab'); console.log(await p.evaluate(() => document.activeElement.textContent)); await p.done()
    p = await open('two/TopDialog', { nogl: true }); await p.getByRole('button', { name: 'Terms' }).click(); await settle(p, 1000); await p.locator('[data-box]').evaluate((e) => e.scrollTo(0, 500)); await settle(p, 1200); await p.screenshot({ path: D + '/t4.png' }); await p.getByRole('button', { name: 'Nach oben' }).click(); await settle(p, 1500); ok('dialog', await p.locator('[data-box]').evaluate((e) => e.scrollTop) === 0); await p.done()
  }
  if (only === 'addr') {
    let p = await open('two/Checkout', { height: 1000, nogl: true })
    const g = p.getByRole('group', { name: 'Ship to' })
    await p.getByRole('button', { name: 'Order' }).click(); await settle(p, 400); ok('nothing sent', !(await said(p)).includes('sent')); await p.screenshot({ path: D + '/a1.png' })
    const street = g.getByLabel('Street address'); await street.click(); await p.keyboard.type('mark', { delay: 60 }); await settle(p, 800); await p.screenshot({ path: D + '/a2.png' }); await p.getByRole('option', { name: /12 Market/ }).click(); await settle(p, 900); await p.screenshot({ path: D + '/a3.png' })
    await g.getByLabel('Town or city').fill('Atlantis'); await p.getByRole('checkbox').click(); await settle(p, 400); await p.getByRole('group', { name: 'Bill to' }).getByLabel('Postcode').fill('X1')
    await p.getByRole('button', { name: 'Order' }).click(); await settle(p, 900); await p.screenshot({ path: D + '/a4.png' }); await g.getByLabel('Town or city').fill('Bristol'); await p.keyboard.press('Enter'); await settle(p, 900); await p.screenshot({ path: D + '/a5.png' }); console.log(await said(p)); await p.done()
    p = await open('two/Saved', { width: 390, height: 844, touch: true, nogl: true })
    await p.getByRole('button', { name: 'Marunouchi' }).tap(); await settle(p, 800); await p.screenshot({ path: D + '/a6.png' }); await p.getByRole('dialog').getByLabel(/Straße/).fill('Marunouchi 2'); await p.getByRole('button', { name: 'Save' }).tap(); await settle(p, 1200); console.log(await p.locator('[data-saved]').allInnerTexts())
    await p.getByRole('button', { name: 'Marktstraße' }).tap(); await settle(p, 900); await p.screenshot({ path: D + '/a7.png' }); await p.getByRole('combobox', { name: 'Land' }).tap(); await p.keyboard.type('Öster'); await settle(p, 500); await p.screenshot({ path: D + '/a8.png' }); await p.getByRole('option').first().tap(); await settle(p, 600); await p.screenshot({ path: D + '/a9.png' }); await p.done()
  }
}

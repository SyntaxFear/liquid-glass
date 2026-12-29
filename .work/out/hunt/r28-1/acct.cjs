const D = __dirname
module.exports = async ({ open, ok, settle }) => {
  const foc = (p) => p.evaluate(() => { const a = document.activeElement; return `${a.tagName} ${a.getAttribute('aria-label') || a.labels?.[0]?.textContent || a.textContent.slice(0, 40)}` })
  const vals = (p) => p.evaluate(() => Object.fromEntries([...document.querySelectorAll('[data-slot] input, form input')].map((e) => [e.name || e.labels?.[0]?.textContent, e.value])))
  const list = (p) => p.evaluate(() => JSON.stringify(window.list))
  for (const [touch, width] of process.env.PART === 'glass' ? [] : [[false, 1280], [true, 390]]) {
    console.log('-- width', width); const p = await open('acct/Account', { nogl: true, width, height: 844, touch }), hit = (l) => touch ? l.tap() : l.click()
    await hit(p.getByRole('button', { name: '77 Harbour Lane', exact: true })); await settle(p, 900); console.log(await foc(p), JSON.stringify(await vals(p)))
    // another country, then back
    const c = p.getByRole('combobox', { name: 'Country' }); await hit(c); await c.fill('canada'); await settle(p, 300); await p.keyboard.press('Enter'); await settle(p, 400); console.log('canada', JSON.stringify(await vals(p)))
    const s = p.getByRole('combobox', { name: 'Street address' }); await hit(s); await s.fill('marine'); await settle(p, 800); await hit(p.getByRole('option').first()); await settle(p, 900); let v = await vals(p); ok('halifax', JSON.stringify(v).includes('Halifax') && JSON.stringify(v).includes('Nova Scotia'), JSON.stringify(v))
    const z = p.getByLabel(/Postal code/); await z.fill('00000'); await hit(p.getByRole('button', { name: 'Save' })); await settle(p, 1000); ok('message', /No such code/.test(await p.locator('body').innerText()), await foc(p))
    await z.fill('B3J 1S9'); await settle(p, 400); ok('message gone', !/No such code/.test(await p.locator('body').innerText()))
    await hit(p.getByRole('button', { name: 'Save' })); await settle(p, 1400); ok('saved', (await list(p)).includes('"city":"Halifax","region":"NS"'), await list(p)); console.log(await foc(p))
    // new, given up, then again
    await hit(p.getByRole('button', { name: 'New address' })); await settle(p, 900); await p.getByRole('combobox', { name: 'Street address' }).fill('548'); await settle(p, 700); await p.keyboard.press('Escape'); await settle(p, 500); ok('Escape shuts the list only', (await p.getByRole('dialog').count()) === 1 && (await p.getByRole('listbox').count()) === 0); await hit(p.getByRole('button', { name: 'Cancel' })); await settle(p, 900); console.log(await foc(p))
    await hit(p.getByRole('button', { name: 'New address' })); await settle(p, 900); console.log('new again', JSON.stringify(await vals(p))); await p.getByRole('combobox', { name: 'Street address' }).fill('548 m'); await settle(p, 700); await p.keyboard.press('ArrowDown'); await p.keyboard.press('Enter'); await p.keyboard.press('Tab'); await p.keyboard.type('Unit 9'); await settle(p, 900); v = await vals(p); ok('the second step fills while the apartment is written', JSON.stringify(v).includes('San Francisco') && JSON.stringify(v).includes('Unit 9'), JSON.stringify(v))
    await p.keyboard.press('Enter'); await settle(p, 1500); ok('sent by Enter', (await list(p)).includes('Unit 9'), await list(p))
    await hit(p.getByRole('tab', { name: 'Offers' }).or(p.getByRole('radio', { name: 'Offers' })).first()); await settle(p, 500); await hit(p.getByRole('button', { name: /Apply Shoes/ })); await settle(p, 800); ok('Not valid', /Not valid/.test(await p.locator('body').innerText()))
    await p.screenshot({ path: `${D}/acct-o${width}.png`, fullPage: true })
    await hit(p.getByRole('button', { name: /See the plans/ })); await settle(p, 900); await p.screenshot({ path: `${D}/acct-d${width}.png` })
    await hit(p.getByRole('button', { name: 'Choose Team' })); await settle(p, 1200); console.log('result', await foc(p)); await p.screenshot({ path: `${D}/acct-r${width}.png` }); await hit(p.getByRole('button', { name: 'Close' }).last()); await settle(p, 800); console.log('after', await foc(p), await p.getByRole('group', { name: /Gift/ }).innerText())
    ok('not wide', await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth)); await p.done()
  }
  if (process.env.PART === 'glass') for (const theme of ['light', 'dark']) { const p = await open('acct/Account', { width: 900, height: 844, theme, wait: 1500 }); await p.getByRole('button', { name: '77 Harbour Lane', exact: true }).click(); await settle(p, 3000); await p.screenshot({ path: `${D}/acct-s-${theme}.png` }); await p.keyboard.press('Escape'); await settle(p, 1500); await p.getByText('Offers').first().click(); await settle(p, 1000); await p.getByRole('button', { name: /See the plans/ }).click(); await settle(p, 3500); await p.screenshot({ path: `${D}/acct-g-${theme}.png` }); await p.done() }
}

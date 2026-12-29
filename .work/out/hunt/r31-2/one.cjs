const path = require('path'), O = __dirname
module.exports = async ({ open, ok, settle }) => {
  const out = (p) => p.locator('[data-out]').last().textContent()
  const wide = (p) => p.evaluate(() => document.documentElement.scrollWidth - innerWidth)
  const S = (n, f, o = {}) => (async () => { const p = await open('one/' + n, { nogl: true, ...o }); try { await f(p) } catch (e) { ok(n + ' ran', false, e.message.slice(0, 400)); await p.screenshot({ path: O + '/fail-' + n + '.png' }) } await p.done() })()
  await S('Rights', async (p) => {
    const row = (n) => p.getByRole('option', { name: n, exact: true })
    await row('Publish').click(); await row('Delete').click(); await row('Read').click()
    await p.getByRole('button', { name: 'Add' }).click(); await settle(p, 300)
    ok('added in order', (await p.locator('[data-transfer=to] [role=option]').allTextContents()).join() === 'Read,Comment,Edit,Publish,Delete', (await p.locator('[data-transfer=to] [role=option]').allTextContents()).join())
    await p.getByRole('button', { name: 'Save' }).click(); ok('sent', (await out(p)) === 'read,comment,edit,publish,delete', await out(p))
    await p.getByRole('button', { name: /editor|Role/ }).or(p.getByRole('combobox', { name: /Role/ })).first().click(); await settle(p, 300); await p.getByRole('option', { name: 'viewer' }).click(); await settle(p, 600)
    ok('other role', (await p.locator('[data-transfer=to] [role=option]').allTextContents()).join() === 'Read', (await p.locator('[data-transfer=to]').innerText()))
    console.log('   ticks kept:', await p.locator('[role=option][aria-selected=true]').allTextContents())
    await p.keyboard.press('Escape'); const f = p.getByRole('textbox').first(); await f.click(); await p.keyboard.type('co'); await settle(p, 200); console.log('   filter co:', await p.locator('[data-transfer=from] [role=option]').allTextContents())
    await p.keyboard.press('Tab'); await p.keyboard.press('Tab'); await p.keyboard.press('Space'); await settle(p, 100); console.log('   focus', await p.evaluate(() => document.activeElement.outerHTML.slice(0, 160)), await p.locator('[role=option][aria-selected=true]').allTextContents())
  })
  await S('Shift', async (p) => {
    await p.getByRole('button', { name: 'Saturday' }).tap(); await settle(p, 1300)
    ok('width', (await wide(p)) <= 0, await wide(p)); ok('late list', (await p.locator('[data-transfer=to] [role=option]').count()) === 2)
    await p.locator('[data-transfer=from] [role=option]').nth(1).tap(); await p.getByRole('button', { name: 'Add', exact: true }).tap(); await settle(p, 400); console.log('   on', await out(p))
    await p.getByLabel('New').fill('Zed'); await p.getByRole('button', { name: 'Add person' }).tap(); await settle(p, 300); ok('new one', (await p.locator('[data-transfer=from] [role=option]').first().textContent()).startsWith('Zed'))
    await p.screenshot({ path: O + '/shift.png' })
  }, { width: 390, height: 780, touch: true })
  await S('Car', async (p) => {
    const m = () => p.getByRole('meter').evaluateAll((a) => a.map((e) => e.getAttribute('aria-valuetext')).join('|'))
    console.log('  ', await m()); await p.getByRole('tab', { name: 'Range' }).or(p.getByRole('radio', { name: 'Range' })).first().click(); await settle(p, 900); console.log('  ', await m()); await p.getByRole('button', { name: 'Plug' }).click(); await settle(p, 1200); console.log('  ', await m()); await p.getByRole('button', { name: 'Plug' }).click(); await settle(p, 1200); console.log('  ', await m()); await p.screenshot({ path: O + '/car.png' })
  }, { width: 390 })
  for (const width of [1100, 700, 390]) await S('Landing', async (p) => {
    ok('w', (await wide(p)) <= 0); await p.getByLabel('Mail').fill('someone@example.com'); await p.getByRole('button', { name: 'Pro', exact: true }).click(); await settle(p, 400); ok('kept', (await p.getByLabel('Mail').inputValue()) === 'someone@example.com'); await p.screenshot({ path: O + `/bento-${width}.png`, fullPage: true })
  }, { width })
  await S('Shop', async (p) => {
    await p.getByLabel('Search the shop').click(); await p.keyboard.type('sock'); await p.getByRole('button', { name: 'Allow the film' }).click(); await settle(p, 500); console.log('   ask first', await p.locator('[data-glass-cookies]').innerText().then((s) => s.replace(/\n+/g, ' / ')))
    const ch = p.getByRole('button', { name: 'Choose' }); if (await ch.count()) { await ch.click(); await settle(p, 500) }
    await p.getByRole('switch', { name: 'Adverts' }).click(); await p.getByRole('button', { name: 'Save choice' }).click(); await settle(p, 600); ok('film', await p.locator('[data-film]').count() === 1, await out(p))
    await p.getByRole('button', { name: 'Cookies' }).click(); await settle(p, 500); await p.getByRole('button', { name: 'Only necessary' }).click(); await settle(p, 500); ok('no film', await p.locator('[data-film]').count() === 0, await out(p))
    await p.getByRole('button', { name: 'Forget' }).click(); await settle(p, 500); ok('asks', await p.locator('[data-glass-cookies]').count() === 1); await p.goBack().catch(() => {})
  })
  await S('Server', async (p) => {
    await p.getByRole('button', { name: 'Accept all' }).click(); await settle(p, 300); console.log('   while saving: card', await p.locator('[data-glass-cookies]').count()); await settle(p, 1200); ok('gone', await p.locator('[data-glass-cookies]').count() === 0, await out(p))
  })
  for (const width of [900, 360]) await S('Orders', async (p) => {
    const r = p.getByRole('article'); console.log((await r.innerText()).replace(/\n+/g, ' / ')); await p.getByRole('button', { name: 'Order B2' }).click(); await settle(p, 900); console.log((await r.innerText()).replace(/\n+/g, ' / ')); ok('w', (await wide(p)) <= 0); await p.screenshot({ path: O + `/orders-${width}.png`, fullPage: true })
    await p.emulateMedia({ media: 'print' }); await p.screenshot({ path: O + `/print-${width}.png`, fullPage: true })
  }, { width })
}

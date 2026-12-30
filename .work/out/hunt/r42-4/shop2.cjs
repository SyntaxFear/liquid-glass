module.exports = async ({ open, ok, settle }) => {
  const S = (process.env.S ?? 'late,keys,touch').split(',')
  const q = (c) => c.locator('input').first().inputValue()
  if (S.includes('late')) {
    const p = await open('shop2/Shop', { nogl: true, width: 1280, quiet: true, wait: 1700 }); const cart = p.getByRole('region', { name: 'Cart' }); const inc = cart.getByRole('button', { name: 'Increase' }).first()
    const seen = []; for (let i = 0; i < 4; i++) { await inc.click(); await settle(p, 500); seen.push(await q(cart)) } await settle(p, 1800); console.log('every 550 ms', seen.join(), 'end', await q(cart), (await p.evaluate(() => window.log)).join('; ')); await p.done()
  }
  if (S.includes('keys')) {
    const p = await open('shop2/Shop', { nogl: true, width: 1280, quiet: true, wait: 1700 }); const at = () => p.evaluate(() => { const a = document.activeElement; const r = a.getBoundingClientRect(); return (a.getAttribute('aria-label') || a.innerText || a.getAttribute('aria-labelledby') || a.tagName).replace(/\s+/g, ' ').slice(0, 40) + ` @${Math.round(r.top)}` })
    const list = []; for (let i = 0; i < 40; i++) { await p.keyboard.press('Tab'); list.push(await at()) } console.log(list.join(' > '))
    await p.locator('header button', { hasText: 'Cart' }).focus(); await p.keyboard.press('Enter'); await settle(p, 900); const s = p.getByRole('dialog'); console.log('open', await at())
    for (let i = 0; i < 3; i++) { await p.keyboard.press('Tab'); console.log(await at()) }
    const f = s.locator('input').first(); await f.focus(); await p.keyboard.press('Control+A'); await p.keyboard.type('12', { delay: 60 }); await settle(p, 1400); console.log('typed', await f.inputValue(), await p.evaluate(() => window.log.join('; '))); await p.keyboard.press('Control+A'); await p.keyboard.press('Backspace'); await settle(p, 300); await p.keyboard.press('Tab'); await settle(p, 300); console.log('emptied and left', await f.inputValue())
    await s.getByRole('button', { name: 'Remove Enamel mug' }).focus(); await p.keyboard.press('Enter'); await settle(p, 1300); await p.keyboard.press('Enter'); await settle(p, 1800); console.log('removed', await at()); await p.keyboard.press('Enter'); await settle(p, 1800); console.log('last removed', await at(), (await s.innerText()).replace(/\s+/g, ' ')); await p.keyboard.press('Escape'); await settle(p, 700); console.log('shut', await at()); await p.done()
  }
  if (S.includes('touch')) {
    const p = await open('shop2/Shop', { nogl: true, width: 390, height: 780, touch: true, quiet: true, wait: 1700 })
    console.log('wide', await p.evaluate(() => document.documentElement.scrollWidth)); await p.getByRole('button', { name: 'Follow', exact: true }).tap(); await settle(p, 900); console.log(await p.getByRole('button', { name: 'Follow', exact: true }).innerText())
    await p.getByRole('radio', { name: 'Trail' }).tap(); await settle(p, 500); await p.getByRole('button', { name: 'Add Rope, 60 m' }).tap(); await settle(p, 1200); await p.getByRole('button', { name: 'See it' }).tap(); await settle(p, 1200); const s = p.getByRole('dialog', { name: 'Cart' }); console.log((await s.innerText()).replace(/\s+/g, ' ')); console.log('kb focus', await p.evaluate(() => document.activeElement.tagName + document.activeElement.getAttribute('role')))
    await s.getByRole('button', { name: 'Check out' }).tap(); await settle(p, 400); console.log('busy inert', await s.locator('[inert]').count()); await settle(p, 1200); await s.locator('button').last().tap(); await settle(p, 4200); console.log((await s.innerText()).replace(/\s+/g, ' '))
    await p.keyboard.press('Escape'); await settle(p, 800); await p.evaluate(() => scrollTo(0, 1e5)); await settle(p, 400); const g = p.getByRole('button', { name: 'Help' }); await g.tap(); await settle(p, 500); const r = await p.getByRole('link', { name: 'Delivery' }).boundingBox(); console.log('link', JSON.stringify(r)); await p.getByRole('radio', { name: 'Dark' }).tap(); await settle(p, 300); await p.reload(); await settle(p, 1500); console.log('kept', await p.evaluate(() => document.documentElement.dataset.theme)); await p.done()
  }
}

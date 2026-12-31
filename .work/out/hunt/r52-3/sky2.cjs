// the foot of the page, the theme; then the whole by keys
const { said, F, shot } = require('./h.cjs')
module.exports = async ({ open, ok, settle }) => {
  const p = await open('sky/Sky', { nogl: true, width: 1280, height: 860, wait: 1200 }), L = console.log
  const k = async (...a) => { for (const x of a) { await p.keyboard.press(x); await settle(p, 130) } }
  const foot = p.locator('footer').last(), T = () => p.evaluate(() => document.documentElement.dataset.theme + ' ' + document.documentElement.className + ' ' + localStorage.theme)
  await foot.scrollIntoViewIfNeeded(); await foot.getByRole('radio', { name: 'Dark' }).click(); await settle(p, 500); L(await T()); await shot(p, 'b1')
  await foot.getByRole('button', { name: 'Members' }).click(); await settle(p, 800); await shot(p, 'b2'); L(await F(p)); await k('Escape'); await settle(p, 600); L('back to', await F(p))
  await foot.getByRole('link', { name: 'Visit' }).click(); await settle(p, 600); L(await F(p), await p.evaluate(() => scrollY), await foot.locator('[aria-current]').allInnerTexts()); await shot(p, 'b3')
  await p.getByRole('button', { name: 'Switch to light' }).click(); await settle(p, 500); L(await T(), await foot.getByRole('radio', { checked: true }).getAttribute('aria-label')); await p.reload(); await settle(p, 1500); L('reloaded', await T())
  await foot.getByRole('radio', { name: 'System' }).focus(); L(await F(p))
  // keys alone
  await p.evaluate(() => { document.activeElement.blur(); scrollTo(0, 0) }); const way = []; for (let i = 0; i < 26; i++) { await k('Tab'); way.push(await F(p)) } L(way)
  await p.getByRole('button', { name: /Otto/ }).focus(); await k('Enter'); await settle(p, 900); L(await said(p), await F(p)); await k('Space'); await settle(p, 200); await k('Tab', 'Tab'); L(await F(p)); await k('Escape'); await settle(p, 900); L('shut', await said(p), await F(p), await p.getByRole('button', { name: /Otto/ }).getAttribute('aria-label')); await shot(p, 'b4')
  await k('Tab'); L(await F(p)); await k('Enter'); await settle(p, 900); L('from a card', await F(p), await p.getByRole('heading', { level: 1 }).innerText())
  await p.getByRole('checkbox', { name: /^A 1/ }).focus(); await k('Space', 'ArrowRight', 'Space', 'ArrowRight', 'ArrowDown', 'Enter'); L(await said(p), await F(p)); await k('Tab'); L(await F(p)); await k('Enter'); await settle(p, 900); L(await F(p), await p.getByRole('dialog').count()); way.length = 0; for (let i = 0; i < 8; i++) { await k('Tab'); way.push(await F(p)) } L(way)
  await p.getByRole('button', { name: 'Add a star map' }).focus(); await k('Enter'); await settle(p, 500); await p.getByRole('button', { name: 'Remove Star map' }).focus(); await k('Enter'); await settle(p, 1000); L('removed', await said(p), await F(p)); await k('Enter'); await settle(p, 1000); L('emptied', await said(p), await F(p), (await p.getByRole('dialog').innerText()).slice(0, 80)); await shot(p, 'b5'); await k('Tab'); L(await F(p)); await k('Enter'); await settle(p, 900); L('on', await F(p), await p.getByTestId('sum').innerText())
  await p.done()
}

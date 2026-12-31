// 390 px with a finger, dark in the middle
const { said, F, shot } = require('./h.cjs')
module.exports = async ({ open, ok, settle }) => {
  const p = await open('sky/Sky', { nogl: true, width: 390, height: 780, touch: true, wait: 1200 }), L = console.log
  const wide = async (t) => { const v = await p.evaluate(() => [document.documentElement.scrollWidth, innerWidth]); if (v[0] > v[1]) ok('no wider than the phone: ' + t, false, String(v)) }
  const foot = p.locator('footer').last()
  await shot(p, 'c1'); await wide('home')
  await p.getByRole('button', { name: /Nino/ }).tap(); await settle(p, 900); await shot(p, 'c2')
  const cdp = await p.context().newCDPSession(p); const swipe = async (x1, y1, x2, y2, n = 8) => { await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: x1, y: y1 }] }); for (let i = 1; i <= n; i++) { await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: x1 + (x2 - x1) * i / n, y: y1 + (y2 - y1) * i / n }] }); await settle(p, 16) } await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }) }
  await swipe(320, 400, 60, 400); await settle(p, 900); L('swept', await said(p)); await shot(p, 'c3'); await swipe(200, 300, 200, 700); await settle(p, 900); L('pulled', await said(p), await p.getByRole('dialog').count())
  await p.evaluate(() => scrollTo(0, 0)); await swipe(200, 500, 200, 250); await settle(p, 700); L('scrolled over a tilting card', await p.evaluate(() => scrollY)); await shot(p, 'c4')
  await foot.scrollIntoViewIfNeeded(); await p.evaluate(() => scrollTo(0, 9e9)); await settle(p, 400); await shot(p, 'c5'); await foot.getByRole('button', { name: 'House' }).tap(); await settle(p, 600); await shot(p, 'c6'); await foot.getByRole('link', { name: 'One polar night' }).tap(); await settle(p, 900); L(await p.getByRole('heading', { level: 1 }).innerText(), await p.evaluate(() => scrollY), 'current', await foot.locator('[aria-current]').allInnerTexts()); await shot(p, 'c7'); await wide('seats')
  await p.getByRole('checkbox', { name: /^B 4/ }).tap(); await p.getByRole('checkbox', { name: /^B 5/ }).tap(); await p.getByRole('checkbox', { name: /^B 4/ }).tap(); await settle(p, 300); L(await said(p)); await p.getByRole('button', { name: 'Put in the bag' }).tap(); await settle(p, 1000); await shot(p, 'c8'); await wide('bag')
  await p.getByRole('button', { name: 'Add a star map' }).tap(); await settle(p, 600)
  const row = await p.getByText('Star map', { exact: true }).boundingBox(); await swipe(row.x + 200, row.y + 10, row.x + 20, row.y + 12, 10); await settle(p, 900); L('drawn aside', await said(p)); await shot(p, 'c9')
  await p.evaluate(() => (document.documentElement.dataset.theme = 'dark')); await settle(p, 500); await shot(p, 'c10')
  await p.getByRole('button', { name: 'Check out' }).tap(); await settle(p, 1100); await shot(p, 'c11'); await p.getByRole('button', { name: 'Continue with the member card' }).tap(); await settle(p, 1800); L(await F(p)); await p.getByRole('dialog').getByRole('button', { name: 'Check out' }).tap(); await settle(p, 1100); await shot(p, 'c12'); await p.getByRole('dialog').getByRole('button', { name: /Try again/ }).or(p.getByRole('button', { name: 'Check out' })).first().tap(); await settle(p, 2600); await shot(p, 'c13'); L('dialogs', await p.getByRole('dialog').count())
  await p.done()
}

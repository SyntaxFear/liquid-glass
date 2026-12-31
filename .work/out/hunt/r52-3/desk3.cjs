const { said, F, shot } = require('./h.cjs'); const { swipe } = require('./touch.cjs')
module.exports = async ({ open, ok, settle }) => {
  const p = await open('desk/Desk', { nogl: true, width: 390, height: 780, touch: true, wait: 1200 }), L = console.log
  const b = (n) => p.getByRole('button', { name: n }); const wide = async (t) => { const v = await p.evaluate(() => [document.documentElement.scrollWidth, innerWidth]); if (v[0] > v[1]) ok('no wider: ' + t, false, String(v)) }
  const nav = async (n) => { await p.evaluate(() => scrollTo(0, 0)); await settle(p, 300); await p.getByRole('button', { name: /sidebar/i }).first().tap(); await settle(p, 600); await p.getByRole('button', { name: n, exact: true }).or(p.getByRole('button', { name: new RegExp('^' + n) })).first().tap(); await settle(p, 900) }
  await shot(p, 'g1'); await wide('plan')
  const r = async (i) => p.locator(`rect[data-one="${i}"][data-mark=bar]`).first().boundingBox()
  let q = await r(0); L(q); await swipe(p, q.x + 15, q.y + 8, q.x + 90, q.y + 8, { hold: 700, end: false }); await shot(p, 'g2'); await swipe.call; await p.cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); await settle(p, 900); L('dragged', await said(p), await r(0)); await shot(p, 'g3')
  q = await r(1); const y0 = await p.evaluate(() => scrollY); await swipe(p, q.x + 10, q.y + 8, q.x + 12, q.y - 180); await settle(p, 600); L('scrolled', y0, await p.evaluate(() => scrollY), await said(p))
  await p.evaluate(() => scrollTo(0, 0)); await b('Undo').last().tap().catch(() => L('no undo any more')); await settle(p, 600)
  await b('Gazelle, new chain').last().tap(); await settle(p, 700); await shot(p, 'g4'); await wide('job'); await b('Work out').tap(); await settle(p, 800); await shot(p, 'g5')
  const c = p.getByRole('dialog'); for (const n of ['8', 'Times', '5', 'Equals']) await c.getByRole('button', { name: n, exact: true }).tap().catch(async () => L('no', n, await c.getByRole('button').evaluateAll((a) => a.map((x) => x.ariaLabel || x.textContent)))); await settle(p, 500); L(await said(p), await p.getByTestId('tape').innerText()); await p.touchscreen.tap(200, 740); await settle(p, 700); L('shut', await c.count(), await p.locator('input[inputmode]').first().inputValue()); await shot(p, 'g6')
  await swipe(p, 200, 650, 200, 350); await settle(p, 700); await shot(p, 'g7'); await b('This week').tap(); await settle(p, 600)
  await nav('Parts'); await shot(p, 'g8'); await wide('parts'); await p.getByText('Wheels', { exact: true }).tap(); await settle(p, 900); await p.getByRole('checkbox', { name: /Tyre/ }).tap(); await p.getByRole('checkbox', { name: /Brake pads/ }).tap(); await settle(p, 700); L(await said(p)); await shot(p, 'g9'); await p.evaluate(() => scrollTo(0, 9e9)); await settle(p, 500); await shot(p, 'g10'); await b('Increase').first().tap(); await settle(p, 300); await b('Check out').tap(); await settle(p, 1100); L(await said(p)); await shot(p, 'g11')
  await nav('Settings'); await shot(p, 'g12'); await wide('settings'); await b('New job').last().tap(); await settle(p, 400); await shot(p, 'g13'); await p.touchscreen.tap(100, 700); await settle(p, 400); L(await F(p)); await nav('Plan'); await p.evaluate(() => { document.documentElement.dataset.theme = 'dark' }); await settle(p, 400); await b(/New job/).first().tap(); await settle(p, 900); await shot(p, 'g14')
  await p.done()
}

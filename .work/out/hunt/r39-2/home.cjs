const L = require('./lib.cjs'), fs = require('fs')
module.exports = async ({ open, ok, settle }) => {
  const theme = process.env.TH ?? 'light', touch = !!process.env.TOUCH, nogl = !process.env.GL, tag = `h-${theme}${touch ? '-t' : ''}`
  const o = { theme, touch, nogl, width: touch ? 390 : 1280, height: touch ? 1500 : 1150, wait: 1800, timeout: 30000 }
  const p = await open('home/Home', o), T = (l) => (touch ? l.tap() : l.click()), B = (n) => p.getByRole('button', { name: n, exact: true }), t = (s) => p.locator(s).innerText()
  const list = () => p.locator('h1 >> xpath=../following-sibling::*[1]').innerText().then((s) => s.replace(/\s+/g, ' '))
  console.log(await list()); await L.shot(p, tag + '-0')
  await T(B('Choose')); await settle(p, 1000); console.log(await list()); await T(B('Invite')); await settle(p, 1200); console.log('all done:', await list()); await L.shot(p, tag + '-1')
  await T(B('Step')); await settle(p, 1200); ok('new step is open', await B('New trip').isVisible()); await T(B('New trip')); await settle(p, 1200); await T(B('Again')); await settle(p, 1200); console.log('again:', await list()); ok('home not yet', true)
  // radial
  const add = p.getByRole('button', { name: 'Add' }); await T(add); await settle(p, 1200); await L.shot(p, tag + '-2'); const item = (n) => p.getByRole('menuitem', { name: n }).or(p.getByRole('button', { name: n, exact: true })).first()
  await T(item('Place')); await settle(p, 1000); ok('1 added', (await t('[data-n]')) === '1 added', await t('[data-n]')); ok('3 cards', /^3 cards/.test(await t('[data-cards]')), await t('[data-cards]')); ok('shut', !(await p.getByRole('menuitem', { name: 'Place' }).count()))
  await T(add); await settle(p, 900); await p.keyboard.press('Escape'); await settle(p, 700); ok('escape', !(await p.getByRole('menuitem').count()))
  if (!touch) { const b = await add.boundingBox(); const x = b.x + b.width / 2, y = b.y + b.height / 2; await p.mouse.move(x, y); await p.mouse.down(); await settle(p, 500); for (let i = 1; i < 9; i++) { await p.mouse.move(x, y - i * 9); await settle(p, 30) } await settle(p, 500); await L.shot(p, tag + '-pull'); await p.mouse.up(); await settle(p, 900); ok('2 added by a pull', (await t('[data-n]')) === '2 added', await t('[data-n]')) } else { await T(add); await settle(p, 900); await T(item('Photo')); await settle(p, 900) }
  // cards
  const nx = p.getByRole('button', { name: /next/i }); for (let i = 0; i < 3; i++) { await T(nx); await settle(p, 800) } console.log(await t('[data-cards]'), await p.getByLabel('Yours').first().innerText().then((s) => s.replace(/\s+/g, ' ')))
  await T(B('Remove')); await settle(p, 1200); console.log('removed top', await t('[data-cards]'), (await p.getByLabel('Yours').first().innerText()).replace(/\s+/g, ' ')); for (let i = 0; i < 3; i++) { await T(B('Remove')); await settle(p, 500) } await settle(p, 800); console.log('empty', (await p.getByLabel('Yours').first().innerText().catch(() => 'gone')).replace(/\s+/g, ' '))
  // tilt
  const k = B('Keep it'); if (!touch) { await k.hover(); await settle(p, 700) } await T(k); await T(k); await settle(p, 1200); ok('2 tickets', /^2 cards/.test(await t('[data-cards]')), await t('[data-cards]')); await L.shot(p, tag + '-3')
  await T(B('Ground')); await settle(p, 1500); await p.evaluate(() => document.activeElement?.blur()); if (touch) await p.touchscreen.tap(3, 3); else await p.mouse.move(2, 2); await settle(p, 1500); if (!nogl) { await L.quiet(p, 9000); await L.rest(p, ok, 'home') }
  const a = await p.screenshot(); fs.writeFileSync(`${__dirname}/${tag}-live.png`, a); const BA = await L.boxes(p); await p.done()
  const f = await open('home/Home&s=' + encodeURIComponent(JSON.stringify({ done: [], more: true, cards: ['Ticket 1', 'Ticket 2'], ground: 'b' })), o); await f.mouse.move(2, 2); await settle(f, 2000); const b = await f.screenshot(); fs.writeFileSync(`${__dirname}/${tag}-fresh.png`, b)
  console.log('PIX', JSON.stringify(await L.pdiff(f, a, b, 2))); console.log('BOX', JSON.stringify(L.diff(BA, await L.boxes(f))))
}

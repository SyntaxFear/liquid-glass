const D = __dirname
module.exports = async ({ open, ok, settle }) => {
  const foc = (p) => p.evaluate(() => `${document.activeElement.tagName} ${document.activeElement.getAttribute('aria-label') ?? ''} ${document.activeElement.textContent.slice(0, 20)}`)
  let p = await open('f/Story', { touch: true, width: 390, height: 780 })
  const say = () => p.evaluate(() => [...document.querySelectorAll('[role=dialog] [role=status]')].map((e) => e.textContent).join('|'))
  const cdp = await p.context().newCDPSession(p), t = (type, x, y) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y }] })
  const swipe = async (x0, y0, x1, y1) => { await t('touchStart', x0, y0); for (let i = 1; i < 7; i++) { await t('touchMove', x0 + (x1 - x0) * i / 6, y0 + (y1 - y0) * i / 6); await settle(p, 16) } await t('touchEnd') }
  await p.getByRole('button', { name: /Ana/ }).tap(); await settle(p, 900); await p.getByRole('button', { name: 'Pause' }).tap(); await settle(p, 200); console.log('phone', await say()); await p.touchscreen.tap(300, 400); await settle(p, 400); console.log('tap on', await say()); await p.touchscreen.tap(40, 400); await settle(p, 400); console.log('tap back', await say())
  await swipe(320, 400, 80, 400); await settle(p, 800); console.log('swiped', await say()); await p.screenshot({ path: D + '/s3.png' }); await swipe(200, 300, 200, 560); await settle(p, 900); console.log('pulled', await p.getByRole('dialog').count()); await p.done()
  p = await open('f/Apps', {}); await p.getByRole('button', { name: 'Apps' }).click(); await settle(p, 700); console.log('apps', await foc(p)); await p.keyboard.press('ArrowDown'); console.log(await foc(p)); await p.keyboard.press('Enter'); await settle(p, 600); console.log('chosen', await p.textContent('[data-log]'), await foc(p)); await p.getByRole('button', { name: 'Apps' }).click(); await settle(p, 700); await p.screenshot({ path: D + '/ap.png' }); await p.done()
  p = await open('f/Bat', {}); await p.screenshot({ path: D + '/b1.png' }); await p.click('[data-up]'); await settle(p, 1500); await p.screenshot({ path: D + '/b2.png' }); await p.click('[data-none]'); await settle(p, 900); await p.screenshot({ path: D + '/b3.png' }); await p.done()
  p = await open('f/Votes', { nogl: true, height: 900 }); const L = (k, i) => p.locator(`[data-${k}] label`).nth(i)
  await L('a', 0).click({ force: true }); await settle(p, 500); await L('a', 1).click({ force: true }); await L('b', 0).click({ force: true }); await L('b', 1).click({ force: true }); await settle(p, 600); await L('b', 0).click({ force: true }); await L('c', 2).click({ force: true }); await settle(p, 900); console.log('votes', await p.textContent('[data-log]')); await p.screenshot({ path: D + '/v1.png' }); await p.done()
  for (const o of [{ nogl: true }, { theme: 'dark', touch: true, width: 390 }]) {
    p = await open('f/Rad', o); const b = await p.getByRole('button', { name: 'Add' }).boundingBox(), x = b.x + 24, y = b.y + 24
    if (o.touch) await p.touchscreen.tap(x, y); else await p.mouse.click(x, y)
    await settle(p, 1200); await p.screenshot({ path: `${D}/r${o.touch ? 2 : 1}.png` }); const n = await p.getByRole('menuitem', { name: 'Note' }).boundingBox(); if (o.touch) await p.touchscreen.tap(n.x + 24, n.y + 24); else await p.mouse.click(n.x + 24, n.y + 24); await settle(p, 900); console.log('radial', await p.textContent('[data-log]'), await foc(p))
    if (!o.touch) { await p.mouse.move(x, y); await p.mouse.down(); await p.mouse.move(x, y - 60, { steps: 6 }); await p.mouse.up(); await settle(p, 700); await p.keyboard.press('Enter'); await settle(p, 500); await p.keyboard.type('d'); await p.keyboard.press('Enter'); await settle(p, 700); console.log(await p.textContent('[data-log]'), await foc(p)); await p.keyboard.press('Escape'); await settle(p, 600); console.log('back', await foc(p)) }
    await p.done() }
}

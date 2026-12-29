const D = __dirname
module.exports = async ({ open, ok, settle }) => {
  let p = await open('e/Play', { nogl: true, height: 900 }); await p.evaluate(() => (HTMLMediaElement.prototype.play0 = 1))
  const st = () => p.evaluate(() => { const a = document.querySelector('audio'); return `${a.paused ? 'paused' : 'plays'} ${a.currentTime.toFixed(1)} row=${document.querySelector('[data-selected]')?.textContent.slice(0, 12)} log=${document.querySelector('[data-log]').textContent}` })
  const row = (n) => p.locator('[data-glass-item-row]').filter({ hasText: n }).first()
  await row('Two').click(); await settle(p, 500); console.log('press two', await st()); await settle(p, 2300); console.log('goes on', await st())
  await row('Three').click(); await settle(p, 300); console.log('press three', await st())
  await row('Four').getByRole('button', { name: /More/ }).click(); await settle(p, 400); await p.getByRole('menuitem', { name: 'Remove' }).click(); await settle(p, 500); console.log('removed four', await st())
  await p.getByRole('button', { name: 'Next', exact: true }).first().click(); await settle(p, 300); console.log('next', await st())
  await p.getByRole('button', { name: 'Shuffle' }).click(); await p.getByRole('button', { name: 'Repeat' }).click(); await settle(p, 200); await p.screenshot({ path: D + '/p1.png' }); await p.done()
  p = await open('e/Play', { touch: true, width: 390, height: 900, theme: 'dark' }); await settle(p, 1200); await p.screenshot({ path: D + '/p2.png' }); await p.done()

  p = await open('e/Cookies', { nogl: true }); await settle(p, 500); await p.screenshot({ path: D + '/c1.png' })
  const foc = () => p.evaluate(() => `${document.activeElement.tagName} ${document.activeElement.textContent.slice(0, 30)} ${document.activeElement.getAttribute('aria-label') ?? ''}`)
  await p.keyboard.press('Tab'); console.log('tab', await foc())
  await p.getByRole('button', { name: 'Dialog' }).click(); await settle(p, 600); await p.getByLabel('mail').fill('x'); await p.screenshot({ path: D + '/c2.png' }); await p.keyboard.press('Escape'); await settle(p, 600); console.log('dialogs left', await p.getByRole('dialog').count(), await p.textContent('[data-c]'))
  await p.getByRole('button', { name: 'Choose' }).click(); await settle(p, 600); console.log('choose', await foc()); await p.keyboard.press('Space'); await settle(p, 300); await p.getByRole('button', { name: 'Save choice' }).click(); await settle(p, 500); console.log('saved', await p.textContent('[data-c]'))
  await p.getByRole('button', { name: 'Cookies' }).click(); await settle(p, 600); await p.screenshot({ path: D + '/c3.png' }); await p.keyboard.press('Escape'); await settle(p, 500); console.log('esc', await p.textContent('[data-c]'), await foc())
  await p.reload(); await settle(p, 1500); console.log('reload', await p.getByRole('dialog').count(), await p.textContent('[data-c]')); await p.getByRole('button', { name: 'Forget' }).click(); await settle(p, 500); console.log('forgot', await p.getByRole('dialog').count()); await p.done()

  p = await open('e/Stick', {}); await settle(p, 500); const b = await p.getByRole('slider').first().boundingBox(), cx = b.x + b.width / 2, cy = b.y + b.height / 2
  await p.mouse.move(cx, cy); await p.mouse.down(); await p.mouse.move(cx + 30, cy - 20, { steps: 4 }); await settle(p, 400); console.log('stick', await p.textContent('[data-v]'), +await p.textContent('[data-n]') > 2); await p.screenshot({ path: D + '/j1.png' }); await p.mouse.up(); await settle(p, 300); const n = await p.textContent('[data-n]'); await settle(p, 200); ok('still', n === await p.textContent('[data-n]') && await p.textContent('[data-v]') === '0,0')
  await p.keyboard.down('ArrowUp'); await settle(p, 200); await p.keyboard.down('ArrowRight'); await settle(p, 100); console.log('keys', await p.textContent('[data-v]')); await p.keyboard.up('ArrowUp'); await p.keyboard.up('ArrowRight'); await settle(p, 100); ok('keys end', await p.textContent('[data-v]') === '0,0'); await p.done()
}

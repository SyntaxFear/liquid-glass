const D = __dirname
module.exports = async ({ open, ok, settle }) => {
  let p = await open('b/Icon', { nogl: true }); await p.click('text=send'); await settle(p, 200); ok('error shown', await p.getByText('Take one.').first().isVisible())
  await p.getByRole('button', { name: /Icon/ }).click(); await settle(p, 600); await p.getByRole('gridcell').nth(1).click(); await settle(p, 700); console.log('err now', await p.getByText('Take one.').count()); await p.click('text=send'); await settle(p, 200); ok('sent', (await p.textContent('output')) === 'two', await p.textContent('output')); await p.done()
  p = await open('b/Wall', { nogl: true }); await settle(p, 2500); await p.screenshot({ path: D + '/wall.png' }); await p.done()
  p = await open('b/Side', { nogl: true, width: 420 }); await p.screenshot({ path: D + '/side.png' }); await p.done()
  for (const width of [320, 390]) { p = await open('b/Four', { nogl: true, touch: true, width, height: 400 }); await p.screenshot({ path: `${D}/four${width}.png` }); ok('no wider', await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth)); await p.done() }
  p = await open('b/Dur', { nogl: true, height: 1000 }); await settle(p, 800)
  const log = () => p.textContent('[data-log]')
  const w = (a, i) => p.locator(`[data-${a}] [data-wheel]`).nth(i)
  await w('a', 0).focus(); await p.keyboard.press('ArrowDown'); await settle(p, 400); await p.keyboard.press('ArrowRight'); await p.keyboard.type('15'); await settle(p, 1500); console.log('a', await log())
  await w('b', 0).focus(); await p.keyboard.press('End'); await settle(p, 700); console.log('b end', await log()); await p.keyboard.press('Home'); await settle(p, 700); console.log('b home', await log())
  const box = await w('a', 1).boundingBox(); await p.mouse.move(box.x + box.width / 2, box.y + box.height / 2); await p.mouse.wheel(0, 40); await settle(p, 900); console.log('wheel', await log())
  await p.mouse.click(box.x + box.width / 2, box.y + box.height / 2 + 40); await settle(p, 900); console.log('tap', await log())
  await p.click('[data-zero]'); await settle(p, 900); await p.screenshot({ path: D + '/dur.png' })
  await p.click('[data-send]'); await settle(p, 300); console.log('invalid', await p.getByText('Say how long.').count(), await p.evaluate(() => document.activeElement.closest('[data-c]') !== null))
  const c = await w('c', 0).boundingBox(); await p.mouse.move(c.x + c.width / 2, c.y + c.height / 2); await p.mouse.down(); await p.mouse.move(c.x + c.width / 2, c.y + c.height / 2 - 60, { steps: 6 }); await p.mouse.up(); await settle(p, 1500)
  await p.click('[data-send]'); await settle(p, 300); console.log('sent', await p.textContent('[data-sent]'), await log())
  await p.click('[data-reset]'); await settle(p, 700); await p.screenshot({ path: D + '/dur2.png' }); await p.click('[data-null]'); await settle(p, 500); await p.screenshot({ path: D + '/dur3.png' }); await p.done()
}

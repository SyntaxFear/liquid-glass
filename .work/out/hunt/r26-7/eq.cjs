const O = '/home/user/liquid-glass/.work/out/hunt/r26-7/'
module.exports = async ({ open, ok, settle }) => {
  let p = await open('eq/Sound', { height: 640 }); const n = () => p.textContent('#name')
  const pad = p.locator('[data-carousel-no-drag]').first(); let b = await pad.boundingBox(); const X = (i) => b.x + b.width * (i + 0.5) / 5
  await p.mouse.move(X(1), b.y + b.height / 2); await p.mouse.down(); await p.mouse.move(X(1) + 60, b.y + 30, { steps: 5 }); await settle(p, 600); await p.screenshot({ path: O + 'd1.png' }); await p.mouse.up(); await settle(p, 300); console.log(await n())
  await p.getByRole('button', { name: 'bass' }).click(); await settle(p, 900); console.log(await n()); await p.screenshot({ path: O + 'd2.png' })
  await p.locator('input[type=range]').nth(0).focus(); for (const k of ['ArrowRight', 'ArrowRight', 'ArrowUp', 'ArrowUp', 'PageDown']) await p.keyboard.press(k); await settle(p, 300); console.log('keys', await n(), await p.evaluate(() => document.activeElement.getAttribute('aria-valuetext')))
  await p.mouse.dblclick(X(0), b.y + 15); await settle(p, 400); console.log('dbl', await n())
  await p.getByRole('button', { name: 'Save' }).click(); await settle(p, 300); console.log(await p.textContent('#got')); await p.reload(); await settle(p, 900); console.log('reload', await n()); await p.getByRole('button', { name: 'Reset' }).click(); await settle(p, 300); console.log('reset', await n()); await p.done()
  p = await open('eq/Sound', { width: 390, height: 700, touch: true, theme: 'dark' }); b = await p.locator('[data-carousel-no-drag]').first().boundingBox(); await p.touchscreen.tap(X(3), b.y + 40); await settle(p, 1200); await p.screenshot({ path: O + 'd3.png' }); console.log('tap', await p.textContent('#name')); await p.done()
  p = await open('eq/EqDemos', { width: 390, height: 1300, touch: true, nogl: true }); await p.screenshot({ path: O + 'd4.png' }); await p.done()
}

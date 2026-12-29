const O = '/home/user/liquid-glass/.work/out/hunt/r27-7/'
module.exports = async ({ open, ok, settle }) => {
  let p = await open('tm/Tree', { height: 620, width: 700, wait: 2500 }); const say = () => p.evaluate(() => [...document.querySelectorAll('[role=status],[aria-live]')].map((e) => e.textContent).filter(Boolean).join('/') + ' # ' + document.activeElement.getAttribute('aria-valuetext'))
  const a = p.locator('[aria-label="Disk"]').last(), box = await a.boundingBox(); await p.mouse.move(box.x + 60, box.y + 80); await settle(p, 1200); await p.screenshot({ path: O + 'v1.png', timeout: 40000 })
  await p.evaluate(() => document.querySelector('#new').click()); await settle(p, 1800); await p.mouse.move(5, 5); await settle(p, 500); await a.focus(); await p.keyboard.press('ArrowRight'); await settle(p, 900); await p.screenshot({ path: O + 'v2.png', timeout: 40000 }); console.log(await say()); await p.keyboard.press('End'); await settle(p, 500); console.log(await say()); await p.done()
  p = await open('tm/Tree', { nogl: true, height: 700, width: 390, theme: 'dark', touch: true, wait: 1500 }); const b = await p.locator('[aria-label="Disk"]').last().boundingBox(); await p.touchscreen.tap(b.x + 300, b.y + 250); await settle(p, 900); await p.screenshot({ path: O + 'v3.png' }); await p.done()
}

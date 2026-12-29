const O = '/home/user/liquid-glass/.work/out/hunt/r27-7/'
module.exports = async ({ open, ok, settle }) => {
  let p = await open('k/Center', { nogl: true, height: 800 }); const foc = () => p.evaluate(() => { const a = document.activeElement; return `${a.tagName} ${a.getAttribute('aria-label') ?? ''} ${(a.innerText ?? '').slice(0, 24)}` })
  await p.click('text=Quick'); await settle(p, 800); console.log('in', await foc()); const s = p.locator('[role=dialog]').getByRole('slider', { name: 'Brightness' }); await s.focus(); await p.keyboard.press('ArrowUp'); await settle(p, 200); console.log('v', await p.evaluate(() => v)); await p.keyboard.press('Escape'); await settle(p, 700); console.log('out', await foc(), await p.locator('[role=dialog]').count()); await p.done()
  p = await open('k/Walk', { height: 700, width: 600, wait: 2500 }); await p.evaluate(() => [...document.querySelectorAll('button')].find((b) => /Share/.test(b.innerText)).click()); await settle(p, 3500); await p.screenshot({ path: O + 'k1.png', timeout: 40000 }); await p.done()
  for (const [i, n] of ['Disk', 'Tree'].entries()) { p = await open('k/' + n, { theme: 'dark', height: 700, width: 700, wait: 3000 }); await p.screenshot({ path: O + `k${i + 2}.png`, timeout: 40000 }); await p.done() }
}

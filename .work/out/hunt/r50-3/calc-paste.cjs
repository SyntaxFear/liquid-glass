module.exports = async ({ open, ok, settle }) => {
  const big = (p) => p.locator('[role=group] .font-semibold.tracking-tight').innerText()
  const p = await open('a/CalcUsage', { nogl: true, wait: 500 })
  // a number copied out of it by real keys, then Tab into a fresh one and pasted by real keys
  await p.keyboard.press('Tab'); await p.keyboard.type('90'); await p.keyboard.press('Control+c'); await p.keyboard.press('Delete'); await p.keyboard.press('Tab'); await p.keyboard.press('Shift+Tab')
  await p.keyboard.press('Control+v'); ok('pasted', (await big(p)) === '90', await big(p)); await p.keyboard.press('Enter'); ok('Enter after a paste keeps the number', (await big(p)) === '90', await big(p))
  await p.keyboard.type('+10'); await p.keyboard.press('Enter'); ok('and goes on', (await big(p)) === '100', await big(p))
  // what must stay: somebody who walked presses the key
  await p.keyboard.press('Delete'); await p.keyboard.press('End'); await p.keyboard.press('ArrowLeft'); await p.keyboard.press('ArrowLeft'); await p.keyboard.press('ArrowUp'); const at = await p.evaluate(() => document.activeElement.textContent); await p.keyboard.press('Enter'); ok('walked: Enter presses the key', (await big(p)) === at, at + ' ' + (await big(p)))
  await p.done()
}

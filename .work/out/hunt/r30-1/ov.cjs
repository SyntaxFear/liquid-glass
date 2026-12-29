module.exports = async ({ open, ok }) => {
  const D = __dirname, w = (p, n) => p.waitForTimeout(n)
  let p = await open('glass-drawing-canvas-over', { theme: 'dark', phone: true, nogl: true })
  await p.getByRole('button', { name: 'Send' }).click(); await w(p, 1200); await p.screenshot({ path: D + '/o0.png' })
  console.log(await p.evaluate(() => [document.activeElement.outerHTML.slice(0, 300), document.querySelector('main')?.innerText ?? document.body.innerText, [...document.querySelectorAll('input')].map((i) => [i.outerHTML.slice(0, 200), i.validationMessage])])); await p.context().close()
  p = await open('glass-drawing-canvas-basic', { theme: 'dark', phone: true, nogl: true })
  console.log(await p.getByRole('button').evaluateAll((e) => e.map((x) => x.getAttribute('aria-label') || x.textContent)))
  await p.getByRole('button').last().click(); await w(p, 900); await p.screenshot({ path: D + '/o3.png' }); console.log(await p.locator('[role^=menuitem]').allTextContents())
  await p.locator('[role^=menuitem]').first().click(); await w(p, 900); await p.screenshot({ path: D + '/o4.png' }); console.log(await p.locator('[role^=menuitem]').allTextContents()); await p.context().close()
}

const D = '/home/user/liquid-glass/.work/out/hunt/r22-1/'
module.exports = async ({ open, ok, settle }) => {
  const say = (n, v) => console.log('*', n, JSON.stringify(v))
  let p; const k = async (...a) => { for (const x of a) await p.keyboard.press(x) }
  p = await open('six/Calc', { nogl: true }); const key = (...a) => a.reduce((q, x) => q.then(() => p.getByRole('button', { name: x, exact: true }).click()), Promise.resolve()); await key('1', '0', '99.5', 'Plus', '1', 'Equals'); say('calc', await p.locator('output').innerText()); await key('null'); say('null', await p.locator('#root').innerText()); await key('5', 'Divided by', '0', 'Equals'); say('div0', [await p.evaluate(() => c.slice(-3)), await p.locator('#root').innerText()]); await key('8'); say('8', await p.evaluate(() => c.at(-1))); await p.done()
  p = await open('six/Limits', { nogl: true }); say('limits', await p.locator('#root').innerText()); await p.locator('[role=slider]').first().focus(); await k('ArrowRight'); say('after', await p.locator('output').innerText()); await p.getByRole('button', { name: /Add/ }).click(); await settle(p, 200); say('add', [await p.locator('output').innerText(), await p.getByRole('button', { name: /Add/ }).isDisabled()]); await p.done()
  for (const theme of ['light', 'dark']) { p = await open('six/Side', { theme, width: 430, height: 420, wait: 3000 }); await p.screenshot({ path: D + `side-${theme}.png` }); await p.done() }
}

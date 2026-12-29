const O = '/home/user/liquid-glass/.work/out/hunt/r26-7/'
module.exports = async ({ open, ok, settle }) => {
  let p = await open('fp/Editor', { height: 700, nogl: true })
  const f = (n) => p.locator('[role=combobox]').nth(n)
  await f(0).click(); await settle(p, 500); await p.screenshot({ path: O + 'b1.png' }); await f(0).fill('cour'); await settle(p, 200); await p.keyboard.press('Enter'); await settle(p, 300); console.log(await f(0).inputValue(), await p.evaluate(() => getComputedStyle(document.querySelector('#text')).fontFamily))
  await p.keyboard.press('ArrowDown'); await settle(p, 200); await p.keyboard.press('ArrowDown'); await p.keyboard.press('Enter'); await settle(p, 300); console.log('next', await f(0).inputValue()); await p.reload(); await settle(p, 800); console.log('reload', await f(0).inputValue(), await p.evaluate(() => window.asked))
  await f(1).click(); await settle(p, 500); await p.screenshot({ path: O + 'b2.png' }); console.log(await p.evaluate(() => window.asked)); await f(1).fill('playf'); await settle(p, 200); await p.keyboard.press('Enter'); console.log(await f(1).inputValue()); await p.done()
  p = await open('fp/Editor', { width: 390, height: 700, touch: true, theme: 'dark' }); await f(0).tap(); await settle(p, 2500); await p.screenshot({ path: O + 'b3.png' }); await p.done()
  p = await open('fp/Heads', { width: 1000, height: 1300, nogl: true, wait: 1200 }); await p.screenshot({ path: O + 'b4.png' }); await p.done()
  p = await open('fp/Head1', { width: 1000, height: 700, wait: 1200 }); await p.screenshot({ path: O + 'b5.png' }); await p.done()
}

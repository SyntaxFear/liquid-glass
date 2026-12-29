const D = '/home/user/liquid-glass/.work/out/hunt/r22-1/'
module.exports = async ({ open, ok, settle }) => {
  const say = (n, v) => console.log(n, JSON.stringify(v))
  let p = await open('two/Undo', { nogl: true }); const v = (s) => p.locator(s).inputValue(), k = (...a) => a.reduce((q, x) => q.then(() => p.keyboard.press(x)), Promise.resolve())
  for (const [id, a, b] of [['#m', 'ab123cd', 'zz999zz'], ['#c', '4242424242424242', '5555555555554444'], ['#f', '2025550123', '4155550199']]) {
    await p.click(id); await p.keyboard.type(b); if (id === '#c') await p.click(id); say(id + ' first', await v(id)); await k('Control+a', 'Control+x'); await p.keyboard.type(a); if (id === '#c') await p.click(id); say(id, await v(id)); await k('Control+a', 'Control+v'); if (id === '#c') await p.click(id); say('pasted', await v(id))
    for (let i = 0; i < 4; i++) { await k('Control+z'); say('undo' + i, await v(id)) } for (let i = 0; i < 3; i++) { await k('Control+Shift+z'); say('redo' + i, await v(id)) }
  }
  say('said', await p.evaluate(() => window.said.slice(-8))); await p.done()
  p = await open('two/Rtl', { dir: 'rtl', theme: 'dark', width: 390, height: 420, wait: 2500 }); await p.screenshot({ path: D + 'rtl.png' }); await p.done()
  p = await open('two/Regions', { nogl: true }); await p.evaluate(() => late()); await settle(p, 500); const f = () => p.evaluate(() => [...document.querySelectorAll('fieldset input:not([type=hidden])')].map((e) => e.value)); say('regions late', await f()); await p.evaluate(() => set({ country: 'CA', region: 'Ontario' })); await settle(p, 300); say('by name', await f()); await p.evaluate(() => set(null)); await settle(p, 300); say('null', await f()); say('out', await p.locator('output').innerText()); await p.locator('fieldset input').first().click(); await settle(p, 500); say('countries', await p.locator('[role=option]').allInnerTexts()); await p.keyboard.type('jap'); await k('Enter'); await settle(p, 400); say('jp', await p.evaluate(() => document.querySelector('fieldset').innerText)); await p.done()
  p = await open('two/Twice', { width: 1000, height: 700, wait: 2500 }); await p.locator('input[autocomplete="billing address-line1"]').click(); await p.keyboard.type('abcd', { delay: 60 }); await settle(p, 1500); await p.screenshot({ path: D + 'twice.png' }); await p.done()
}

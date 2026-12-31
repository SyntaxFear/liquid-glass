const D = '/home/user/liquid-glass/.work/out/hunt/r54-7'
module.exports = async (x) => {
  const { open, ok, settle } = x, T = !process.env.MOUSE
  const p = await open('chess/App', { nogl: true, width: T ? 390 : 1100, height: T ? 844 : 900, touch: T, wait: 900, quiet: true, theme: T ? 'light' : 'dark' })
  const N = T ? 'd' : 'dm', { pic, step, b, foc } = require(D + '/lib.cjs')(x, p, N), go = (l) => T ? l.tap() : l.click()
  const c = T ? await p.context().newCDPSession(p) : null
  const drag = async (x0, y0, x1, y1, n = 10) => { await c.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: x0, y: y0 }] }); for (let i = 1; i <= n; i++) { await c.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: x0 + ((x1 - x0) * i) / n, y: y0 + ((y1 - y0) * i) / n }] }); await settle(p, 16) } await c.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }) }
  const tab = (n) => go(p.getByRole('tab', { name: n })), calc = p.getByRole('group', { name: 'Calculator' }), key = (n) => go(calc.getByRole('button', { name: n, exact: true }))
  const friends = () => p.getByRole('list', { name: 'Friends' }).getByRole('listitem').evaluateAll((a) => a.filter((e) => e.getBoundingClientRect().height > 20 && !e.inert).length)
  await step('club', () => tab('Club'), 900)
  await step('friend off?', async () => { if (T) { await p.getByRole('list', { name: 'Friends' }).scrollIntoViewIfNeeded(); await settle(p, 300); const r = await p.getByRole('list', { name: 'Friends' }).getByRole('listitem').nth(0).boundingBox(); await drag(r.x + r.width - 30, r.y + r.height / 2, r.x + 20, r.y + r.height / 2) } else { await go(p.getByRole('button', { name: /More.*Tokyo/ })); await settle(p, 500); await go(p.getByRole('menuitem', { name: 'Remove' })) } }, 1000); await pic(1)
  await step('keep', () => go(b('Keep')), 1200); ok('three friends again', (await friends()) === 3, String(await friends())); await pic(2)
  await step('dues', () => tab('Dues'), 900); await pic(3); console.log(await p.locator('form').ariaSnapshot())
  await step('start from 24', () => go(p.getByRole('button', { name: /Start from/ })))
  await step('/ 5 =', async () => { await key('Divided by').catch(() => key('Divide')); await key('5'); await key('Equals') }); await pic(4)
  await step('pay this much', () => go(b('Pay this much')))
  await step('start again mid sum', async () => { await key('Plus'); await key('3'); await go(p.getByRole('button', { name: /Start from/ })); await key('Equals') }); await pic(5)
  await step('/ 0', async () => { await key('Divided by').catch(() => key('Divide')); await key('0'); await key('Equals') }); await pic(6); await step('goes on', async () => { await key('7'); await key('Percent') }); await pic(7)
  await step('pay amex', async () => { const f = p.locator('form input:visible').first(); await go(f); await p.keyboard.type('378282246310005'); await p.keyboard.type('12301234'); await go(p.getByRole('button', { name: /^Pay €/ })) }, 900); await pic(8)
  await step('visa', async () => { const f = p.locator('form input:visible').first(); await go(f); await p.keyboard.press('Control+a'); await p.keyboard.type('42424242424242421230123'); }); await pic(9); console.log(await p.locator('form input').evaluateAll((a) => a.map((e) => e.value)))
  await step('send', async () => { await p.locator('form input:visible').last().fill('123'); await go(p.getByRole('button', { name: /^Pay €/ })) }, 1200); await pic(10); await step('again', () => go(p.locator('form button[type=submit]')), 1300); await pic(11)
  await step('song', () => tab('Song'), 900); await pic(12); await step('play', () => go(b('Play')), 2200); await pic(13); await step('press line', () => go(p.getByText('Shake hands', { exact: true }).last()), 500); console.log(await p.evaluate(() => document.querySelector('audio').currentTime)); await step('to the end', async () => {}, 2000); await pic(14)
  await step('press after the end', () => go(p.getByText('White goes first')), 700); console.log(await p.evaluate(() => [document.querySelector('audio').currentTime, document.querySelector('audio').paused])); await pic(15)
  await step('away while it plays', async () => { await tab('Dues'); await settle(p, 600); await tab('Song') }, 900); await pic(16)
  await p.done()
}

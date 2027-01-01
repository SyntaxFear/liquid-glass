const D = '/home/user/liquid-glass/.work/out/hunt/r58-6'
module.exports = async (x) => {
  const { open, ok, settle } = x, T = !!process.env.TOUCH, N = T ? 'ct' : 'cm'
  const p = await open('clay/App', { nogl: true, width: T ? 390 : 1280, height: T ? 844 : 900, touch: T })
  const { pic, step, b } = require(D + '/lib.cjs')(x, p, N), go = (l) => T ? l.tap() : l.click()
  const turn = p.getByRole('slider', { name: 'Turn' }), at = () => turn.getAttribute('aria-valuetext').then((t) => console.log('    at', t))
  const C = T ? await p.context().newCDPSession(p) : null
  const pull = async (l, dx, dy) => { await l.scrollIntoViewIfNeeded(); const r = await l.boundingBox(), a = r.x + r.width / 2, c = r.y + r.height / 2; if (!T) { await p.mouse.move(a, c); await p.mouse.down(); await p.mouse.move(a + dx, c + dy, { steps: 8 }); await p.mouse.up() } else { const t = (type, k) => C.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x: a + dx * k, y: c + dy * k }] }); await t('touchStart', 0); for (let i = 1; i <= 8; i++) { await t('touchMove', i / 8); await settle(p, 16) } await t('touchEnd') } }
  await settle(p, 1200); await pic(1)
  await step('turn by hand', () => pull(p.getByRole('img', { name: /A jug/ }).first(), 90, 2), 1400); await at(); await step('handle', () => go(b('Handle')), 1100); await at(); await step('iron', () => go(p.getByText('Iron')), 1100); await at(); await pic(2)
  await step('magnify', async () => { const m = b(/Magnify/); await m.scrollIntoViewIfNeeded(); T ? await m.tap() : await m.hover() }, 800); await pic(3)
  await step('ash under it', () => go(p.getByText('Ash')), 900); await pic(4)
  await step('wheel', () => pull(p.getByRole('listbox', { name: 'How many' }), 0, -70), 1700); await pic(5)
  await step('apply', () => go(b(/Apply/)), 1000); await pic(6); await step('apply', () => go(b(/Apply|Not valid/)), 1000); await pic(7)
  await step('order', () => go(b(/Order for/)), 1000); await pic(8); await step('pay early', () => go(b('Pay')), 800); await pic(9)
  await step('name', async () => { const i = p.getByRole('textbox', { name: /Name under/ }); await go(i); await i.fill('Nino') }); await step('stamp', () => go(b(/Stamp/)), 900); await step('bird', () => go(p.getByRole('gridcell', { name: 'bird' }).first()), 800); await pic(10)
  await step('pay', () => go(b('Pay')), 1400); await pic(11); await step('pay', () => go(b('Pay')), 2400); await pic(12)
  await step('done', () => go(b('Done')), 900); await pic(13)
  await p.done()
}

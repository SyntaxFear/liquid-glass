const D = '/home/user/liquid-glass/.work/out/hunt/r58-6'
module.exports = async (x) => {
  const { open, ok, settle } = x
  let p = await open('bits/Wheels', { nogl: true, width: 700, height: 700 }); let { pic, step, b } = require(D + '/lib.cjs')(x, p, 'bw')
  const o = async () => console.log('    ', await p.locator('#o').innerText())
  await settle(p, 1200); await o(); const box = await p.getByRole('listbox', { name: 'Month' }).boundingBox()
  await step('tap February', () => p.mouse.click(box.x + box.width / 2, box.y + box.height / 2 + 36), 1000); await o(); await pic(1)
  const day = await p.getByRole('listbox', { name: 'Day' }).boundingBox(); await p.mouse.move(day.x + day.width / 2, day.y + day.height / 2); await step('mouse wheel up', () => p.mouse.wheel(0, -120), 1200); await o(); console.log('scrolled', await p.evaluate(() => scrollY)); await step('wheel past the end', async () => { for (let i = 0; i < 6; i++) { await p.mouse.wheel(0, 300); await settle(p, 120) } }, 1200); await o(); console.log('scrolled', await p.evaluate(() => scrollY)); await p.evaluate(() => scrollTo(0, 0))
  await step('two', () => p.getByText('Two').click(), 1200); await pic(2); await step('room', async () => { const r = await p.getByRole('listbox', { name: /Room/ }).boundingBox(); await p.mouse.click(r.x + r.width / 2, r.y + r.height / 2) }, 800); await o(); await step('one', () => p.getByText('One', { exact: true }).click(), 800); await pic(3); await p.done()
  p = await open('bits/Phone', { nogl: true, width: 390, height: 844, touch: true }); ({ pic, step, b } = require(D + '/lib.cjs')(x, p, 'bw')); const C = await p.context().newCDPSession(p)
  const pull = async (a, c, dx, dy) => { const t = (type, k) => C.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x: a + dx * k, y: c + dy * k }] }); await t('touchStart', 0); for (let i = 1; i <= 10; i++) { await t('touchMove', i / 10); await settle(p, 16) } await t('touchEnd') }
  await step('tune', () => b('Tune').tap(), 900); await pic(4); await step('pull down', async () => { const q = await p.getByRole('group', { name: 'Tune' }).boundingBox(); await pull(q.x + q.width / 2, q.y + q.height * 0.45, 0, 60) }, 700); await o(); await pic(5); await step('bands', () => b('Bands').tap(), 800); await pic(6)
  await step('mark', () => b(/Mark/).tap(), 900); await pic(7); await step('garden', () => p.getByRole('gridcell', { name: 'garden' }).tap(), 800); await o(); await step('calc', async () => { for (const k of ['Plus', '9', 'Equals']) await b(k).tap() }, 500); await o(); await pic(8)
  await step('esc', () => p.keyboard.press('Escape'), 900); const play = p.getByRole('button', { name: 'Play', exact: true }); await step('first', () => play.first().tap(), 700); await step('second', () => play.last().tap(), 900); console.log('playing', await p.evaluate(() => [...document.querySelectorAll('audio')].map((a) => !a.paused).join())); await pic(9); await p.done()
}

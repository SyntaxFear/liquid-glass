const D = '/home/user/liquid-glass/.work/out/hunt/r55-6'
module.exports = async (x) => {
  const { open, settle } = x
  const p = await open('yard/App', { width: 1100, height: 900, wait: 2500 }), { step, b, pic } = require(D + '/lib.cjs')(x, p, 'yg')
  const nav = (n) => p.getByRole('tablist', { name: 'Yard' }).getByRole('tab', { name: n }).click()
  await pic(1)
  await step('open', () => b('Open').first().click(), 1600)
  await step('draw', async () => { const r = await p.getByRole('application').boundingBox(); await p.mouse.move(r.x + 120, r.y + 120); await p.mouse.down(); for (let i = 1; i < 9; i++) await p.mouse.move(r.x + 120 + i * 18, r.y + 110 + (i % 2) * 20, { steps: 2 }); await p.mouse.up() }, 1000); await pic(2)
  await step('paint', () => p.getByRole('button', { name: /gradient/ }).click(), 1800)
  await step('held drop', async () => { const r = await p.getByRole('dialog').getByRole('slider', { name: /Color stop 1/ }).boundingBox(); await p.mouse.move(r.x + r.width / 2, r.y + r.height / 2); await p.mouse.down(); await p.mouse.move(r.x + 90, r.y + r.height / 2, { steps: 5 }); await settle(p, 900); await pic(3); await p.mouse.up(); await p.keyboard.press('Escape') }, 1200)
  await p.evaluate(() => { document.documentElement.dataset.theme = 'dark' })
  await step('crew dark', async () => { await nav('Crew'); await settle(p, 900); await p.getByText('Ola Berg').first().click() }, 1800); await pic(4)
  await step('crane', async () => { await nav('Crane'); await settle(p, 700); await p.getByRole('switch').click(); const r = await p.getByRole('slider', { name: 'Up and down' }).boundingBox(); await p.mouse.move(r.x + r.width / 2, r.y + r.height / 2); await p.mouse.down(); await p.mouse.move(r.x + r.width / 2, r.y + 10, { steps: 4 }); await settle(p, 900); await pic(5); await p.mouse.up() }, 800)
  await step('jobs dark', () => nav('Jobs'), 1800); await pic(6)
  await p.done()
}

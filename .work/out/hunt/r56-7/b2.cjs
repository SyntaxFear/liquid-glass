module.exports = async (x) => {
  const { settle } = x, { p, step, b, hit, pic, key } = await require('/home/user/liquid-glass/.work/out/hunt/r56-7/lib.cjs').start(x, 'bees/App', 'b2')
  const P = process.env.PHONE
  const go = async (n) => { if (P) { await hit(b(/menu/i).first()); await settle(p, 700) } await hit(p.getByRole('link', { name: n })); if (P) await settle(p, 700) }
  const at = async (name, fx, fy) => { const g = p.getByRole('slider', { name }); await g.scrollIntoViewIfNeeded(); const r = await g.boundingBox(); P ? await p.touchscreen.tap(r.x + r.width * fx, r.y + r.height * fy) : await p.mouse.move(r.x + r.width * fx, r.y + r.height * fy, { steps: 5 }) }
  const line = () => p.evaluate(() => [...document.querySelectorAll('[role=dialog], dialog[open]')].map((d) => d.getAttribute('aria-label') + ' ' + d.innerText.replace(/\s+/g, ' ').slice(0, 120)).join(' // ') || 'no dialog')
  await step('honey', () => go('Honey'), 1700)
  await step('a candle', () => at('Honey, a pound', 0.5, 0.5), 700, 'candle')
  await step('by week', () => hit(p.getByRole('radio', { name: 'By week' }).or(p.getByRole('tab', { name: 'By week' })).first()), 250, 'weekwait'); await settle(p, 1500); await pic('week')
  await step('by day quickly and back', async () => { for (const n of ['By day', 'By week', 'By day']) { await hit(p.getByRole('radio', { name: n }).or(p.getByRole('tab', { name: n })).first()); await settle(p, 200) } }, 1800, 'day')
  await step('a band', () => at('Jars', 0.25, 0.5), 700, 'band')
  await step('weigh more', async () => { await hit(b('Weigh')); await settle(p, 700); for (let i = 0; i < 2; i++) { await p.getByLabel('Kilograms').fill('60'); await hit(p.getByRole('dialog').getByRole('button', { name: /Write down/ })); await settle(p, 900) } }, 900, 'more')
  await step('neighbours', () => go('Neighbours'), 600, 'people')
  await step('follow Eka', () => hit(b('Follow Eka')), 600)
  await step('follow Otar', () => hit(b('Follow Otar')), 700, 'three')
  await step('open Lia', () => hit(p.getByRole('button', { name: /^Lia/ }).first()), 1200, 'story'); console.log(await line())
  await step('wait', () => settle(p, 4000), 200); console.log(await line())
  await step('unfollow Lia in it', () => hit(p.getByRole('dialog').getByRole('button', { name: 'Follow Lia' })), 900, 'unf'); console.log(await line())
  await step('then', () => settle(p, 2500), 100, 'unf2'); console.log(await line())
  await step('close', () => key('Escape'), 900, 'end')
  await step('unfollow all', async () => { for (const n of ['Otar', 'Eka']) { await hit(b('Follow ' + n)); await settle(p, 300) } }, 700, 'none')
  await step('follow one', () => hit(b('Follow Lia')), 700, 'one')
  await p.done()
}

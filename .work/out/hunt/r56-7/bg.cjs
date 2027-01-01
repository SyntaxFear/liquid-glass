module.exports = async (x) => {
  const { settle } = x, { p, step, b, hit, pic } = await require('/home/user/liquid-glass/.work/out/hunt/r56-7/lib.cjs').start(x, 'bees/App', 'bg' + (process.env.DARK ? 'd' : ''))
  const at = async (name, fx, fy) => { const g = p.getByRole('slider', { name }); await g.scrollIntoViewIfNeeded(); const r = await g.boundingBox(); await p.mouse.move(r.x + r.width * fx, r.y + r.height * fy, { steps: 3 }) }
  await settle(p, 1500)
  await step('day', () => at('Gained and lost', 0.5, 0.5), 1200, 'day')
  await step('honey', () => hit(p.getByRole('link', { name: 'Honey' })), 2500); await step('candle', () => at('Honey, a pound', 0.4, 0.5), 1500, 'candle')
  await step('jars', () => at('Jars', 0.25, 0.3), 1500, 'jars')
  await step('people', () => hit(p.getByRole('link', { name: 'Neighbours' })), 1200)
  await step('story', () => hit(p.getByRole('button', { name: /^L?Lia/ }).first()), 2500, 'story')
  await p.done()
}

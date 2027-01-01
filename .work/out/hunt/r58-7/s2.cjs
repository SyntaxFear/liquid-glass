module.exports = async (x) => {
  const { settle } = x, P = process.env.PHONE, { p, step, b, hit, pic, tab, key } = await require('/home/user/liquid-glass/.work/out/hunt/r58-7/lib.cjs').start(x, 'ski/App', 's2')
  await settle(p, 500)
  const d = () => p.getByRole('dialog', { name: 'Book a lesson' }), K = !P
  await step('only necessary', async () => { if (K) { await key('Tab'); await tab(/Only/); await key('Enter') } else await hit(b('Only necessary')) }, 700)
  await step('book', async () => { if (K) { await tab(/Book a/); await key('Enter') } else await hit(b('Book a lesson')) }, 400, 'opens')
  await step('times came', async () => {}, 900, 'times')
  await step('too early', () => hit(d().getByRole('button', { name: 'Book', exact: true })), 800, 'early')
  await step('day 19', async () => { if (K) { await tab(/gridcell/); await key('ArrowRight', 'ArrowRight', 'Enter') } else await hit(d().getByRole('button', { name: /January 19/ }).or(d().getByRole('gridcell', { name: /January 19/ })).first()) }, 500, 'day')
  await step('time', async () => { if (K) { await tab(/option/); await key('ArrowDown', 'Enter') } else await hit(d().getByRole('option').first()) }, 500, 'time')
  await step('next month', () => hit(d().getByRole('button', { name: 'Next', exact: true })), 250, 'feb0')
  await step('its times', async () => {}, 900, 'feb')
  await step('name and send', async () => { await d().getByRole('textbox').fill('Nino'); await hit(d().getByRole('button', { name: 'Book', exact: true })) }, 1300, 'quicker')
  await step('another', async () => { await hit(d().getByRole('option').first()) }, 500, 'other')
  await step('close', () => p.keyboard.press('Escape'), 700)
  await step('open again', () => hit(b('Book a lesson')), 900, 'again')
  await step('name and send', async () => { await d().getByRole('textbox').fill('Nino'); await hit(d().getByRole('button', { name: 'Book', exact: true })) }, 1600, 'sent')
  await p.done()
}

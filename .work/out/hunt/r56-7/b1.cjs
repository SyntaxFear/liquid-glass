module.exports = async (x) => {
  const { settle } = x, { p, step, b, hit, pic } = await require('/home/user/liquid-glass/.work/out/hunt/r56-7/lib.cjs').start(x, 'bees/App', 'b1')
  const P = process.env.PHONE
  const go = async (n) => { if (P) { await hit(b(/menu/i).first()); await settle(p, 700) } await hit(p.getByRole('link', { name: n })); if (P) await settle(p, 700) }
  await pic('home')
  await step('weigh it', () => hit(b('Weigh it')), 800)
  await step('refused', async () => { await p.getByLabel('Kilograms').fill('72'); await hit(b('Write down')) }, 900, 'refused')
  await step('written', async () => { await p.keyboard.press('Control+a'); await p.keyboard.type('27'); await hit(p.getByRole('dialog').getByRole('button', { name: /Write down/ })) }, 1100, 'written')
  await step('changed', () => hit(b('Changed')), 400, 'changing'); await settle(p, 1400); await pic('changed')
  await step('tick off mouse', () => hit(p.getByRole('checkbox', { name: /Mouse/ })), 500)
  await step('day', async () => { const g = p.getByRole('slider', { name: 'Gained and lost' }); await g.scrollIntoViewIfNeeded(); const r = await g.boundingBox(); P ? await p.touchscreen.tap(r.x + r.width * 0.5, r.y + r.height * 0.5) : await p.mouse.move(r.x + r.width * 0.5, r.y + r.height * 0.5) }, 700, 'day')
  await step('hive', () => hit(b('At the road')), 1000, 'hive')
  await step('cell', async () => { const r = await p.getByRole('slider', { name: 'Flights by the hour' }).boundingBox(); P ? await p.touchscreen.tap(r.x + 100, r.y + 60) : await p.mouse.click(r.x + 100, r.y + 60) }, 700, 'cell')
  await step('note', async () => { await p.getByRole('dialog').getByRole('textbox').first().fill('A mouse was here'); await hit(p.locator('button:enabled').filter({ hasText: /^Send/ })) }, 900, 'note')
  await step('remove note', async () => { await hit(b(/more/i).last()); await settle(p, 400); await hit(p.getByRole('menuitem', { name: 'Delete' })) }, 800, 'gone')
  await step('undo', () => hit(b('Undo')), 800, 'undone')
  await step('escape', () => p.keyboard.press('Escape'), 900)
  await step('honey', () => go('Honey'), 500, 'asking'); await settle(p, 1200); await pic('honey')
  await p.done()
}

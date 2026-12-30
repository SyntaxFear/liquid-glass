// A colour that has no photos: the button waits for nothing. And a new colour under a hand, and while it turns.
module.exports = async ({ open, ok, settle }) => {
  const p = await open('spin/Colours', { nogl: true, width: 500, height: 500 }); await settle(p, 800)
  const busy = () => p.locator('button[aria-busy=true]').count(), at = async () => +(await p.getByRole('slider').getAttribute('aria-valuenow'))
  ok('all there: not busy', !(await busy())); await p.evaluate(() => photos('none')); await settle(p, 1500); ok('no photos: not busy', !(await busy()))
  await p.evaluate(() => photos('blue')); await settle(p, 1000); ok('photos again: not busy, on', !(await busy()) && (await p.getByRole('button').isEnabled()))
  const b = await p.getByRole('slider').boundingBox(); await p.mouse.move(b.x + 60, b.y + 100); await p.mouse.down(); await p.mouse.move(b.x + 120, b.y + 100, { steps: 5 }); const held = await at(); await p.evaluate(() => photos('oak')); await settle(p, 500); ok('another colour under the hand: the same side', (await at()) === held, `${held} ${await at()}`)
  await p.mouse.move(b.x + 180, b.y + 100, { steps: 5 }); ok('and the hand goes on', (await at()) !== held); await p.mouse.up(); await settle(p, 900)
  await p.getByRole('button').click(); await settle(p, 600); const a = await at(); await p.evaluate(() => photos('blue')); await settle(p, 1200); ok('another colour while it turns: it turns on', (await at()) !== a && (await p.getByRole('button', { name: 'Stop turning' }).count()) === 1, `${a} ${await at()}`); await p.done()
}

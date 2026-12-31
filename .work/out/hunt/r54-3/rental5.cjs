const { focus, pic, wide } = require('./h.cjs')
module.exports = async ({ open, ok, settle }) => {
  let p = await open('rental/App', { width: 1280, height: 860, wait: 2000 })
  await p.getByRole('button', { name: 'Theme' }).click(); await settle(p, 1500); await pic(p, 'r5a'); await settle(p, 4000); await pic(p, 'r5b'); await p.done()
  p = await open('rental/App', { nogl: true, width: 1280, height: 860 })
  // turn a card, turn another, like on a card must not turn it; double click
  const cards = p.locator('li'); await p.getByText('Two doors, electric').click(); await settle(p, 200); await p.getByText('Estate, diesel').click(); await settle(p, 1000); await pic(p, 'r5c')
  console.log(await p.getByRole('button', { name: 'Turn over' }).evaluateAll((e) => e.map((x) => x.getAttribute('aria-pressed') ?? x.getAttribute('aria-expanded'))))
  await p.getByRole('button', { name: 'See when it is free' }).click(); await settle(p, 1400)
  // drag the car past the picture's edge, let go outside; autoplay; preset while it runs on
  const v = p.getByRole('slider').first(), side = () => v.getAttribute('aria-valuetext'), b = await v.boundingBox()
  await p.mouse.move(b.x + 160, b.y + 100); await p.mouse.down(); for (let i = 0; i < 12; i++) await p.mouse.move(b.x + 160 + i * 22, b.y + 100); console.log('drag', await side()); await p.mouse.up(); await settle(p, 60); await p.getByRole('button', { name: 'Back', exact: true }).click(); await settle(p, 1500); ok('back after a flick', (await side()).startsWith('180'), await side())
  await p.getByRole('button', { name: 'Turn by itself' }).click(); await settle(p, 1200); console.log('plays', await side()); await p.getByRole('button', { name: 'Front' }).click(); await settle(p, 1800); const s1 = await side(); await settle(p, 700); console.log('front while playing', s1, await side(), await p.getByRole('button', { name: /Stop turning|Turn by itself/ }).getAttribute('aria-label'))
  // month there and back; a day of the next month chosen; back to all cars; again
  await p.getByRole('button', { name: 'Next', exact: true }).click(); await p.getByRole('button', { name: 'Previous', exact: true }).click(); await settle(p, 1500); await pic(p, 'r5d')
  await p.getByRole('button', { name: 'Next', exact: true }).click(); await p.getByRole('button', { name: 'Next', exact: true }).click(); await settle(p, 1500); await pic(p, 'r5e'); await p.getByRole('gridcell', { name: /December 9/ }).click(); await settle(p, 400); await p.getByRole('option').first().click(); await p.getByRole('button', { name: 'Previous', exact: true }).click(); await settle(p, 900); await pic(p, 'r5f'); console.log(await p.locator('[data-says]').textContent())
  await p.getByRole('button', { name: 'All cars' }).click(); await settle(p, 900); await pic(p, 'r5g')
  // flow by keys
  await p.getByRole('link', { name: 'After a bump' }).click(); await settle(p, 800); await p.getByRole('slider').focus(); for (let i = 0; i < 10; i++) { await p.keyboard.press('ArrowDown'); console.log(await p.getByRole('slider').getAttribute('aria-valuetext')) } await pic(p, 'r5h'); await p.keyboard.press('Escape'); await settle(p, 300); console.log(await p.locator('p[data-step]').textContent())
  // the bell: open, clear one, group cross, Escape
  await p.getByRole('button', { name: /^Notifications/ }).click(); await settle(p, 900); await p.getByRole('button', { name: 'Clear', exact: true }).click(); await settle(p, 900); await pic(p, 'r5i'); await p.keyboard.press('Escape'); await settle(p, 600); console.log(await focus(p), await p.getByRole('button', { name: /^Notifications/ }).getAttribute('aria-label'))
  await p.done()
}

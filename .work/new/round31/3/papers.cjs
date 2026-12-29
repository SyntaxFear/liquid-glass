const J = JSON.stringify, G = { nogl: true, timeout: 5000 }
module.exports = async ({ open, ok, settle }) => {
  for (const wide of [1000, 390]) {
    let p = await open('papers/Hits', { ...G, width: wide }); await settle(p, 700); const v = () => p.locator('input').first().inputValue()
    ok('hit: lease 2', (await v()) === '2', await v()); await p.getByText('long, page 20').click(); await settle(p, 1200); ok(`${wide}: from a paper of 4 pages to page 20 of another`, (await v()) === '20', `stands at ${await v()}, told ${J(await p.evaluate(() => log.splice(0)))}`)
    await p.getByText('slides, page 3').click(); await settle(p, 1200); ok('slides at 3', (await v()) === '3', await v()); await p.getByText('lease, page 2').click(); await settle(p, 1200); ok('lease at 2', (await v()) === '2', await v()); await p.done()
  }
  const p = await open('papers/Papers', G); await settle(p, 800); const v = () => p.locator('input').first().inputValue(), go = async (d) => { await p.getByText(d, { exact: true }).click(); await settle(p, 900) }
  await go('lease'); await go('long'); ok('a place that is kept for each paper', (await v()) === '12', `${await v()} ${J(await p.evaluate(() => places))}`); await p.done()
}

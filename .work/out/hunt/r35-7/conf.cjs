module.exports = async ({ open, ok, settle }) => {
  // Confetti from a child in each place, by its edges; the press on the child is heard once meanwhile.
  const p = await open('conf/Conf', { width: 390, height: 800, touch: true }); const n = () => p.locator('canvas[data-glass-confetti]').count()
  for (let i = 0; i < 4; i++) { await p.locator('#more').tap(); await settle(p, 250); ok('throw ' + i, await n() === 1) } await p.screenshot({ path: __dirname + '/conf.png' })
  await p.getByText('a link').tap(); ok('a press goes through the paper', (await p.evaluate(() => (window.log ?? []).join())).startsWith('link')); await settle(p, 4200); ok('gone, and told once', await n() === 0 && (await p.evaluate(() => log.filter((x) => x.startsWith('end')).length)) === 1); await p.done()
}

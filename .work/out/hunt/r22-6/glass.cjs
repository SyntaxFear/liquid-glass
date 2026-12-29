const S = {
  share: ['glass/Share', async (p) => p.getByRole('button', { name: 'Share' }).click()], look: ['glass/Look', async (p) => p.getByText('a.txt').first().click()],
  lock: ['glass/Lock', async (p) => p.evaluate(() => lock())], spot: ['glass/Spots', async (p) => p.getByRole('button', { name: 'Sail', exact: true }).click()],
  site: ['glass/Site', async () => {}], foot: ['glass/Site', async (p) => p.evaluate(() => scrollTo(0, 1e5))], tree: ['glass/Tree', async (p) => p.getByText('Files').count()], move: ['glass/Transfer', async () => {}], list: ['glass/Orders', async () => {}],
}
module.exports = async ({ open, settle, ok }) => {
  for (const n of process.env.SHOT.split(',')) for (const theme of ['light', 'dark']) {
    const p = await open(S[n][0], { theme, width: 420, height: 560 })
    try { await S[n][1](p); await settle(p, +(process.env.WAIT||2500)); await p.screenshot({ path: __dirname + `/p-${n}-${theme}.png`, timeout: 45000 }); ok(n + theme, true) } catch (e) { console.log('NOT', n, theme, String(e).slice(0, 120)) }
    await p.done()
  }
}

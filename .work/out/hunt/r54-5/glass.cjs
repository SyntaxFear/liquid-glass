// real glass, one app a run: APP=claim|fest|pod|ward
module.exports = async ({ open, settle }) => { const A = process.env.APP, theme = process.env.THEME ?? 'light', p = await open(A + '/App', { width: +(process.env.W ?? 1280), height: 860, theme, wait: 2500 }); const B = (n) => p.getByRole('button', { name: n }).first(), s = async (n) => { await settle(p, 1800); await p.screenshot({ path: `${__dirname}/g-${A}-${theme}-${n}.png` }) }
 if (A === 'claim') { await s(1); await B(/email/).click(); await settle(p, 3000); await B('Front door').click(); await s(2) }
 if (A === 'fest') { const g = await p.locator('[aria-label^="What is done"]').boundingBox(); await p.mouse.move(g.x + g.width * .4, g.y + 80); await s(1); await B('Money').click(); await settle(p, 2000); await B(/^Festival:/).click(); await s(2) }
 if (A === 'pod') { await s(1); await B(/Email/).click(); await settle(p, 2500); await B('Let her in').click(); await s(2); await p.getByRole('link', { name: 'The day' }).click(); await s(3) }
 if (A === 'ward') { await B(/card/).click(); await settle(p, 3000); await B('Left knee').click(); await s(1); await B('Sketch').click(); await s(2) }
 await p.done() }

module.exports = async ({ open, ok, settle }) => {
  let p = await open('late/Feed', { nogl: true }); await p.evaluate(() => items((o) => [...o, { ...o[2] }, { id: '4', people: [{ name: 'P4' }], action: 'did' }])); await settle(p, 300)
  const el = await p.evaluate(() => { window.kept = [...document.querySelectorAll('article')]; return kept.length }); await p.evaluate(() => items((o) => [...o])); await settle(p, 200); ok('feed: drawn again, the same elements', el === 5 && await p.evaluate(() => kept.every((e) => e.isConnected)), el)
  await p.evaluate(() => items((o) => o.slice(0, 2))); await settle(p, 300); const t = await p.locator('article').allTextContents(); ok('feed: what is gone is gone', t.length === 2, t); await p.done()
  const wide = () => p.evaluate(() => { const m = [...document.querySelectorAll('[data-mark]')].map((e) => e.getBoundingClientRect().x); return Math.round(Math.max(...m) - Math.min(...m)) })
  p = await open('late/Side', { nogl: true }); await p.getByRole('button', { name: 'Map', exact: true }).click(); await settle(p, 1500); const s = await wide(); await p.evaluate(() => map.current.fit()); await settle(p, 1500); ok('map: a side panel that opens by its width', Math.abs(s - await wide()) < 6, [s, await wide()]); await p.done()
  p = await open('late/Grow', { nogl: true }); await settle(p, 900); const a = await wide(); await p.evaluate(() => map.current.fit()); await settle(p, 1500); const b = await wide(); ok('map: a box that grows', Math.abs(a - b) < 6, [a, b])
  await p.getByRole('button', { name: 'Zoom in' }).click(); await settle(p, 900); const z = await wide(); await p.evaluate(() => size(300)); await settle(p, 600); ok('map: once zoomed, another size leaves it', Math.abs(await wide() - z) < 3, [z, await wide()]); await p.done()
}

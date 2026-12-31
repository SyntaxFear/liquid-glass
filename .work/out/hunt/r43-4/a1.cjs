module.exports = async ({ open, ok, settle }) => {
  let p = await open('a/Board', { nogl: true })
  const txt = () => p.evaluate(() => document.querySelector('[data-slot=leaderboard]').innerText.replace(/\s+/g, ' '))
  const set = async (o) => { await p.evaluate((o) => window.set(o), o); await settle(p, 700) }
  const ids = () => p.evaluate(() => [...document.querySelectorAll('[data-glass-leader]')].map((e) => e.dataset.glassLeader).join())
  ok('board', (await ids()) === 'ana,bo,ci,di,ed,mina', await ids())
  for (const max of [0, 1, 2, 3, 4, 7, 8, 99, -1]) { await set({ max }); console.log(max, await ids(), await p.locator('li[aria-hidden]').count(), (await txt()).slice(0, 60)) }
  await set({ max: 5, podium: false }); console.log(await ids()); await set({ goodWhen: 'down' }); console.log(await ids()); await set({ podium: true }); console.log(await ids())
  for (const size of ['sm', 'md', 'lg']) { await set({ size, podium: false }); console.log(size, await p.evaluate(() => [...document.querySelectorAll('[data-glass-leader]')].map((e) => e.offsetHeight).join())) }
  await set({ locale: 'de', format: { minimumFractionDigits: 2 } }); console.log(await txt())
  await set({ items: [] , labels: { empty: 'x!' } }); console.log(await txt()); await p.done()
  for (const width of [1280, 390]) for (const theme of ['light', 'dark']) { p = await open('a/BoardDocs', { width, theme, height: 1300, wait: 2500, quiet: true }); await p.screenshot({ path: `${__dirname}/b-${width}-${theme}.png` }); ok('no wider', await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth)); await p.done() }
}

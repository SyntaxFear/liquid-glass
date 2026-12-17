module.exports = async ({ open, wait }) => {
  for (const [scene, o] of [['edge', { pg: 'sheetsnap~tl~box' }], ['glass-sheet-sides', {}]]) for (const [W, H] of [[390, 844], [700, 320]]) for (const [name, from, dy] of [['title', 40, -260], ['body', 200, -260], ['bodyslow', 200, -260], ['foot', 330, -260]]) {
    const h = await open(scene, { touch: true, width: W, height: H, ...o }), { p } = h
    const l = scene === 'edge' ? p.locator('#here button') : p.getByRole('button', { name: 'In two steps' }); await l.evaluate((e) => e.scrollIntoView({ block: 'center' })); await wait(300); await h.tap(l); await wait(1300)
    const r = () => p.evaluate(() => { const e = document.querySelector('[role=dialog]'); if (!e) return 'gone'; const b = e.getBoundingClientRect(); return Math.round(b.top) + '-' + Math.round(b.bottom) + ' in ' + [...e.querySelectorAll('*')].filter((x) => x.scrollTop).map((x) => x.scrollTop) })
    const a = await r(), top = parseInt(a); const y = Math.min(H - 8, top + from); await h.flick({ x: W / 2, y }, 0, H === 844 ? dy : -140, name === 'bodyslow' ? 30 : 8); await wait(1500)
    console.log(scene, W, name, a, '->', await r(), h.errs.join().slice(0, 100)); await h.close() } }

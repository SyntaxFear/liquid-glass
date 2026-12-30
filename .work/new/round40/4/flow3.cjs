module.exports = async ({ open, settle, ok }) => {
  let n = 0
  for (const [scene, theme] of [['Plain', 'light'], ['Plain', 'dark'], ['Told', 'light']]) { const g = await open('flow3/' + scene, { width: 390, height: 300, theme, wait: 1800 }); const b = await g.locator('#h').boundingBox()
    const scr = async (w) => { await g.screenshot({ path: __dirname + `/x/k-${String(n++).padStart(2, '0')}-${scene}-${theme}-${w}.png`, clip: { x: 0, y: 0, width: 390, height: 130 } }) }
    const s = g.locator('#h [role=slider]'); await s.focus(); for (const [k, times] of [['Home', 1], ['ArrowRight', 1], ['ArrowRight', 2], ['End', 1]]) { for (let i = 0; i < times; i++) await g.keyboard.press(k); await settle(g, 1300); await scr(k) }
    console.log(scene, theme, await g.evaluate(() => { const q = (e) => { const r = e.getBoundingClientRect(); return [Math.round(r.left), Math.round(r.right)] }; return { last: q([...document.querySelectorAll('#h [data-step]')].at(-1)), hosts: [...document.querySelectorAll('#h [data-glass-host], #h [data-glass-lens]')].map(q), p: [...document.querySelectorAll('#h p')].map(q) } }))
    await g.done() }
}

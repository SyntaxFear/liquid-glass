module.exports = async ({ open, ok, settle }) => {
  for (const s of (process.env.ONLY||'duration').split(',')) for (const width of [390,1000]) { const p = await open(`one/L${s}`, { nogl: !process.env.GL, width, height: 900, theme: process.env.THEME }); await settle(p, 700)
   for (const l of (process.env.L||'start,table,startAfter,between').split(',')) await p.locator(`[data-l=${l}]`).screenshot({ path: `${__dirname}/${s}-${width}-${l}.png` })
   await p.done() }
}

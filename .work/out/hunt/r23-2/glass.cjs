module.exports = async ({ open }) => {
  for (const theme of [process.env.THEME]) for (const s of (process.env.S).split(',')) { const p = await open(`glass-${s}-basic`, { theme, width: 640, height: 560 }); await p.waitForTimeout(1200); await p.screenshot({ path: `${__dirname}/z-${s}-${theme}.png` }); await (p.done ? p.done() : p.context().close()) }
}

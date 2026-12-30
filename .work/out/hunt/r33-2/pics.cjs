module.exports = async ({ open, browser }) => {
  const lib = require('../../../tools/lib.cjs'), files = [], fs = require('fs')
  for (const what of process.env.ONLY.split(',')) for (const theme of ['light', 'dark']) {
    const p = await open('kit/Rig', { theme, wait: 100, width: 760, height: 420 })
    await p.evaluate((what) => { document.body.style.background = document.documentElement.dataset.theme === 'dark' ? '#101114' : '#eef0f3'; rig({ what, more: OPENS[what] ?? {}, top: what === 'radial-menu' ? 100 : 0 }) }, what)
    await p.waitForTimeout(what === 'map' ? 4500 : 2600); if (what === 'page-header') { await p.evaluate(() => scrollTo(0, 260)); await p.waitForTimeout(900) }
    const f = `/tmp/r33-2-${what}-${theme}.png`; await p.screenshot({ path: f, timeout: 30000 }); files.push([`${what} ${theme}`, f]); await p.done()
  }
  await lib.montage(browser, `/tmp/r33-2-sheet-${process.env.N}.png`, 4, 480, files); files.forEach(([, f]) => fs.unlinkSync(f))
}

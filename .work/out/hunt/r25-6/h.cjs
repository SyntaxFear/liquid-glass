// helpers: pictures into one sheet
const lib = require('/home/user/liquid-glass/.work/tools/lib.cjs'), fs = require('fs'), path = require('path')
module.exports = (name, browser) => {
  const files = []
  return {
    shot: async (p, n, clip) => { const f = path.join(__dirname, `tmp-${name}-${files.length}.png`); await p.screenshot({ path: f, ...(clip ? { clip } : {}) }); files.push([n, f]) },
    sheet: async (cols = 4, width = 420) => { await lib.montage(browser, path.join(__dirname, `sheet-${name}.png`), cols, width, files); files.forEach(([, f]) => fs.unlinkSync(f)) },
    foc: (p) => p.evaluate(() => { const e = document.activeElement; return e ? `${e.tagName}:${(e.getAttribute('aria-label') || e.textContent || '').trim().slice(0, 30)}` : '-' }),
    wide: (p) => p.evaluate(() => document.documentElement.scrollWidth - innerWidth),
  }
}

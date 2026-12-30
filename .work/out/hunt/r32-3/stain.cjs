// once the paper has gone, is there paper left in the glass? (counts coloured pixels)
const { PNG } = (() => { try { return require('pngjs') } catch { return {} } })()
module.exports = async ({ open, ok, settle }) => {
  for (const s of (process.env.S ?? 'First,Press,Thrown,Comes').split(',')) for (const theme of (process.env.TH ?? 'dark').split(',')) {
    const p = await open('stain/' + s, { theme, width: 600, height: 420, wait: s === 'First' ? 0 : 2500 })
    if (s !== 'First') await p.locator('[data-go]').click()
    await p.waitForSelector('[data-glass-confetti]', { state: 'attached', timeout: 8000 }).catch(() => {})
    await settle(p, 500); await p.screenshot({ path: `/tmp/r32-3/st-${s}-${theme}-0.png` })
    await p.waitForSelector('[data-glass-confetti]', { state: 'detached', timeout: 45000 }); await p.mouse.move(590, 410); await settle(p, 3000)
    const buf = await p.screenshot({ path: `/tmp/r32-3/st-${s}-${theme}-1.png` })
    const n = await p.evaluate(async (b64) => { const i = new Image(); i.src = 'data:image/png;base64,' + b64; await i.decode(); const c = document.createElement('canvas'); c.width = i.width; c.height = i.height; const x = c.getContext('2d'); x.drawImage(i, 0, 0); const d = x.getImageData(0, 0, c.width, c.height).data; let n = 0; for (let k = 0; k < d.length; k += 4) if (Math.max(d[k], d[k + 1], d[k + 2]) - Math.min(d[k], d[k + 1], d[k + 2]) > 14) n++; return n }, buf.toString('base64'))
    ok(`${s} ${theme}: no paper left in the glass`, n < 30, String(n)); await p.done()
  }
}

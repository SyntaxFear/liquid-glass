const L = require('/home/user/liquid-glass/.work/tools/lib.cjs'), T = process.argv[2], fs = require('fs')
module.exports = null
L.run(T, async ({ open, ok, browser }) => {
  for (const theme of ['light', 'dark']) { const p = await open('glass-dynamic-island-basic', { theme, width: 700, height: 500 }); const pics = [], box = { x: 60, y: 10, width: 580, height: 300 }
    const shot = async (n) => { const f = `${__dirname}/.i-${T}-${theme}-${pics.length}.png`; await p.screenshot({ path: f, clip: box }); pics.push([n + ' ' + (await p.evaluate(() => { const b = document.querySelector('[data-stage] button[aria-expanded]'); const s = getComputedStyle(b); return `${s.backdropFilter} ${s.backgroundColor} ${Object.keys(b.dataset).filter((k) => /glass/.test(k)).join()}` })), f]) }
    const pill = p.locator('[data-stage] button[aria-expanded]').first()
    await shot('rest'); await p.click('text=Play a song'); for (const i of [1, 2, 3]) await shot('buds'); await p.waitForTimeout(900); await shot('two')
    await pill.click(); for (const i of [1, 2, 3, 4]) await shot('opens'); await p.waitForTimeout(1200); await shot('open'); await p.keyboard.press('Escape'); for (const i of [1, 2, 3, 4, 5]) await shot('shuts'); await p.waitForTimeout(1200); await shot('shut')
    for (const x of pics) console.log(theme, x[0]); await L.montage(browser, `${__dirname}/isl-${T}-${theme}.png`, 4, 380, pics); pics.forEach(([, f]) => fs.rmSync(f)); await p.context().close() }
})

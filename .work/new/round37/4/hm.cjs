const fs = require('fs'), zlib = require('zlib')
module.exports = async ({ open, ok, settle }) => {
  for (const s of (process.env.ONLY || 'Now,Low,Day').split(',')) for (const theme of ['light', 'dark']) {
    const p = await open('hm/' + s, { timeout: 40000, width: 640, height: 500, theme }); const g = p.getByRole('slider').first(); if (s === 'Low') await g.scrollIntoViewIfNeeded(); await settle(p, 4000)
    await p.waitForFunction(() => getComputedStyle(document.querySelector('[role=slider] svg, svg.transition-opacity')).opacity === '1', null, { timeout: 30000 }); await settle(p, 3000); if (s === 'None') { const b = await g.boundingBox(); await p.mouse.move(b.x + b.width * 0.38, b.y + b.height * 0.5, { steps: 5 }); await settle(p, 2500) }
    await p.screenshot({ path: `${__dirname}/hm-${s}-${theme}.png` })
    const at = async () => { const b64 = (await p.screenshot()).toString('base64'); return p.evaluate(async ([b64]) => { const i = new Image(); i.src = 'data:image/png;base64,' + b64; await i.decode(); const c = document.createElement('canvas'); c.width = i.width; c.height = i.height; const x = c.getContext('2d'); x.drawImage(i, 0, 0); const l = [...document.querySelectorAll('[role=slider]')][0].getBoundingClientRect(); return window.spot ? [...x.getImageData(window.spot[0], window.spot[1], 1, 1).data] : [l.x, l.y, l.width, l.height] }, [b64]) }
    if (s !== 'Day') { const b = await g.boundingBox(); await p.evaluate((x) => { window.spot = x }, [Math.round(b.x + b.width * 0.375), Math.round(b.y + b.height * 0.5)]); const under = await at(); await p.keyboard.press('Tab'); await g.focus(); await p.keyboard.press('Escape'); await p.mouse.move(5, 5); await settle(p, 1500); const bare = await at(); ok(`${s} ${theme}: the cell is seen through its lens`, Math.max(...[0, 1, 2].map((i) => Math.abs(under[i] - bare[i]))) < 45, `${under} bare ${bare}`) }
    await p.done()
  }
}

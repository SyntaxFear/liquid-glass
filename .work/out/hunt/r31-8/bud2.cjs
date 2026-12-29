// The droplets go back into the button: is there a bridge between it and the nearest? (The notch beside the seam, filled when they melt.)
const { execFileSync } = require('child_process')
module.exports = async ({ open, ok }) => { const T = process.env.PATCH ? 'fixed' : 'now'
  for (const theme of ['light', 'dark']) { const p = await open('bud2/Fab', { width: 700, height: 420, theme, timeout: 20000, wait: 2500 }), b = p.locator('button[aria-haspopup]').first(); await b.click(); await p.mouse.move(2, 2); await p.waitForTimeout(6000)
    await p.clock.install(); await p.clock.pauseAt(Date.now() + 5000); await p.clock.runFor(400); await b.evaluate((e) => e.click()); const r = await b.boundingBox()
    await p.clock.runFor(80); await p.waitForTimeout(300); const f = `${__dirname}/pic/bud2-${T}-${theme}.png`; await p.screenshot({ path: f, timeout: 60000 })
    // Rows of blue over the button's top edge: how wide is the neck at its narrowest, against the button's own cap there?
    const out = execFileSync('python3', ['-c', `import sys
from PIL import Image
i=Image.open(sys.argv[1]).convert('RGB'); cx=int(float(sys.argv[2])); top=int(float(sys.argv[3]))
blue=lambda p: p[2]>150 and p[2]-p[0]>90
print([sum(blue(i.getpixel((x,y))) for x in range(cx-40,cx+40)) for y in range(top-6,top+8)])`, f, String(r.x + r.width / 2), String(r.y)]).toString().trim()
    console.log(T, theme, out); const w = JSON.parse(out); ok(`${theme}: they melt, the neck widens towards the button`, w[9] > w[0], `${w[0]} -> ${w[9]} px`); await p.context().close() } }

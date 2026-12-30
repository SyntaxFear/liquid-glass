const fs = require('fs'), { execFileSync } = require('child_process')
module.exports = async ({ open, ok, settle }) => {
  for (const [theme, width] of [['light', 1100], ['dark', 390]]) {
    const p = await open('shop/Over', { theme, width, height: 800, touch: width < 500 }); await settle(p, 1500)
    const b = await p.getByRole('textbox', { name: 'Reply' }).boundingBox(), f = `${process.env.DIR}/x-${process.env.PATCH ? 'p' : 'm'}-${theme}.png`; await p.screenshot({ path: f })
    const c = execFileSync('python3', ['-c', `from PIL import Image\ni=Image.open('${f}').convert('RGB')\nprint(max(max(p)-min(p) for p in (i.getpixel((int(x),${Math.round(b.y + b.height / 2 + 9)})) for x in range(${Math.round(b.x + 60)},${Math.round(b.x + b.width - 10)}))))`]).toString().trim()
    ok(`${theme}: the field shows the grey story, not the page's colours`, +c < 25, c)
    const m = await p.getByRole('button', { name: 'More' }).boundingBox(); const c2 = execFileSync('python3', ['-c', `from PIL import Image\ni=Image.open('${f}').convert('RGB')\np=i.getpixel((${Math.round(m.x + 12)},${Math.round(m.y + m.height / 2)}))\nprint(max(p)-min(p))`]).toString().trim(); ok(`${theme}: so does the menu's button`, +c2 < 25, c2); await p.getByRole('button', { name: 'More' }).click(); await settle(p, 1500); await p.screenshot({ path: f.replace('.png', '-menu.png') }); await p.done()
  }
}

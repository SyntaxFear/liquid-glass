const sharp = require('fs')
module.exports = async ({ open, ok, settle }) => { const all = 'Straight Track TrackThird TrackColours TrackUp Wrapped Picture Linked Scrolled FullBody FullAll Screen'.split(' ')
  for (const s of (process.env.S ?? all.join(' ')).split(' ')) {
  const p = await open('seen/' + s, { width: 520, height: 620, theme: process.env.TH ?? 'light', wait: 1800 })
  const b = await p.locator('#card').boundingBox()
  const png = await p.screenshot({ clip: { x: b.x + b.width / 2, y: b.y + b.height - 30, width: 8, height: 8 }, ...(process.env.PIC ? {} : {}) }); if (process.env.PIC) await p.screenshot({ path: __dirname + '/pic-' + s + '.png' })
  const c = await p.evaluate(async (d) => { const i = new Image(); i.src = 'data:image/png;base64,' + d; await i.decode(); const c = document.createElement('canvas').getContext('2d'); c.drawImage(i, 0, 0); return [...c.getImageData(4, 4, 1, 1).data].slice(0, 3) }, png.toString('base64'))
  ok(`${s}: red behind shows in the glass`, c[0] - c[1] > 50 && c[0] - c[2] > 40, String(c)); await p.done() } }

const { same, put, page, html, calm } = require('./same.cjs')
module.exports = async ({ open, ok, settle }) => {
  const S = same(ok); const p = await open('s/Drawing', { nogl: false })
  const line = async (x, y, n = 6, up = true) => { const b = await p.locator('[role=application]').boundingBox(); await p.mouse.move(b.x + x, b.y + y); await p.mouse.down(); for (let i = 1; i <= n; i++) await p.mouse.move(b.x + x + i * 25, b.y + y + (i % 2 ? 30 : 0)); if (up) await p.mouse.up() }
  const n = () => p.evaluate(() => document.querySelectorAll('[role=application] svg path[d]').length + ' ' + JSON.stringify(window.told.slice(-2)))
  await line(40, 60); await line(60, 160); console.log(await n()); await S(p, 'draw two lines', { keep: true })
  await put(p, { size: 'lg', brush: { tool: 'marker', color: '#ff3b30', thickness: 8 } }); await html(p, { theme: 'dark', dir: 'rtl' }); await line(200, 100); console.log(await n()); await S(p, 'draw marker dark rtl', { keep: true })
  await page(p, { width: 340, above: 50 }); await S(p, 'draw narrower'); await line(30, 200, 4); await page(p, { width: 640 }); await S(p, 'draw wide again')
  await put(p, { kids: 1 }); await S(p, 'draw over a picture', { keep: true })
  await put(p, { kids: 0 }); await line(100, 200, 4, false); await put(p, '{value: {width:600, height:280, strokes:[window.P.value.strokes[0]]}}'); await settle(p, 200); await p.mouse.move(400, 300); await p.mouse.up(); await settle(p, 300); console.log(await n())
  await put(p, { disabled: true }); await S(p, 'draw off'); await put(p, { disabled: false, readOnly: true }); await S(p, 'draw read only')
  await p.done()
}

module.exports = async ({ open, ok }) => { for (const theme of ['light', 'dark']) { const p = await open('wheel/Long', { theme, shape: 2, height: 1000, width: 360 })
  // The words in the band, with the sharp row unseen: nothing may be left of the quiet one.
  await p.screenshot({ path: __dirname + '/wheel-' + theme + '.png' })
  await p.addStyleTag({ content: '[data-wheel-window]{opacity:0!important;transition:none!important}' }); await p.waitForTimeout(200)
  const b = await p.getByRole('listbox').nth(2).boundingBox(), png = await p.screenshot({ clip: { x: b.x + 4, y: b.y + b.height / 2 - 14, width: b.width - 8, height: 28 } })
  const n = await p.evaluate(async (u) => { const i = new Image(); i.src = u; await i.decode(); const c = document.createElement('canvas'); c.width = i.width; c.height = i.height; const x = c.getContext('2d'); x.drawImage(i, 0, 0); return new Set(new Uint32Array(x.getImageData(0, 0, c.width, c.height).data.buffer)).size }, 'data:image/png;base64,' + png.toString('base64'))
  ok(theme + ' long words: the chosen row stands there once', n < 4, n + ' colours under the sharp row'); await p.done() } }

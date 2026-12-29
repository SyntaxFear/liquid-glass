const D = __dirname
module.exports = async ({ open, ok, settle }) => {
  const p = await open('g/Story', { width: 700 })
  const px = async (n) => { const b = await p.getByRole('button', { name: 'Close', exact: true }).boundingBox(); const buf = await p.screenshot({ clip: { x: b.x + 8, y: b.y + b.height / 2 - 2, width: 4, height: 4 } }); const c = await p.evaluate(async (s) => { const i = new Image(); i.src = 'data:image/png;base64,' + s; await i.decode(); const k = document.createElement('canvas'); k.width = k.height = 4; const x = k.getContext('2d'); x.drawImage(i, 0, 0); return [...x.getImageData(1, 1, 1, 1).data] }, buf.toString('base64')); console.log(n, c.join()); return c }
  await p.getByRole('button', { name: /Ana/ }).click(); await settle(p, 1100); await p.keyboard.press('Space'); await settle(p, 900); await px('Ana 1')
  await p.keyboard.press('PageDown'); await settle(p, 2500); const c = await px('Ben 1'); ok('the glass shows the picture of the second person', Math.max(...c.slice(0, 3)) - Math.min(...c.slice(0, 3)) > 40)
  await p.keyboard.press('ArrowRight'); await settle(p, 1500); await px('Ben 2')
  await p.keyboard.press('ArrowRight'); await settle(p, 1500); await px('Cy 1')
  await p.keyboard.press('PageUp'); await settle(p, 1500); await p.keyboard.press('PageUp'); await settle(p, 1500); await px('Ana back'); await p.done()
  const q = await open('g/Story', { width: 700 }); await q.getByRole('button', { name: /Ben/ }).click(); await settle(q, 1100); await q.keyboard.press('Space'); await settle(q, 1200); await q.screenshot({ path: D + '/w-ben.png' }); await q.done()
}

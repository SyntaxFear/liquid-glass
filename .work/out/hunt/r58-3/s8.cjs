module.exports = async (x) => { const { open } = x, L = require('./lib.cjs')(x, 's8'), { step } = L
 for (const theme of ['light', 'dark']) { const p = await open('small/Ctl1', { width: 620, height: 480, theme, wait: 3000 }); const t = await p.getByText('Kazbegi').boundingBox(); await p.mouse.move(t.x + 110, t.y - 60); await step(p, theme + ' tilt', 1500); await p.mouse.move(120, 300); await step(p, theme + ' spot', 1500); await p.done() }
 L.sheet(2, 800) }

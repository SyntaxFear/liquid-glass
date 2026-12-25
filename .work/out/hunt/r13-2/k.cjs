// The colour in the middle of the card (a place without words) and of the tab bar at each scroll offset, reached by jump, by small steps and by finger
module.exports = async ({ open }) => { const { execFileSync } = require('child_process')
  const h = await open('app', { gl: true, touch: true, theme: 'dark', notch: !process.env.FLAT, pg: 'home' }), { p } = h; await h.wait(1500)
  const y0 = await p.evaluate(() => document.querySelector('#rate').getBoundingClientRect().top + scrollY); let n = 0
  const look = async (how) => { await h.wait(1800); const f = `/tmp/k${n++}.png`; await p.screenshot({ path: f, timeout: 40000 }); const t = Math.round(await p.evaluate(() => document.querySelector('#rate').getBoundingClientRect().top)); console.log(how, 'card top', t, 'blue top', t + 106 + 32, execFileSync('python3', ['-c', `from PIL import Image
im=Image.open('${f}').convert('RGB')
print('card', [im.getpixel((340,y)) for y in (${t}+12,${t}+30) if y<844], 'bar', im.getpixel((195,765)))`]).toString().trim()) }
  for (const top of [500, 640, 690, 705, 712, 720, 740, 760, 800]) { await p.evaluate((y) => scrollTo(0, y), y0 - top); await look('jump') }
  await p.evaluate((y) => scrollTo(0, y), y0 - 640); await h.wait(800)
  for (let i = 0; i < 4; i++) { await h.flick({ x: 200, y: 400 }, 0, 45, 10, 30); await look('finger') }
  await h.shot('k-last') }

module.exports = async ({ open }) => { const { execFileSync } = require('child_process')
  for (const pg of (process.env.PG || 'x,b,a,t,d,tb').split(',')) { const h = await open('min', { gl: true, touch: true, theme: 'dark', pg }), { p } = h; await h.wait(800)
  const y0 = await p.evaluate(() => document.querySelector('#rate').getBoundingClientRect().top + scrollY)
  for (const top of [500, 740]) { await p.evaluate((y) => scrollTo(0, y), y0 - top); await h.wait(1800); const f = '/tmp/m.png'; await p.screenshot({ path: f, timeout: 40000 }); console.log(pg, 'top', top, execFileSync('python3', ['-c', `from PIL import Image
im=Image.open('${f}').convert('RGB')
print([im.getpixel((341,y)) for y in (${top}+5,${top}+10,${top}+85,${top}+100)])`]).toString().trim()) }
  await h.close() } }

module.exports = async ({ open }) => { const h = await open('site', { gl: true }), p = h.p
  await p.evaluate(() => { const e = document.getElementById('slides'); scrollTo(0, e.getBoundingClientRect().top + scrollY - 120) })
  const box = async () => { const b = await p.locator('#slides [data-slot*=carousel-indicators], #slides [role=tablist], #slides [aria-label*=slide i]').first().evaluate((e) => { const r = (e.closest('[data-glass-host]') ?? e).getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, h: r.height } }); return b }
  let n = 0; const look = async (t) => { const b = await p.locator('#slides [data-glass-host]').evaluateAll((l) => { const e = l.find((x) => x.offsetWidth > 100 && x.offsetHeight < 60 && x.offsetHeight > 30 && !x.closest('[data-slot=carousel-item]')); const r = e.getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, h: r.height } }); const f = `${__dirname}/pill-${n++}.png`; await p.screenshot({ path: f, clip: { x: b.x - 10, y: b.y - 30, width: 440, height: 100 } }); console.log(t, JSON.stringify(b)) }
  await h.wait(2000); await look('2s'); await h.wait(6000); await look('8s')
  await p.mouse.move(700, 780); await p.mouse.wheel(0, 40); await h.wait(2500); await look('scrolled 40'); await p.mouse.wheel(0, 200); await h.wait(2500); await look('scrolled 200')
  await p.evaluate(() => dispatchEvent(new Event('resize'))); await h.wait(2500); await look('resize')
  await p.getByRole('button', { name: /next/i }).first().click(); await p.mouse.move(5, 500); await h.wait(4000); await look('next'); await h.close() }

// The page keeps the value and sets it one frame later (requestAnimationFrame), as one does that is told 60 times a second.
const { slow, w, J, box } = require(process.env.LIB)
module.exports = async ({ open, ok, settle }) => { for (const [m, rate, heavy] of JSON.parse(process.env.SET ?? '[["frame",1,0],["frame",4,0],["frame",4,30],["now",1,0]]')) {
  let p = await open(`f/View&mode=${m}&heavy=${heavy}`, { nogl: true, wait: 1500 }); await slow(p, rate); const v = p.getByRole('slider'), V = await box(v)
  await p.mouse.move(V.cx - 60, V.cy); await p.mouse.down(); for (let i = 1; i <= 10; i++) { await p.mouse.move(V.cx - 60 + i * 9, V.cy); await settle(p, 12) } await settle(p, 150); await p.mouse.up(); await settle(p, 700)
  await p.getByRole('button', { name: 'Turn by itself' }).click(); let t = 0; for (; t < 5000; t += 250) { await settle(p, 250); if (await p.getByRole('button', { name: 'Turn by itself' }).count()) break }
  ok(`${m} ${rate} ${heavy} viewer: turned by hand, then by itself, it turns on for 5 s`, t >= 5000, `${t} ms`); await p.done()
  p = await open(`f/XY&mode=${m}&heavy=${heavy}`, { nogl: true }); await slow(p, rate); const b = await box(p.locator('.touch-none').first())
  await p.mouse.move(b.cx, b.cy); await p.mouse.down(); for (let i = 1; i <= 12; i++) { await p.mouse.move(b.cx + i * 6, b.cy - i * 3); await settle(p, 10) } await p.mouse.up(); await settle(p, 900)
  let lost = 0; for (const x of [40, 90, 150, 60, 200]) { await p.mouse.click(b.x + x, b.y + 50); await settle(p, 600); if (J((await w(p, 'commit'))?.at(-1)) !== J((await w(p, 'now_said')))) lost++ } ok(`${m} ${rate} ${heavy} pad: a press after a drag is told`, !lost, `${lost} of 5 lost`); await p.done() } }

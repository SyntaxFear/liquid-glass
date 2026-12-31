module.exports = async ({ open, ok, settle }) => {
  const J = JSON.stringify
  const film = (p, d) => p.evaluate((d) => new Promise((done) => { const o = [], t = performance.now(); window.data(d); const f = () => { const e = [...document.querySelectorAll('[data-word]')].find((e) => e.textContent === 'quiet'); if (e) { const r = e.getBoundingClientRect(); o.push([Math.round(performance.now() - t), Math.round(r.x), Math.round(r.y), Math.round(r.width)]) } performance.now() - t < 1200 ? requestAnimationFrame(f) : done(o) }; f() }), d)
  let p = await open('a/Cloud', { wait: 2500 }); await settle(p, 800)
  const less = [{ label: 'garden', value: 80, tone: 'green' }, { label: 'quiet', value: 5 }, { label: 'fox', value: 20 }]
  const f1 = await film(p, less); console.log(J(f1.slice(0,12))); ok('few: travels', new Set(f1.map((x) => x[3])).size > 5)
  const f2 = await film(p, [{ label: 'quiet', value: 50 }, ...Array.from({ length: 200 }, (_, i) => ({ label: 'wort' + i, value: 1 + (i % 4) }))]); console.log(J(f2.slice(0,12))); ok('many: travels', new Set(f2.map((x) => x[3])).size > 5); await p.done()
  p = await open('a/Tilt', { nogl: true }); const b = await p.locator('[data-t=turned]').boundingBox(); await p.mouse.move(b.x + b.width * .8, b.y + b.height / 2); await settle(p, 900); console.log(await p.evaluate(() => { const e = document.querySelector('[data-t=turned]'), r = e.getBoundingClientRect(); return e.style.transform + J([r.x, r.right]); function J(x) { return JSON.stringify(x) } }), J(b)); await p.done()
}

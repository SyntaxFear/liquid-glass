module.exports = async ({ go, ok, settle, HOW }) => {
  // no gap and no overlap: in every column each stands 12 px under the one before
  const whole = (p) => p.evaluate(() => { const g = document.querySelector('[data-masonry-grid]'), c = {}; const r = [...g.children].map((e) => { const b = e.getBoundingClientRect(); return [Math.round(b.left), b.top, b.bottom, e.dataset.i] }); for (const x of r) (c[x[0]] ??= []).push(x); let bad = []; for (const k in c) { c[k].sort((a, b) => a[1] - b[1]); c[k].forEach((x, i) => { const d = i ? x[1] - c[k][i - 1][2] : x[1] - g.getBoundingClientRect().top; if (Math.abs(d - (i ? 12 : 0)) > 1.5) bad.push([x[3], d]) }) } return { bad, cols: Object.keys(c).length, n: r.length, ends: Object.values(c).map((x) => Math.round(x.at(-1)[2])), h: Math.round(g.getBoundingClientRect().bottom), over: g.scrollWidth > g.clientWidth } })
  const good = (w) => !w.bad.length && !w.over && Math.abs(Math.max(...w.ends) - w.h) < 2
  for (const how of HOW) {
    const p = await go(`Masonry&how=${how}`, { rate: how === 'now' ? 6 : 4, wait: 0 }); await p.waitForSelector('[data-masonry-grid]'); let bad = 0
    for (let i = 0; i < 12; i++) { if (!good(await whole(p))) bad++; await settle(p, 90) } ok(`${how}: whole while its things come in`, !bad, `${bad} of 12`)
    await settle(p, 500); await p.evaluate(() => window.n(40)); await p.setViewportSize({ width: 520, height: 700 }); await p.evaluate(() => window.filter(true)); await settle(p, 100); await p.evaluate(() => window.filter(false)); await p.setViewportSize({ width: 900, height: 700 }); await settle(p, 1500)
    let w = await whole(p); ok(`${how}: 40, filtered, back, resized`, good(w) && w.n === 40 && w.cols === 3, JSON.stringify(w)); const b = p.locator('[data-masonry-grid] button'); await b.nth(3).click(); await b.nth(3).click(); await b.nth(4).click(); await settle(p, 400); w = await whole(p); ok(`${how}: one that grows under the hand`, good(w), JSON.stringify(w))
    await p.evaluate(() => window.wait()); await settle(p, 100); await p.setViewportSize({ width: 390, height: 700 }); await p.evaluate(() => window.come()); await settle(p, 500); w = await whole(p); ok(`${how}: another width while suspended`, good(w) && w.cols === 1, JSON.stringify(w)); await p.done()
  }
}

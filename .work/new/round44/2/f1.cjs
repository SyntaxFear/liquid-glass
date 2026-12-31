const { slow, mode, frames, told } = require('./u.cjs')
module.exports = async ({ open, ok, settle }) => {
  const at = (p) => p.evaluate(() => JSON.stringify([[...document.querySelectorAll('[data-card]')].map((e) => { const r = e.getBoundingClientRect(); return [e.dataset.card, Math.round(r.x), Math.round(r.y), e.style.transform] }).filter((x) => x), [...document.querySelectorAll('path[data-line]')].map((e) => e.getAttribute('d')?.replace(/\d+\.?\d*/g, (n) => Math.round(+n)))]))
  const lens = (p) => p.evaluate(() => [...document.querySelectorAll('[data-glass-skip] [data-glass-host]')].map((e) => { const r = e.getBoundingClientRect(); return [Math.round(r.x + r.width / 2), Math.round(r.y + r.height / 2)] }).join(' '))
  const mid = (p, n) => p.evaluate((n) => { const r = document.querySelector(`[data-card=${n}]`).getBoundingClientRect(); return [Math.round(r.x + r.width / 2), Math.round(r.y + r.height / 2)].join() }, n)
  for (const m of ['raf', 'transition', 'deferred']) {
    const p = await open('f1/Org', { nogl: true }); const fresh = await at(p), l0 = await lens(p); await mode(p, m); await slow(p, 4)
    const disc = (n) => p.locator(`[data-card=${n}] > span[class*="-bottom-5"]`), press = async (n, ms) => { await disc(n).click({ force: true, noWaitAfter: true }); await settle(p, ms) }
    await press('Bo', 100); await press('Cy', 130); await press('Bo', 90); await press('Cy', 60); await press('Ana', 120); await press('Ana', 1300)
    const a = await at(p); ok(`org ${m}: folded and opened quickly, ends as it was`, a === fresh, a === fresh ? '' : fresh.slice(0, 500) + '\n' + a.slice(0, 500)); ok(`org ${m}: the lens too`, (await lens(p)) === l0, l0 + ' | ' + (await lens(p)))
    for (const n of ['Di', 'Gus', 'Bo', 'Fay']) { await p.locator(`[data-card=${n}]`).click({ position: { x: 90, y: 20 } }); await settle(p, 70) } await settle(p, 1100); const [e, f] = [(await lens(p)), await mid(p, 'Fay')]; ok(`org ${m}: four pressed quickly, the last one`, (await p.evaluate(() => window.value)) === 'Fay' && Math.abs(e.split(',')[0] - f.split(',')[0]) < 3, `${await told(p)} ${e} | ${f}`)
    for (const n of [3, 1, 2, 3]) { await p.evaluate((n) => window.data(n), n); await settle(p, 130) } await settle(p, 1300); const e2 = await lens(p), f2 = await mid(p, 'Fay'); ok(`org ${m}: another team on the way`, Math.abs(e2.split(',')[0] - f2.split(',')[0]) < 3 && !/translate/.test(await at(p)), e2 + ' | ' + f2)
    await p.setViewportSize({ width: 420, height: 760 }); await settle(p, 100); await press('Cy', 60); await p.setViewportSize({ width: 1000, height: 760 }); await settle(p, 1300); ok(`org ${m}: narrow and wide while it folds`, !/translate/.test((await p.evaluate(() => [...document.querySelectorAll('[data-card]')].filter((e) => e.checkVisibility({ opacityProperty: true })).map((e) => e.style.transform).join(';')))), await at(p).then((x) => x.slice(0, 300))); ok(`org ${m}: rests`, (await frames(p)) === '0 0', await frames(p)); await p.done()
  }
}

module.exports = async ({ go, ok, settle, HOW }) => {
  const st = (p) => p.evaluate(() => [...document.querySelectorAll('[role=meter]')].map((m) => [m.getAttribute('aria-valuenow'), m.getAttribute('aria-valuetext'), m.innerText.replace(/\s+/g, ' '), m.querySelector('path[mask]')?.getAttribute('stroke') + ' ' + (m.querySelector('path[mask]') ? getComputedStyle(m.querySelector('path[mask]')).strokeDashoffset : '')]))
  for (const how of HOW) for (const reduced of [false, true]) {
    const p = await go(`Gauge&late=1&how=${how}`, { rate: 4, reduced }); console.log(JSON.stringify(await st(p)))
    for (const v of [90, 12, 71, null, 100, 63]) { await p.evaluate((v) => window.put(v), v); await settle(p, 60) } await settle(p, 1800); const a = await st(p); ok(`${how}${reduced ? ' reduced' : ''}: the last of six`, a[0][0] === '63' && /63%/.test(a[0][2]) && /Busy/.test(a[0][2]) && a[0][3].startsWith('#') , JSON.stringify(a))
    const off = +a[0][3].split(' ')[1].replace(/px/, ''); ok(`${how}: the ring is there`, Math.abs(2 - off - 0.63) < 0.03, off)
    await p.evaluate(() => window.set({ size: 'sm', max: 200 })); await settle(p, 100); await p.evaluate(() => window.wait()); await settle(p, 100); await p.evaluate(() => { window.put(180); window.come() }); await settle(p, 1800); console.log(JSON.stringify(await st(p))); await p.done()
  }
}

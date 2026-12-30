// S scene, A,B: the two contents that take turns; says how often B is not painted
module.exports = async ({ open, ok, settle }) => {
  const t0 = Date.now(), sum = {}, seq = (process.env.SEQ ?? 'activity-feed,control-center').split(','), per = +(process.env.PER ?? 6)
  while (Date.now() - t0 < 70000) {
    const p = await open('bl/' + (process.env.S ?? 'SheetBottom'), { nogl: !process.env.GL, width: +(process.env.W ?? 390), height: +(process.env.H ?? 700), touch: !process.env.W, wait: 500, reduced: !!process.env.RED })
    for (let k = 0; k < per; k++) {
      const n = seq[k % seq.length]; await p.evaluate((n) => window.pick(n), n); await settle(p, +(process.env.A ?? 800))
      const r = await p.evaluate(() => { const r = document.querySelector('[data-part]').getBoundingClientRect(); return { x: r.x, y: Math.max(0, r.y), width: r.width, height: Math.min(innerHeight - Math.max(0, r.y), r.height) } })
      const b = (await p.screenshot(process.env.FULL ? {} : { clip: r })).length, t = (sum[n + ' ' + k] ??= [0, 0]); t[0]++; if (b < (process.env.FULL ? 17000 : 2600)) t[1]++; if (t[2] === undefined || b < t[2]) t[2] = b
      await p.evaluate(() => window.pick(null)); await settle(p, +(process.env.B ?? 450))
    }
    await p.done()
  }
  console.log(JSON.stringify(sum))
}

// what the browser itself shows, by its screencast: no picture is asked of the page
module.exports = async ({ open, ok, settle }) => {
  const t0 = Date.now(), sum = {}, seq = (process.env.SEQ ?? 'activity-feed,control-center').split(','), per = +(process.env.PER ?? 6)
  while (Date.now() - t0 < 72000) {
    const p = await open('sc/' + (process.env.S ?? 'SheetBottom'), { nogl: !process.env.GL, width: +(process.env.W ?? 390), height: 700, touch: !process.env.W, wait: 500, reduced: !!process.env.RED })
    const c = await p.context().newCDPSession(p); let last = null, n = 0
    c.on('Page.screencastFrame', (f) => { last = f.data; n++; c.send('Page.screencastFrameAck', { sessionId: f.sessionId }).catch(() => {}) })
    await c.send('Page.startScreencast', { format: 'png', everyNthFrame: 1 })
    for (let k = 0; k < per; k++) {
      const name = seq[k % seq.length]; await p.evaluate((n) => window.pick(n), name); await settle(p, +(process.env.A ?? 800)); const len = last ? Buffer.from(last, 'base64').length : 0
      const t = (sum[name + ' ' + k] ??= [0, 0, 1e9]); t[0]++; if (len < 17000) { t[1]++; require('fs').writeFileSync(`/tmp/r32-3/cast-${t0}-${k}.png`, Buffer.from(last, 'base64')) } t[2] = Math.min(t[2], len)
      await p.evaluate(() => window.pick(null)); await settle(p, +(process.env.B ?? 450))
    }
    await p.done()
  }
  console.log(JSON.stringify(sum))
}

// Row 1. ONLY=Name,Name; GL=1 with glass; MODE=rest|open|away|churn
const { tapped, NAMES, rest } = require('./tap.cjs')
module.exports = async ({ open, ok, browser }) => {
  tapped(browser)
  const names = process.env.ONLY ? process.env.ONLY.split(',') : NAMES, gl = !!process.env.GL, ms = +(process.env.MS ?? 5000)
  const modes = (process.env.MODE ?? 'rest').split(',')
  const jobs = names.flatMap((n) => modes.map((m) => [n, m]))
  await Promise.all(Array.from({ length: +(process.env.PAR ?? 5) }, async () => {
    for (let j; (j = jobs.shift()); ) {
      const [n, mode] = j
      const p = await open('lab/' + n, { nogl: !gl, timeout: 50000 })
      if (mode === 'open') { if (/User|Language|Apps/.test(n)) await p.evaluate(() => document.querySelector('#spot button').click()); else if (n === 'Address') { await p.evaluate(() => document.querySelectorAll('#spot input')[1].focus()); await p.keyboard.type('1 mar', { delay: 30 }) } else continue }
      if (mode === 'away') await p.evaluate(() => { window.lab({ away: true }); window.scrollTo(0, 0) })
      await p.waitForTimeout(+(process.env.WARM ?? 1500))
      if (mode === 'churn') await p.evaluate((ms) => window.churn(ms), ms)
      const r = await rest(p, ms)
      console.log(n, mode, gl ? 'gl' : 'nogl', JSON.stringify({ ...r, who: undefined }), r.raf + r.mut + r.timers > 0 ? JSON.stringify(r.who.slice(0, 3)).slice(0, 700) : '')
      if (r.calls) console.log('   CALLS', JSON.stringify(await p.evaluate(() => window.calls.slice(0, 5))))
      await p.done()
    }
  }))
  ok('ran', true)
}

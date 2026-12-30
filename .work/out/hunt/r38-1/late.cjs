const { lab } = require(process.env.HOME38 + '/lab.cjs')
const D = { theme: 'dark' }, jobs = [['coupon', 'late/Coupon', [['glass', { variant: 'glass', applied: true }], ['dark', {}, {}, D]]], ['meter', 'late/Meter', [['lg', { size: 'lg' }], ['dark', {}, {}, D]]], ['ticket', 'late/Ticket', [['glass', { variant: 'glass' }], ['dark, used', { status: 'used' }, {}, D]]], ['sign', 'late/SignIn', [['glass', { variant: 'glass', error: 'No such account' }], ['dark, row', { layout: 'row' }, {}, D]]]]
module.exports = async ({ open }) => { const T0 = Date.now(), FROM = +(process.env.FROM ?? 0); let base = 0
  for (const [k, d, steps] of jobs) { if (FROM >= base + 2) { base += 2; continue } if (Date.now() - T0 > 50000) return
    const p = await open(d, { width: 640, height: 540, theme: 'light' }), l = lab(p, k + '-slide')
    const done = await l.slides(steps, Math.max(0, FROM - base), base, 60000 - (Date.now() - T0)); await p.done(); base += 2; if (!done) return }
  console.log('END') }

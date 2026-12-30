const P = (o) => encodeURIComponent(JSON.stringify(o))
module.exports = async ({ open }) => {
  const S = process.env.S?.split(',') ?? ['sm', 'lg', 'alt', 'wide', 'fixed']
  const shot = async (n, u, o) => { const p = await open('one/Width&' + u, { nogl: !process.env.GL, ...o }); await p.waitForTimeout(process.env.GL ? 1500 : 200); await p.screenshot({ path: `/tmp/r32-1-${n}${process.env.GL ? 'gl' : ''}${o.theme ?? ''}.png` }); await p.done() }
  const all = (size) => Object.fromEntries(['transfer-list', 'battery', 'testimonial', 'leaderboard', 'analog-clock', 'joystick', 'storage-meter'].map((c) => [c, { size }]))
  const has = 'transfer-list,battery,testimonial,leaderboard,analog-clock,joystick,storage-meter'
  if (S.includes('sm')) await shot('sm', `w=240&only=${has}&p=` + P({ ...all('sm'), testimonial: {} }), { width: 1100, height: 1000 })
  if (S.includes('lg')) await shot('lg', `w=240&only=${has}&p=` + P(all('lg')), { width: 1100, height: 1300 })
  if (S.includes('alt')) await shot('alt', `w=300&only=transfer-list,battery,equalizer,testimonial,leaderboard,analog-clock,coupon,joystick,xy-pad,booking-slots,storage-meter&p=` + P({ 'transfer-list': { filterable: true, disabled: true }, battery: { size: 'lg', charging: true }, equalizer: { showValue: false, curve: false }, testimonial: { variant: 'plate', lines: 2, marks: false }, leaderboard: { variant: 'bare', podium: false, goodWhen: 'down', max: 3 }, 'analog-clock': { variant: 'bare', numerals: false }, coupon: { expires: '2020-01-01', variant: 'glass' }, joystick: { axis: 'x', disabled: true }, 'xy-pad': { showValue: false, disabled: true }, 'booking-slots': { variant: 'plain', disabled: true, hourCycle: 24 }, 'storage-meter': { tube: false, legend: false, showValue: false } }), { width: 1350, height: 1500, theme: process.env.TH })
  if (S.includes('wide')) await shot('wide', `w=1600`, { width: 1660, height: 3300 })
}

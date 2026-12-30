module.exports = async ({ open }) => {
  const G = { a: 'equalizer,xy-pad,storage-meter', b: 'coupon,joystick,battery', c: 'org-chart,analog-clock,testimonial', d: 'leaderboard', e: 'transfer-list', f: 'booking-slots' }
  const W = (process.env.W ?? 'sheet-bottom,sheet-left,popover,tabs,collapsible,carousel,fixed,dialog').split(','), L = (process.env.G ?? 'a').split(',')
  for (const w of W) for (const g of L) {
    const later = /tabs|coll/.test(w) || process.env.LATER, p = await open(`one/Place&where=${w}&c=${G[g]}${later ? '&later=1' : ''}${/sheet/.test(w) ? '&body=1' : ''}&p=${encodeURIComponent(JSON.stringify({ battery: { size: 'lg' } }))}`, { nogl: !process.env.GL, width: 640, height: 640, wait: 1200, theme: process.env.TH ?? 'light' })
    if (later) { await p.evaluate(() => { window.go(true); window.tab('b') }); await p.waitForTimeout(process.env.GL ? 1500 : 900) }
    if (w === 'carousel') { await p.keyboard.press('Tab'); for (let i = 0; i < +(process.env.N ?? 1); i++) { await p.keyboard.press('ArrowRight'); await p.waitForTimeout(700) } }
    await p.screenshot({ path: `/tmp/r32-1-p-${w}-${g}.png` }); await p.done()
  }
}

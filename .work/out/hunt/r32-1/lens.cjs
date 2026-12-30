const P = (o) => encodeURIComponent(JSON.stringify(o))
module.exports = async ({ open }) => { let n = 0
  for (const [u, th] of [['one/Width&w=340&only=org-chart', 'light'], ['one/Width&w=340&only=org-chart', 'dark'], ['one/Width&w=340&only=testimonial,coupon,leaderboard,org-chart,xy-pad,equalizer', 'light'], ['one/Place&where=fixed&c=org-chart', 'light'], ['one/Place&where=dialog&c=org-chart', 'light']]) {
    const p = await open(u + '&p=' + P({ 'org-chart': { defaultValue: process.env.V ?? 'yuki' } }), { width: 1150, height: 720, theme: th, wait: 1500 })
    for (const t of [0, 3000, 5000]) { await p.waitForTimeout(t); const b = await p.locator('[data-card=yuki]').boundingBox(); await p.screenshot({ timeout: 60000, path: `/tmp/r32-1-lens-${n}-${t}.png`, clip: { x: b.x - 60, y: b.y - 60, width: 260, height: 160 } }) }
    n++; await p.done() } }

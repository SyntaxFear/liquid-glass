// `fixed inset-x-4 bottom-4 md:static`: above md, what lies over the part (its pane, its marks, the link of a card) must stay on it
module.exports = async ({ open, ok }) => {
  if (process.env.PIC) { for (const theme of ['light', 'dark']) { const p = await open('stat/Page', { width: 1000, height: 600, theme, quiet: true, wait: 2500 }); await p.screenshot({ path: `${__dirname}/stat-${process.env.PATCH ? 'with' : 'main'}-${theme}.png`, timeout: 40000 }); await p.done() } return }
  const p = await open('stat/One', { nogl: !process.env.GL, width: 1000, height: 800, quiet: true })
  for (const k of (process.env.K ?? 'Card,Panel,Button,Soft,Input,Navbar,Tabs,product,productglass,magnifier,center,centerbare,bell,bellplain,calculator,slots,lyrics,battery,batterylg,pricing,org,keyboard,flip,flipbare,radar,joystick,gauge').split(',')) for (const c of ['fixed inset-x-4 bottom-4 md:static']) {
    await p.evaluate((a) => window.put(...a), [k, c]); await p.waitForTimeout(process.env.GL ? 700 : 250)
    const r = await p.evaluate(() => { const e = document.querySelector('[data-c]') ?? document.querySelector('main').lastElementChild, q = e.getBoundingClientRect(); const out = []; for (const x of e.querySelectorAll('*')) { const s = getComputedStyle(x); if (s.position !== 'absolute' || !(x instanceof HTMLElement)) continue; if (x.offsetParent && !e.contains(x.offsetParent)) { const b = x.getBoundingClientRect(); out.push(`${x.tagName} ${Math.round(b.x - q.x)},${Math.round(b.y - q.y)} ${Math.round(b.width)}x${Math.round(b.height)}`) } } return { pos: getComputedStyle(e).position, size: `${Math.round(q.width)}x${Math.round(q.height)}`, out: out.slice(0, 3), n: out.length } })
    ok(`${k}: ${r.pos}, all on it`, r.n === 0, JSON.stringify(r))
  }
  if (!process.env.GL) { await p.setViewportSize({ width: 390, height: 800 }); for (const k of ['Card', 'Panel', 'keyboard', 'calculator', 'slots', 'center', 'lyrics']) { await p.evaluate((a) => window.put(...a), [k, 'fixed inset-x-4 bottom-4 md:static']); await p.waitForTimeout(200); const r = await p.evaluate(() => { const q = (document.querySelector('[data-c]') ?? document.querySelector('main').lastElementChild).getBoundingClientRect(); return [q.left, innerWidth - q.right, innerHeight - q.bottom].map(Math.round).join() }); ok(`${k} at 390: 16 from three edges`, r === '16,16,16', r) } }
  await p.done()
}

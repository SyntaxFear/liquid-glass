// Row 2: mounted and taken away 30 times; with OPEN=1 popups are opened each time. GL=1 with glass.
const { tapped, NAMES } = require('./tap.cjs')
exports.use = async (p, n, hard) => { // what somebody does with it, before it goes
  if (/User|Language|Apps/.test(n)) await p.evaluate(() => document.querySelector('#spot button').click())
  else if (n === 'Address') { await p.evaluate(() => document.querySelectorAll('#spot input[data-slot], #spot input')[1].focus()); await p.keyboard.type('1 mar') }
  else if (n === 'Joystick') { await p.evaluate(() => document.querySelector('#spot button').focus()); await p.keyboard.down('ArrowRight') }
  else if (n === 'Download') await p.evaluate(() => document.querySelector('#spot button').click())
  else if (n === 'Poll') await p.evaluate(() => document.querySelector('#spot [data-poll-well]').click())
  else if (n === 'Json') await p.evaluate(() => document.querySelector('#spot [data-json-path]').click())
  else if (n === 'Flow') { await p.evaluate(() => document.querySelector('#spot [role=slider]').focus()); await p.keyboard.press('ArrowDown') }
  else if (n === 'Testimonial') await p.evaluate(() => document.querySelector('#spot button')?.click())
  else if (n === 'Masked') { await p.evaluate(() => document.querySelector('#spot input').focus()); await p.keyboard.type('ab1') }
  else if (n === 'Keyboard') { await p.evaluate(() => document.querySelector('#spot input').focus()); await p.keyboard.down('a') }
  else if (n === 'Receipt') await p.evaluate(() => document.querySelector('#spot button').click())
  else if (n === 'Scroll') await p.evaluate(() => window.scrollTo(0, 300))
}
module.exports = async ({ open, ok, browser }) => {
  tapped(browser); const names = (process.env.ONLY ? process.env.ONLY.split(',') : [...NAMES]), used = !!process.env.USE, N = +(process.env.N ?? 30)
  await Promise.all(Array.from({ length: +(process.env.PAR ?? 4) }, async () => { for (let n; (n = names.shift()); ) {
    const p = await open('go/' + n, { nogl: !process.env.GL, timeout: 50000 }); const cdp = await p.context().newCDPSession(p)
    const look = async () => { await p.waitForTimeout(+(process.env.WAIT ?? 1600)); await cdp.send('HeapProfiler.collectGarbage'); await cdp.send('HeapProfiler.collectGarbage'); await cdp.send('Performance.enable'); const m = Object.fromEntries((await cdp.send('Performance.getMetrics')).metrics.map((x) => [x.name, x.value])); return { ...(await p.evaluate(() => ({ ...window.count.live, names: { ...window.count.names }, els: document.querySelectorAll('*').length, focus: document.activeElement?.id || document.activeElement?.tagName, y: Math.round(scrollY), inert: document.querySelectorAll('[inert],[aria-hidden=true]').length, body: (document.body.getAttribute('style') || '') + '|' + (document.documentElement.getAttribute('style') || '') }))), nodes: m.Nodes, lis: m.JSEventListeners, heap: Math.round(m.JSHeapUsedSize / 1024) } }
    const cycle = async () => { await p.evaluate(() => window.lab({ on: true })); await p.waitForTimeout(60); if (used) { await exports.use(p, n); await p.waitForTimeout(100) } await p.evaluate(() => window.lab({ on: false })); await p.waitForTimeout(30); if (used) { await p.keyboard.up('ArrowRight'); await p.keyboard.up('a') } }
    for (let i = 0; i < 3; i++) await cycle()
    const a = await look(); for (let i = 0; i < N; i++) await cycle()
    const b = await look(); const diff = {}
    for (const k in a) if (k === 'names') { for (const x of new Set([...Object.keys(a.names), ...Object.keys(b.names)])) if (a.names[x] !== b.names[x]) diff[x] = [a.names[x] ?? 0, b.names[x] ?? 0] } else if (a[k] !== b[k]) diff[k] = [a[k], b[k]]
    const bad = Object.keys(diff).filter((k) => !['heap', 'nodes', 'lis'].includes(k)); const grows = b.nodes - a.nodes > N || b.lis - a.lis > N
    ok(`${n}: as before after ${N} times${used ? ', used' : ''}`, !bad.length && !grows, JSON.stringify(diff))
    console.log('   ', n, 'left', 'mo/ro/io', b.mo, b.ro, b.io, 'timers', b.timers, 'focus', b.focus, 'body', b.body)
    await p.done()
  } }))
}
module.exports.use = exports.use

const D = __dirname + '/'
const dump = (p) => p.evaluate(() => {
  const vis = (e) => e.checkVisibility({ opacityProperty: true, visibilityProperty: true })
  const a = document.activeElement; const n = (e) => !e ? '-' : e === document.body ? 'BODY' : (e.tagName.toLowerCase() + (e.getAttribute('role') ? '[' + e.getAttribute('role') + ']' : '') + ' "' + (e.getAttribute('aria-label') || (e.getAttribute('aria-labelledby') || '').split(' ').map(i => document.getElementById(i)?.textContent).join(' ') || e.innerText || e.name || '').slice(0, 50).replace(/\n/g, '/') + '"')
  const live = [...document.querySelectorAll('[role=status],[aria-live]:not([aria-live=off]),[role=alert]')].map(e => e.textContent.trim()).filter(Boolean)
  return `focus ${n(a)} | wide ${document.documentElement.scrollWidth - document.documentElement.clientWidth} | y ${Math.round(scrollY)} | live ${JSON.stringify(live).slice(0, 200)} | heard ${JSON.stringify((window.heard ?? []).splice(0)).slice(0, 300)}`
})
module.exports = ({ open, ok, settle }, tag) => {
  let i = 0
  const shots = []
  const step = async (p, name, ms = 700) => { await settle(p, ms); const f = `${tag}-${String(++i).padStart(2, '0')}.png`; await p.screenshot({ path: D + f }); shots.push(f); console.log(`${String(i).padStart(2)} ${name}: ${await dump(p)}`) }
  const sheet = (cols, w) => { require('child_process').execSync(`python3 -I ${D}sheet.py ${D}${tag}.sheet.jpg ${cols} ${w} ${shots.map(s => D + s).join(' ')}`); for (const s of shots) require('fs').unlinkSync(D + s) }
  return { step, sheet, dump }
}
// a finger or the mouse that is held on something
module.exports.hold = async (p, l, ms, T) => { await l.scrollIntoViewIfNeeded(); const r = await l.boundingBox(), x = r.x + r.width / 2, y = r.y + r.height / 2; if (T) { const c = await p.context().newCDPSession(p); await c.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y }] }); await p.waitForTimeout(ms); await c.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }) } else { await p.mouse.move(x, y); await p.mouse.down(); await p.waitForTimeout(ms); await p.mouse.up() } }
// a finger that goes from a to b
module.exports.swipe = async (p, a, b, n = 8, rest = 16) => { const c = await p.context().newCDPSession(p); await c.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: a[0], y: a[1] }] }); for (let i = 1; i <= n; i++) { await c.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: a[0] + ((b[0] - a[0]) * i) / n, y: a[1] + ((b[1] - a[1]) * i) / n }] }); await p.waitForTimeout(rest) } await c.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }) }

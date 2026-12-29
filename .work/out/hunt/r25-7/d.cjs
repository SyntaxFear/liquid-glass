// C=<component>: every demo with glass, light by mouse at 900, dark by touch at 390, dark by mouse; then by keys. Pictures in one sheet.
const cp = require('child_process'), fs = require('fs'), audit = require('./audit.cjs')
const foc = (p) => p.evaluate(() => { const e = document.activeElement; const i = e.getAttribute('aria-activedescendant'); return `${e.tagName}:${(e.getAttribute('aria-label') ?? e.textContent ?? '').trim().slice(0, 34)}${e.value !== undefined && e.tagName === 'INPUT' ? '=' + e.value : ''}${i ? '>' + document.getElementById(i)?.textContent.slice(0, 20) : ''}` })
const S = require('./steps.cjs')
module.exports = async ({ open, ok }) => {
  const c = process.env.C, shots = [], only = process.env.DEMO, modes = (process.env.M ?? 'light,phone,keys').split(',')
  for (const [demo, { act, keys }] of Object.entries(S[c])) for (const m of modes) {
    if (only && demo !== only) continue
    const touch = m === 'phone', p = await open(`glass-${c}-${demo}`, { theme: m === 'light' ? 'light' : 'dark', phone: touch, deviceScaleFactor: 1, nogl: m === 'keys', width: 860, height: 700 })
    const snap = async (n) => { const f = `${__dirname}/t-${only ?? ''}-${shots.length}.png`; await p.screenshot({ path: f }); shots.push(f); const b = await p.evaluate(audit); if (b.length) console.log(`   ! ${demo} ${m} ${n}:`, b.slice(0, 5).join(' | ')) }
    const press = async (l) => { l = typeof l === 'string' ? p.getByRole('button', { name: l }).first() : l; await l.waitFor({ timeout: 25000 }); await l.scrollIntoViewIfNeeded({ timeout: 25000 }); const q = await l.boundingBox(), at = [q.x + q.width / 2, q.y + q.height / 2]; await (touch ? p.touchscreen.tap(...at) : p.mouse.click(...at)); await p.waitForTimeout(700) }
    const text = (s) => p.getByText(s, { exact: true }).first()
    const cdp = touch && await p.context().newCDPSession(p)
    const swipe = async (x, y, dx, dy, hold = 0) => { if (!touch) { await p.mouse.move(x, y); await p.mouse.down(); for (let i = 1; i <= 12; i++) { await p.mouse.move(x + dx * i / 12, y + dy * i / 12); await p.waitForTimeout(16) } await p.waitForTimeout(hold); await p.mouse.up() } else { const s = (type, a) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: a ? [{ x: a[0], y: a[1] }] : [] }); await s('touchStart', [x, y]); for (let i = 1; i <= 12; i++) { await s('touchMove', [x + dx * i / 12, y + dy * i / 12]); await p.waitForTimeout(16) } await p.waitForTimeout(hold); await s('touchEnd') } await p.waitForTimeout(700) }
    const box = async (l) => { const b = await l.boundingBox(); return { x: b.x + b.width / 2, y: b.y + b.height / 2, ...{ w: b.width, h: b.height, l: b.x, t: b.y } } }
    try { if (m === 'keys') { const tape = []; const k = async (...a) => { for (const x of a) { await p.keyboard.press(x); await p.waitForTimeout(/Enter|Escape|Space/.test(x) ? 650 : 120); tape.push(`${x}→${await foc(p)}`) } }; await keys({ p, k, text, tape }); console.log(`  keys ${demo}:`, tape.join('  ')); await snap('keys') } else { await snap('rest'); await act({ p, press, text, snap, swipe, box, touch, log: (...a) => console.log(`   ${demo} ${m}`, ...a) }) } ok(`${demo} ${m}`, true) } catch (e) { await snap('failed').catch(() => {}); ok(`${demo} ${m}`, false, e.message.slice(0, 400)) }
    await p.context().close()
  }
  cp.execFileSync('python3', [`${__dirname}/sheet.py`, `${__dirname}/y-${c}${only ? '-' + only : ''}.png`, ...shots]); shots.forEach((f) => fs.unlinkSync(f))
}

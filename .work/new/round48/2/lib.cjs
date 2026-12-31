const J = JSON.stringify, T = process.env.T === '1'
module.exports = (x) => { const { open, settle } = x; return { J, T, V: T ? { nogl: true, touch: true, width: 390, height: 844 } : { nogl: true, width: 1100, height: 800 },
 heard: (p) => p.evaluate(() => { const h = window.heard ?? []; window.heard = []; return JSON.stringify(h) }),
 act: (p) => p.evaluate(() => { const e = document.activeElement; return `<${e.tagName} ${(e.getAttribute('aria-label') ?? (e.textContent || e.name || '')).slice(0, 40)}>` }),
 hit: async (p, l, ms = 500) => { T ? await l.tap() : await l.click(); await settle(p, ms) },
 keys: async (p, list, ms = 120) => { for (const k of list) { if (k.startsWith('"')) await p.keyboard.type(k.slice(1), { delay: 40 }); else await p.keyboard.press(k); await settle(p, ms) } },
 finger: async (p) => { const c = await p.context().newCDPSession(p); const t = (type, x, y) => c.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y }] }); return { t, drag: async (x, y, dx, dy, n = 12, ms = 20) => { await t('touchStart', x, y); for (let i = 1; i <= n; i++) { await t('touchMove', x + dx * i / n, y + dy * i / n); await p.waitForTimeout(ms) } await t('touchEnd') } } },
 mid: async (l) => { const r = await l.boundingBox(); return [r.x + r.width / 2, r.y + r.height / 2, r] },
 pic: (p, n) => p.screenshot({ path: `${process.env.OUT}/${n}.png` }) } }

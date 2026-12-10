// Something is done to the page and taken back: is every pixel what it was? (stages apart, moving ones known)
const fs = require('fs')
module.exports = async ({ open, dir, tree }) => {
  const ids = process.env.D.split(','), p = await open(ids.join(), { viewport: { width: 900, height: 900 }, theme: 'dark', reducedMotion: process.env.MOVES ? 'no-preference' : 'reduce' }); await p.waitForTimeout(3000)
  const s = await p.context().newCDPSession(p), T0 = Date.now()
  const walk = async () => { const o = {}; for (const [i, d] of ids.entries()) { const l = p.locator('[data-stage]').nth(i); await l.scrollIntoViewIfNeeded(); await p.waitForTimeout(700); o[d] = (await l.screenshot()).toString('base64') } return o }
  const diff = (a, b) => p.evaluate(async ([a, b]) => { const im = async (x) => { const i = new Image(); i.src = 'data:image/png;base64,' + x; await i.decode(); const c = new OffscreenCanvas(i.width, i.height).getContext('2d'); c.drawImage(i, 0, 0); return c.getImageData(0, 0, i.width, i.height) }; const [x, y] = [await im(a), await im(b)]; if (x.width !== y.width || x.height !== y.height) return -1; let n = 0; for (let k = 0; k < x.data.length; k += 4) if (Math.max(Math.abs(x.data[k] - y.data[k]), Math.abs(x.data[k + 1] - y.data[k + 1]), Math.abs(x.data[k + 2] - y.data[k + 2])) > 10) n++; return n }, [a, b])
  const base = await walk(), again = await walk()
  const say = async (n, now) => { const out = []; for (const d of ids) { const q = await diff(base[d], now[d]); if (q > 25 || q < 0) { out.push(d + ':' + q); fs.writeFileSync(`${dir}/rd-${d}-0.png`, Buffer.from(base[d], 'base64')); fs.writeFileSync(`${dir}/rd-${d}-${n}.png`, Buffer.from(now[d], 'base64')) } } console.log(n, out.join(' ') || 'the same') }
  await say('nothing', again)
  const acts = { theme21: async () => { for (let i = 0; i < 20; i++) { await p.evaluate((i) => (document.documentElement.dataset.theme = i % 2 ? 'dark' : 'light'), i); await p.waitForTimeout(90) } },
    print: async () => { await p.emulateMedia({ media: 'print', reducedMotion: process.env.MOVES ? 'no-preference' : 'reduce', colorScheme: 'dark' }); await p.waitForTimeout(500); await p.pdf().catch(() => {}); await p.emulateMedia({ media: 'screen', reducedMotion: process.env.MOVES ? 'no-preference' : 'reduce', colorScheme: 'dark' }) },
    sleep: async () => { await s.send('Page.setWebLifecycleState', { state: 'frozen' }); await new Promise((r) => setTimeout(r, 4000)); await s.send('Page.setWebLifecycleState', { state: 'active' }) },
    resize: async () => { for (let i = 0; i < 20; i++) { await p.setViewportSize({ width: 900 - (i % 10) * 45, height: 900 }); await p.waitForTimeout(40) } await p.setViewportSize({ width: 900, height: 900 }) } }
  for (const k of (process.env.A ?? 'theme21,print,sleep,resize').split(',')) { if (Date.now() - T0 > 85000) { console.log('no time for', k); break } await acts[k](); await p.waitForTimeout(1800); await say(k, await walk()) }
}

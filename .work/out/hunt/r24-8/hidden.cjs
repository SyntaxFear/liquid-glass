// Each demo as it is, and mounted in a hidden box that is shown 900 ms later: what lies elsewhere at rest?
const fs = require('fs'); const ids = (process.env.IDS ? process.env.IDS.split(',') : fs.readFileSync('/home/user/liquid-glass/.work/ids.txt', 'utf8').split(/\s+/).filter(Boolean)).slice(+(process.env.FROM ?? 0), +(process.env.TO ?? 999))
module.exports = async ({ browser, url }) => {
  const one = async (id, hide) => {
    const c = await browser.newContext({ viewport: { width: 900, height: 760 } }); try {
      await c.addInitScript((hide) => { const g = HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext = function (t, ...a) { return /webgl/.test(t) ? null : g.call(this, t, ...a) }; if (hide) addEventListener('DOMContentLoaded', () => { const s = document.createElement('style'); s.id = 'hide'; s.textContent = '#root{display:none}'; document.head.append(s) }) }, hide)
      const p = await c.newPage(); await p.goto(`${url}index.html?d=${id}`); await p.waitForSelector('[data-stage] > *', { state: 'attached', timeout: 30000 }); await p.waitForTimeout(900); if (hide) await p.evaluate(() => document.getElementById('hide').remove()); await p.waitForTimeout(1400)
      if (process.env.PIC) await p.screenshot({ path: `${__dirname}/h-${id}-${hide ? 'hidden' : 'seen'}.png` })
      return await p.evaluate(() => [...document.querySelectorAll('[data-stage], [data-stage] *')].map((e) => { const r = e.getBoundingClientRect(), s = getComputedStyle(e); return [e.tagName + '.' + String(e.getAttribute('class') ?? '').slice(0, 60) + ' ' + (e.textContent ?? '').slice(0, 20), Math.round(r.x), Math.round(r.y), Math.round(r.width), Math.round(r.height), Math.round(e.scrollTop), Math.round(e.scrollLeft), +(+s.opacity).toFixed(1), s.visibility] }))
    } finally { await c.close() }
  }
  const work = async (id) => { try { const [a, b] = await Promise.all([one(id, false), one(id, true)]); if (a.length !== b.length) return console.log(`${id}: ${a.length} elements, ${b.length} after hidden`); const d = a.map((x, i) => [x, b[i]]).filter(([x, y]) => x.slice(1).some((v, k) => (typeof v === 'number' ? Math.abs(v - y[k + 1]) > (k === 6 ? 0.2 : 2) : v !== y[k + 1]))); if (d.length) console.log(`${id}: ${d.length} differ`, JSON.stringify(d[0][0]), '→', JSON.stringify(d[0][1].slice(1))) } catch (e) { console.log(id, 'ERR', e.message.slice(0, 120)) } }
  const q = [...ids]; await Promise.all([0, 1].map(async () => { while (q.length) await work(q.shift()) })); console.log('done', ids.length)
}

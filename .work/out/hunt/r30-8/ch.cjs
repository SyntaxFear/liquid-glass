// Reads every chart in every frame at five places; writes what is seen of the lens and the pane to <T>-<W>-<dir>.json
const fs = require('fs'), T = process.env.T, W = +(process.env.W ?? 1100), dir = process.env.D ?? 'ltr', nogl = !process.env.GL
const FR = (process.env.F ?? 'Page,Edge,ClipCard,GridCards,Grid,Panel,Card,ScrollY,ScrollX,Area,Sheet,Dialog,Popover').split(',')
const CS = (process.env.C ?? 'chart,bars,parts,stat,heat,heat2,scatter,bubbles,radar,candle,funnel,sankey,treemap,cloud,gantt,org,flow').split(',')
module.exports = async ({ open, ok }) => {
  const f0 = `${__dirname}/${T}-${W}-${dir}.json`, out = fs.existsSync(f0) ? JSON.parse(fs.readFileSync(f0)) : {}
  const jobs = FR.flatMap((f) => CS.map((c) => [f, c])).filter(([f, c]) => !out[`${f}/${c}`]), end = Date.now() + 50000
  const save = () => fs.writeFileSync(f0, JSON.stringify(out)); const one = async () => { for (let j; Date.now() < end && (j = jobs.shift()); ) { const [f, c] = j; let p
    try {
      p = await open('ch/One_', { nogl, width: W, height: 800, wait: 500, dir, quiet: true, reduced: true, timeout: 6000, lang: `en&f=${f}&c=${c}` })
      await p.locator('[data-c]').scrollIntoViewIfNeeded()
      const bars = () => p.evaluate(() => [...document.querySelectorAll('[data-c] svg rect,[data-c] svg text,[data-c] [data-card]')].slice(0, 60).map((e) => { const b = e.getBoundingClientRect(); return [b.left, b.top, b.width].map(Math.round) }).join(' '))
      const a = await bars(), rs = []
      const box = await p.evaluate(() => { const s = [...document.querySelectorAll('[data-c] svg')].map((e) => (e.closest('[data-c] .relative') ?? e).getBoundingClientRect()).filter((b) => b.width > 120).sort((x, y) => y.width * y.height - x.width * x.height)[0] ?? document.querySelector('[data-c]').getBoundingClientRect(); return { x: s.left, y: s.top, w: s.width, h: s.height } })
      for (const [x, y] of [[0.04, 0.5], [0.3, 0.3], [0.5, 0.5], [0.72, 0.6], [0.95, 0.5]]) {
        await p.mouse.move(Math.max(2, Math.min(W - 3, box.x + box.w * x)), Math.min(790, box.y + box.h * y), { steps: 2 }); await p.waitForTimeout(260)
        rs.push(await p.evaluate(() => { const w = document.querySelector('[data-glass-reading]'); if (!w) return null; const see = (e) => { if (!e) return null; let b = e.getBoundingClientRect(), r = [b.left, b.top, b.right, b.bottom], f = r.slice(); for (let a = e.parentElement; a && a !== document.body; a = a.parentElement) { const s = getComputedStyle(a); if (s.overflowX === 'visible') continue; const q = a.getBoundingClientRect(); r[0] = Math.max(r[0], q.left); r[2] = Math.min(r[2], q.right) } r[0] = Math.max(0, r[0]); r[2] = Math.min(innerWidth, r[2]); return { full: f.map(Math.round), seen: r.map(Math.round), text: e.innerText?.replace(/\n/g, '|').slice(0, 60) } }
          const [lens, card] = w.firstElementChild.children; return { reach: getComputedStyle(w).getPropertyValue('--glass-chart-reach'), lens: see(lens.firstElementChild), card: see(card?.firstElementChild) } }))
      }
      const side = await p.evaluate(() => { let far = 0; for (let e = document.querySelector('[data-c]').parentElement; e; e = e.parentElement) if (/auto|scroll/.test(getComputedStyle(e).overflowX) || e === document.documentElement) far = Math.max(far, e.scrollWidth - e.clientWidth); return far })
      save(); out[`${f}/${c}`] = { a, moved: a !== (await bars()), side, rs }
    } catch (e) { out[`${f}/${c}`] = { err: e.message.slice(0, 200) } } finally { await p?.done().catch(() => {}) } } }
  await Promise.all([one(), one(), one(), one()])
  fs.writeFileSync(f0, JSON.stringify(out)); ok('done; left ' + jobs.length, jobs.length === 0)
}

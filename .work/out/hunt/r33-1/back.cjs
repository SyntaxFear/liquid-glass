// What it stands in goes away and comes back: ?in2 dialog, sheet, popover, hidden. S=…
const LOOK = () => ({ text: [...document.querySelectorAll('[role=dialog],[data-glass-dialog]')].length, inert: document.querySelectorAll('[inert]').length, over: getComputedStyle(document.body).overflow, dup: (() => { const a = [...document.querySelectorAll('[id]')].map((e) => e.id); return a.filter((d, i) => a.indexOf(d) !== i) })() })
module.exports = async ({ open, ok }) => {
  const names = (process.env.S ?? 'treemap,ticket,hotspot,scanner,code,font,draw,gantt,spotlight,icon,iconpanel,stack,keys,lyrics,heatmap,heatdays').split(','), jobs = names.flatMap((c) => (process.env.H ?? 'hidden,dialog,sheet').split(',').map((h) => [c, h]))
  const one = async ([c, h]) => {
    const p = await open(`kit1/Inside&c=${c}&in2=${h}`, { nogl: true, timeout: 40000 }); await p.waitForTimeout(900)
    const shape = () => p.evaluate(() => { const r = document.querySelector('[role=dialog]') ?? document.querySelector('#other').parentElement; const s = [...r.querySelectorAll('*')].filter((e) => e.getClientRects().length); return { n: s.length, h: Math.round((r.querySelector('.overflow-x-auto') ?? r).getBoundingClientRect().height), sc: s.filter((e) => e.scrollLeft || e.scrollTop).map((e) => [Math.round(e.scrollLeft), Math.round(e.scrollTop)]), paths: [...r.querySelectorAll('svg path,svg rect')].map((e) => (e.getAttribute('d') ?? e.getAttribute('width') ?? '').length).reduce((a, b) => a + b, 0) } })
    const a = await shape(); for (let i = 0; i < 2; i++) { await p.evaluate(() => on(false)); await p.waitForTimeout(700); await p.evaluate(() => on(true)); await p.waitForTimeout(1100) } const b = await shape(), l = await p.evaluate(LOOK)
    ok(`${c} ${h}: back as it was`, JSON.stringify(a) === JSON.stringify(b) && !l.dup.length, JSON.stringify([a, b, l])); await p.done()
  }
  await Promise.all(Array.from({ length: 6 }, async () => { while (jobs.length) await one(jobs.shift()) }))
}

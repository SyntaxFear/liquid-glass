// Two of a kind side by side, the same data: ids, and what is done to one is not done to the other.
const { J } = require('./mid.cjs')
module.exports = async (x) => {
  const { open, ok } = x, jobs = (process.env.S ?? 'treemap,ticket,hotspot,scanning,code,font,draw,gantt,spotlight,icon,iconpanel,stack,keys,lyrics,heatmap,heatdays').split(',')
  const one = async (c) => {
    const p = await open(`kit1/Scene&c=${c}&two=1`, { nogl: true, height: 1000, timeout: 40000 }); await p.waitForTimeout(1500)
    const ids = () => p.evaluate(() => { const all = [...document.querySelectorAll('[id]')].map((e) => e.id); const dup = all.filter((d, i) => all.indexOf(d) !== i); const lost = [...document.querySelectorAll('*')].flatMap((e) => ['aria-labelledby', 'aria-describedby', 'aria-controls', 'for', 'aria-activedescendant'].flatMap((a) => (e.getAttribute(a) ?? '').split(/\s+/).filter((d) => d && !document.getElementById(d)).map((d) => `${e.tagName} ${a}=${d}`))); const urls = [...document.querySelectorAll('[mask],[clip-path],[filter]')].map((e) => e.getAttribute('mask') ?? '').filter(Boolean); return { dup, lost: lost.slice(0, 5), n: all.length, urls } })
    const a = await ids(); ok(`${c}: ids of two`, !a.dup.length, JSON.stringify(a)); if (a.lost.length) console.log('   lost', c, a.lost)
    const act = Object.entries(J).filter(([, v]) => v[0] === c)
    for (const [n, [, begin]] of act.slice(0, 3)) { try { await p.evaluate(() => (calls.length = 0)); await begin(p); await p.waitForTimeout(500); const b = await ids(); const said = await p.evaluate(() => [...new Set(calls.map((c) => c[0]))]); const texts = await p.evaluate(() => [...document.querySelectorAll('[data-glass-pane],[data-chart-pane],[data-drawing],[data-recording],[data-open]')].length); ok(`${n}: only the first says it`, said.every((s) => !/2$/.test(s) || s === 'spot2' || s === 'load2') && !b.dup.length, JSON.stringify([said, b.dup, texts])); await p.mouse.up(); await p.keyboard.press('Escape'); await p.keyboard.press('Escape'); await p.waitForTimeout(400); for (const k of ['Shift', 'Control', 'j']) await p.keyboard.up(k); await p.mouse.move(980, 980); await p.waitForTimeout(300) } catch (e) { ok(n, false, e.message.slice(0, 200)) } }
    await p.done()
  }
  await Promise.all(Array.from({ length: 5 }, async () => { while (jobs.length) await one(jobs.shift()) }))
}

module.exports = async ({ open, ok, settle }) => {
  for (const [s, o] of [['Head', { width: 1000 }], ['Head', { width: 390, touch: true }], ['Widget', { width: 390, touch: true }], ['Widget', { width: 390, dir: 'rtl' }], ['Aside', {}]]) {
    const p = await open('clock/' + s, { nogl: true, ...o }); const w = []
    for (let i = 0; i < 16; i++) { w.push(await p.evaluate(() => Math.max(document.documentElement.scrollWidth - innerWidth, ...[...document.querySelectorAll('*')].filter((e) => /auto|scroll/.test(getComputedStyle(e).overflowX)).map((e) => e.scrollWidth - e.clientWidth)))); await settle(p, 1000) }
    ok(`${s} ${o.width ?? ''} ${o.dir ?? ''}: a clock makes nothing wider`, Math.max(...w) <= 0, w.join(' ')); await p.screenshot({ path: `/tmp/r247-clock-${s}${o.width}.png` }); await p.done() } }

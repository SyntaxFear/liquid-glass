module.exports = async ({ open, ok, settle }) => {
  const p = await open('hold/Holder', { quiet: true, nogl: true, width: 1000, height: 900 }); const q = (f, a) => p.evaluate(f, a)
  for (const where of ['sheet', 'dialog', 'tabs']) for (const n of 'transfer,top,pdf,island,confetti,scatter,theme,themec,tabs,signin,duration,thread,magrest,list'.split(',')) {
    await q(([n, where]) => put({ in: where, names: [n], open: false, tab: 'a', s: {} }), [n, where]); await settle(p, 300)
    const on = (x) => q(([w, x]) => put(w === 'tabs' ? { tab: x ? 'a' : 'b' } : { open: x }), [where, x])
    await on(false); await settle(p, 500); await q(() => { document.activeElement.blur(); scrollTo(0, 300); window.said = [] }); await settle(p, 100); const look = () => q(() => { const c = census(); return JSON.stringify([c.nodes, c.obs, c.lis, c.raf, c.iv, c.inert, c.body, c.overflow, scrollY]) })
    const cycle = async () => { for (const [a, b] of [[900, 600], [80, 700]]) { await on(true); await settle(p, a); await on(false); await settle(p, b) } }
    await cycle(); await settle(p, 1200); if (n === 'confetti') await settle(p, 2800); const a = await look(); await cycle(); await settle(p, 1200); if (n === 'confetti') await settle(p, 2800); const b = await look()
    const said = await q(() => JSON.stringify(said.filter((x) => !/pdf|confetti|reach/.test(JSON.stringify(x))))); const e = p.errs.splice(0)
    ok(`${where} ${n}`, a === b && said === '[]' && !e.length, a === b ? said + e : `${a} -> ${b} ${said} ${e}`) }
  await p.done()
}

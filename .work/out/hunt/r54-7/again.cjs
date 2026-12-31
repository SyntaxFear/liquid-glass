module.exports = async ({ open, ok, settle }) => {
  for (const [d, tries] of [['Ten', 1], ['Default', 1], ['Full', 1], ['Long', 1], ['Three', 3], ['Well', 0]]) {
    const p = await open('again/' + d, { nogl: true, height: 900, width: 700, quiet: true, wait: 700 }).catch((e) => { throw e })
    const at = () => p.evaluate(() => { const v = document.querySelector('[data-slot=scroll-area-viewport]'); return { last: Math.max(...[...document.querySelectorAll('li[aria-posinset]')].map((e) => +e.getAttribute('aria-posinset'))), left: Math.round(v.scrollHeight - v.clientHeight - v.scrollTop), asked: window.asked ?? 0 } })
    await p.mouse.move(200, 200); const wheel = async (y) => { for (let i = 0; i < 6; i++) { await p.mouse.wheel(0, y / 6); await settle(p, 40) } await settle(p, 700) }
    await wheel(2400); const first = await at()
    for (let i = 0; i < Math.max(1, tries); i++) { await wheel(-6000); await wheel(2400) }
    const now = await at()
    ok(`${d}: up to the top and down again, the next letters are there`, now.last > (d === 'Ten' || d === 'Three' || d === 'Well' ? 10 : d === 'Default' ? 12 : 20), JSON.stringify([first, now]))
    console.log(d, JSON.stringify([first, now])); await settle(p, 1500); const later = await at(); ok(`${d}: at rest nobody asks`, later.asked === (await at()).asked && later.asked <= now.asked + 1, JSON.stringify(later))
    await p.done()
  }
}

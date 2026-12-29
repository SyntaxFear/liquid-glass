module.exports = async ({ open, ok, settle }) => {
  const foc = (p) => p.evaluate(() => { const a = document.activeElement; return `${a.tagName} ${a.getAttribute('aria-label') ?? ''}` })
  for (const [s, reduced] of [['Dlg'], ['Slide'], ['Code'], ['Code', true]]) {
    const p = await open('lock/' + s, { nogl: true, reduced }); await p.getByLabel('Letter').click(); await p.keyboard.type('Dear'); const before = await foc(p); await p.evaluate(() => window.lock()); await settle(p, 900); const mid = await foc(p)
    if (s === 'Dlg') await p.keyboard.press('Escape'); else { await p.locator('[data-glass-lock] [role=slider], [data-glass-lock] input[type=range]').first().focus(); await p.keyboard.press('End'); await settle(p, 1200) }
    if (s === 'Code') { console.log('asks', await foc(p)); await p.keyboard.type('2468', { delay: 60 }) }
    for (const ms of [100, 300, 900]) { await settle(p, ms); console.log(s, ms, await foc(p)) } console.log(before, '|', mid); ok(`${s} ${reduced ?? ''}: focus is back`, (await foc(p)).includes('Letter')); await p.done()
  }
}

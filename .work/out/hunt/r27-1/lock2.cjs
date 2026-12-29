module.exports = async ({ open, ok, settle }) => {
  const foc = (p) => p.evaluate(() => { const a = document.activeElement; return `${a.tagName} ${a.getAttribute('aria-label') ?? ''}` })
  for (const [wrong, nogl, wait] of [[false, true, 300], [true, true, 300], [true, false, 300], [true, true, 0]]) {
    const p = await open('lock2/Idle', { nogl, wait }); console.log('lock at start', await p.locator('[data-glass-lock]').count()); await p.getByLabel('Letter').click(); await p.keyboard.type('Dear'); console.log(await foc(p)); await settle(p, 2600); console.log('locked', await foc(p)); await p.locator('[data-glass-lock] [role=slider], [data-glass-lock] input[type=range]').first().focus(); await p.keyboard.press('End'); await settle(p, 1200)
    if (wrong) { await p.keyboard.type('1111', { delay: 60 }); await settle(p, 900) } await p.keyboard.type('2468', { delay: 60 }); await settle(p, 1000); ok(`wrong ${wrong} nogl ${nogl}: back`, (await foc(p)).includes('Letter'), await foc(p)); await p.done()
  }
}

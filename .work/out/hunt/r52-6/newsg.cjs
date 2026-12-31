const { shot, said, foc } = require('/home/user/liquid-glass/.work/out/hunt/r52-6/lib.cjs')
module.exports = async ({ open, ok, settle }) => {
  for (const theme of ['light', 'dark']) {
    const p = await open('newsg/App', { width: 1280, height: 860, wait: 2500, quiet: true, theme }), t = theme[0], btn = (name, exact) => p.getByRole('button', { name, exact })
    await btn(/^Language/).click(); await settle(p, 1500); await shot(p, t + 'g1'); await p.keyboard.press('Escape'); await settle(p, 500)
    await p.evaluate(() => { news(1); news(0) }); await settle(p, 900)
    await btn(/^Race/).click(); await settle(p, 1500); await shot(p, t + 'g2'); await p.keyboard.press('Escape'); await settle(p, 500)
    await p.getByRole('radio', { name: 'Where votes went' }).click(); await settle(p, 1500); await btn('The winner').click(); await settle(p, 1500); await shot(p, t + 'g3')
    await btn('Share').click(); await settle(p, 1800); await shot(p, t + 'g4'); await p.keyboard.press('Escape'); await settle(p, 700)
    if (theme === 'light') { await p.getByRole('radio', { name: 'Readers' }).click(); await settle(p, 700); await btn(/^Reply Ana/).click(); await settle(p, 900); await p.keyboard.type('To you'); await p.keyboard.press('Control+Enter'); await settle(p, 1300); console.log(await foc(p), await said(p)); await btn(/^Reply Tom/).click(); await settle(p, 700); await p.keyboard.type('half'); await p.keyboard.press('Escape'); await settle(p, 600); console.log(await foc(p)); await p.keyboard.press('Enter'); await settle(p, 700); console.log('draft', await p.evaluate(() => document.activeElement.value)); await shot(p, 'g5') }
    await p.done()
  }
}

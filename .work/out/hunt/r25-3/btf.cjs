const K = require('./kit.cjs')
module.exports = async ({ open, ok, browser }) => {
  const M = (p) => p.locator('[role=tablist]').first().evaluate((e) => `${e.style.maskImage ? 'FADED' : 'whole'} ${e.scrollWidth}/${e.clientWidth}`)
  for (const [nogl, how, S] of [[true,'mouse','Files'],[false,'key','Files'],[true,'key','Files'],[false,'mouse','Files'],[true,'mouse','Files'],[true,'key','Basic']]) { const p = await open('btf/' + S, { nogl, width: 700, height: 420 }); if (how === 'last' && S === 'Files') { await p.done(); continue }
    const t = p.getByRole('tab', { name: how === 'last' ? 'Photos' : S === 'Basic' ? 'Trip' : 'Letter' }); if (how === 'last') { await t.click(); await p.waitForTimeout(800) } if (how === 'key') { await t.focus(); await p.keyboard.press('Delete') } else { const b = await t.boundingBox(); await p.mouse.click(b.x + b.width - 14, b.y + b.height / 2) }
    if (S === 'Files') { await p.waitForTimeout(500); await p.getByRole('button', { name: 'Close it' }).click() } await p.waitForTimeout(700); await p.mouse.move(5, 5); await p.waitForTimeout(3000); const m = await M(p); ok(`${S} ${how} ${nogl ? '' : 'glass'}: nothing is faded where all has room`, !m.startsWith('FADED'), m); await K.shot(p, `${S} ${how}`); await p.done() }
  await K.sheet(browser, 'btf.png', 5, 390)
}

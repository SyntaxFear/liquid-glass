const T = process.env.TREE || 'main', GL = !!process.env.GL
module.exports = async ({ open }) => {
  const m = (p) => p.evaluate(() => { const b = [...document.querySelectorAll('[role=dialog] button')].at(-1)?.getBoundingClientRect(); return b && `Save at y ${Math.round(b.y)} of a window of ${innerHeight}` })
  for (const [d, x] of [['fix', { phone: true }], ['fix&dlg', { width: 620, height: 700 }]]) {
    const p = await open(d, { nogl: !GL, theme: 'dark', ...x }); await p.waitForTimeout(GL ? 3000 : 900); console.log(T, d, await m(p)); await p.screenshot({ path: `${__dirname}/A2-${d.replace('&', '-')}-${T}.png` })
    await p.addStyleTag({ content: '[role=dialog]>form{min-height:0}' }); await p.waitForTimeout(GL ? 2500 : 500); console.log(T, d, 'with [&>form]:min-h-0:', await m(p)); await p.screenshot({ path: `${__dirname}/A2-${d.replace('&', '-')}-${T}-repaired.png` }); await p.close()
  }
  for (const s of ['', '&fixed']) for (const v of ['', 'Nino']) {
    const p = await open('fix&short' + s, { nogl: !GL, theme: 'dark', phone: true }); await p.evaluate(() => { window.sent = 0; addEventListener('submit', () => window.sent++, true) }); await p.waitForTimeout(GL ? 2000 : 600)
    if (v) await p.locator('[role=dialog] input').first().fill(v); await p.screenshot({ path: `${__dirname}/A1-${s ? 'repaired' : 'now'}-${v || 'empty'}-1.png` })
    await p.getByRole('button', { name: 'Save' }).tap(); await p.waitForTimeout(GL ? 2500 : 900)
    console.log(T, 'GlassSheetClose type=submit', s || 'as it is', JSON.stringify(v), 'submits:', await p.evaluate(() => window.sent), 'sheets open:', await p.locator('[role=dialog]').count()); await p.screenshot({ path: `${__dirname}/A1-${s ? 'repaired' : 'now'}-${v || 'empty'}-2.png` }); await p.close()
  }
}
